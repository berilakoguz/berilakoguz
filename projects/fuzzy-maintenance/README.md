# Fuzzy maintenance alerts

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A NumPy experiment comparing Mamdani fuzzy inference with a deterministic baseline for heat dissipation failures.

## What happens when a missed failure costs ten times as much as a false alarm?

The experiment selects thresholds under a 10:1 error cost. It evaluates a single validation split containing 2,000 records and 30 heat dissipation failures.

| Validation result | False positives | Missed failures | Cost per 1,000 |
| --- | ---: | ---: | ---: |
| Product Mamdani | 11 | 0 | 5.5 |
| Deterministic baseline | 10 | 0 | 5.0 |

The simpler baseline had one fewer false alarm in this round. Both the rule choice and threshold depend on validation data. **The 2,000 reserved test rows remain unevaluated.** These figures cannot establish performance on new equipment.

## Reproduce

Obtain the original ai4i2020.csv from the [UCI AI4I 2020 dataset](https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset) and put it beside validate.py. The script checks the input digest before evaluating it.

```sh
python -m pip install numpy==2.2.2
python validate.py ai4i2020.csv
python validate.py ai4i2020.csv --mamdani
```

The optional flag compares product and minimum aggregation. The [implementation](validate.py) keeps the rule matrix, data partition and threshold objective in one file.
