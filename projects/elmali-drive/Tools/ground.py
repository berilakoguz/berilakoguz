from geo import *
parts('Zemin');parts('Serit')
print(len(roads),'segments',sum(l.length for _,_,l,w in roads)/1e3,'km')
def grid(x1,y1,x2,y2,s,skip=None):
 x,y=np.meshgrid(np.arange(x1,x2+1,s),np.arange(y1,y2+1,s));a=np.c_[x.ravel(),y.ravel()]
 if skip is not None:a=a[~xy_inside(skip,a)]
 return a
def boundary(p,s):
 return sh.get_coordinates(sh.segmentize(p.boundary,s))
a=np.vstack([boundary(asphalt,4.3),boundary(tracks,6),boundary(walk,4.3)])
center=np.concatenate([sh.get_coordinates(sh.segmentize(l,6)) for _,_,l,_ in roads])
q=grid(-3350,-3750,4150,2750,26)
q=q[cKDTree(a).query(q)[0]>4]
far=grid(-10700,-9300,7030,12000,115,box(-3310,-3710,4100,2650))
a=np.vstack([a,center,q,far])
# eliminate tiny triangles at the intersections
a=np.unique(np.round(a/.08)*.08,axis=0)
pairs=cKDTree(a).query_pairs(.23,output_type='ndarray')
a=np.delete(a,np.unique(pairs[:,1]),axis=0)
print('terrain vertices',len(a))
z=getht(a)
z=z+(getht(a,.82)-z)*np.clip((np.maximum(abs(a[:,0]-500),abs(a[:,1]+500))-3100)/1000,0,1)
pts=np.column_stack((a,z))
np.save(out/'grid.npy',pts)
d=Delaunay(a)
f=d.simplices
m=pts[f].mean(1)
ar=xy_inside(asphalt,m);wa=xy_inside(walk,m);tr=xy_inside(tracks,m)
print('road tris',sum(ar),'walk',sum(wa))
ids=np.where(ar,0,np.where(wa,1,np.where(tr,2,3)))
cl=np.array([rgb(s) for s in ('606269','c1b9aa','a59171','989258','87925b','97985c','9f9a6c','7b8c54','a49a67','ac9d72','83935d','73824d','8b895c','768153','879162','867e60','77744d','6a7848','5d704b','74815b','87855e','8d8964','97936d','797656')])
urban=(np.abs(m[:,0]+100)<970)&(m[:,1]>-1450)&(m[:,1]<1130)
c=np.select([ids==0,ids==1,ids==2], [0,1,2],default=3+((np.floor((m[:,0]+m[:,1]*.23)/145)+7*np.floor((m[:,1]-.17*m[:,0])/126)).astype(int)%8))
c[(ids==3)&urban]=6
c[(ids==3)&(m[:,2]>48)]=13
colors=cl[c].copy()
vecs=np.cross(pts[f[:,1]]-pts[f[:,0]],pts[f[:,2]]-pts[f[:,0]])
fn=vecs/np.maximum(np.linalg.norm(vecs,axis=1)[:,None],1.e-8)
norms=np.zeros_like(pts)
for i in range(3):np.add.at(norms,f[:,i],vecs)
norms/=np.maximum(np.linalg.norm(norms,axis=1)[:,None],1.e-8)
mountain=np.clip((z-27)/210,0,1)[:,None]
stone=np.clip((.96-norms[:,2])*6,0,1)[:,None]
s=(.6+.22*np.sin(a[:,0]/215)*np.sin(a[:,1]/318)+.15*np.sin(a[:,1]/45+a[:,0]/52))[:,None]
hill=(1-stone)*(np.array(rgb('667449'))*s+np.array(rgb('95945d'))*(1-s))+stone*np.array(rgb('b5a58e'))
ct=np.floor((m[:,:2]+475)/950).astype(int)
ct[np.max(abs(m[:,:2]-[350,-500]),axis=1)>4200]=[-15,-15]
for k in np.unique(ct,axis=0):
 ii=np.where((ct==k).all(1))[0]
 if len(ii)<1:continue
 nn=f[ii].ravel(); cc=np.repeat(c[ii],3);jj=np.c_[nn,cc]
 uni,inv=np.unique(jj,axis=0,return_inverse=True)
 sel=uni[:,0];kind=uni[:,1];col=cl[kind].copy();h=kind>=3
 col[h]=col[h]*(1-mountain[sel[h]])+hill[sel[h]]*mountain[sel[h]]
 uv=(a[sel]-k*950)/np.where(kind[:,None]==0,5.,np.where(kind[:,None]==1,2.5,29.))
 savebuf('Zemin_%02d_%02d'%(k[0]+20,k[1]+20),pts[sel],uv,col,inv.reshape(-1,3),norms[sel])
# Lane marking strips and crossing bars laid on actual triangulated road surface
g=LinearNDInterpolator(d,z)
paint=Batch('Serit')
quads=[]
def bar(x,y,ux,uy,length,width):
 dx=ux*length*.5;dy=uy*length*.5;rx=uy*width*.5;ry=-ux*width*.5
 quads.append([(x-dx+rx,y-dy+ry),(x+dx+rx,y+dy+ry),(x+dx-rx,y+dy-ry),(x-dx-rx,y-dy-ry)])
for id_,t,l,w in roads:
 if t['highway'] not in ('secondary','trunk','tertiary')or l.length<22:continue
 step=8.5 if t['highway']=='trunk' else 6.8
 for i in np.arange(4,l.length-3,step):
  center=l.interpolate(i);x,y=center.coords[0]
  p=l.interpolate(i-1.5);a1=l.interpolate(i+1.5)
  dx,dy=a1.x-p.x,a1.y-p.y;le=hypot(dx,dy)
  if le<.5:continue
  dx/=le;dy/=le
  if len(ridx.query(center,predicate='dwithin',distance=4.6))>1:continue
  bar(x,y,dx,dy,2.45 if id_!=119195637 else 1.95,.13)
  if t['highway'] in ('trunk','secondary') or id_==119195637:
   for off in (w-.32,-w+.32):
    for j in (-1,0,1):
     t0=j*step/3
     xx=x+off*dy+t0*dx;yy=y-off*dx+t0*dy
     if sh.contains_xy(asphalt,xx,yy):bar(xx,yy,dx,dy,step/3+.022,.105)
 if id_ in (119195637,55389581,703780408,1434593375,203374054,127552348):
  for i in np.arange(48,l.length-12,149):
   x,y=l.interpolate(i).coords[0];rx,ry=l.interpolate(i+1).coords[0]
   ux=rx-x;uy=ry-y
   for off in np.arange(-w+.55,w-.35,.86):bar(x+off*uy,y-off*ux,ux,uy,2.65,.39)
coords=np.asarray(quads).reshape(-1,2)
surface=np.c_[coords,g(coords)+.025].reshape(-1,4,3)
for q in surface:paint.face(q,'eeeadd')
paint.done()
print('surface',len(f),'spawn',g(-44.,141.))
