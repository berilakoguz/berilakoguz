"""Texture coordinates used by the Elmalı meshes. No external photographs."""
from PIL import Image,ImageDraw,ImageFont
import numpy as np
from pathlib import Path
from random import Random
from scipy.ndimage import gaussian_filter
out=Path(__file__).resolve().parents[1]/'SourceData'
rng=np.random.default_rng(7007); r=Random(7007)
b=Image.new('RGB',(4096,4096),'white')
def rect(x,y,w,h,c):d.rectangle([x,y,x+w,y+h],fill=c)
def line(x1,y1,x2,y2,c,w=2):d.line((x1,y1,x2,y2),fill=c,width=w)
def label(s,x,y,w,h,c='white',font='arialbd.ttf'):
 f=ImageFont.truetype('C:/Windows/Fonts/'+font,100)
 box=f.getbbox(s);size=max(8,int(100*min(w/max(1,box[2]-box[0]),h/max(1,box[3]-box[1]))))
 f=ImageFont.truetype('C:/Windows/Fonts/'+font,size)
 d.text((x,y),s,font=f,anchor='mm',fill=c)
def glass(x,y,w,h,border='#716555',split=3):
 rect(x+3,y+4,w+5,h+7,'#958575')
 rect(x,y,w,h,border)
 for a in range(6):
  v=a/6
  rect(x+4,y+5+int(v*(h-8)),w-8,int((h-8)/6)+1,(int(83-48*v),int(110-58*v),int(120-57*v)))
 for a in range(1,split):
  xx=x+int(a*w/split);rect(xx-1,y+5,3,h-10,border)
 line(x+4,y+.32*h,x+w-4,y+.32*h,border,4)
 rect(x-2,y+h,w+5,6,'#f5edda')
