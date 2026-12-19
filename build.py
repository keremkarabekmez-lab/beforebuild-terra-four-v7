import bpy,numpy as np, math,os
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
for key,title,eye,target in [('ext','01 Cephe',(16,-29,7),(0,0,5.8)),('int','02 Daire',(-.65,2.85,1.62),(-4,2.94,.92)),('hall','03 Hol',(0,-2.8,1.62),(0,2,1.3)),('stairs','04 Merdiven',(0,-4,1.62),(0,2,1.6)),('lift','05 Asansör',(0,.5,1.6),(0,-2,1.3))]:
 s=bpy.context.scene if key=='ext' else bpy.data.scenes.new(title)
 s.name=title
 s.render.engine='CYCLES'
 s.cycles.samples=64
 s.cycles.use_denoising=False
 s.render.resolution_x=1920
 s.render.resolution_y=1080
 s.world=bpy.data.worlds.new(title)
 s.world.use_nodes=True
 bg=s.world.node_tree.nodes.get('Background')
 bg.inputs[0].default_value=(.56,.73,1,1)
 bg.inputs[1].default_value=.65
 def obj(name,data,pos):
  o=bpy.data.objects.new(name,data)
  s.collection.objects.link(o)
  o.location=pos
  return o
 cam=obj(title,bpy.data.cameras.new(title),eye)
 cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
 cam.data.lens=30 if key=='ext' else 22
 s.camera=cam
 sun=obj('Güneş',bpy.data.lights.new('Sun','SUN'),(0,0,18))
 sun.rotation_euler=(.85,-.55,-.2)
 sun.data.energy=3.5
 sun.data.angle=.07
 sun.data.color=(1,.84,.68)
 if key!='ext':
  for x in ([-3,0,3] if key=='int' else [0]):
   l=obj('Tavan',bpy.data.lights.new('Softbox','AREA'),(x,2.85 if key=="int" else 0,2.52))
   l.data.energy=110
   l.data.size=1.6
   l.data.color=(1,.8,.6)
 for layer in ['verts','glassVerts']:
  a=np.fromfile(key+layer+'.bin','<f4').reshape(-1,3,9)
  if not len(a):continue
  colors,ids=np.unique(a[:,0,6:9],axis=0,return_inverse=True)
  for i,c in enumerate(colors):
   data=a[ids.flatten()==i]
   p=data[:,:,:3].copy()
   rev=(np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0])*data[:,0,3:6]).sum(1)<0
   p[rev]=p[rev,::-1]
   v,f=np.unique(p.reshape(-1,3),axis=0,return_inverse=True)
   name=('Cam ' if layer!='verts' else 'Terra ') + ''.join('%02x'%round(min(1,float(x))*255) for x in c)
   mesh=bpy.data.meshes.new(name)
   mesh.from_pydata((v[:,[0,2,1]]*[1,-1,1]).tolist(),[],f.reshape(-1,3).tolist())
   mesh.validate()
   mesh.update()
   o=obj(name,mesh,(0,0,0))
   mat=bpy.data.materials.new(name)
   mat.use_nodes=True
   mat.diffuse_color=(*c**2.2,1)
   n=mat.node_tree.nodes
   bs=n.get('Principled BSDF')
   bs.inputs['Base Color'].default_value=mat.diffuse_color
   if layer!='verts':
    bs.inputs['Transmission Weight'].default_value=.92
    bs.inputs['Roughness'].default_value=.055
   elif c[0]>1:
    bs.inputs['Emission Color'].default_value=(1,.65,.28,1)
    bs.inputs['Emission Strength'].default_value=5
   elif len(data)<30000:
    noise=n.new('ShaderNodeTexNoise')
    noise.location=(-700,0)
    noise.inputs['Scale'].default_value=140
    bump=n.new('ShaderNodeBump')
    bump.location=(-420,0)
    bump.inputs['Distance'].default_value=.002
    bump.inputs['Strength'].default_value=.23
    mat.node_tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
    mat.node_tree.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
   mesh.materials.append(mat)
 print(title,len(s.objects),flush=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Terra_Four_V68.blend'),compress=True)
