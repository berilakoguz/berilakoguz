"""Win64 loose-file staging index for UnrealPak. Run from the project parent."""
from pathlib import Path
import sys,os,json,shutil
src=Path(__file__).resolve().parents[1]
engine=Path(os.environ.get('ELMALI_ENGINE','D:/UE_5.7/Engine'))
p=src.parent/'work'/'Paket'/'Windows'
p.mkdir(parents=True,exist_ok=True)
cook=src/'Saved/Cooked/Windows'
receipt=json.loads((src/'Binaries/Win64/Elmali-Win64-Shipping.target').read_text('utf-8-sig'))
files={};missing=[]
def add(f,dest,loose=False):
 if not f.is_file():missing.append(str(f));return
 if loose:
  tgt=p/dest;tgt.parent.mkdir(parents=True,exist_ok=True)
  if not tgt.exists() or f.stat().st_mtime_ns!=tgt.stat().st_mtime_ns or f.stat().st_size!=tgt.stat().st_size:shutil.copy2(f,tgt)
 else:files[dest]=f
for row in receipt['RuntimeDependencies']+receipt['BuildProducts']:
 if row['Type'] in ('SymbolFile','DebugNonUFS','BuildResource'):continue
 path=row['Path'].replace('$(EngineDir)','Engine').replace('$(ProjectDir)','Elmali')
 folder,relative=path.split('/',1)
 assert folder in ('Engine','Elmali') and '..' not in path
 add((engine if folder=='Engine' else src)/relative,path,row['Type']!='UFS')
if '--exe' in sys.argv:
 print('binaries copied');sys.exit(0)
for f in (engine/'Config').glob('*.ini'):
 if not any(t in f.name for t in ('Editor','PakFileRules','SourceControl','Lightmass','ConsoleVariables')):add(f,'Engine/Config/'+f.name)
for f in (engine/'Config/Windows').glob('*.ini'):
 if 'Editor' not in f.name:add(f,'Engine/Config/Windows/'+f.name)
for s in ['Content/Internationalization/icudt64l','Content/Localization/Engine/en','Content/Localization/Engine/tr']:
 for f in (engine/s).rglob('*'):
  if f.is_file():add(f,'Engine/'+f.relative_to(engine).as_posix())
add(engine/'Content/Localization/Engine/Engine.locmeta','Engine/Content/Localization/Engine/Engine.locmeta')
for target,source in list(files.items()):
 if not target.endswith('.uplugin'):continue
 for f in (source.parent/'Config').glob('*.ini'):
  if not 'Editor' in f.name:add(f,'Engine/'+f.relative_to(engine).as_posix())
for f in (src/'Config').glob('Default*.ini'):
 if 'Editor' not in f.name:
  if f.name=='DefaultEngine.ini':
   safe=src.parent/'work'/'WindowsEngine.ini'
   content=f.read_text(encoding='utf-8-sig').split('[/Script/AndroidFileServerEditor.AndroidFileServerRuntimeSettings]')[0]
   safe.write_text(content,encoding='utf-8-sig')
   add(safe,'Elmali/Config/'+f.name)
  else:add(f,'Elmali/Config/'+f.name)
for f in cook.rglob('*'):
 # Play.cpp fixes the renderer to D3D11 / SM5. No DX12 shaders or path-tracing neural denoiser weights.
 if f.suffix=='.ushaderbytecode' and 'PCD3D_SM6' in f.name:continue
 if 'NNEDenoiser' in f.parts and f.name.startswith('NNE_oidn'):continue
 if f.is_file() and not 'Metadata' in f.parts and f.suffix not in ['.log','.pdb','.ushaderdebug','.json','.assetregistry']:
  add(f,f.relative_to(cook).as_posix())
pak=p/'Elmali/Content/Paks/Elmali-Windows.pak'
pak.parent.mkdir(exist_ok=True,parents=True)
idx=src.parent/'work'/'PackList.txt'
print('missing',missing[:10],len(missing))
print('package',len(files),sum(f.stat().st_size for f in files.values())//1048576,'MiB')
print([k for k in files if 'AssetRegistry.bin' in k or k.endswith('.umap') or 'ushaderbytecode' in k][:16])
with idx.open('w',encoding='utf-8') as f:
 for dest,path in sorted(files.items()):
  f.write('"'+path.as_posix()+'" "../../../'+dest+'" -compress\n')
