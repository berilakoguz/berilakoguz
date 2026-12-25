# AB07 · Bus service simulation

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A discrete-event simulation comparing five bus service scenarios across 150 Arena replications, with paired analysis in Python.

**Where would an extra bus help most?** In the simulated evening window, an extra departure reduced mean OSB waiting time by 6.27 minutes. At ABÜ, allowing eligible passengers to use two additional routes reduced the mean wait by 3.37 minutes but increased their mean time to the centre by 5.60 minutes. The choice depends on which outcome matters.

| Scenario | OSB wait (min) | ABÜ wait (min) | Passengers remaining at ABÜ |
| --- | ---: | ---: | ---: |
| Base service | 20.16 | 12.11 | 34.50 |
| 1 · Additional bus at 17:05 | 13.89 | 11.36 | 5.07 |
| 2 · Fixed interval of 7 min 28 s | 20.65 | 13.26 | 11.10 |
| 3 · Shared routes for eligible riders | 20.16 | 8.74 | 6.37 |
| 4 · Two higher-capacity trips | 16.96 | 11.72 | 17.60 |

## Reproduce the comparison

```sh
python compare.py
```

Python 3 reads [150 scenario runs](data/replications.csv), checks that all 30 replication IDs appear exactly once in each scenario and computes paired differences against the baseline. The reported 95% intervals use the t distribution with 29 degrees of freedom.

The [five Arena models](models) use a 15:30–18:00 arrival window with follow-up until 19:30. [Input fits](data/input-fits.csv) document the modeled headways and travel times. The results describe assumed service scenarios and do not measure live transit performance.

**Reproducibility note** · Local account names in saved Arena paths were anonymized. Re-select local report paths when opening a model. The analysis runs directly from the exported data.
