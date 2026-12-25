"""One fixed validation round for the AI4I heat dissipation prototype."""

import argparse
import csv
from hashlib import sha256
import json
from pathlib import Path

import numpy as np

CSV_SHA256 = 'dc6630cd9b1f0f853922fad78a1b6436570d3f1ec863f1dd5c4340ac56bc8a8e'
SEED = 2209
COST_RATIO = 10
PRODUCT_RULES = np.array([[0, 0, 0], [0, 1, 1], [0, 1, 2]])
OUTPUT_GRID = np.linspace(0, 100, 201)


def memberships(values):
    return np.stack(
        [np.clip(-values, 0, 1), np.maximum(0, 1 - np.abs(values)), np.clip(values, 0, 1)],
        axis=-1,
    )


def mamdani_score(margins, product):
    air_gap, speed = memberships(margins).transpose(1, 0, 2)
    air_gap = air_gap[:, :, None]
    speed = speed[:, None, :]
    rule_strengths = air_gap * speed if product else np.minimum(air_gap, speed)
    categories = np.stack(
        [rule_strengths[:, PRODUCT_RULES == label].max(axis=1) for label in range(3)], axis=1,
    )
    output_memberships = memberships((OUTPUT_GRID - 50) / 50)
    categories = categories[:, None, :]
    output_curve = categories * output_memberships if product else np.minimum(categories, output_memberships)
    curve = output_curve.max(axis=2)
    return (curve @ OUTPUT_GRID) / curve.sum(axis=1)


def product_score(margins):
    return mamdani_score(margins, product=True)


def count_errors(scores, labels, cutoff):
    alarms = scores >= cutoff
    return int(np.count_nonzero(alarms & ~labels)), int(np.count_nonzero(~alarms & labels))


def choose_cutoff(scores, labels):
    best = None
    for cutoff in np.append(np.unique(scores), np.inf):
        fp, fn = count_errors(scores, labels, cutoff)
        key = (fp + COST_RATIO * fn, fn, -cutoff)
        if best is None or key < best[0]:
            best = (key, cutoff, fp, fn)
    return best


def summarize(result, sample_size):
    key, cutoff, fp, fn = result
    return {
        'threshold': float(cutoff) if np.isfinite(cutoff) else 'no alarm',
        'false_positives': fp,
        'false_negatives': fn,
        'cost_per_1000': 1000 * key[0] / sample_size,
    }


def run(csv_path, fuzzy_only=False):
    if sha256(csv_path.read_bytes()).hexdigest() != CSV_SHA256:
        raise ValueError('Use the verified, unmodified UCI ai4i2020.csv.')
    with csv_path.open(encoding='utf-8-sig', newline='') as source:
        records = list(csv.DictReader(source))
    identifiers = np.array([int(row['UDI']) for row in records])
    assert np.array_equal(identifiers, np.arange(1, 10001))
    folds = ((identifiers - 1) // 100) % 5
    held_out = identifiers[folds == 0]
    validation = identifiers[folds == 1]
    other = np.sort(np.concatenate([held_out, validation]))
    candidate_fit = identifiers[folds > 1]
    positions = np.searchsorted(other, candidate_fit)
    left = other[np.maximum(positions - 1, 0)]
    right = other[np.minimum(positions, len(other) - 1)]
    gaps = np.minimum(np.abs(candidate_fit - left), np.abs(right - candidate_fit))
    fit = candidate_fit[gaps > 10]
    partitions = [set(fit), set(validation), set(held_out)]
    assert all(not a & b for i, a in enumerate(partitions) for b in partitions[i + 1:])

    air = np.array([round(float(row['Air temperature [K]']) * 10) for row in records])
    process = np.array([round(float(row['Process temperature [K]']) * 10) for row in records])
    rpm = np.array([int(row['Rotational speed [rpm]']) for row in records])
    margins = np.column_stack([(86 - (process - air)) / 10, 1380 - rpm])
    lo, hi = np.quantile(margins[fit - 1], [0.25, 0.75], axis=0)
    width = np.where(hi > lo, (hi - lo) * 0.1, [0.1, 1])

    rng = np.random.default_rng(SEED)
    air_error, process_error = rng.uniform(-0.1, 0.1, (2, len(validation)))
    rpm_error = rng.uniform(-25, 25, len(validation))
    perturbed = margins[validation - 1] + np.column_stack([air_error - process_error, -rpm_error])
    normalized = perturbed / width
    labels = np.array([records[i - 1]['HDF'] == '1' for i in validation], dtype=bool)
    fuzzy = choose_cutoff(product_score(normalized), labels)
    result = {
        'scope': 'single validation round; no final test outcomes computed',
        'seed': SEED,
        'fit_rows': len(fit),
        'validation_rows': len(validation),
        'reserved_test_rows': len(held_out),
        'validation_positive_hdf': int(labels.sum()),
        'partition_overlap_rows': 0,
        'numpy': np.__version__,
        'product_mamdani': summarize(fuzzy, len(validation)),
    }
    if fuzzy_only:
        classic = choose_cutoff(mamdani_score(normalized, product=False), labels)
        return {**result, 'minimum_mamdani': summarize(classic, len(validation))}

    clipped = np.clip(normalized, -1, 1)
    minimum = clipped.min(axis=1)
    maximum = clipped.max(axis=1)
    candidates = [('raw minimum', None, normalized.min(axis=1))]
    candidates.extend(('clipped minimum + lambda × maximum', weight, minimum + weight * maximum)
                      for weight in (0, 0.25, 0.5, 0.75, 1))
    checked = [(name, weight, choose_cutoff(scores, labels)) for name, weight, scores in candidates]
    name, weight, deterministic = min(
        checked, key=lambda item: (*item[2][0][:2], item[1] is not None,
                                   item[1] or 0, item[2][0][2]),
    )
    return {
        **result,
        'deterministic': {
            'candidate': name, 'lambda': weight, **summarize(deterministic, len(validation)),
        },
    }


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv_path', type=Path, nargs='?', default=Path(__file__).with_name('ai4i2020.csv'))
    parser.add_argument('--mamdani', action='store_true', help='Compare the product and minimum Mamdani variants.')
    args = parser.parse_args()
    print(json.dumps(run(args.csv_path, fuzzy_only=args.mamdani), ensure_ascii=False, indent=2))
