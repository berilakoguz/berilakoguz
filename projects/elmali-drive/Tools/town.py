from forms import *
for n in ['Yapi','Anit','Detay']:parts(n)
b=Batch('Yapi');a=Batch('Anit');det=Batch('Detay')
r=random.Random(106)
roadclear=sh.union(asphalt,tracks).buffer(.62,quad_segs=2).simplify(.09)
sh.prepare(roadclear)
fence=polys[1302577365]
osm=[];bs=[]
for i,t,pts in ways:
 if i in polys and t.get('building') and t['building'] not in ('roof','ruins') and bounds.contains(polys[i].centroid):
  osm.append(polys[i]);bs.append((i,t,polys[i]))
op=sh.unary_union(osm+[fence]).buffer(.14)
sh.prepare(op)
ms=json.loads((data/'ms.json').read_text())
for j,ps in enumerate(ms):
 p=Polygon(ps).buffer(0)
 if p.geom_type!='Polygon' or not bounds.contains(p.centroid) or p.area<19:continue
 if op.intersects(p):
  if p.intersection(op).area>.13*p.area:continue
  p=p.difference(op)
  if p.geom_type!='Polygon' or p.area<19:continue
 bs.append((-j-1,{},p))
print('footprints',len(bs))
choices=['fffcf4','fff3da','ffd4b5','e9ecdc','fadfcb','efddbc','f7f0e4','ece7d4','cddfd7','f2c89c','f6e5c9','e0ddd9','f6e7c8']
trim=['a69f94','c49e83','c9b7a5','dbcfbc','aa9b8b']
roofcol=['efe3de','dac6c1','fff6e8','fbd8bf','ffdfce','e3b8af','dbd0cd']
res=[];cnt=collections.Counter()
central=next(l for i,t,l,w in roads if i==119195637)
keynames={1299803848:33,1248732921:36,1113245502:37}
def mosque(p,ps,z,x,y,i):
 # Ketenci complex, dominant single lead dome and a five-bay porch on the north side.
 big=i==127552341
 s=1 if big else min(.91,sqrt(p.area/560))
 mainz=z+12*s
 for m,n in loop(ps):
  le=math.dist(m,n)
  if le<.1:continue
  wall(a,m,n,z-3,3.6,'c7b89f',2)
  tiles=max(1,round(le/9))
  for j in range(tiles):
   u=mixv(m,n,j/tiles);v=mixv(m,n,(j+1)/tiles)
   wall(a,u,v,z+.6,6.2*s,'fbf3db',10)
   wall(a,u,v,z+.6+6.2*s,5.8*s,'f6ebd9',11)
   wall(a,u,v,mainz+.6,.62*s,'8d887c')
 for tri in sh.get_parts(sh.constrained_delaunay_triangles(p)):pad(a,edges(tri),mainz+.6+.61*s,'83898a')
 tube(a,x,y,mainz+.3,11.1*s,2.1*s,'e2d3b6',12,10*s)
 tube(a,x,y,mainz+.3+2*s,10*s,1.5*s,'cfbf9d',16,10*s)
 tube(a,x,y,mainz+.3+3.5*s,10.15*s,.45*s,'777a7e',16)
 dome(a,x,y,mainz+.3+3.95*s,9.98*s,'939da3',24 if big else 12,7 if big else 4)
 tube(a,x,y,mainz+.3+12.49*s,.31*s,2*s,'b49042',8,0)
 for u in ps[:4]:
  v=mixv(u,(x,y),.16);dome(a,*v,mainz+1.1*s,1.65*s,'939ca4',9,3)
 if big:
  spire(a,x-12.9,y+5.1,z,1.07)
  u=(.887,.462);v=(-u[1],u[0])
  def loc(i,j):return (x+u[0]*i+v[0]*j,y+u[1]*i+v[1]*j)
  for k in range(6):
   cx,cy=loc(-11.1+k*4.44,15)
   tube(a,cx,cy,z-2,.43,9.1,'e5dcc5',8)
   tube(a,cx,cy,z+6.7,.65,.8,'dccbb1',8)
   if k<5:
    dx,dy=loc(-8.88+4.44*k,14)
    dome(a,dx,dy,z+8,2.1,'868d97',12,4)
  beam(a,loc(-11.8,12),loc(11.8,12),z+7.14,1.06,4.5,'d6c49e')
  sign(det,x-7,y-9.5,z+3.6,.596,-.803,6.8,.91,35,True)
 else:spire(a,*mixv(ps[0],(x,y),.30),z,s*.98)
