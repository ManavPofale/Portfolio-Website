import bpy, math
from mathutils import Vector
from math import sin,cos,pi
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES'; scene.cycles.samples=42
scene.cycles.use_denoising=False
scene.render.resolution_x=1160;scene.render.resolution_y=1160;scene.render.resolution_percentage=100
scene.world.color=(.018,.018,.018)
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
def mat(name, color, metal=0, rough=.35):
 m=bpy.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*color,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 return m,p
metal,p=mat('Brushed titanium',(.35,.37,.39),.94,.26)
n=metal.node_tree.nodes;l=metal.node_tree.links
tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=175;tex.inputs['Detail'].default_value=2
bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.13;bump.inputs['Distance'].default_value=.015
l.new(tex.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs['Normal'],p.inputs['Normal'])
# sculptural continuous ribbon knot with flattened elliptical cross-section
def center(t):
  R=1.45+.55*cos(3*t)
  return Vector((R*cos(2*t),R*sin(2*t),.65*sin(3*t)))
def mesh(name,radial,material):
 steps=500; sides=36; verts=[];faces=[]
 for i in range(steps):
  t=2*pi*i/steps;c=center(t)
  tang=(center(t+.0001)-center(t-.0001)).normalized()
  normal=tang.cross(Vector((0,0,1))).normalized(); binorm=tang.cross(normal).normalized()
  angle=.45*sin(3*t)+.25
  u=normal*cos(angle)+binorm*sin(angle);v=-normal*sin(angle)+binorm*cos(angle)
  for j in range(sides):
   a=2*pi*j/sides
   verts.append(c+u*(radial[0]*cos(a))+v*(radial[1]*sin(a)))
 for i in range(steps):
  for j in range(sides):
   faces.append((i*sides+j,i*sides+(j+1)%sides,((i+1)%steps)*sides+(j+1)%sides,((i+1)%steps)*sides+j))
 me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update()
 ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob);ob.data.materials.append(material)
 for po in me.polygons:po.use_smooth=True
 ob.rotation_euler=(math.radians(69), math.radians(-10),math.radians(-16));ob.location.z=2.30
 return ob
mesh('Continuum',(.35,.115),metal)
# matte stage
floor,_=mat('Graphite',(.035,.035,.035),.25,.32)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,0));bpy.context.object.data.materials.append(floor)
def target(obj,p):obj.rotation_euler=(Vector(p)-obj.location).to_track_quat('-Z','Y').to_euler()
def area(name,pos,power,sx,sy,aim=(0,0,2.3)):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='RECTANGLE';d.size=sx;d.size_y=sy
 o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);o.location=pos;target(o,aim)
area('Key softbox',(-3,-4,5.8),950,2.7,6)
area('Rim strip',(3.3,1,4.9),1300,1.3,5.8)
area('Low reflection',(1.7,-3.5,.8),320,4,.65)
area('Overhead halo',(-.8,1,7),600,3,3)
bpy.ops.object.camera_add(location=(.2,-10.4,4.05));cam=bpy.context.object;target(cam,(0,0,2.28));cam.data.lens=56;scene.camera=cam
scene.render.image_settings.file_format='PNG';scene.render.filepath='/tmp/manav_render.png'
bpy.ops.render.render(write_still=True)
