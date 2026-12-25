"""Compare the five simulated scenarios using paired replications."""
import csv
from pathlib import Path
from statistics import mean, stdev

DATA = Path(__file__).parent / "data" / "replications.csv"

def load(path):
    groups = {}
    with path.open(encoding="utf-8", newline="") as stream:
        for row in csv.DictReader(stream):
            scenario, rep = row["scenario"], int(row["replication"])
            rows = groups.setdefault(scenario, {})
            if rep in rows:
                raise ValueError(f"Duplicate run {scenario} / {rep}")
            rows[rep] = row
    assert len(groups) == 5 and all(set(r) == set(range(1, 31)) for r in groups.values())
    return groups

def estimate(rows, reference, metric):
    values = [float(rows[i][metric]) for i in sorted(rows)]
    delta = [value - float(reference[i][metric]) for i, value in enumerate(values, start=1)]
    # Two-sided 95% t interval on paired differences, 29 degrees of freedom.
    margin = 2.04523 * stdev(delta) / len(delta) ** .5
    return mean(values), mean(delta), margin

if __name__ == "__main__":
    groups = load(DATA)
    for metric in ("wait_OSB", "wait_ABU", "remaining_ABU", "centre_eligible"):
        print(metric, "      mean      change vs. base     95% interval for change")
        for name, rows in groups.items():
            value, change, margin = estimate(rows, groups["Base"], metric)
            print(f"{name:16} {value:7.2f} {change:+12.2f}       [{change-margin:+.2f}, {change+margin:+.2f}]")
