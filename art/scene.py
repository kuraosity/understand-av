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
black=mat('black',(.012,.013,.016),.45);satin=mat('satin',(.02,.022,.027),.32);metal=mat('metal',(.42,.44,.47),.32,1);dark=mat('dark',(.006,.006,.008),.7)
grille=mat('grille',(.018,.019,.022),.6);fabric=mat('fabric',hexc('24385a'),.92,spec=.2);chrome=mat('chrome',(.5,.52,.56),.22,1)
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
ON=STATE=='on'
BLUE=hexc('2f7dff');CYAN=hexc('6fb4ff');AMBER=hexc('ffb25a');WARM=(1,.86,.7)
STAGE_Y=15;SH=.9
# Floor, walls, ceiling
def carpet():
    m=mat('carpet',(.02,.024,.034),.95,spec=.15);n=m.node_tree;b=n.nodes['Principled BSDF']
    t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=3;t.inputs['Detail'].default_value=8;r=n.nodes.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].color=(.020,.025,.038,1);r.color_ramp.elements[1].color=(.034,.042,.062,1);r.color_ramp.elements[0].position=.35;r.color_ramp.elements[1].position=.7
    c=n.nodes.new('ShaderNodeTexCoord');n.links.new(c.outputs['Object'],t.inputs['Vector']);n.links.new(t.outputs['Fac'],r.inputs[0]);n.links.new(r.outputs[0],b.inputs['Base Color'])
    f=n.nodes.new('ShaderNodeTexNoise');f.inputs['Scale'].default_value=260;bp=n.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.5;bp.inputs['Distance'].default_value=.01
    n.links.new(c.outputs['Object'],f.inputs['Vector']);n.links.new(f.outputs['Fac'],bp.inputs['Height']);n.links.new(bp.outputs[0],b.inputs['Normal']);return m
panel(40,46,carpet(),(0,8,0),(0,0,0))
wallm=mat('wall',(.03,.034,.045),.8)
for s in(-1,1):
    box(.3,46,11,wallm,(s*15,8,5.5),bev=0)
    for y in range(-6,24,4):box(.12,2.6,7.5,mat('wp',(.04,.045,.06),.7),(s*14.8,y,4.6),bev=.03)
box(40,46,.3,dark,(0,8,10.6),bev=0)
# Pleated drape behind the stage
def drape(w,h,m,loc,amp=.13,p=.42):
    def f(bm):
        n=int(w/.045);vs=[]
        for i in range(n+1):
            x=-w/2+w*i/n;y=amp*math.sin(x/p*2*math.pi)+.05*math.sin(x*1.7)
            vs.append((bm.verts.new((x,y,0)),bm.verts.new((x,y*.8,h))))
        for a,b in zip(vs,vs[1:]):bm.faces.new((a[0],b[0],b[1],a[1]))
    o=mesh('drape',f,m);o.location=loc;return o
drape(30,10,mat('dr',(.05,.06,.085),.85,spec=.2),(0,STAGE_Y+6.2,0))
# Stage deck, fascia and steps
deck=mat('deck',(.012,.013,.016),.16)
box(13,5.6,.08,deck,(0,STAGE_Y+2.8,SH-.04),bev=.012);box(12.9,5.5,SH-.08,dark,(0,STAGE_Y+2.8,(SH-.08)/2),bev=0)
strip=mat('strip',(0,0,0),.5,emit=hexc('4b9bff'),es=9 if ON else 4)
box(12.9,.03,.035,strip,(0,STAGE_Y-.02,SH-.1),bev=0)
for s in(-1,1):
    for i in range(4):box(1.6,.32,.05,deck,(s*5.1,STAGE_Y-.2-.3*i,SH-.22*(i+1)+.04),bev=.01);box(1.56,.3,SH-.22*(i+1),dark,(s*5.1,STAGE_Y-.2-.3*i,(SH-.22*(i+1))/2),bev=0)
