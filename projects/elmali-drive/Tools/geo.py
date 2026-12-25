"""Metric Elmalı map. Coordinates are east, north, up until the UE buffer is written."""
import json,os,math,sys,struct,random,collections,functools
from pathlib import Path
import numpy as np
from math import sin,cos,pi,hypot,atan2,ceil,floor,sqrt
import shapely as sh
from shapely.geometry import Point,LineString,Polygon,box
from scipy.ndimage import gaussian_filter,map_coordinates
from scipy.spatial import Delaunay,cKDTree
from scipy.interpolate import LinearNDInterpolator
base=Path(__file__).resolve().parents[1]
data=base/'SourceData'
out=base/'Intermediate'/'Area'
out.mkdir(parents=True,exist_ok=True)
random.seed(730)
ways=json.loads((data/'osm.json').read_text('utf-8'))
extent=(-2970,-3440,3750,2440)
bounds=box(*extent)
widths={'tertiary':8.4,'trunk':8.0,'trunk_link':6.3,'residential':6.2,'unclassified':6.5,'secondary':7.45,'living_street':5.4,'service':4.65,'track':4.1}
roads=[];polys={}
for id_,t,pts in ways:
 if t.get('highway')in widths:
  cat=t['highway'];width=widths[cat]
  if cat=='tertiary' and t.get('oneway')=='yes':width=6.9
  if id_==119195637:width=6.45
  if cat=='residential' and pts[0][1]>360:width=5.25
  if cat=='secondary' and t.get('oneway')!='yes':width=9.1
  for l in sh.get_parts(LineString(pts).intersection(bounds)):
   if l.geom_type=='LineString' and l.length>2:
    roads.append((id_,t,l,width*.5))
 if len(pts)>=4 and pts[0]==pts[-1]:
  p=Polygon(pts).buffer(0)
  if p.geom_type=='Polygon' and p.area>3:polys[id_]=p
allLines=[l for _,_,l,w in roads];ridx=sh.STRtree(allLines)
allWidths=np.array([w for _,_,l,w in roads])
major=[l for id_,t,l,w in roads if t['highway'] in ('tertiary','trunk','secondary')]
main=sh.STRtree(major)
def mask(segments,extra):
 a=[l.buffer(w+extra,quad_segs=3,join_style='round') for id_,t,l,w in segments]
 return sh.unary_union(a,grid_size=.02).simplify(.055).buffer(0)
paved=[r for r in roads if r[1]['highway']!='track']
cityroads=[r for r in paved if r[1]['highway'] not in ('trunk','service','unclassified','trunk_link')]
asphalt=mask(paved,0)
tracks=mask([r for r in roads if r[1]['highway']=='track'],0)
walk=mask(cityroads,1.65)
for p in [asphalt,tracks,walk]:sh.prepare(p)
@functools.lru_cache(128)
def rgb(s):
 a=bytes.fromhex(s)
 return tuple((x/255.)**2.2 for x in a)
def savebuf(name,verts,uvs,colors,faces,normals=None):
 v=np.asarray(verts,dtype='f4');f=np.asarray(faces,dtype='i4')
 uv=np.asarray(uvs,'f4')
 if normals is None:
  vec=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]])
  normals=np.zeros_like(v)
  for j in range(3):np.add.at(normals,f[:,j],vec)
  normals/=np.maximum(np.linalg.norm(normals,axis=1)[:,None],1e-7)
 zero=np.round(v.mean(0)/10)*10
 loc=(zero*[100,-100,100]).tolist()
 pos=(v-zero)*[100,-100,100]
 normals=normals*[1,-1,1]
 cs=np.array(colors,'f4')
 assert np.isfinite(v).all() and (f>=0).all() and (f<len(v)).all()
 with open(out/(name+'.bin'),'wb') as b:
  b.write(struct.pack('<ii3f',len(v),len(f),*loc))
  for mat in (pos,normals,uv,np.column_stack((cs,np.ones(len(cs))))):
   b.write(np.asarray(mat,dtype='<f4').tobytes())
  b.write(f.astype('<i4').tobytes())
def getht(xy,sig=2.25):
 z=gaussian_filter(np.load(data/'n36e029.npy').astype(float),sig)
 lat=(.262-xy[:,1]/110980)*3600-480;lon=(.918+xy[:,0]/89300)*3600-2780
 return map_coordinates(z,[lat,lon],order=3,mode='nearest')-1090
def getland():
 pts=np.load(out/'grid.npy')
 tri=Delaunay(pts[:,:2])
 return LinearNDInterpolator(tri,pts[:,2])
def xy_inside(poly,xy):return sh.contains_xy(poly,xy[:,0],xy[:,1])
def parts(name):
 for p in out.glob(name+'*.bin'):p.unlink()
def tile(x,y,size=750):
 return '%02d_%02d'%(floor((x+size*.5)/size)+20,floor((y+size*.5)/size)+20)
# One vertex corresponds to a face corner. Splits keep UV and hard normals intact.
@functools.lru_cache(128)
def tex(i):
 u=(i%8)/8;v=(i//8)/8;q=.0018
 return ((u+q,v+.125-q),(u+.125-q,v+.125-q),(u+.125-q,v+q),(u+q,v+q))
class Batch:
 def __init__(self,n):self.n=n;self.a={};self.count=collections.Counter();self.total=0
 def face(self,points,col='ffffff',ti=0,uv=None):
  x,y,_=points[0];k=tile(x,y)
  if k not in self.a:self.a[k]=([],[],[],[])
  v,t,c,f=self.a[k];j=len(v)
  v.extend(points);c.extend([rgb(col)]*len(points));t.extend(uv if uv is not None else tex(ti)[:len(points)])
  f.append((j,j+1,j+2))
  if len(points)==4:f.append((j,j+2,j+3))
  if len(v)>87000:self.chunk(k)
 def chunk(self,k):
  v,t,c,f=self.a.pop(k)
  if not v:return
  savebuf(self.n+'_'+k+'_%02d'%self.count[k],v,t,c,f)
  self.count[k]+=1;self.total+=len(f)
 def done(self):
  for k in list(self.a):self.chunk(k)
  print(self.n,self.total,sum(self.count.values()),flush=True)
