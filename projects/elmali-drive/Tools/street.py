from forms import *
for key in ('Sokak','Agac','Isaret','Meydan'):parts(key)
trees=Batch('Agac');props=Batch('Sokak');boards=Batch('Isaret');plaza=Batch('Meydan')
r=random.Random(233)
footprints={i:Polygon(ps)for i,ps in json.loads((out/'buildings.json').read_text())}
bid=sh.STRtree(list(footprints.values()))
def safe(x,y,gap=.55):
 p=Point(x,y)
 return not sh.contains_xy(asphalt,x,y) and not sh.contains_xy(tracks,x,y) and len(bid.query(p,predicate='dwithin',distance=gap))==0
def lamp(x,y,ux,uy,ornate=False):
 z=ht(x,y)
 if not safe(x,y):return
 h=5.65 if ornate else 7.
 tube(props,x,y,z-.3,.19,1,'324045',6,.15)
 tube(props,x,y,z+.55,.106,h-.4,'34444c',6,.07,False)
 if ornate:
  tube(props,x,y,z+4.2,.146,.34,'c49951',6)
  tube(props,x,y,z+h,.17,.4,'c7b97d',6,.05)
 for k in ([1,-1] if ornate else [1]):
  px=x+ux*k*1.13;py=y+uy*k*1.13
  beam(props,(x,y),(px,py),z+h-.24,.09,.09,'27373c')
  if ornate:
   tube(props,px,py,z+h-.32,.21,.5,'fff4b3',6,.3)
   tube(props,px,py,z+h+.18,.37,.34,'344c50',6,.03)
  else:beam(props,(px-ux*.36,py-uy*.36),(px+ux*.36,py+uy*.36),z+h-.38,.17,.31,'f2e7cf')
def tree(x,y,h,slim=False,focus=False):
 z=ht(x,y)
 tube(trees,x,y,z-.64,h*.024,h*.55+.64,'705039',6 if focus else 4,h*.013,False)
 if slim:
  for j in range(2 if focus else 1):
   tube(trees,x,y,z+h*(.15+j*.28),h*(.161-j*.034),h*(.84-j*.27),r.choice(['3c6641','44683b','385842','567243']),7,0)
  return
 c=r.choice([('506726','68853e','92a747'),('435d32','66823e','829b48'),('536933','799848','a0ae54'),('46642d','597637','79993a'),('607032','7b8c3a','aaad53')])
 for layer in range(4 if focus else 1):
  a0=r.random()*2*pi
  xx=x+(.17*h*cos(a0) if layer else 0);yy=y+(.17*h*sin(a0) if layer else 0)
  rad=h*(.27 if not layer else .19)
  hz=z+h*(.68 if not layer else r.uniform(.51,.78))
  nn=8 if focus else 5
  ps=[(xx+rad*cos(a0+j*2*pi/nn)*r.uniform(.74,1.24),yy+rad*sin(a0+j*2*pi/nn)*r.uniform(.76,1.21),hz+r.uniform(-.36,.11)*rad)for j in range(nn)]
  top=[(xx+(a-xx)*.76,yy+(b-yy)*.76,hz+rad*r.uniform(.42,.82))for a,b,_ in ps]
  for j in range(nn):
   k=(j+1)%nn
   trees.face([ps[k],ps[j],(xx,yy,hz-rad*1.17)],c[0])
   trees.face([ps[j],ps[k],top[k],top[j]],c[1])
   trees.face([top[j],top[k],(xx,yy,hz+rad*1.16)],c[2])
def seat(x,y,ux,uy):
 z=ht(x,y)
 a=(x-ux*.93,y-uy*.93);b=(x+ux*.93,y+uy*.93)
 for off in [-.71,.71]:rect3(props,x+off*ux,y+off*uy,z-.18,.1,.19,.61,'384243')
 beam(props,a,b,z+.4,.09,.45,'ad6338')
 beam(props,a,b,z+.58,.34,.06,'ad663d')
def street_sign(x,y,dx,dy,ti,w=2.45,h=.59,alt=2.6):
 sign(boards,x,y,ht(x,y)+alt,-dy,dx,w,h,ti,True)