# LED wall
W,H=8.8,3.3;sy=STAGE_Y+4.6;sz=SH+.45+H/2
box(W+.12,.22,H+.12,black,(0,sy+.13,sz),bev=.02);panel(W,H,imgmat('wall','wall.png',1.9 if ON else 1.0),(0,sy,sz),(math.pi/2,0,0))
# Lit fins either side of the wall
for s in(-1,1):
    for i in range(3):
        x=s*(5.0+i*.55);h=3.6-i*.55
        box(.3,.3,h,white,(x,sy+.15,SH+h/2),bev=.02)
        lamp('AREA',(x,sy-.35,SH+.06),(x,sy+.15,SH+2.2),15 if ON else 6,BLUE if i%2==0 else CYAN,size=.2)
# Box truss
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
TF=7.6;TB=7.0
truss((-7.4,STAGE_Y+.2,TF),(7.4,STAGE_Y+.2,TF));truss((-6.6,STAGE_Y+3.7,TB),(6.6,STAGE_Y+3.7,TB))
for x in(-6,-2,2,6):rod((x,STAGE_Y+.2,TF),(x,STAGE_Y+.2,10.5),.012,metal,seg=6)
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
    if A.get('beams')=='0':
        lamp('SPOT',piv+d*.3,target,power,color,spot_size=2*math.atan(spread/L)*1.5,spot_blend=.6,shadow_soft_size=.08);return
    o=mesh('beam',lambda bm:bmesh.ops.create_cone(bm,cap_ends=False,segments=64,radius1=spread,radius2=.1,depth=L),beam(color,bs));o.parent=h;o.location=(0,0,-.25-L/2)
    for a in('visible_diffuse','visible_glossy','visible_transmission','visible_shadow'):setattr(o,a,False)
    lamp('SPOT',piv+d*.3,target,power,color,spot_size=2*math.atan(spread/L)*1.5,spot_blend=.6,shadow_soft_size=.08)
Y0=STAGE_Y+.2;Y1=STAGE_Y+3.7
for i,x in enumerate((-5.6,-3.7,-1.9,1.9,3.7,5.6)):
    s=1 if x>0 else -1;head((x,Y1,TB-.18),(x+s*(1.1+abs(x)*.62),Y1-5.5,-1.2),CYAN if i%2 else BLUE,900,10,.7,.5)
for x in(-6.6,6.6):head((x,Y0,TF-.18),(x*.25,STAGE_Y+3.2,SH),BLUE,700,9,.6,.35)
# Front light on the lectern: warm, shaped fixtures on the front truss
def leko(x,target,p):
    loc=Vector((x,Y0,TF-.45));d=(Vector(target)-loc).normalized();h=bpy.data.objects.new('h',None);col.objects.link(h);h.location=loc;h.rotation_mode='QUATERNION';h.rotation_quaternion=d.to_track_quat('-Z','Y')
    cyl(.1,.3,black,(0,0,.18),parent=h,bev=.02);cyl(.075,.35,black,(0,0,-.12),parent=h);cyl(.068,.01,mat('l2',(0,0,0),emit=WARM,es=18 if ON else 0),(0,0,-.3),parent=h);rod((x,Y0,TF-.1),(x,Y0,TF-.45),.015,metal)
    if ON:lamp('SPOT',loc+d*.32,target,p,WARM,spot_size=.36,spot_blend=.35,shadow_soft_size=.06)
LX=-2.7;LY=STAGE_Y+1.5
for x in(-4.4,-.9):leko(x,(LX,LY,SH+.9),5200)
for x in(.6,2.6,4.4):leko(x,(x*.7,LY+.7,SH+.4),1500)
# Lectern with microphones
lec=mat('lec',(.03,.035,.045),.35)
box(.62,.42,1.0,lec,(LX,LY,SH+.52),bev=.015);box(.72,.52,.05,lec,(LX,LY,SH+.03));box(.8,.55,.045,lec,(LX,LY+.02,SH+1.09),(.22,0,0))
box(.5,.012,.62,mat('lf',hexc('0f55ad'),.4,emit=hexc('2f7dff'),es=.6 if ON else 0),(LX,LY-.216,SH+.56),bev=.004)
panel(.5,.62,imgmat('lm','lecmark.png',1.0 if ON else .5),(LX,LY-.2235,SH+.56),(math.pi/2,0,0))
for s in(-1,1):rod((LX+s*.16,LY+.12,SH+1.1),(LX+s*.1,LY+.14,SH+1.38),.007,black);rod((LX+s*.1,LY+.14,SH+1.38),(LX+s*.05,LY+.24,SH+1.47),.007,black);cyl(.018,.07,black,(LX+s*.04,LY+.26,SH+1.49),(-1.1,0,0))
# Lounge chairs and a small table for the panel, centre right
seatm=mat('lounge',(.5,.5,.5),.8)
def lounge(x,y,r):
    e=bpy.data.objects.new('e',None);col.objects.link(e);e.location=(x,y,SH);e.rotation_euler=(0,0,r)
    box(.66,.62,.17,seatm,(0,0,.4),parent=e,bev=.05);box(.66,.15,.5,seatm,(0,.29,.62),(-.16,0,0),parent=e,bev=.06)
    for s in(-1,1):box(.12,.6,.3,seatm,(s*.33,0,.5),parent=e,bev=.05)
    for a in(-.24,.24):
        for b in(-.22,.22):rod((a,b,.33),(a*1.15,b*1.15,0),.014,chrome,e)