def stone(c1,c2,step=46):
 rect(0,0,512,512,c1)
 for y in range(0,512,step):
  x=-step if (y//step)%2 else 0
  while x<512:
   w=step*2
   rect(x+1,y+1,w-3,step-3,r.choice(c2));x+=w
def noise(im,amp):
 a=np.array(im,dtype=np.float32); n=rng.normal(0,amp,(a.shape[0],a.shape[1]))
 return Image.fromarray(np.clip(a+(n+5*gaussian_filter(n,3))[:,:,None],0,255).astype(np.uint8))
shops=['FIRIN','ECZANE','MANAV','KİTAPEVİ','YAYLA KAFE','KASAP','TERZİ','LOKANTA','ÇAY EVİ','PASTANE','ÇİÇEKÇİ','BAKKAL','KAHVE','KIRTASİYE','BERBER','TATLI EVİ']
boards=['ELMALI','ELMALI MÜZESİ','HÜKÜMET CADDESİ','ÖMER PAŞA CAMİİ','ELMALI BELEDİYESİ','DEVLET HASTANESİ','D 635','BELEDİYE PARKI','FİNİKE','KORKUTELİ','MERKEZ','HAL VE DEMİRCİLER CD.','İSMAİL TURAN BALABAN CD.','HASAN SUBAŞI CD.','ÜNAL ÖZGÖDEK CD.','KAPALI HALK PAZARI','OTOGAR','ADLİYE CADDESİ','MÜZE','ÇARŞI','YENİ MAHALLE','HASTANE CADDESİ','STADYUM','ELMALI  •  ANTALYA']
for i in range(64):
 a=Image.new('RGB',(512,512),'#fbf9f4');d=ImageDraw.Draw(a)
 if i==1:
  for y in range(0,512,32):
   for x in range(0,512,16):
    c=r.choice(['#bf6541','#ad4e31','#c2623d','#c16b4d','#b35a39','#ce7247'])
    rect(x,y,16,32,c);rect(x,y,3,32,'#843c2a');rect(x+5,y,3,30,'#d9855a');rect(x,y,16,2,'#853823')
 elif i==2:stone('#b6ac9b',['#dfd7c2','#e6ddca','#dad0bd','#e1d6c0'],32)
 elif i in [3,4,8,9]:
  col=['#f8edd7','#eab776','#ece3ca','#fff6de'][[3,4,8,9].index(i)]
  rect(0,0,512,512,col)
  for x in (0,156,350,504):rect(x,0,8,512,'#694734')
  for y in (0,46,472,499):rect(0,y,512,12,'#68432b')
  for x in [36,189,274,388]:
   if i in [8,9] and x in [189,274]:continue
   glass(x,98,73,286,'#543624',2);rect(x-4,84,81,18,'#7e5131');rect(x-3,378,79,11,'#71442c')
  if i in [8,9]:
   rect(176,78,158,430,'#67412c')
   for x in (184,257):
    for y in (90,224,358):
     rect(x,y,67,126,'#497462' if i==9 else '#995431');rect(x+5,y+7,57,111,'#325443' if i==9 else '#78432b')
   rect(244,299,5,32,'#d6b56e')
 elif i in [5,6,7,14,15,56,57,58,59]:
  rect(0,0,512,512,'#faf4ea');rect(0,5,512,17,'#d8cbbb')
  if i in [14,15]:rect(0,38,512,340,'#c3d7df' if i==14 else '#b47761')
  if i==57:rect(0,0,158,512,'#c69973')
  if i==58:rect(0,0,512,512,'#ecbd9b')
  for x in (28,198,365):
   glass(x,92,116,252,'#ece8dc' if i not in [14,15] else '#213e50',3)
  if i in (6,7,56,57,58):
   x=0 if i in (6,56,57) else 300
   if i==56:x=154
   rect(x,305,213,136,'#b0b2a6');rect(x+6,314,201,110,'#889e9e')
   for a1 in range(0,214,24):rect(x+a1,298,3,150,'#495459')
   rect(x,300,213,7,'#444349');rect(x,436,213,27,'#f8f5e9');rect(x,463,213,17,'#aaa79c')
  if i==59:
   rect(198,186,116,326,'#28404a');rect(251,187,5,325,'#d9d8d5');rect(203,194,103,10,'#8eadaf')
 elif i in [10,11,12,13]:
  if i<12:stone('#bab1a0',['#dfd6bf','#efe4cc','#f3e8d2','#e9dfca'],32)
  else:
   rect(0,0,512,512,'#f7e1ae');rect(0,0,512,40,'#fffff6');rect(0,470,512,42,'#fdfbf2')
  for x in [36,202,368]:
   if i==13 and x==202:
    rect(168,54,172,459,'#f5f2e7');rect(188,88,132,424,'#543728');rect(250,88,6,424,'#a5805e');continue
   col='#d6c4a6' if i<12 else '#fffff2'
   rect(x-9,147,124,267,col);d.ellipse((x-9,44,x+115,242),fill=col)
   d.ellipse((x,65,x+106,248),fill='#324049')
   rect(x,156,106,245,'#35454c')
   for k in (28,53,78):rect(x+k,93,3,309,'#baab96' if i<12 else '#e4ddd0')
   for k in (156,235,317):rect(x,k,106,5,'#bbad9c')
   rect(x-12,401,130,15,col)
 elif 16<=i<32:
  bg=['#94392b','#c5242b','#406645','#2a4862','#165957','#722d28','#293c49','#bc563e'][i%8]
  if i==17:bg='#fcfbf1'
  rect(0,0,512,512,'#eddfcb');rect(3,14,506,98,bg)
  label(shops[i-16],256,59,465,54,'#d00b13' if i==17 else '#fff4d8')
  rect(6,128,500,384,'#283638')
  for x in range(8,512,18):rect(x,134,10,310,r.choice(['#324853','#37434a','#344956','#2e3d44']))
  for x in (12,172,346):
   for y in (285,352,417):
    for l in range(9):
     h=r.randint(9,27);rect(x+16*l,y-h,13,h,r.choice(['#b37343','#b0aba0','#7d8566','#b19765','#b98255']))
    rect(x,y,154,6,'#b19977')
  rect(208,173,96,338,'#192f35')
  for x in (6,104,202,304,407,502):rect(x,129,6,382,'#cdc7bb')
  for x in range(0,512,32):rect(x,113,32,45,bg if x%64 else '#f1dfbd')
  rect(0,159,512,13,'#242c34');rect(7,479,191,34,bg);rect(310,479,194,34,bg)
 elif i==55:
  rect(0,0,512,512,'#761c1c')
  rect(3,13,506,486,'#a32620')
  d.rounded_rectangle((7,20,505,489),14,outline='#fcd68e',width=6)
  label('HANIMELİ',256,175,471,195,'#fff4da')
  label('P İ Z Z A',256,369,333,129,'#ffe1a0')
  for xx in [45,470]:d.ellipse((xx-10,348,xx+10,395),fill='#ffdb88')
 elif 32<=i<55:
  fg='#f7f6ec';bg='#285784'
  if i in (33,35,50,51):bg='#84442c'
  if i in (34,43,44,45,46,49,53):bg='#a6362e'
  if i in (36,37,39,47,48,54,55):bg='#124853'
  rect(0,0,512,512,bg);d.rounded_rectangle((6,15,506,497),14,outline='#f3f3e5',width=7)
  label(boards[i-32],256,240,466,275,fg)
  if i in (32,38,40,41,42,50,51):
   line(186,399,326,399,fg,12);line(297,356,326,399,fg,12);line(297,442,326,399,fg,12)
 elif i==60:
  d.ellipse((4,4,508,508),fill='white',outline='#bf3028',width=54);label('50',256,239,330,215,'#212634')
 elif i==61:
  rect(0,0,512,512,'#ce231c')
  d.ellipse((114,118,333,394),fill='white');d.ellipse((151,144,339,367),fill='#ce231c')
  from math import cos,sin,pi
  d.polygon([(333+(65 if k%2==0 else 26)*cos(pi+k*pi/5),256+(84 if k%2==0 else 34)*sin(pi+k*pi/5))for k in range(10)],fill='white')
 elif i==62:
  rect(0,0,512,512,'#133f58');label('P',256,235,340,336)
 elif i==63:
  rect(0,0,512,512,'#f5f1e6')
  for k in range(4):d.polygon([(k*128,512),(k*128+60,512),(k*128+125,0),(k*128+65,0)],fill='#c74128')
 if i!=0:a=noise(a,3.3 if i<32 else 1.1)
 b.paste(a,((i%8)*512,(i//8)*512))
b.save(out/'T_Elmali.png',compress_level=2)
n=rng.standard_normal((1024,1024))
f=222+15*n+52*gaussian_filter(n,2,mode='wrap')+180*gaussian_filter(n,15,mode='wrap')+900*gaussian_filter(n,80,mode='wrap')
for i in range(65):
 x=r.randrange(0,1024);y=r.randrange(0,1024)
 f[y:y+2,x:x+r.randint(2,17)]-=r.uniform(9,33)
Image.fromarray(np.clip(f,0,255).astype('uint8')).convert('RGB').save(out/'T_Doku.png')
print('atlas OK')