def roadloc(l,pos,off):
 p=l.interpolate(pos);q=l.interpolate(pos+.65)
 dx,dy,_=unit((p.x,p.y),(q.x,q.y))
 return p.x+dy*off,p.y-dx*off,dx,dy
def planter(x,y,rad):
 z=ht(x,y)
 tube(props,x,y,z-.18,rad,.53,'af9072',8,rad*1.08)
 tube(props,x,y,z+.35,rad*.92,.04,'574d38',8)
for i,t,l,w in roads:
 if l.length<25: continue
 if i==119195637:
  central=l
  for j,pos in enumerate(np.arange(10,l.length-2,13)):
   x,y,dx,dy=roadloc(l,pos,w+.99)
   if j%2==0:lamp(x,y,-dy,dx,True)
   elif safe(x,y,1.15):
    tree(x,y,r.uniform(5.3,8.35),j%9==1,True)
    planter(x,y,.58)
   if j%3==1:
    x,y,dx,dy=roadloc(l,pos,-w-.79)
    if safe(x,y,1.22):tree(x,y,r.uniform(4.8,6.6),False,True)
   if j%4==1:
    x,y,dx,dy=roadloc(l,pos+6,w+.81)
    if safe(x,y,1.6):seat(x,y,dx,dy)
  for pos,ti,ww,hh in [(37,32,3.12,1.24),(126,34,3.8,.86),(181,33,3.15,.81),(336,51,2.6,.84),(472,35,3.92,.97),(615,36,3.94,.92),(809,34,3.26,.76),(928,50,2.9,.72),(1124,32,3.6,1.26),(1318,39,3.1,.67)]:
   x,y,dx,dy=roadloc(l,pos,w+1.55)
   if safe(x,y):street_sign(x,y,dx,dy,ti,ww,hh)
 elif t['highway'] in ['trunk','tertiary','secondary'] and l.length>54:
  for j,pos in enumerate(np.arange(14,l.length-4,40 if t['highway']=='trunk' else 29)):
   x,y,dx,dy=roadloc(l,pos,w+1)
   if abs(x)<2200 and abs(y)<2000:lamp(x,y,-dy,dx)
   if j%9==1 and safe(x+dx*4,y+dy*4):
    ti={55389581:38,703780408:42,119195613:42,119195621:40,1116450626:40,127552348:46,203374054:45,1434593375:44,703783386:41,703783389:42}.get(i,60)
    street_sign(x+dx*4,y+dy*4,dx,dy,ti,.86 if ti==60 else 3.32,.86)
   for ds in (9,20):
    x1=x+dx*ds+dy*1.75;y1=y+dy*ds-dx*1.75
    if not sh.dwithin(asphalt,Point(x1,y1),1.65) and safe(x1,y1,2):
     tree(x1,y1,r.uniform(5.5,10.8),j%3==2)
 elif l.length>66 and abs(l.centroid.x)<1400 and abs(l.centroid.y)<1450:
  for j,pos in enumerate(np.arange(20,l.length-6,62)):
   x,y,dx,dy=roadloc(l,pos,(w+2.5)*r.choice([-1,1]))
   if safe(x,y,2.2) and not sh.dwithin(asphalt,Point(x,y),1):tree(x,y,r.uniform(5.,9.),j%4==1)
# East side of the avenue, small garden beside the former government building.
for i in range(95):
 x,y,dx,dy=roadloc(central,r.uniform(76,244),r.uniform(5.9,34))
 if safe(x,y,2.1) and r.random()<.45:tree(x,y,r.uniform(4.65,10.5),i%3==2,True)
for k in range(26):
 x,y,dx,dy=roadloc(central,94+k*3.1,5.7)
 if safe(x,y,.4):beam(props,(x,y),(x+dx*2.88,y+dy*2.88),ht(x,y)-.2,.79,.31,'dbceb4',2)
# Orchard rows on the plain, scattered cypresses at the edges of the town
for k in range(450):
 x=r.uniform(-1610,1770);y=r.uniform(-1660,1140)
 if not sh.dwithin(asphalt,Point(x,y),2.8) and safe(x,y,2.6):tree(x,y,r.uniform(5,12),r.random()<.55)