for x,r in((.9,.28),(2.15,0),(3.4,-.28)):lounge(x,LY+.75,r)
cyl(.26,.025,white,(1.5,LY+.35,SH+.46));cyl(.014,.45,chrome,(1.5,LY+.35,SH+.23));cyl(.15,.015,chrome,(1.5,LY+.35,SH+.01))
# Floor monitors along the stage edge
for x in(-3.9,-1.5,1.3,3.9):
    box(.62,.4,.32,black,(x,STAGE_Y+.42,SH+.17),(.5,0,0),bev=.02)
# Line arrays, curved like the hung thing, and subs
for s in(-1,1):
    z=7.1;y=STAGE_Y-.3;ang=0
    box(.75,.5,.06,metal,(s*7.7,y,z+.2),bev=.01);rod((s*7.7,y,z+.2),(s*7.7,y,10.5),.014,metal)
    for i in range(9):
        ang=.012*i*i*.55
        b=box(.92,.46,.255,black,(s*7.7,y,z),(ang,0,-s*.12),bev=.02)
        g=box(.84,.02,.215,grille,(0,-.235,0),parent=b,bev=.008)
        box(.12,.012,.215,satin,(0,-.246,0),parent=b,bev=.003)
        z-=.262*math.cos(ang);y+=.262*math.sin(ang)*.9
    for k in range(2):
        b=box(1.1,.75,.55,black,(s*7.9,STAGE_Y-.5,.3+.57*k),(0,0,-s*.12),bev=.02);box(1.0,.02,.46,grille,(0,-.38,0),parent=b)
# Audience chairs, instanced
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
cm=chair()
for r in range(9):
    y=STAGE_Y-3.1-r*.98
    for s in(-1,1):
        for i in range(10):
            o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(s*(1.05+i*.54),y+random.uniform(-.015,.015),0);o.rotation_euler=(0,0,random.uniform(-.03,.03))
# Control desk in the foreground
DX=float(A.get('dx','1.02'));DY=2.75;DZ=1.06
desk=bpy.data.objects.new('desk',None);col.objects.link(desk);desk.location=(DX,DY,DZ);desk.rotation_euler=(0,0,.0)
box(2.6,.95,.05,mat('table',(.018,.02,.026),.55),(0,.02,-.1),parent=desk,bev=.012);drape(2.6,.86,dark,(DX,DY+.48,0),.03,.3)
sur=bpy.data.objects.new('sur',None);col.objects.link(sur);sur.parent=desk;sur.location=(0,0,.02);sur.rotation_euler=(.16,0,0)
box(1.7,.66,.09,satin,(0,0,0),parent=sur,bev=.02)
for s in(-1,1):box(.03,.7,.15,mat('cheek',hexc('10294a'),.35),(s*.865,0,.01),parent=sur,bev=.012)
cap=mat('cap',(.55,.57,.6),.35);capr=mat('capr',hexc('ffb25a'),.4);slot=mat('slot',(.002,.002,.002),.8);knob=mat('knob',(.03,.032,.037),.3)
def led(c,e):return mat('led',(0,0,0),.4,emit=c,es=e)
Lb,La,Lg,Lr=led(hexc('3b8dff'),7),led(hexc('ffae48'),7),led(hexc('45e0a0'),5),led(hexc('ff5a4a'),6);off=mat('btn',(.06,.065,.075),.5)
for i in range(24):
    x=-.79+i*.0665+(.03 if i>11 else 0)
    box(.007,.21,.002,slot,(x,-.17,.046),parent=sur,bev=0)
    f=.5+.38*math.sin(i*.75)*(.6+.4*math.sin(i*1.9))
    box(.024,.046,.022,capr if i in(5,18) else cap,(x,-.17+(f-.5)*.17,.058),parent=sur,bev=.005)
    box(.026,.016,.007,Lb if i%3 else La,(x,-.045,.047),parent=sur,bev=.002)
    box(.026,.016,.007,Lg if i%5 else Lr,(x,-.018,.047),parent=sur,bev=.002);box(.026,.016,.007,off,(x,.009,.047),parent=sur,bev=.002)
    for k in range(2):
        cyl(.011,.02,knob,(x,.045+k*.042,.055),parent=sur,seg=20,bev=.003);cyl(.0145,.002,Lb if (i+k)%4 else La,(x,.045+k*.042,.046),parent=sur,seg=24)
