import unreal as u
import os,traceback
p=u.Paths.convert_relative_path_to_full(u.Paths.project_dir())
at=u.AssetToolsHelpers.get_asset_tools()
ed=u.EditorAssetLibrary
m=u.MaterialEditingLibrary
folder='/Game/Elmali/Doku'
ed.make_directory(folder)
print('Begin materials')
for n in ['T_Elmali','T_Doku']:
 fn=os.path.join(p,'SourceData',n+'.png')
 try:
  task=u.AssetImportTask()
  task.set_editor_properties(dict(automated=True,destination_path=folder,filename=fn,replace_existing=True,save=True))
  if not ed.does_asset_exist(folder+'/'+n) or os.environ.get('ELMALI_TEXTURE')==n:at.import_asset_tasks([task])
  tex=ed.load_asset(folder+'/'+n)
  print('texture',tex)
  if tex is None:raise ValueError(n)
  tex.set_editor_property('never_stream',True)
  tex.set_editor_property('srgb',True)
  ed.save_loaded_asset(tex)
  matname=n.replace('T_','M_')
  mat=ed.load_asset(folder+'/'+matname) if ed.does_asset_exist(folder+'/'+matname) else at.create_asset(matname,folder,u.Material,u.MaterialFactoryNew())
  m.delete_all_material_expressions(mat)
  mat.set_editor_property('two_sided',True)
  def expr(c,x,y):return m.create_material_expression(mat,c,x,y)
  t=expr(u.MaterialExpressionTextureSample,-850,-220)
  t.set_editor_property('texture',tex)
  color=expr(u.MaterialExpressionVertexColor,-850,100)
  mul=expr(u.MaterialExpressionMultiply,-440,-60)
  assert m.connect_material_expressions(t,'RGB',mul,'A')
  assert m.connect_material_expressions(color,'',mul,'B')
  assert m.connect_material_property(mul,'',u.MaterialProperty.MP_BASE_COLOR)
  rough=expr(u.MaterialExpressionConstant,-390,130)
  rough.set_editor_property('r',.85)
  m.connect_material_property(rough,'',u.MaterialProperty.MP_ROUGHNESS)
  m.recompile_material(mat)
  ed.save_loaded_asset(mat)
  print('ELMALI_MATERIAL_OK',mat)
 except:print(traceback.format_exc())
imc=ed.load_asset('/Game/VehicleTemplate/Input/IMC_Vehicle_Default')
for mapping in imc.default_key_mappings.mappings:
 print('ELMALI_KEY',mapping.action.get_name(),mapping.key.export_text())
print('ELMALI_DONE')
