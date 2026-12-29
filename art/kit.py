# Conference stage seen from the control desk. Metres. Audience looks toward +y.
import bpy,bmesh,math,sys,random
from mathutils import Vector,Matrix,Quaternion
import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
A=dict(a.split('=') for a in sys.argv[1:])
OUT=A.get('out','a.png');RX,RY=map(int,A.get('res','960x520').split('x'));SPP=int(A.get('spp','32'));VIEW=A.get('view','wide');STATE=A.get('state','on')
random.seed(3)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;col=sc.collection
def mat(name,c,rough=.5,metal=0,emit=None,es=0,spec=.5):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    b.inputs['Specular IOR Level'].default_value=spec
    if emit:b.inputs['Emission Color'].default_value=(*emit,1);b.inputs['Emission Strength'].default_value=es
    return m
def hexc(h):
    f=lambda v:((v+.055)/1.055)**2.4 if v>.04045 else v/12.92
    return tuple(f(int(h[i:i+2],16)/255) for i in(0,2,4))
black=mat('black',(.022,.026,.034),.45);satin=mat('satin',(.034,.04,.052),.32);metal=mat('metal',(.42,.44,.47),.32,1);dark=mat('dark',(.006,.006,.008),.7)
grille=mat('grille',(.018,.019,.022),.6);fabric=mat('fabric',hexc('0b5ae8'),.92,spec=.2);chrome=mat('chrome',(.5,.52,.56),.22,1)
white=mat('white',(.75,.77,.8),.4)
def link(o,m=None,parent=None):
    col.objects.link(o)
    if m:o.data.materials.append(m)
    if parent:o.parent=parent
    return o
def mesh(name,fn,m,bev=0,smooth=True,seg=3):
    bm=bmesh.new();fn(bm);me=bpy.data.meshes.new(name);bm.to_mesh(me);bm.free();o=bpy.data.objects.new(name,me);link(o,m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;b.limit_method='ANGLE'
    if smooth:
        for p in me.polygons:p.use_smooth=True
        if bev:o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def box(w,d,h,m,loc=(0,0,0),rot=(0,0,0),bev=.01,parent=None):
    o=mesh('box',lambda bm:(bmesh.ops.create_cube(bm,size=1),bmesh.ops.scale(bm,vec=(w,d,h),verts=bm.verts)),m,bev)
    o.location=loc;o.rotation_euler=rot
    if parent:o.parent=parent
    return o
def cyl(r,h,m,loc=(0,0,0),rot=(0,0,0),r2=None,seg=32,parent=None,bev=0):
    o=mesh('cyl',lambda bm:bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h),m,bev)
    if not bev:
        for p in o.data.polygons:p.use_smooth=len(p.vertices)==4
    o.location=loc;o.rotation_euler=rot
    if parent:o.parent=parent
    return o
def rod(a,b,r,m,parent=None,seg=10):
    a,b=Vector(a),Vector(b);v=b-a;o=cyl(r,v.length,m,(a+b)/2,seg=seg,parent=parent);o.rotation_mode='QUATERNION';o.rotation_quaternion=v.to_track_quat('Z','Y');return o
def imgmat(name,f,strength):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree;n.nodes.clear()
    t=n.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(os.path.abspath(f));e=n.nodes.new('ShaderNodeEmission');e.inputs[1].default_value=strength;o=n.nodes.new('ShaderNodeOutputMaterial')
    n.links.new(t.outputs[0],e.inputs[0]);n.links.new(e.outputs[0],o.inputs[0]);return m
def panel(w,h,m,loc,rot,parent=None):
    me=bpy.data.meshes.new('p');me.from_pydata([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[],[(0,1,2,3)]);uv=me.uv_layers.new()
    for i,c in enumerate([(0,0),(1,0),(1,1),(0,1)]):uv.data[i].uv=c
    o=bpy.data.objects.new('p',me);link(o,m,parent);o.location=loc;o.rotation_euler=rot;return o
def lamp(kind,loc,target,power,color,**k):
    l=bpy.data.lights.new('l',kind);l.energy=power;l.color=color
    for a,v in k.items():setattr(l,a,v)
    o=bpy.data.objects.new('l',l);col.objects.link(o);o.location=loc
    if target is not None:o.rotation_mode='QUATERNION';o.rotation_quaternion=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y')
    return o
ON=True
BLUE=hexc('0b5ae8');CYAN=hexc('7ccaff');AMBER=hexc('0b5ae8');WARM=(1,.86,.7);SH=0;WD=1;EX=0;WT=(.86,.93,1)
def carpet():
    m=mat('carpet',(.02,.024,.034),.95,spec=.15);n=m.node_tree;b=n.nodes['Principled BSDF']
    t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=3;t.inputs['Detail'].default_value=8;r=n.nodes.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].color=(.020,.025,.038,1);r.color_ramp.elements[1].color=(.034,.042,.062,1);r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.7
    c=n.nodes.new('ShaderNodeTexCoord');n.links.new(c.outputs['Object'],t.inputs['Vector']);n.links.new(t.outputs['Fac'],r.inputs[0]);n.links.new(r.outputs[0],b.inputs['Base Color'])
    f=n.nodes.new('ShaderNodeTexNoise');f.inputs['Scale'].default_value=260;bp=n.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.5;bp.inputs['Distance'].default_value=.01
    n.links.new(c.outputs['Object'],f.inputs['Vector']);n.links.new(f.outputs['Fac'],bp.inputs['Height']);n.links.new(bp.outputs[0],b.inputs['Normal']);return m
def drape(w,h,m,loc,amp=.13,p=.42):
    def f(bm):
        n=int(w/.045);vs=[]
        for i in range(n+1):
            x=-w/2+w*i/n;y=amp*math.sin(x/p*2*math.pi)+.05*math.sin(x*1.7)
            vs.append((bm.verts.new((x,y,0)),bm.verts.new((x,y*.8,h))))
        for a,b in zip(vs,vs[1:]):bm.faces.new((a[0],b[0],b[1],a[1]))
    o=mesh('drape',f,m);o.location=loc;return o
def truss(a,b,s=.32,step=.42):
    a,b=Vector(a),Vector(b);L=(b-a).length;d=(b-a)/L;q=d.to_track_quat('X','Z')
    e=bpy.data.objects.new('t',None);col.objects.link(e);e.location=a;e.rotation_mode='QUATERNION';e.rotation_quaternion=q
    c=[(y*s/2,z*s/2) for y,z in((-1,-1),(1,-1),(1,1),(-1,1))]
    for y,z in c:rod((0,y,z),(L,y,z),.025,metal,e)
    n=int(L/step)
    for i in range(n):
        x0,x1=i*L/n,(i+1)*L/n
        for j in range(4):
            p,q2=c[j],c[(j+1)%4]
            if i%2:p,q2=q2,p
            rod((x0,*p),(x1,*q2),.012,metal,e,6)
