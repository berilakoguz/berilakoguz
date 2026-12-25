"""Check every exported link and destination, including disconnected roads."""
from pathlib import Path
from math import hypot
base=Path(__file__).resolve().parents[1]/"Source/Elmali"
def rows(name):
    for line in (base/(name+".inl")).read_text(encoding="utf-8").splitlines():
        if line.startswith("{"):
            yield line[1:-2].split(",")
edges=[]
for row in rows("Streets"):
    x,y,u,v=(float(q[:-1]) for q in row[:4])
    edges.append(((x,y),(u,v)))
stops=[(s[0],float(s[1]),float(s[2])) for s in rows("Stops")]
routes=[list(map(int,row)) for row in rows("Routes")]
assert len(routes)==len(edges)
assert all(len(row)==len(stops) for row in routes)
def distance(a,b):
    return hypot(a[0]-b[0],a[1]-b[1])
print(len(edges), "segments", round(sum(distance(*e) for e in edges)*.001,3), "km")
for dest,(name,x,y) in enumerate(stops):
    done=set()
    for i,row in enumerate(routes):
        if not row[dest]:continue
        chain=set()
        while i not in done:
            assert i not in chain,"cycle"
            chain.add(i)
            step=routes[i][dest]
            assert step
            end=edges[i][1 if step>0 else 0]
            if abs(step)==32767:
                assert distance(end,(x,y))<15
                break
            i=abs(step)-1
            assert 0<=i<len(routes)
            assert edges[i][0 if routes[i][dest]>0 else 1]==end
        done.update(chain)
    assert len(done)>.95*len(edges)
    print(name,len(done),"reachable,",len(edges)-len(done),"disconnected")