hood=bpy.data.objects.new('hood',None);col.objects.link(hood);hood.parent=sur;hood.location=(0,.3,.12);hood.rotation_euler=(1.0,0,0)
box(1.7,.3,.05,satin,(0,0,-.03),parent=hood,bev=.015)
MT='blank.png' if A.get('beams')=='0' else 'meters.png'
for i,f in enumerate((MT,'eq.png',MT)):panel(.46,.245,imgmat('s%d'%i,f,1.5),((i-1)*.54,0,-.002),(0,0,0),hood)
# Headphones on the desk, gooseneck lamp
rod((.72,.25,.05),(.72,.27,.42),.006,black,desk);rod((.72,.27,.42),(.66,.12,.5),.006,black,desk);cyl(.018,.05,black,(.65,.1,.49),(1.0,0,.4),parent=desk)
lamp('SPOT',(DX+.64,DY+.08,DZ+.48),(DX+.45,DY-.12,DZ),9,(1,.75,.5),spot_size=1.5,spot_blend=1,shadow_soft_size=.02)
bpy.ops.mesh.primitive_torus_add(major_radius=.085,minor_radius=.009,major_segments=48,location=(0,0,0));hb=bpy.context.object;hb.data.materials.append(black);hb.parent=desk;hb.location=(1.08,-.1,-.02);hb.rotation_euler=(.25,.1,0);hb.scale=(1,1.1,1)
for p in hb.data.polygons:p.use_smooth=True
for s in(-1,1):cyl(.042,.035,satin,(1.08+s*.085,-.14,-.045),(0,math.pi/2,0),parent=desk,bev=.012)
# Room light so the dark side still reads
lamp('AREA',(0,4,10.2),(0,4,0),900 if ON else 60,(.45,.6,1),size=16)
if not ON:
    for y in(-1,5,11):
        for x in(-9,0,9):lamp('AREA',(x,y,10.2),(x,y,0),1150,(1,.8,.58),size=1.6)
