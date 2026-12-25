from geo import *
g=getland()
l=next(l for id_,_,l,w in roads if id_==119195637)
def place(d):
 p=l.interpolate(d)
 x,y=p.coords[0];a,b=l.interpolate(d+1).coords[0]
 angle=atan2(b-y,a-x)
 x+=sin(angle)*.58;y-=cos(angle)*.58
 print(d,x,y,g(x,y),math.degrees(angle),sh.contains_xy(asphalt,x,y))
 return [x,y,float(g(x,y)),math.degrees(angle)]
sp=place(float(sys.argv[1]) if len(sys.argv)>1 else 105)
(out/'spawn.json').write_text(json.dumps(sp))
for d in [43,150,210,350,480,540,586,656]:place(d)