for i,t,p in bs:
 if not p.is_valid:continue
 if roadclear.intersects(p):
  arr=[q for q in sh.get_parts(p.difference(roadclear)) if q.geom_type=='Polygon']
  if not arr:continue
  p=max(arr,key=lambda q:q.area)
 if p.area<15:continue
 p=Polygon(p.exterior).simplify(.34,preserve_topology=True)
 if p.area<15 or p.area/p.length<.61:continue
 ps=edges(p)
 if len(ps)<3:continue
 x,y=p.centroid.coords[0];z=ht(x,y);area=p.area
 zmax=max(ht(*u) for u in ps)
 zmin=min(ht(*u) for u in ps)
 z=(zmax+zmin)*.5
 res.append([i,[(round(x1,2),round(y1,2))for x1,y1 in ps]])
 cnt['osm'if i>0 else 'ms']+=1
 kind=t.get('building','');focus=i in keynames
 if kind=='mosque':
  mosque(p,ps,z,x,y,i)
  cnt['mosque']+=1;continue
 if focus:cnt['landmark']+=1
 batch=a if focus else b
 along=central.distance(p)<15
 old=y>265 and x<400 and area<330 and r.random()<.81 and not along
 urban=abs(x+50)<1120 and -1600<y<1200
 if i==1299803848:n=2;fh=4.76
 elif i==1248732921:n=4;fh=3.45
 elif i==1113245502:n=5;fh=3.85
 elif kind in ('school','public','dormitory'):n=3;fh=3.6
 elif kind=='apartments':n=r.choice([3,4,5]);fh=3.1
 elif old:n=r.choice([1,2,2,2,2,3]);fh=3.1
 elif along and area>72:n=r.choice([2,3,3,4,4]);fh=3.24
 elif area<48 or area>810:n=1;fh=3.7 if area<48 else 6.0
 elif not urban:n=r.choice([1,1,2,2,2,3]);fh=3.15
 else:n=r.choice([1,2,2,2,3,3,3,4]);fh=3.12
 if t.get('building:levels','').isdigit():n=max(1,min(8,int(t['building:levels'])))
 zbase=z-.22;zroof=zbase+fh*n
 col=r.choice(choices)
 facade=r.choice([5,6,7,56,57,58,5,5])
 if old:facade=r.choice([3,4,3]);col=r.choice(['fffdf8','f6efda','fff4db'])
 if focus or kind in ('school','hospital'):col='ffffff'
 dist=p.distance(major[main.nearest(p.centroid)])
 retail=not focus and (kind=='commercial' or (area>65 and ((along and r.random()<.91) or (dist<8 and r.random()<.44)))) and kind not in ('school','hospital','public','garage')
 street=allLines[ridx.nearest(p.centroid)]
 facing=min(((m,e)for m,e in loop(ps)),key=lambda q: (Point(mixv(*q,.5)).distance(street if not along else central)-.28*math.dist(*q)))
 if focus:
  facing=max(loop(ps),key=lambda q: math.dist(*q)-(.75*Point(mixv(*q,.5)).distance(central) if i!=1113245502 else -.6*mixv(*q,.5)[1]))
 trimcol=r.choice(trim); flat=r.random()<.13 and not old and not focus
 for m,e in loop(ps):
  ux,uy,le=unit(m,e)
  if le<.06:continue
  front=(m,e)==facing
  low=min(zmin-1.35,zbase-.38)
  wall(batch,m,e,low,zbase-low,trimcol,2 if old else 0)
  rep=max(1,round(le/(8 if along or old else 11)))
  if focus:rep=max(1,round(le/10))
  for j in range(rep):
   v0=mixv(m,e,j/rep);v1=mixv(m,e,(j+1)/rep)
   for k in range(n):
    h=fh*k+zbase;ww=le/rep
    texid=facade if ww>3.7 else 0
    color=col
    if old and k==0 and front:texid=8 if r.random()<.55 else 9
    if not old and front and k==0 and j==rep//2 and ww>4:texid=59
    if kind=='school' and ww>3.9:texid=5
    if retail and not k and (front or along) and ww>3.85:
     texid=r.randrange(16,32);color='ffffff'
     if along:
      b0=offset(v0,uy,-ux,.92);b1=offset(v1,uy,-ux,.92)
      det.face([(*b0,h+fh*.76),(*b1,h+fh*.76),(*v1,h+fh*.88),(*v0,h+fh*.88)],r.choice(['b94428','c99447','f4e1bb','2f6051']))
      wall(det,b0,b1,h+fh*.76-.13,.14,'e9deca')
    if i==1299803848:texid=13 if front and not k and j==rep//2 else (12 if ww>3.4 else 0)
    if i==1113245502:texid=14 if k or not front else 15
    if i==1248732921:texid=5 if k else 14
    if i==1299803848 and not texid:color='f5ddae'
    wall(batch,v0,v1,h,fh,color,texid)
  if along or old or focus or urban and r.random()<.44:
   c=offset(m,uy,-ux,.31);d=offset(e,uy,-ux,.31)
   wall(det,c,d,zroof-.18,.21,'704c38' if old else trimcol)
   det.face([(*c,zroof+.03),(*d,zroof+.03),(*e,zroof+.03),(*m,zroof+.03)],'907668')
  if front and focus:
   mid=mixv(m,e,.5)
   sign(det,*offset(mid,uy,-ux,.24),zbase+fh-.31,ux,uy,min(10.5,le*.93),1.05,keynames[i])
   for side in [-1,1]:
    flag=offset(offset(mid,ux,uy,side*min(7.2,le*.38)),uy,-ux,.21)
    sign(det,*flag,zbase+fh+1,ux,uy,1.9,1.27,61)
  if front and (old or along) and le>6 and n>=2 and not focus and r.random()<.59:
   u=mixv(m,e,.26);v=mixv(m,e,.74)
   u=offset(u,uy,-ux,.54 if old else .67);v=offset(v,uy,-ux,.54 if old else .67)
   beam(det,u,v,zbase+fh+.18,fh-.37 if old else 1.03,.56 if old else .71,'ece5d1' if not old else 'fffbeb',3 if old else 0)
   beam(det,u,v,zbase+fh+.09,.14,.75,'684734' if old else 'b6a995')
 if flat:
  for tri in sh.get_parts(sh.constrained_delaunay_triangles(p)):pad(batch,edges(tri),zroof,'bcaa94')
 else:roof(batch,ps,zroof,p,r.choice(roofcol))
 if (urban or along) and area>70 and r.random()<.43:
  rect3(det,x+.54,y-.64,zroof,.56,.62,2.45,'a98672')
  rect3(det,x+.54,y-.64,zroof+2.45,.76,.74,.16,'b8ab95')
 if (urban or along) and area>110 and r.random()<.3:
  rect3(det,x-1.05,y+1.03,zroof+1.52,1.82,1.25,.25,'345366')
  rect3(det,x-1.05,y+1.67,zroof+1.78,1.86,.5,.51,'ebddbc')
b.done();det.done();a.done()
(out/'buildings.json').write_text(json.dumps(res,separators=(',',':')))
print('FOOTPRINTS',dict(cnt))