lamp('AREA',(-9,13,9.5),(-6,8,0),420 if ON else 20,(.35,.55,1),size=5)
if ON:lamp('AREA',(0,STAGE_Y-1.5,8.8),(0,STAGE_Y+3,SH),130,(.75,.85,1),size=6)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.03,.06,1);w.node_tree.nodes['Background'].inputs[1].default_value=.25
# Camera
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);col.objects.link(co);sc.camera=co
V={'home':((0,float(A.get('cy','-1.2')),float(A.get('cz','2.15'))),(0,STAGE_Y,float(A.get('tz','2.9'))),32,0,0),'wide':((-.15,-.75,2.0),(0,STAGE_Y,2.35),27,-.17,0),'conf':((-5.2,2.2,4.2),(.3,STAGE_Y+1,2.9),30,0,0),'truss':((2.6,9.5,1.7),(-1.2,STAGE_Y+3,6.0),30,0,0),'led':((-6.4,11.6,2.3),(-.4,STAGE_Y+4,2.7),34,0,0),'arr2':((3.6,9.4,2.6),(7.3,STAGE_Y-.3,5.6),40,0,0),'desk':((.2,1.75,1.72),(1.12,2.95,1.08),34,0,0),'array':((-3.2,8.6,3.6),(-7.4,14.9,6.0),44,0,0),'phone':((-.1,-.75,2.0),(-.1,STAGE_Y,4.1),41,0,0)}[VIEW]
co.location=V[0];co.rotation_euler=(Vector(V[1])-Vector(V[0])).to_track_quat('-Z','Y').to_euler();cam.lens=float(A.get('lens',V[2]));cam.sensor_width=36;cam.shift_x=float(A.get('shift',V[3]))
cam.dof.use_dof=True;cam.dof.focus_distance=float(A.get('focus','13'));cam.dof.aperture_fstop=float(A.get('f','2.2'))
sc.render.engine='CYCLES';c=sc.cycles;c.samples=SPP;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=5;c.diffuse_bounces=3;c.glossy_bounces=3;c.transparent_max_bounces=24;c.sample_clamp_indirect=4;c.caustics_reflective=False;c.use_adaptive_sampling=True;c.adaptive_threshold=.03
sc.render.resolution_x=RX;sc.render.resolution_y=RY;sc.render.film_transparent=False
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=float(A.get('ev','.2'))
sc.use_nodes=True;n=sc.node_tree;rl=n.nodes.get('Render Layers') or n.nodes.new('CompositorNodeRLayers');cp=n.nodes.get('Composite') or n.nodes.new('CompositorNodeComposite');g=n.nodes.new('CompositorNodeGlare')
try:g.glare_type='BLOOM'
except Exception:g.glare_type='FOG_GLOW'
for k,v in(('Threshold',1.0),('Strength',.22),('Size',.6),('Smoothness',.5)):
    if k in g.inputs:g.inputs[k].default_value=v
n.links.new(rl.outputs[0],g.inputs[0]);n.links.new(g.outputs[0],cp.inputs[0])
sc.render.filepath=os.path.abspath(OUT);sc.render.image_settings.file_format='PNG'
from bpy_extras.object_utils import world_to_camera_view as wc
bpy.context.view_layer.update()
def px(p):v=wc(sc,co,Vector(p));return round(v.x,4),round(1-v.y,4)
for i,x in enumerate((-5.6,-3.7,-1.9,1.9,3.7,5.6)):
    s_=1 if x>0 else -1;print('HEAD',px((x,Y1,TB-.6)),px((x+s_*(1.1+abs(x)*.62),Y1-5.5,-1.2)),'CYAN' if i%2 else 'BLUE')
for x in(-6.6,6.6):print('HEAD',px((x,Y0,TF-.6)),px((x*.25,STAGE_Y+3.2,SH)),'BLUE')
for i in(0,2):
    q=hood.matrix_world;X=(i-1)*.54;print('METER',[px(q@Vector((X+a,b,0))) for a,b in((-.23,.1225),(.23,.1225),(.23,-.1225),(-.23,-.1225))])
print('WALL',px((-W/2,sy,sz+H/2)),px((W/2,sy,sz+H/2)),px((W/2,sy,sz-H/2)),px((-W/2,sy,sz-H/2)))
# mask=1 draws the video wall white and everything in front of it black, so the site can play a moving picture behind the lectern and chairs.
if A.get('mask')=='1':
    for o in list(bpy.data.objects):
        if o.type=='LIGHT':bpy.data.objects.remove(o)
    for w in bpy.data.worlds:w.use_nodes=False;w.color=(0,0,0)
    for m in bpy.data.materials:
        if not m.use_nodes:continue
        on=any(n.type=='TEX_IMAGE' and n.image and 'wall.png' in n.image.filepath for n in m.node_tree.nodes)
        n=m.node_tree;n.nodes.clear();e=n.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(1,1,1,1) if on else (0,0,0,1);n.links.new(e.outputs[0],n.nodes.new('ShaderNodeOutputMaterial').inputs[0])
    sc.use_nodes=False;c.use_denoising=False;c.use_adaptive_sampling=False;sc.view_settings.view_transform='Standard';sc.view_settings.look='None';sc.view_settings.exposure=0
bpy.ops.render.render(write_still=True)