# Beam material: additive, soft edged, fading along its length
def beam(color,strength):
    m=bpy.data.materials.new('beam');m.use_nodes=True;n=m.node_tree;n.nodes.clear();N=n.nodes.new;K=n.links.new
    tc=N('ShaderNodeTexCoord');sep=N('ShaderNodeSeparateXYZ');K(tc.outputs['Generated'],sep.inputs[0])
    def ma(op,a,b=None):
        x=N('ShaderNodeMath');x.operation=op;x.use_clamp=True
        for i,v in enumerate((a,b)):
            if v is None:continue
            if isinstance(v,(int,float)):x.inputs[i].default_value=v
            else:K(v,x.inputs[i])
        return x.outputs[0]
    fade=ma('POWER',sep.outputs[2],2.1)
    lw=N('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;edge=ma('POWER',ma('SUBTRACT',1,lw.outputs['Facing']),2.6)
    e=N('ShaderNodeEmission');e.inputs[0].default_value=(*color,1);mul=N('ShaderNodeMath');mul.operation='MULTIPLY';K(ma('MULTIPLY',fade,edge),mul.inputs[0]);mul.inputs[1].default_value=strength;K(mul.outputs[0],e.inputs[1])
    t=N('ShaderNodeBsdfTransparent');ad=N('ShaderNodeAddShader');K(t.outputs[0],ad.inputs[0]);K(e.outputs[0],ad.inputs[1]);o=N('ShaderNodeOutputMaterial');K(ad.outputs[0],o.inputs[0]);return m
def head(loc,target,color,power,L=9,spread=.62,bs=.55):
    loc=Vector(loc);box(.34,.26,.11,satin,loc+Vector((0,0,-.05)),bev=.02)
    piv=loc+Vector((0,0,-.42));d=(Vector(target)-piv).normalized()
    pan=math.atan2(d.y,d.x)+math.pi/2;y=bpy.data.objects.new('y',None);col.objects.link(y);y.location=piv;y.rotation_euler=(0,0,pan)
    box(.4,.13,.05,satin,(0,0,.3),parent=y,bev=.015)
    for s in(-1,1):box(.045,.14,.36,satin,(s*.185,0,.12),parent=y,bev=.018)
    h=bpy.data.objects.new('h',None);col.objects.link(h);h.location=piv;h.rotation_mode='QUATERNION';h.rotation_quaternion=d.to_track_quat('-Z','Y')
    cyl(.135,.3,satin,(0,0,.02),parent=h,bev=.03);cyl(.115,.12,satin,(0,0,-.17),r2=.14,parent=h)
    cyl(.105,.01,mat('lens',(0,0,0),.1,emit=color,es=60 if ON else 0),(0,0,-.236),parent=h)
    if not ON:return
    o=mesh('beam',lambda bm:bmesh.ops.create_cone(bm,cap_ends=False,segments=64,radius1=spread,radius2=.1,depth=L),beam(color,bs));o.parent=h;o.location=(0,0,-.25-L/2)
    for a in('visible_diffuse','visible_glossy','visible_transmission','visible_shadow'):setattr(o,a,False)
    lamp('SPOT',piv+d*.3,target,power,color,spot_size=2*math.atan(spread/L)*1.5,spot_blend=.6,shadow_soft_size=.08)
seatm=mat('lounge',(.5,.5,.5),.8)
def lounge(x,y,r):
    e=bpy.data.objects.new('e',None);col.objects.link(e);e.location=(x,y,SH);e.rotation_euler=(0,0,r)
    box(.66,.62,.17,seatm,(0,0,.4),parent=e,bev=.05);box(.66,.15,.5,seatm,(0,.29,.62),(-.16,0,0),parent=e,bev=.06)
    for s in(-1,1):box(.12,.6,.3,seatm,(s*.33,0,.5),parent=e,bev=.05)
    for a in(-.24,.24):
        for b in(-.22,.22):rod((a,b,.33),(a*1.15,b*1.15,0),.014,chrome,e)
def chair():
    parts=[]
    parts.append(box(.45,.45,.07,fabric,(0,0,.46),bev=.03));parts.append(box(.43,.05,.46,fabric,(0,-.22,.74),(.14,0,0),bev=.03))
    for a in(-.2,.2):
        parts+= [rod((a,-.2,.46),(a,-.27,0),.011,chrome),rod((a,.2,.44),(a,.22,0),.011,chrome),rod((a,-.2,.46),(a,-.25,.95),.011,chrome)]
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();bm=bmesh.new();mats=[fabric,chrome]
    for p in parts:
        ev=p.evaluated_get(dg);me=bpy.data.meshes.new_from_object(ev);me.transform(p.matrix_world);n=len(bm.faces);bm.from_mesh(me);bm.faces.ensure_lookup_table()
        for f in bm.faces[n:]:f.material_index=0 if p.data.materials[0]==fabric else 1;f.smooth=True
        bpy.data.objects.remove(p)
    me=bpy.data.meshes.new('chair');bm.to_mesh(me);me.materials.append(fabric);me.materials.append(chrome);return me
# ---- cover studio and props ----
from mathutils import Euler
def grp(loc=(0,0,0),rot=(0,0,0),s=1,parent=None):
    e=bpy.data.objects.new('g',None);col.objects.link(e);e.location=loc;e.rotation_euler=rot;e.scale=(s,s,s)
    if parent:e.parent=parent
    return e
def emis(c,e):return mat('em',(0,0,0),.4,emit=c,es=e)
def wood(name='oak',a='c89a68',b='a87443',run=0,rough=.45,k=1):
    # Planks with a soft grain. run is the direction the boards lie: 0 for left to right, 1 for front to back.
    m=mat(name,(1,1,1),rough,spec=.3);n=m.node_tree;P=n.nodes['Principled BSDF'];c=n.nodes.new('ShaderNodeTexCoord');q=n.nodes.new('ShaderNodeMapping');q.inputs['Rotation'].default_value=(0,0,math.pi/2*run)
    K=k;k=n.nodes.new('ShaderNodeTexBrick');k.inputs['Scale'].default_value=1;k.inputs['Brick Width'].default_value=1.9*K if K<4 else 90;k.inputs['Row Height'].default_value=.19*K;k.inputs['Mortar Size'].default_value=.003;k.offset=.37
    k.inputs['Color1'].default_value=(*hexc(a),1);k.inputs['Color2'].default_value=(*hexc(b),1);k.inputs['Mortar'].default_value=(*[v*.5 for v in hexc(b)],1)
    g=n.nodes.new('ShaderNodeTexNoise');z=n.nodes.new('ShaderNodeMapping');z.inputs['Scale'].default_value=(1.2,26,1);g.inputs['Scale'].default_value=2;g.inputs['Detail'].default_value=6
    x=n.nodes.new('ShaderNodeMixRGB');x.blend_type='MULTIPLY';x.inputs[0].default_value=.32
    L=n.links.new;L(c.outputs['Object'],q.inputs['Vector']);L(q.outputs[0],k.inputs['Vector']);L(q.outputs[0],z.inputs['Vector']);L(z.outputs[0],g.inputs['Vector']);L(k.outputs['Color'],x.inputs[1]);L(g.outputs['Fac'],x.inputs[2]);L(x.outputs[0],P.inputs['Base Color']);return m
def plant(g,h=1.5,seed=3):
    rn=random.Random(seed);cyl(.2,.38,mat('pot',hexc('f4efe6'),.5),(0,0,.19),r2=.25,parent=g,bev=.02,seg=64);cyl(.22,.02,mat('soil',(.05,.03,.02),.95),(0,0,.36),parent=g)
    lf=mat('leaf',(.045,.16,.06),.5)
    for k in range(17):
        a=k*2.4;r=.18+.4*rn.random();z=.38+h*(.45+.55*rn.random());top=Vector((r*math.cos(a),r*math.sin(a),z));tube([(0,0,.36),(top.x*.25,top.y*.25,z*.72),tuple(top)],.007,lf,g)
        def f(bm):
            V=[[bm.verts.new((s*.085*math.sin(math.pi*min(1,(t+.02)/1.02)**.8),t*.36,.06*math.sin(t*3)-abs(s)*-.02)) for s in(-1,0,1)] for t in [i/8 for i in range(9)]]
            for p,q in zip(V,V[1:]):
                for i in(0,1):bm.faces.new((p[i],p[i+1],q[i+1],q[i]))
        o=mesh('leaf',f,lf,0,True);o.parent=g;o.location=top;o.rotation_euler=(rn.uniform(-.7,.1),rn.uniform(-.3,.3),a-math.pi/2)
def place(kind,back=2.6,dim=1.0):
    # Somewhere for the gear to be. Big things look lost on a plain white sweep, so they get a floor, a wall, and warm light.
    global WT
    WT=(1,.95,.87);sweep(dim=dim)
    for o in [o for o in bpy.data.objects if o.name.startswith('sweep') or o.type=='LIGHT']:bpy.data.objects.remove(o)
    lamp('AREA',(-4.2,-2.2,4.2),(0,.8,.6),420*dim,(1,.92,.8),size=3);lamp('AREA',(3.6,-2.6,3.6),(0,.6,.6),130*dim,(1,.95,.88),size=3)
    if kind=='meeting':
        w=mat('mw',hexc('efe6d8'),.9,spec=.1);tr=mat('mt',hexc('fbf7f0'),.6);box(30,30,.02,wood(run=1),(0,0,-.01),bev=0);box(30,.2,6,w,(0,back,3),bev=0);box(30,.04,.18,tr,(0,back-.11,.09),bev=.008)
        for x in range(-4,5):
            for a,b,c,d in((0,.02,1.5,.03),(0,2.5,1.5,.03),(-.75,1.26,.03,2.5),(.75,1.26,.03,2.5)):box(c,.025,d,tr,(x*1.75+a,back-.11,b+.42),bev=.006)
    if kind.startswith('desk'):desk(kind[5:] or 'room',dim)
    if kind in('stage','hall','deck'):
        box(30,30,.02,wood('deckf','cf9f6d','bd8a58') if kind=='deck' else mat('hall',hexc('5a4c40'),.9),(0,0,-.01),bev=0);dr=mat('dr0',hexc('1f56b8'),.9);drape(26,13,dr,(0,back,0),.12,.46)
        for q in(-1,1):drape(16,13,dr,(q*11.5,back-7.9,0),.12,.46).rotation_euler=(0,0,math.pi/2)
        lamp('AREA',(0,back-1.8,5.2),(0,back,1.6),230*dim,(1,.86,.68),size=4)
def sweep(glow=None,gp=0,key=0,rim=0,amber=0,floor=.3,back=6,gz=0,dim=1):
    global WD
    WD=dim
    # Brand studio: a white sweep with a pale blue fall-off and soft daylight.
    m=mat('sweep',hexc('eaf4ff'),.62,spec=.25);R=2.2;B=back+1
    def f(bm):
        pr=[(-14,0)]+[(B-R+R*math.sin(a*math.pi/32),R-R*math.cos(a*math.pi/32)) for a in range(17)]+[(B,18)]
        vs=[(bm.verts.new((-30,y,z)),bm.verts.new((30,y,z))) for y,z in pr]
        for a,b in zip(vs,vs[1:]):bm.faces.new((a[0],a[1],b[1],b[0]))
    mesh('sweep',f,m)
    lamp('AREA',(-3.4,-2.6,4.6),(0,0,.4),235*dim,(1,.985,.96),size=3.0)
    lamp('AREA',(3.8,-1.6,3.2),(0,0,.4),70*dim,hexc('cfe8ff'),size=3.4)
    lamp('AREA',(1.5,3.6,3.8),(0,0,.4),120*dim,hexc('7ccaff'),size=2.4)
def studio(**k):
    # Each cover's place is listed in SET, in covers.py. A cover that isn't listed gets the plain sweep.
    p=SET.get(A['name'])
    if not p:return sweep(**k)
    p=dict(p);kind=p.pop('at');place(kind,**p)
SET={}
def desk(view,dim=1,edge=1.75,far=7):
    # A wooden table with a room out of focus behind it. bg-room.jpg and bg-stage.jpg are renders of the places themselves.
    box(16,edge+9,.12,wood('top','e2bd8d','d3a975',k=4.6,rough=.42),(0,(edge-9)/2,-.06),bev=.02)
    im=imgmat('bg'+view,'bg-%s.jpg'%view,1.0*dim+.1);w=26;panel(w,w*9/16,im,(0,far,.4),(math.pi/2,0,0))
def tex(name,W,H,fn,strength=None,rough=.6):
    from PIL import Image,ImageDraw,ImageFont
    im=Image.new('RGB',(W,H),'white');d=ImageDraw.Draw(im);F=lambda s,w=700:ImageFont.truetype(f'inter{w}.ttf',s);fn(im,d,F);p=f'tx_{name}.png';im.save(p)
    if strength:return imgmat(name,p,strength)
    m=mat(name,(1,1,1),rough,spec=.3);n=m.node_tree;t=n.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(os.path.abspath(p));n.links.new(t.outputs[0],n.nodes['Principled BSDF'].inputs['Base Color']);return m
def text(s,size,m,loc,rot=(math.pi/2,0,0),ext=.02,parent=None,align='CENTER'):
    c=bpy.data.curves.new('t','FONT');c.body=s;c.size=size;c.extrude=ext;c.bevel_depth=min(.008,ext*.4);c.bevel_resolution=2;c.align_x=align;c.align_y='CENTER';c.font=bpy.data.fonts.load(os.path.abspath('inter700.ttf'))
    o=bpy.data.objects.new('t',c);col.objects.link(o);c.materials.append(m);o.location=loc;o.rotation_euler=rot
    if parent:o.parent=parent
    return o
def tube(pts,r,m,parent=None,res=16):
    c=bpy.data.curves.new('k','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.resolution_u=res;c.use_fill_caps=True;sp=c.splines.new('NURBS');sp.points.add(len(pts)-1)
    for q,p in zip(sp.points,pts):q.co=(*p,1)
    sp.use_endpoint_u=True;sp.order_u=min(4,len(pts));o=bpy.data.objects.new('k',c);link(o,m)
    if parent:o.parent=parent
    return o
def torus(R,r,m,loc=(0,0,0),rot=(0,0,0),parent=None,arc=None):
    pts=[]
    N=72;a0,a1=arc or (0,2*math.pi)
    for i in range(N+1):
        a=a0+(a1-a0)*i/N;pts.append((R*math.cos(a),R*math.sin(a),0))
    o=tube(pts,r,m,parent,4);o.location=loc;o.rotation_euler=rot;return o
def ball(r,m,loc,scale=(1,1,1),parent=None):
    o=mesh('ball',lambda bm:bmesh.ops.create_uvsphere(bm,u_segments=48,v_segments=24,radius=r),m);o.location=loc;o.scale=scale
    if parent:o.parent=parent
    return o
def meshmat(c=(.22,.24,.28),scale=90,metal=1,rough=.35):
    m=mat('mesh',c,rough,metal);n=m.node_tree;b=n.nodes['Principled BSDF'];t=n.nodes.new('ShaderNodeTexVoronoi');t.inputs['Scale'].default_value=scale;tc=n.nodes.new('ShaderNodeTexCoord');bp=n.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=1;bp.inputs['Distance'].default_value=.02
    n.links.new(tc.outputs['Object'],t.inputs['Vector']);n.links.new(t.outputs[0],bp.inputs['Height']);n.links.new(bp.outputs[0],b.inputs['Normal']);return m
def holes(scale=70,c=(.03,.033,.04)):
    m=mat('holes',c,.45,.4);n=m.node_tree;b=n.nodes['Principled BSDF'];tc=n.nodes.new('ShaderNodeTexCoord');t=n.nodes.new('ShaderNodeTexVoronoi');t.inputs['Scale'].default_value=scale;t.inputs['Randomness'].default_value=0
    r=n.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(.001,.001,.001,1);r.color_ramp.elements[1].color=(*c,1);r.color_ramp.elements[0].position=.42;r.color_ramp.elements[1].position=.48
    n.links.new(tc.outputs['Object'],t.inputs['Vector']);n.links.new(t.outputs[0],r.inputs[0]);n.links.new(r.outputs[0],b.inputs['Base Color']);return m
def handheld(g):
    # standing along +z, grille up, about 1.0 tall
    cyl(.075,.62,satin,(0,0,.33),r2=.115,parent=g,bev=.012,seg=64);cyl(.076,.05,mat('ring0',hexc('1b55b5'),.3,.6),(0,0,.05),parent=g,seg=64)
    cyl(.13,.05,chrome,(0,0,.665),parent=g,bev=.012,seg=64);ball(.165,meshmat(),(0,0,.80),(1,1,1.05),g);torus(.166,.012,chrome,(0,0,.80),parent=g);box(.05,.02,.11,black,(0,-.098,.43),(.06,0,0),parent=g,bev=.008);ball(.012,emis(hexc('4fe39a'),14),(0,-.108,.52),parent=g)
def lav(g):
    ball(.06,mat('foam',(.02,.021,.024),.95),(0,0,.08),(1,1,1.15),g);cyl(.03,.12,satin,(0,0,-.02),parent=g,bev=.008);box(.05,.02,.2,chrome,(.05,.03,-.03),(0,.25,0),parent=g,bev=.006);box(.09,.03,.03,satin,(.03,.02,-.05),parent=g,bev=.006)
def headset(g,mic=True,pads=True):
    R=.34;tube([(R*math.cos(a),0,.42+R*1.15*math.sin(a)) for a in [math.pi*i/14 for i in range(15)]],.028,satin,g);tube([(R*.97*math.cos(a),0,.42+R*1.1*math.sin(a)) for a in [math.pi*(.18+.64*i/10) for i in range(11)]],.045,mat('pad',(.015,.016,.02),.9),g)
    for s in(-1,1):
        cyl(.155,.07,satin,(s*.37,0,.4),(0,math.pi/2,0),parent=g,bev=.02,seg=64);cyl(.15,.09,mat('pad2',(.02,.022,.027),.92),(s*.30,0,.4),(0,math.pi/2,0),parent=g,bev=.035,seg=64);cyl(.1,.012,mat('bl',hexc('1f66d8'),.3,.5),(s*.41,0,.4),(0,math.pi/2,0),parent=g,seg=64)
    if mic:tube([(-.4,-.02,.36),(-.42,-.16,.22),(-.34,-.34,.14),(-.16,-.42,.14)],.014,satin,g);ball(.045,mat('foam2',(.012,.012,.014),.95),(-.14,-.42,.14),(1.5,1,1),g)
def headset_flat(g,mic=True):
    # The same headset resting on a table. The band points away from the camera and the microphone toward it.
    h=grp((0,0,.156),(-math.pi/2,0,0),parent=g);headset(h,False)
    if mic:tube([(-.41,-.02,.34),(-.47,-.02,.16),(-.43,.02,-.02),(-.28,.06,-.12),(-.12,.07,-.14)],.014,satin,h);ball(.045,mat('foam2',(.012,.012,.014),.95),(-.09,.07,-.14),(1.5,1,1),h)
def label(s,size,loc,parent,c='f4f9ff',rot=(0,0,0)):return text(s,size,mat('lb',hexc(c),.5),loc,rot,.001,parent)
def plugend(g,d=1):
    # a round cable plug pushed into a box: shell, ring, and rubber boot, pointing along +y
    cyl(.05,.13,chrome,(0,-.05,0),(math.pi/2,0,0),parent=g,bev=.006,seg=48);cyl(.036,.12,black,(0,-.16,0),(math.pi/2,0,0),r2=.024,parent=g,bev=.004)
def beltpack(g):
    # A wired intercom belt pack on its back: volume knob, Call and Talk buttons, a talk light, and plugs in the end.
    W,D,H=.46,.58,.17;box(W,D,H,satin,(0,0,H/2),parent=g,bev=.022);box(W-.05,D-.05,.012,black,(0,0,H+.002),parent=g,bev=.004);T=H+.008
    cyl(.062,.075,satin,(.1,.16,T+.035),parent=g,bev=.012,seg=48);box(.008,.045,.004,white,(.1,.185,T+.074),parent=g,bev=0);label('VOLUME',.036,(.1,.065,T+.001),g)
    for x,n,c in((-.105,'CALL','7ccaff'),(.105,'TALK','0b5ae8')):box(.15,.1,.035,mat('bt'+n,hexc(c),.4),(x,-.06,T+.014),parent=g,bev=.014);label(n,.036,(x,-.145,T+.001),g)
    cyl(.02,.014,emis(hexc('4fe39a'),5),(-.105,.16,T+.004),parent=g,bev=.003);label('ON',.036,(-.105,.095,T+.001),g)
    for x in(-.11,.11):cyl(.07,.02,black,(x,-D/2-.004,H/2),(math.pi/2,0,0),parent=g,bev=.004,seg=48);plugend(grp((x,-D/2-.02,H/2),parent=g))
def bodypack(g,h=.36):
    # a wireless transmitter standing up, with its antenna and a small plug for the microphone cable on top
    box(.24,.1,h,satin,(0,0,h/2),parent=g,bev=.022);panel(.15,.08,tex('bpk',300,160,lambda im,d,F:(d.rectangle((0,0,300,160),fill=(143,208,255)),d.text((150,80),'MIC 2',font=F(78),fill=(18,40,80),anchor='mm')),.9),(0,-.0515,h*.68),(math.pi/2,0,0),g)
    cyl(.012,.004,emis(hexc('4fe39a'),8),(.07,-.05,h*.4),(math.pi/2,0,0),parent=g);rod((.08,0,h),(.08,0,h+.26),.009,black,g);cyl(.02,.05,chrome,(-.06,0,h+.02),parent=g,bev=.004);cyl(.013,.05,black,(-.06,0,h+.06),parent=g,bev=.004)
def fastfold(g,W,H,m,z):
    # a projection screen on its frame: matte white cloth, a black border, and two legs with long feet
    fr=mat('ff',(.42,.45,.5),.35,.8);box(W+.2,.03,H+.2,mat('ffb',(.012,.013,.016),.9),(0,.02,z),parent=g,bev=.004);panel(W,H,m,(0,0,z),(math.pi/2,0,0),g)
    for s in(-1,1):
        x=s*(W/2-.02);box(.045,.045,z+H/2,fr,(x,.07,(z+H/2)/2),parent=g,bev=.006);box(.05,.8,.04,fr,(x,.05,.02),parent=g,bev=.008);rod((x,.4,.03),(x,.08,z*.75),.014,fr,g)
def projected(im,d,F):
    # the picture as light on cloth: softer and paler than a screen that glows
    from PIL import Image
    a=Image.open('wall.png').convert('RGB').resize(im.size);im.paste(Image.blend(a,Image.new('RGB',im.size,(214,232,255)),.34),(0,0))
def speaker(g,w=.62,d=.55,h=1.05,sub=False):
    box(w,d,h,black,(0,0,h/2),parent=g,bev=.03);box(w*.92,.02,h*.93,holes(34),(0,-d/2-.012,h/2),parent=g,bev=.012)
    box(.1,.012,.03,emis(hexc('4b9bff'),4),(0,-d/2-.026,h*.07),parent=g,bev=.004)
def openspk(g,w=.7,d=.6,h=1.2):
    # grille off, so the cone and horn show
    box(w,d,h,mat('cab',(.02,.022,.026),.5),(0,0,h/2),parent=g,bev=.03);y=-d/2-.005
    def cone(r,z):
        cyl(r*1.12,.03,satin,(0,y,z),(math.pi/2,0,0),parent=g,bev=.008,seg=72);torus(r*.95,r*.075,mat('sur',(.012,.012,.014),.55),(0,y-.02,z),(math.pi/2,0,0),g)
        o=mesh('c',lambda bm:bmesh.ops.create_cone(bm,cap_ends=False,segments=72,radius1=r*.92,radius2=r*.3,depth=r*.35),mat('paper',(.045,.05,.06),.55),0);o.parent=g;o.location=(0,y+.02-r*.02,z);o.rotation_euler=(-math.pi/2,0,0)
        ball(r*.33,mat('dust',(.02,.022,.027),.25),(0,y+.02,z),(1,.55,1),g)
        for k in range(8):a=k*math.pi/4+.2;cyl(.011,.02,chrome,(r*1.05*math.cos(a),y-.018,z+r*1.05*math.sin(a)),(math.pi/2,0,0),parent=g,seg=16)
    cone(.27,.37);box(.5,.03,.3,satin,(0,y,.92),parent=g,bev=.03);box(.42,.03,.2,mat('hornin',(.004,.004,.005),.6),(0,y-.012,.92),parent=g,bev=.02);box(.1,.02,.15,mat('thr',(.12,.13,.15),.3,.8),(0,y-.024,.92),parent=g,bev=.01)
def paper(g,W,H,name,fn,clip=False,res=900):
    m=tex(name,res,int(res*H/W),fn,rough=.75);box(W,H,.012,mat('pe',(.8,.82,.85),.8),(0,0,.0),parent=g,bev=.002);panel(W*.995,H*.995,m,(0,0,.0075),(0,0,0),g)
    if clip:box(W+.12,H+.16,.03,mat('cb',hexc('12315f'),.45),(0,-.0,-.025),parent=g,bev=.015);box(.3,.09,.04,chrome,(0,H/2+.02,.03),parent=g,bev=.015);cyl(.05,.05,chrome,(0,H/2+.05,.05),(0,math.pi/2,0),parent=g)
def xlr(g,female=False):
    # barrel along +y (front at +y)
    cyl(.095,.42,mat('xl',(.45,.47,.5),.28,1),(0,0,0),(math.pi/2,0,0),parent=g,bev=.012,seg=64);cyl(.07,.2,black,(0,-.29,0),(math.pi/2,0,0),r2=.045,parent=g,seg=48);torus(.096,.008,mat('xb',hexc('2f7dff'),.4),(0,-.1,0),(math.pi/2,0,0),g)
    cyl(.078,.012,black,(0,.212,0),(math.pi/2,0,0),parent=g,seg=48)
    for a in(90,210,330):cyl(.0125,.12,mat('gold',(.9,.62,.22),.25,1),(.038*math.cos(math.radians(a)),.17,.038*math.sin(math.radians(a))),(math.pi/2,0,0),parent=g,seg=20)
def hdmi(g):
    box(.36,.5,.17,satin,(0,-.3,0),parent=g,bev=.035);cyl(.05,.2,black,(0,-.62,0),(math.pi/2,0,0),r2=.075,parent=g)
    gold=mat('g',(.95,.74,.38),.3,1)
    def f(bm):
        o=[(-.14,.045),(.14,.045),(.14,-.012),(.10,-.05),(-.10,-.05),(-.14,-.012)];i=[(x*.9,z*.8) for x,z in o]
        for ring in(o,):
            pass
        v=[[bm.verts.new((x,y,z)) for x,z in r] for y,r in((-.06,o),(.17,o),(.17,i),(-.05,i))]
        for a,b in zip(v,v[1:]):
            for k in range(6):bm.faces.new((a[k],a[(k+1)%6],b[(k+1)%6],b[k]))
        bm.faces.new(v[3])
    o=mesh('hd',f,gold,.004,False);o.parent=g;box(.19,.2,.02,black,(0,.05,.005),parent=g,bev=.003)
    for k in range(9):box(.009,.17,.004,gold,(-.08+k*.02,.06,.018),parent=g,bev=0)
def bnc(g):
    s=mat('bn',(.62,.64,.68),.2,1);cyl(.13,.24,s,(0,.02,0),(math.pi/2,0,0),parent=g,bev=.014,seg=64)
    for k in range(20):a=k*math.pi/10;rod((.131*math.cos(a),-.06,.131*math.sin(a)),(.131*math.cos(a),.06,.131*math.sin(a)),.009,s,g)
    cyl(.1,.09,s,(0,.17,0),(math.pi/2,0,0),parent=g,seg=64);cyl(.088,.012,black,(0,.212,0),(math.pi/2,0,0),parent=g,seg=48);cyl(.03,.03,mat('di',(.75,.77,.8),.4),(0,.218,0),(math.pi/2,0,0),parent=g);cyl(.0125,.12,mat('g2',(.92,.66,.26),.24,1),(0,.2,0),(math.pi/2,0,0),parent=g,seg=20)
    for a in(.0,math.pi):box(.05,.05,.02,black,(.104*math.cos(a),.17,.104*math.sin(a)),parent=g,bev=.004)
    cyl(.07,.2,s,(0,-.18,0),(math.pi/2,0,0),parent=g,bev=.01,seg=48);cyl(.055,.24,black,(0,-.36,0),(math.pi/2,0,0),r2=.066,parent=g)
def slidefn(kind='wave'):
    def f(im,d,F):
        from PIL import Image
        im.paste(Image.open('wall.png').convert('RGB').resize(im.size),(0,0))
    return f
def laptop(g,scr=None):
    box(1.1,.75,.035,mat('al',(.34,.36,.4),.32,1),(0,0,.018),parent=g,bev=.012);box(.95,.34,.004,mat('kb',(.02,.022,.026),.6),(0,.1,.037),parent=g,bev=0)
    for r in range(5):
        for k in range(14):box(.055,.052,.008,mat('key',(.05,.055,.065),.5) if r+k==0 else keym,( -.43+k*.066,.235-r*.066,.041),parent=g,bev=0)
    h=grp((0,.375,.03),(math.radians(-14),0,0),parent=g);box(1.1,.025,.72,mat('al2',(.3,.32,.36),.32,1),(0,.012,.36),parent=h,bev=.012);panel(1.03,.62,scr or tex('lap',1030,620,slidefn(),2.2),(0,-.003,.37),(math.pi/2,0,0),h)
keym=mat('keym',(.05,.055,.065),.5)
def screen(g,W,H,m,stand=True,z=None):
    z=z if z is not None else H/2+.35
    box(W+.05,.05,H+.05,black,(0,.03,z),parent=g,bev=.012);panel(W,H,m,(0,0,z),(math.pi/2,0,0),g)
    if stand:
        for s in(-1,1):box(.05,.5,.03,satin,(s*W*.36,.03,.015),parent=g,bev=.01);rod((s*W*.36,.05,.02),(s*W*.36,.05,z),.02,satin,g)
def projector(g):
    b=mat('pj',(.62,.65,.7),.4);box(.95,.8,.3,b,(0,0,.2),parent=g,bev=.05)
    for s in(-1,1):box(.05,.3,.02,black,(s*.35,0,.03),parent=g)
    cyl(.15,.12,black,(.2,-.44,.21),(math.pi/2,0,0),parent=g,bev=.015,seg=64);torus(.13,.012,chrome,(.2,-.5,.21),(math.pi/2,0,0),g);cyl(.105,.01,emis((.75,.88,1),30),(.2,-.495,.21),(math.pi/2,0,0),parent=g,seg=48)
    for k in range(7):box(.28,.01,.012,black,(-.22,-.402,.12+k*.026),parent=g,bev=0)
# A case stacked on another one leaves its casters off, so it can't roll away.
def rcase(g,w=1.0,d=.6,h=.7,c='0b5ae8',wheels=True):
    al=mat('alu',(.55,.57,.6),.3,1);box(w,d,h,mat('ply',hexc(c),.5),(0,0,h/2+.12),parent=g,bev=.01)
    for x in(-1,1):
        for y in(-1,1):
            box(.045,.045,h+.02,al,(x*w/2,y*d/2,h/2+.12),parent=g,bev=.006)
            if wheels:cyl(.05,.035,black,(x*(w/2-.09),y*(d/2-.09),.05),(math.pi/2,0,0),parent=g)
            for z in(.12,h+.12):ball(.036,al,(x*w/2,y*d/2,z),parent=g)
    for z in(.12,h*.72+.12,h+.12):
        for y in(-1,1):box(w,.04,.04,al,(0,y*d/2,z),parent=g,bev=.006)
        for x in(-1,1):box(.04,d,.04,al,(x*w/2,0,z),parent=g,bev=.006)
    for x in(-.28,.28):box(.11,.03,.12,chrome,(x*w,-d/2-.02,h*.72+.12),parent=g,bev=.012)
    box(.2,.03,.1,black,(0,-d/2-.012,h*.36+.12),parent=g,bev=.012)
def ledrow(names):pass
def deskgear(g,digital=True,n=12,w=1.0):
    d=.72;sur=grp((0,0,.12),(.14,0,0),parent=g);box(w,d,.1,satin,(0,0,0),parent=sur,bev=.02)
    cap=mat('cap',(.6,.62,.66),.35);capr=mat('capr',hexc('ffb25a'),.4);sl=mat('slot',(.002,.002,.002),.8);kn=[mat('kn',hexc(c),.4) for c in('2f7dff','e9eef5','ffb25a','35c58a')]
    Lb,La,Lg=emis(hexc('3b8dff'),6),emis(hexc('ffae48'),6),emis(hexc('45e0a0'),5)
    st=(w-.12)/n
    for i in range(n):
        x=-w/2+.06+st*(i+.5);box(.008,.22,.002,sl,(x,-.21,.052),parent=sur,bev=0);f=.5+.38*math.sin(i*.9+.5)*(.6+.4*math.sin(i*2.1));box(.034,.055,.026,capr if i==n//3 else cap,(x,-.21+(f-.5)*.17,.064),parent=sur,bev=.006)
        box(.034,.018,.008,Lb if i%3 else La,(x,-.075,.053),parent=sur,bev=.002)
        if digital:cyl(.015,.022,satin,(x,-.02,.06),parent=sur,seg=24,bev=.003);cyl(.02,.002,Lg if i%4 else La,(x,-.02,.052),parent=sur)
        else:
            for k in range(6):cyl(.017,.026,kn[(k//2)%4],(x,-.02+k*.058,.062),parent=sur,seg=24,bev=.003);box(.003,.014,.002,black,(x,-.013+k*.058,.0765),parent=sur,bev=0)
    if digital:
        h=grp((0,.2,.06),(.5,0,0),parent=sur);box(w*.86,.34,.04,black,(0,0,.02),parent=h,bev=.012);panel(w*.4,.27,imgmat('m1','meters.png',1.6),(-w*.21,0,.042),(0,0,0),h);panel(w*.4,.27,imgmat('m2','eq.png',1.6),(w*.21,0,.042),(0,0,0),h)
def camera_gear(g):
    # broadcast camera pointing +y, base at z=0
    box(.34,.8,.4,satin,(0,0,.2),parent=g,bev=.04);cyl(.17,.5,black,(0,.62,.22),(math.pi/2,0,0),parent=g,bev=.02,seg=64);cyl(.2,.12,satin,(0,.9,.22),(math.pi/2,0,0),parent=g,bev=.015,seg=64)
    for y in(.5,.7):torus(.172,.014,mat('grip',(.03,.03,.035),.8),(0,y,.22),(math.pi/2,0,0),g)
    box(.05,.5,.05,black,(0,0,.5),parent=g,bev=.015);box(.05,.05,.12,black,(0,.2,.44),parent=g);box(.05,.05,.12,black,(0,-.2,.44),parent=g);ball(.02,emis((1,.08,.05),40),(0,-.38,.44),parent=g)
def camcorder(g,pan=True):
    # compact production camera: body, lens and hood, top handle, side screen, pan bar
    sh=mat('sh',(.05,.056,.066),.42);lt=mat('lt',(.16,.18,.21),.4)
    box(.17,.40,.21,sh,(0,0,.13),parent=g,bev=.022);box(.176,.20,.05,lt,(0,.02,.16),parent=g,bev=.01);box(.13,.10,.17,black,(0,-.245,.13),parent=g,bev=.02)
    cyl(.068,.16,black,(0,.27,.135),(math.pi/2,0,0),parent=g,bev=.01,seg=48);cyl(.078,.06,sh,(0,.33,.135),(math.pi/2,0,0),parent=g,bev=.008,seg=48);torus(.079,.004,mat('rg',hexc('3f9dff'),.4),(0,.30,.135),(math.pi/2,0,0),g);box(.24,.13,.17,black,(0,.43,.135),parent=g,bev=.02)
    box(.035,.27,.03,sh,(0,.03,.31),parent=g,bev=.012);box(.03,.03,.09,sh,(0,.14,.27),parent=g,bev=.008);box(.03,.03,.09,sh,(0,-.08,.27),parent=g,bev=.008)
    cyl(.018,.16,black,(.0,.24,.325),(math.pi/2,0,0),parent=g,bev=.006);ball(.03,mat('fm',(.03,.03,.035),.95),(0,.33,.325),(1,1.6,1),g);ball(.011,emis((1,.12,.06),18),(0,-.12,.327),parent=g)
    if pan:rod((.05,-.12,-.03),(.2,-.62,-.14),.012,satin,g);cyl(.02,.13,black,(.186,-.58,-.13),(math.pi/2-.2,0,.29),parent=g,bev=.006)
def tripod3(g,h=1.5):
    cyl(.12,.1,satin,(0,0,h-.05),parent=g,bev=.02);box(.24,.4,.04,black,(0,0,h+.02),parent=g)
    for a in(math.pi/2,math.pi*7/6,math.pi*11/6):rod((0,0,h-.08),(.62*math.cos(a),.62*math.sin(a),0),.03,satin,g)
# Stage lights in close-up. Each one points along -Z inside its group g. "on" is how bright the lens looks.
def yoke(g,r,base,h=.5):
    # The U-shaped arm. On the floor it opens out and works as a stand.
    for s in(-1,1):rod((s*(r+.045),0,0),(s*(r+.045),0,-h),.016,satin,g);cyl(.045,.03,black,(s*(r+.05),0,0),(0,math.pi/2,0),parent=g,bev=.008)
    box(2*r+.14,.09,.03,satin,(0,0,-h),parent=g,bev=.008)
    if base:
        for s in(-1,1):box(.06,.46,.03,satin,(s*(r+.02),0,-h-.012),parent=g,bev=.008)
def lens(g,r,z,c,on,rings=0):
    cyl(r,.012,mat('ln',(.05,.07,.1) if not on else (0,0,0),.05,0,emit=c if on else None,es=on),(0,0,z),parent=g,seg=64)
    for i in range(rings):torus(r*(i+1)/(rings+.35),.0045,mat('rg',(.75,.8,.86),.15),(0,0,z-.008),parent=g)
def ers(g,c=WARM,on=5):
    # Theater spotlight: lamp cap, round reflector housing, a gate with four shutter handles, and a long lens tube
    cyl(.1,.2,black,(0,0,.5),parent=g,bev=.02);cyl(.165,.26,satin,(0,0,.29),r2=.12,parent=g,bev=.02,seg=48)
    for i in range(5):cyl(.172-.006*i,.012,black,(0,0,.2+.04*i),parent=g,seg=48)
    cyl(.15,.09,black,(0,0,.11),parent=g,bev=.015,seg=48)
    for a in range(4):
        q=grp((0,0,.1),(0,0,a*math.pi/2+math.pi/4),parent=g);box(.06,.1,.008,chrome,(0,.2,0),parent=q);box(.075,.035,.022,black,(0,.255,0),parent=q,bev=.008)
    cyl(.112,.5,satin,(0,0,-.17),parent=g,bev=.01,seg=48);cyl(.135,.07,black,(0,0,-.43),parent=g,bev=.012,seg=48);cyl(.02,.05,chrome,(0,.13,-.1),(math.pi/2,0,0),parent=g);lens(g,.108,-.468,c,on)
def fresnel(g,c=WARM,on=4,doors=True):
    # A square housing, a lens with rings, and four hinged flaps
    box(.36,.36,.36,satin,(0,0,.1),parent=g,bev=.03)
    for i in range(5):box(.3,.012,.014,black,(0,-.184,.0+.05*i),parent=g);box(.3,.012,.014,black,(0,.184,.0+.05*i),parent=g)
    cyl(.18,.05,black,(0,0,-.1),parent=g,bev=.012,seg=64);lens(g,.155,-.122,c,on,6);cyl(.03,.05,black,(.0,0,.3),parent=g,bev=.01)
    if doors:
        for a in range(4):
            q=grp((0,0,-.13),(0,0,a*math.pi/2),parent=g);p=grp((0,.18,0),(math.radians(28),0,0),parent=q);W=.34 if a%2 else .26
            box(W,.006,.24,black,(0,0,-.12),parent=p,bev=.004);cyl(.007,W,chrome,(0,0,0),(0,math.pi/2,0),parent=p)
def parcan(g,c=BLUE,on=5):
    # A plain can with a rim and a wide lens
    cyl(.155,.36,satin,(0,0,.08),parent=g,bev=.02,seg=56);cyl(.115,.09,black,(0,0,.29),parent=g,bev=.03,seg=48)
    for i in range(4):cyl(.158,.01,black,(0,0,.1+.035*i),parent=g,seg=56)
    cyl(.172,.03,black,(0,0,-.105),parent=g,bev=.008,seg=56)
    lens(g,.146,-.118,c,on*.35)
    for R,n in((0,1),(.055,6),(.108,12)):
        for i in range(n):t=i*2*math.pi/n;ball(.021,emis(c,on*1.7),(R*math.cos(t),R*math.sin(t),-.124),(1,1,.35),g)
def aim(pos,at):
    a=Vector(pos);h=grp(a);h.rotation_mode='QUATERNION';h.rotation_quaternion=(Vector(at)-a).to_track_quat('-Z','Y');return h
def standing(fn,x,y,yaw,tilt,r,z=.52,**k):
    # A light resting on its opened yoke. Tilt 0 points level.
    g=grp((x,y,z),(0,0,yaw));yoke(g,r,True,z-.03);b=grp((0,0,0),(tilt-math.pi/2,0,0),parent=g);fn(b,**k);return b
def beamcone(a,b,r0,r1,color,strength):
    a,b=Vector(a),Vector(b);d=b-a;h=grp(a);h.rotation_mode='QUATERNION';h.rotation_quaternion=d.to_track_quat('-Z','Y');L=d.length
    o=mesh('beam',lambda bm:bmesh.ops.create_cone(bm,cap_ends=False,segments=64,radius1=r1,radius2=r0,depth=L),beam(color,strength));o.parent=h;o.location=(0,0,-L/2)
    for k in('visible_diffuse','visible_glossy','visible_transmission','visible_shadow'):setattr(o,k,False)
def shoot(pos,at,lens=50,focus=None,f=2.8,ev=.6,bloom=.22,level=False):
    cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);col.objects.link(co);sc.camera=co;co.location=pos;co.rotation_euler=(Vector(at)-Vector(pos)).to_track_quat('-Z','Y').to_euler();cam.lens=lens*.87;cam.sensor_width=36
    if level:  # keep walls and doors upright: aim flat and shift the frame instead
        v=Vector(at)-Vector(pos);h=math.hypot(v.x,v.y);co.rotation_euler=Vector((v.x,v.y,0)).to_track_quat('-Z','Y').to_euler();cam.shift_y=v.z/h*cam.lens/36
    cam.dof.use_dof=True;cam.dof.focus_distance=focus or (Vector(at)-Vector(pos)).length;cam.dof.aperture_fstop=f
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(*WT,1);w.node_tree.nodes['Background'].inputs[1].default_value=.56*WD
    sc.render.engine='CYCLES';c=sc.cycles;c.samples=SPP;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=5;c.diffuse_bounces=2;c.glossy_bounces=3;c.transparent_max_bounces=24;c.sample_clamp_indirect=4;c.caustics_reflective=False;c.use_adaptive_sampling=True;c.adaptive_threshold=.04
    sc.render.resolution_x=RX;sc.render.resolution_y=RY;sc.view_settings.view_transform='Standard';sc.view_settings.look='None';sc.view_settings.exposure=-.08+ev*0+EX
    sc.use_nodes=True;n=sc.node_tree;rl=n.nodes.get('Render Layers') or n.nodes.new('CompositorNodeRLayers');cp=n.nodes.get('Composite') or n.nodes.new('CompositorNodeComposite');g=n.nodes.new('CompositorNodeGlare');g.glare_type='BLOOM'
    for k,v in(('Threshold',1.6),('Strength',.06),('Size',.6),('Smoothness',.5)):
        if k in g.inputs:g.inputs[k].default_value=v
    n.links.new(rl.outputs[0],g.inputs[0]);n.links.new(g.outputs[0],cp.inputs[0])
    sc.render.filepath=os.path.abspath(OUT);sc.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
