"""Run with UnrealEditor-Cmd.exe Elmali.uproject -run=pythonscript -script=.../level.py -NullRHI -unattended"""
import unreal as u
import os,time,traceback,struct,math,gc
from pathlib import Path
p=Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir()))
bufdir=p/'Intermediate/Area'
ed=u.EditorAssetLibrary
level=u.get_editor_subsystem(u.LevelEditorSubsystem)
actors=u.get_editor_subsystem(u.EditorActorSubsystem)
sub=u.get_editor_subsystem(u.StaticMeshEditorSubsystem)
prefix='/Game/Elmali'
geo=prefix+'/Kent'
name=prefix+'/Merkez'
mats=[ed.load_asset(prefix+'/Doku/M_Elmali'),ed.load_asset(prefix+'/Doku/M_Doku')]
assert all(mats)
report=open(p/'Intermediate/BuildMap.log','w',encoding='utf8')
def log(*args):print(*args,file=report,flush=True)
def spawn(c,x=0,y=0,z=0,yaw=0,pitch=0):
 return actors.spawn_actor_from_class(c,u.Vector(x,y,z),u.Rotator(pitch=pitch,yaw=yaw))
def pretty(a,n):
 a.set_actor_label(n)
def attempt(obj,n,value):
 try:obj.set_editor_property(n,value)
 except Exception as err:log('Optional setting',n,str(err))
def create(path):
 k=path.stem; cat=k.split('_')[0]
 land=cat=='Zemin';collision=cat in ['Zemin','Yapi','Anit','Sinir']
 target=geo+'/'+k
 with open(path,'rb') as f:
  nv,nt,x,y,z=struct.unpack('<ii3f',f.read(20))
  if ed.does_asset_exist(target) and cat not in os.getenv('ELMALI_REGEN','').split(','):
   sm=ed.load_asset(target)
  else:
   def read(fmt,n):
    return list(struct.iter_unpack(fmt,f.read(struct.calcsize(fmt)*n)))
   b=u.GeometryScriptSimpleMeshBuffers()
   b.vertices=read('<3f',nv);b.normals=read('<3f',nv);b.uv0=read('<2f',nv)
   b.vertex_colors=read('<4f',nv)
   b.triangles=read('<3i',nt)
   mesh=u.DynamicMesh()
   mesh.append_buffers_to_mesh(b)
   if mesh.get_triangle_count()!=nt:log('triangle delta',k,mesh.get_triangle_count(),nt)
   if not ed.does_asset_exist(target):
    opt=u.GeometryScriptCreateNewStaticMeshAssetOptions()
    opt.enable_collision=collision
    opt.collision_mode=u.CollisionTraceFlag.CTF_USE_COMPLEX_AS_SIMPLE
    opt.enable_recompute_normals=False
    opt.enable_recompute_tangents=True
    opt.enable_nanite=False
    sm,outcome=u.GeometryScript_NewAssetUtils.create_new_static_mesh_asset_from_mesh(mesh,target,opt)
   else:
    sm=ed.load_asset(target)
    opt=u.GeometryScriptCopyMeshToAssetOptions()
    attempt(opt,'enable_recompute_normals',False)
    u.GeometryScript_AssetUtils.copy_mesh_to_static_mesh(mesh,sm,opt,u.GeometryScriptMeshWriteLOD())
   if not sm:raise RuntimeError(target)
   sm.set_material(0,mats[int(land)])
   if collision:
    body=sm.get_editor_property('body_setup')
    body.set_editor_property('collision_trace_flag',u.CollisionTraceFlag.CTF_USE_COMPLEX_AS_SIMPLE)
    attempt(body,'double_sided_geometry',True)
   if not ed.save_loaded_asset(sm,False):raise RuntimeError('save '+k)
   del mesh,b
  ac=spawn(u.StaticMeshActor,x,y,z);pretty(ac,k)
  c=ac.static_mesh_component
  c.set_static_mesh(sm)
  c.set_collision_profile_name('BlockAll' if collision else 'NoCollision')
  if cat in ('Serit','Isaret','Zemin','Cam'):c.set_cast_shadow(False)
  if cat in ('Serit','Agac','Sokak','Isaret','Detay'):attempt(c,'ld_max_draw_distance',145000 if cat!='Agac' else 280000)
  return nt
def setup():
 sun=spawn(u.DirectionalLight,0,0,7000,148,-41)
 pretty(sun,'Sabah | Güneş')
 lc=sun.light_component;lc.set_mobility(u.ComponentMobility.MOVABLE)
 lc.set_intensity(4.7);lc.set_light_color(u.LinearColor(1.,.943,.821,1.))
 for key,val in [('atmosphere_sun_light',True),('dynamic_shadow_distance_movable_light',12800.),('dynamic_shadow_cascades',3),('light_source_angle',1.25),('shadow_bias',.46),('shadow_cascade_bias_distribution',.52)]:attempt(lc,key,val)
 sky=spawn(u.SkyAtmosphere,0,0,0)
 pretty(sky,'Toroslar | Gökyüzü')
 sl=spawn(u.SkyLight,0,0,6000);pretty(sl,'Gökyüzü ışığı')
 sl.light_component.set_mobility(u.ComponentMobility.MOVABLE)
 sl.light_component.set_intensity(1.24)
 attempt(sl.light_component,'real_time_capture',True)
 fog=spawn(u.ExponentialHeightFog,0,0,0);pretty(fog,'Uzak dağlar | Pus')
 fc=fog.get_component_by_class(u.ExponentialHeightFogComponent)
 attempt(fc,'fog_density',.008)
 attempt(fc,'fog_height_falloff',.15)
 attempt(fc,'start_distance',9500.)
 attempt(fc,'fog_inscattering_luminance',u.LinearColor(.41,.56,.73,1.))
def build():
 ed.make_directory(geo)
 if ed.does_asset_exist(name):
  if not level.load_level(name):raise RuntimeError('load')
  for a in actors.get_all_level_actors():
   if a.get_class().get_name() in ['PlayerStart','ExponentialHeightFog','DirectionalLight','SkyAtmosphere','SkyLight','StaticMeshActor','CameraActor']:
    actors.destroy_actor(a)
 else:
  if not level.new_level(name):raise RuntimeError('level')
 setup()
 paths=list(bufdir.glob('*.bin'))
 paths.sort(key=lambda f: (not f.stem.startswith('Zemin'),f.name))
 start=time.time();total=0
 for i,f in enumerate(paths):
  total+=create(f)
  if (i+1)%20==0:gc.collect()
  if i%8==0:log(i+1,'/',len(paths),f.stem,total,round(time.time()-start,2))
 import json
 sp=json.loads((bufdir/'spawn.json').read_text())
 x,y,z,theta=sp
 a=spawn(u.PlayerStart,100*x,-100*y,100*z+135,-theta);pretty(a,'Başlangıç | Hükümet Caddesi')
 try:level.set_level_viewport_camera_info(u.Vector(100*x-1200*math.cos(math.radians(theta)),-100*y+1200*math.sin(math.radians(theta)),100*z+750),u.Rotator(pitch=-14.,yaw=-theta))
 except:pass
 if not level.save_current_level():raise RuntimeError('save map')
 log('SUCCESS',len(paths),total,'tris',sp,'time',time.time()-start)
try:build()
except:log(traceback.format_exc());raise
finally:report.close()
