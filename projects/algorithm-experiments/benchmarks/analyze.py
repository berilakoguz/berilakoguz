"""Check the recorded measurements from the supplied algorithms exercises."""
from pathlib import Path
import statistics
import re

BASE = Path(__file__).parent

def records(name, pattern):
    lines = (BASE / name).read_text(encoding="utf-8").splitlines()
    return [match.groups() for line in lines if (match := re.fullmatch(pattern, line))]

def check_printed_ratio(previous, current, ratio, digits):
    lo = (float(current) - .000005) / (float(previous) + .000005)
    hi = (float(current) + .000005) / (float(previous) - .000005)
    eps = .5 * 10 ** (-digits) + 1e-10
    assert float(ratio) + eps >= lo and float(ratio) - eps <= hi

rows = records("recurrence.txt", r"\s*([24])\s+(\d+)\s+([0-9.]+)(?:\s+([0-9.]+))?\s*")
assert len(rows) == 8
for a in ("2", "4"):
    group = [r for r in rows if r[0] == a]
    assert [int(r[1]) for r in group] == [64, 128, 256, 512]
    for prev, cur in zip(group, group[1:]):
        check_printed_ratio(prev[2], cur[2], cur[3], 3)
    print("Recurrence", a, "doubling ratios", [r[3] for r in group[1:]])

heap = records("heap.txt", r"(\d+)\t(\d+)\t(\d+)\t(\d+)")
assert len(heap) == 20
for size in sorted({int(r[0]) for r in heap}):
    sample = [tuple(map(int, r)) for r in heap if int(r[0]) == size]
    height = size.bit_length() - 1
    assert len(sample) == 5
    for _, _, swaps, comparisons in sample:
        assert swaps <= height and comparisons == 2 * min(swaps + 1, height)
    print("Heap", size, "mean swaps", statistics.mean(r[2] for r in sample))

times = records("mystery.txt", r"\s*(500|1000|2000|4000)\s+([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s*")
assert len(times) == 4
for col in range(1, 4):
    print("ABC"[col - 1], [round(float(b[col])/float(a[col]), 2) for a, b in zip(times, times[1:])])
