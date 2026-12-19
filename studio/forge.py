"""Build the dimensional S from the project's original logo outline."""
import bpy,os
from pathlib import Path
root=Path(__file__).resolve().parent.parent
bpy.ops.wm.read_factory_settings(use_empty=True)
outline=[(10,3),(39,3),(32,11),(12,11),(9,15),(30,15),(38,23),(28,37),(0,37),(7,29),(26,29),(29,25),(8,25),(1,17)]
def build(name,depth,thickness,bevel,color):
    n=len(outline)
    verts=[((x-19.5)*.12,depth+y,(20-z)*.12) for y in (-thickness/2,thickness/2) for x,z in outline]
    faces=[tuple(reversed(range(n))),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.objects.active=obj
    mat=bpy.data.materials.new(name)
    mat.diffuse_color=(*color,1)
    mat.metallic=.86
    mat.roughness=.19
    mesh.materials.append(mat)
    mod=obj.modifiers.new('Machined edges','BEVEL')
    mod.width=bevel
    mod.segments=6
    mod.harden_normals=True
    obj.modifiers.new('Normals','WEIGHTED_NORMAL')
for i,(z,d,r) in enumerate([(-.57,.39,.095),(-.315,.084,.028),(0,.48,.075),(.315,.084,.028),(.57,.39,.095)]):
    build('Layer'+str(i),z,d,r,(.45,.58,.84) if i%2==0 else (.02,.31,1.))
bpy.ops.wm.save_as_mainfile(filepath=str(root/'studio/Sadirov.blend'))
bpy.ops.export_scene.gltf(filepath=str(root/'public/sadirov.glb'),export_format='GLB',export_apply=True)
