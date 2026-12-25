# AB07 · Bus service simulation

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

A discrete-event simulation comparing five bus service scenarios across 150 Arena replications, with paired analysis in Python.

**Which service change helps riders most?** In the simulated evening window, the extra 17:05 departure cut the mean wait at OSB by **6.27 minutes**. The paired 95% confidence interval for that reduction was 5.71 to 6.82 minutes. At ABÜ, opening two more routes to eligible passengers cut the stop-wide mean wait by 3.37 minutes. The eligible group took an average of 5.60 minutes longer to reach the centre.

![Compared with the base service, the extra bus gives OSB the largest reduction in mean wait. Shared routes give ABÜ the largest reduction.](waits.svg)

Each point shows the change from the base service at one stop. Points to the left of zero indicate shorter waits. The horizontal lines show 95% confidence intervals for the paired differences.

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
python plot_waits.py
```

The [comparison script](compare.py) reads [150 scenario runs](data/replications.csv), checks that all 30 replication IDs appear exactly once in each scenario and computes paired differences against the baseline. The reported 95% intervals use the t distribution with 29 degrees of freedom. The [plot script](plot_waits.py) uses the same estimates to regenerate the SVG above. Both scripts run with Python 3.9 or later and the standard library.

The [five Arena models](models) use a 15:30–18:00 arrival window with follow-up until 19:30. [Input fits](data/input-fits.csv) document the modeled headways and travel times. The results describe assumed service scenarios and do not measure live transit performance.

**Reproducibility note** · Local account names in saved Arena paths were anonymized. Re-select local report paths when opening a model. The analysis runs directly from the exported data.
