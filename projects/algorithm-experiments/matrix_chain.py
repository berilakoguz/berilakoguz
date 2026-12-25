# CS3001 Assignment 2: Matrix Chain Multiplication
# Python 3, standard library only.
# The two cost functions are unchanged from the provided starter.
# All 17 cases contain six matrices.

import csv

# p = [p0, ..., p6]; matrix Ai has dimensions p[i-1] x p[i].
# A=[50,L,L,50,H,H,50], B=[50,L,H,50,L,H,50],
# C=[50,H,H,50,L,L,50], where L=50-d and H=50+d.
TEST_CASES = [
    [50, 50, 50, 50, 50, 50, 50],  # 01: Equal control
    [50, 40, 40, 50, 60, 60, 50],  # 02: A, d=10
    [50, 40, 60, 50, 40, 60, 50],  # 03: B, d=10
    [50, 60, 60, 50, 40, 40, 50],  # 04: C, d=10
    [50, 25, 25, 50, 75, 75, 50],  # 05: A, d=25
    [50, 25, 75, 50, 25, 75, 50],  # 06: B, d=25
    [50, 75, 75, 50, 25, 25, 50],  # 07: C, d=25
    [50, 10, 10, 50, 90, 90, 50],  # 08: A, d=40
    [50, 10, 90, 50, 10, 90, 50],  # 09: B, d=40
    [50, 90, 90, 50, 10, 10, 50],  # 10: C, d=40
    [50, 5, 5, 50, 95, 95, 50],  # 11: A, d=45
    [50, 5, 95, 50, 5, 95, 50],  # 12: B, d=45
    [50, 95, 95, 50, 5, 5, 50],  # 13: C, d=45
    [100, 100, 100, 100, 100, 100, 100],  # 14: Equal control x2
    [100, 10, 10, 100, 190, 190, 100],  # 15: Case 11 x2
    [5, 95, 50, 50, 50, 50, 50],  # 16: Small first endpoint
    [50, 50, 50, 50, 50, 95, 5],  # 17: Reversed case 16
]


def optimal_cost(p):
    """Minimum number of scalar multiplications (dynamic programming)."""
    n = len(p) - 1
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    for length in range(2, n + 1):
        for i in range(1, n - length + 2):
            j = i + length - 1
            dp[i][j] = float('inf')
            for k in range(i, j):
                cost = dp[i][k] + dp[k + 1][j] + p[i-1]*p[k]*p[j]
                dp[i][j] = min(dp[i][j], cost)
    return dp[1][n]


def left_to_right_cost(p):
    """Scalar multiplications for (((A1 A2) A3) ... An)."""
    return sum(p[0] * p[i] * p[i+1] for i in range(1, len(p)-1))


def run_experiments():
    if not TEST_CASES:
        print('Please add your matrix chains to TEST_CASES.')
        return
    rows = []
    for case_id, p in enumerate(TEST_CASES, 1):
        if len(p) < 3 or any(type(x) is not int or x <= 0 for x in p):
            raise ValueError(f'Invalid dimensions for case {case_id}: {p}')
        baseline = left_to_right_cost(p)
        optimum = optimal_cost(p)
        rows.append({
            'case': case_id, 'dimensions': str(p),
            'matrices': len(p)-1,
            'dimension_ratio': round(max(p)/min(p), 2),
            'left_to_right': baseline, 'optimal': optimum,
            'saving_percent': round(100*(baseline-optimum)/baseline, 2)
        })
    print("Matrix-chain multiplication")
    print(f'{len(rows)} cases; costs count scalar multiplications, not runtime.')
    print('Case  Dimensions                       n  Ratio     Left-to-right       Optimal  Saving %')
    print('-' * 91)
    for row in rows:
        dims = '[' + ','.join(map(str, TEST_CASES[row['case'] - 1])) + ']'
        print(f"{row['case']:>4}  {dims:<32} {row['matrices']:>1} "
              f"{row['dimension_ratio']:>6.2f} "
              f"{row['left_to_right']:>17,d} {row['optimal']:>13,d} "
              f"{row['saving_percent']:>8.2f}")
    with open('mcm_results.csv', 'w', newline='', encoding='utf-8') as file:
        writer = csv.DictWriter(file, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)
    print('-' * 91)
    print(f'Saved mcm_results.csv ({len(rows)} rows).')


if __name__ == '__main__':
    run_experiments()
