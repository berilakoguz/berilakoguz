from geo import *
# Sampling cache decouples small props from distant terrain triangles.
hm=gaussian_filter(np.load(data/'n36e029.npy').astype(float),2.25)-1090
@functools.lru_cache(320000)
def ht(x,y):
 b=(.262-y/110980)*3600-480;a=(.918+x/89300)*3600-2780
 j=int(b);i=int(a);fx=a-i;fy=b-j
 return ((hm[j,i]*(1-fx)+hm[j,i+1]*fx)*(1-fy)+(hm[j+1,i]*(1-fx)+hm[j+1,i+1]*fx)*fy)
def unit(a,b):
 dx=b[0]-a[0];dy=b[1]-a[1];le=max(.000001,hypot(dx,dy))
 return dx/le,dy/le,le
def mixv(a,b,k):return (a[0]*(1-k)+b[0]*k,a[1]*(1-k)+b[1]*k)
def offset(a,ax,ay,size):return (a[0]+ax*size,a[1]+ay*size)
def loop(ps):return zip(ps,ps[1:]+ps[:1])
def wall(batch,a,b,z,h,col='ffffff',ti=0):
 if h<=.001:return
 batch.face([(*a,z),(*b,z),(*b,z+h),(*a,z+h)],col,ti)
def pad(batch,ps,z,col,ti=0):
 batch.face([(*p,z) for p in ps],col,ti)
def beam(batch,a,b,z,h,depth,col,ti=0,top=True):
 ux,uy,_=unit(a,b)
 c=offset(b,-uy,ux,depth);e=offset(a,-uy,ux,depth)
 wall(batch,a,b,z,h,col,ti);wall(batch,b,c,z,h,col);wall(batch,c,e,z,h,col);wall(batch,e,a,z,h,col)
 if top:pad(batch,[a,b,c,e],z+h,col)
def rect3(batch,x,y,z,dx,dy,h,col):
 beam(batch,(x-dx*.5,y-dy*.5),(x+dx*.5,y-dy*.5),z,h,dy,col)
def ring(x,y,r,n,a0=0):return [(x+r*cos(2*pi*i/n+a0),y+r*sin(2*pi*i/n+a0)) for i in range(n)]
def tube(batch,x,y,z,r,h,col,n=7,r2=None,cap=True):
 bottom=ring(x,y,r,n);rt=r if r2 is None else r2
 top=ring(x,y,rt,n)
 for i in range(n):
  k=(i+1)%n
  if rt>0:batch.face([(*bottom[i],z),(*bottom[k],z),(*top[k],z+h),(*top[i],z+h)],col)
  else:batch.face([(*bottom[i],z),(*bottom[k],z),(x,y,z+h)],col)
  if cap and rt>0:batch.face([(*top[i],z+h),(*top[k],z+h),(x,y,z+h)],col)
def dome(batch,x,y,z,r,col='8392a0',n=16,steps=5):
 for j in range(steps):
  a=j*pi/2/steps;b=(j+1)*pi/2/steps
  tube(batch,x,y,z+r*sin(a)*.86,r*cos(a),r*(sin(b)-sin(a))*.86,col,n,0 if j==steps-1 else r*cos(b),False)
def spire(batch,x,y,z,s):
 for a,b,h,c,n in [(1.95,1.7,4,'c6ae83',8),(1.7,1.17,2,'e5ceb1',12),(1.17,.97,15,'f0e3c9',12),(.97,1.74,1.9,'cbbc9e',12),(1.74,1.74,.35,'faf0da',12),(1.64,1.64,1,'e4d1ac',12),(.87,.87,6.2,'f3e7ce',12),(.97,1.05,.33,'b09e76',12),(1.1,.12,6.4,'667687',12),(.16,0,1.6,'a99048',6)]:
  tube(batch,x,y,z,a*s,h*s,c,n,b*s);z+=h*s
def sign(batch,x,y,z,ux,uy,w,h,ti,pole=False):
 a=(x-ux*w/2,y-uy*w/2);b=(x+ux*w/2,y+uy*w/2)
 beam(batch,a,b,z,h,.14,'ffffff',ti)
 if pole:
  for d in ((-.32,.32) if w>2.6 else (0,)):
   px=x+ux*w*d-uy*.18;py=y+uy*w*d+ux*.18
   tube(batch,px,py,z-3.6,.054,3.62+h,'595f61',6)
def edges(poly):
 return list(sh.orient_polygons(poly).exterior.coords)[:-1]
def decorate(batch,a,b,z,h,col,ti):
 ux,uy,le=unit(a,b)
 if le<.8:return
 a=offset(a,uy,-ux,.09);b=offset(b,uy,-ux,.09)
 for j in range(max(1,round(le/8.5))):
  n=max(1,round(le/8.5))
  wall(batch,mixv(a,b,j/n),mixv(a,b,(j+1)/n),z,h,col,ti)
def roof(batch,ps,z,poly,c):
 # Hip roofs preserve irregular outlines with a flat cap on concave footprints.
 cx,cy=poly.centroid.coords[0]
 r=poly.area/poly.length
 peak=min(3.65,max(.85,r*.56))
 if len(ps)==4 and poly.area/poly.convex_hull.area>.985:
  if math.dist(ps[0],ps[1])<math.dist(ps[1],ps[2]):ps=ps[1:]+ps[:1]
  a,b,d,e=ps
  u,v,l=unit(a,b)
  ma=mixv(a,e,.5);mb=mixv(b,d,.5)
  r1=mixv(ma,mb,.24);r2=mixv(ma,mb,.76)
  batch.face([(*a,z),(*b,z),(*r2,z+peak),(*r1,z+peak)],c,1)
  batch.face([(*d,z),(*e,z),(*r1,z+peak),(*r2,z+peak)],c,1)
  batch.face([(*b,z),(*d,z),(*r2,z+peak)],c,1)
  batch.face([(*e,z),(*a,z),(*r1,z+peak)],c,1)
 elif poly.convex_hull.area/poly.area<1.095:
  for a,b in loop(ps):batch.face([(*a,z),(*b,z),(cx,cy,z+peak)],c,1)
 else:
  for tri in sh.get_parts(sh.constrained_delaunay_triangles(poly)):
   pad(batch,edges(tri),z,c,1)
