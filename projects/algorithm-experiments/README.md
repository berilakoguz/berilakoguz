# Algorithm experiments

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

Matrix-chain optimization and empirical analyses of recursive runtimes, heap operations and input doubling.

## Same dimensions, different order

Two six-matrix chains with the same extreme dimensions behave very differently. In case 16, multiplying left to right already costs the optimal 73,750 scalar operations. In case 17, changing the position of the narrow dimension changes the baseline to 636,250, while the optimum remains 73,750. That saves **88.41%** of the scalar multiplications in this example.

```sh
python matrix_chain.py
python benchmarks/analyze.py
```

The first script regenerates [17 operation counts](mcm_results.csv). The second checks the [recorded benchmark results](benchmarks) and calculates doubling ratios. Both use only the Python standard library.

**Coursework context** · The matrix cost functions came from the course starter. The experiment varies the placement and scale of dimensions, with equal-size controls. The runtime and heap exercises include the recorded outputs and analysis. Machine-specific timings vary.
