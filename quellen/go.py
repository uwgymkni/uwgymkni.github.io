import sys; sys.path.insert(0,'.')
import lib,kacheln,time,bpy
names=sys.argv[1].split(','); res=int(sys.argv[2]); sam=int(sys.argv[3]); art=sys.argv[4] if len(sys.argv)>4 else 'farbe,gips'
for n in names:
    lib.reset(); lib._m.clear(); kacheln.FEN.clear(); lib.szene(res,sam); getattr(kacheln,n)()
    if 'farbe' in art: t=time.time(); lib.render(f'/home/claude/portal/welt/{n}.png'); print(n,round(time.time()-t,1),'s',flush=True)
    if 'gips' in art: 
        lib.gips(); bpy.context.scene.view_layers[0].material_override=bpy.data.materials['gips']; t=time.time(); lib.render(f'/home/claude/portal/welt/{n}_gips.png'); print(n,'gips',round(time.time()-t,1),'s',flush=True)