for cx,cy in [(-980,-1460),(-685,-1560),(535,-1870),(-1400,-1320),(1470,-1035),(795,-1190),(-590,-2035),(-242,-2710)]:
 for i in range(9):
  for j in range(9):
   x=cx+i*9.3+2*j;y=cy+j*9.3-2*i
   if safe(x,y,2.0) and not sh.dwithin(asphalt,Point(x,y),3):tree(x,y,r.uniform(3.6,5.3))
# Civic square paving, main fountain, benches, portico and prayer hall surroundings.
for i in [1302577365,1302578740,1299803817,1302577130]:
 if i not in polys:continue
 p=polys[i].difference(asphalt.buffer(.5))
 for ringp in sh.get_parts(p):
  if ringp.geom_type!='Polygon':continue
  for tri in sh.get_parts(sh.constrained_delaunay_triangles(ringp.segmentize(3.5))):
   pts=edges(tri)
   if len(pts)==3:
    plaza.face([(x,y,ht(x,y)+.064) for x,y in pts],('94a559' if i in (1302578740,1302577130) else 'c1b6a5'))
 if i!=1299803817:
  for j in range(42):
   x=r.uniform(p.bounds[0],p.bounds[2]);y=r.uniform(p.bounds[1],p.bounds[3])
   if sh.contains_xy(p,x,y) and safe(x,y,3) and r.random()<.5:tree(x,y,r.uniform(6.4,9.),True,True)
 else:
  # Covered market pitched canopies
  for k in range(3):
   x=-35+8.5*k;y=52+7*k
   ax,ay=-.625,.781;nx,ny=.781,.625
   def pt(u,v):return (x+ax*u+nx*v,y+ay*u+ny*v)
   z=ht(x,y)
   for s in [-1,1]:
    for j in range(-20,21,8):
     xx,yy=pt(j,s*4.7)
     if safe(xx,yy):tube(props,xx,yy,z-2,.14,8.5,'697273',6)
    plaza.face([(*pt(-22,s*5),z+6.1),(*pt(22,s*5),z+6.1),(*pt(22,0),z+7.9),(*pt(-22,0),z+7.9)],'b9b5a9')
  sign(boards,-14,43,ht(-14,43)+4.1,-.632,.775,9.2,1.13,47,True)
# Individually placed first-floor cafe and a double-sided hanging blade sign.
ps=edges(footprints[-3753]);m,e=ps[1:3]
ux,uy,le=unit(m,e)
def cp(s,q):return (m[0]+ux*s+uy*q,m[1]+uy*s-ux*q)
z=ht(*cp(6,0))
beam(boards,cp(.26,.9),cp(12.2,.9),z+3.24,.21,1.05,'754434')
for k in range(5):
 beam(boards,cp(.35+2.36*k,.34),cp(2.66+2.36*k,.34),z+3.46,2.33,.41,'ffe5cd',14)
for k in range(16):
 beam(boards,cp(.27+.74*k,1.05),cp(1.01+.74*k,1.05),z+5.52,.21,1.2,'962923' if k%2==0 else 'f2dbb4')
sign(boards,*cp(6.2,1.1),z+5.77,ux,uy,12.18,1.56,55)
for s in (.46,11.85):
 tube(boards,*cp(s,1.),z+3.25,.082,2.46,'644534',6)
for q in [1.68]:
 sign(boards,*cp(.7,q),z+4.08,-uy,ux,3.12,1.37,55)
 sign(boards,*cp(.89,q),z+4.08,uy,-ux,3.12,1.37,55)
for js in range(5):
 xx,yy=cp(.8+js*2.47,1.41)
 if safe(xx,yy):planter(xx,yy,.44);tree(xx,yy,1.64,True)
# Modelled entrance to the museum
for i in range(5):
 x,y,dx,dy=roadloc(central,225+i*3.55,7.8)
 if safe(x,y):tube(props,x,y,ht(x,y)-.22,.31,1.2,'e2d6bf',10,.26)
for batch in [boards,trees,props,plaza]:batch.done()
