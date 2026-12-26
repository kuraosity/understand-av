# Pictures inside guides. usage: guides.py name=pa-parts|lit-front|lit-side|lit-back|lit-all out=... res=... spp=...
# Uses the room and equipment from rooms.py. The page draws the numbers over pa-parts, at the spots printed here.
src=open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'rooms.py')).read()
exec(src[:src.rindex("S[A['name']]()")])
from bpy_extras.object_utils import world_to_camera_view
def spots(ps):
    bpy.context.view_layer.update()
    for k,p in ps:v=world_to_camera_view(sc,sc.camera,Vector(p));print('SPOT',k,round(v.x,4),round(1-v.y,4))
def wedge_mon(g):
    # floor monitor: flat underneath, with a grille that leans back toward the person on stage
    P=((-.27,0),(-.27,.05),(-.03,.37),(.17,.33),(.27,.06),(.27,0))
    def f(bm):
        A=[bm.verts.new((-.3,y,z)) for y,z in P];B=[bm.verts.new((.3,y,z)) for y,z in P];bm.faces.new(A);bm.faces.new(B[::-1])
        for i in range(6):j=(i+1)%6;bm.faces.new((A[i],B[i],B[j],A[j]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    o=mesh('wedge',f,black,.018);o.parent=g;box(.53,.37,.012,holes(34),(0,-.155,.216),(.927,0,0),parent=g,bev=.004)
@cover('pa-parts')
def _():
    ballroom(F0=-17);stage(s_chart,W=9,lect=-1.1,seats=False,sx=1.5,scr=(4.2,2.36));seats(8,6,-2.7,gap=1.0)
    for s in(-1,1):
        g=grp((s*5.35,-.35,0),(0,0,s*-.1));speaker(g,1.0,.75,.8);cyl(.022,1.0,satin,(0,0,1.25),parent=g);openspk(grp((0,0,1.7),parent=g),.62,.5,1.05)
        speaker(grp((s*2.5,.2,.6),(0,0,0)),.52,.32,.3)
        g=grp((s*4.85,-4.9,0),(0,0,s*-.06));pole(g,1.95);speaker(grp((0,0,1.95),parent=g),.42,.36,.72)
    wedge_mon(grp((.28,.62,.6),(0,0,math.pi+.95),1.25))
    key((-5,-9,5),(-5.2,-1,1.6),260,2);key((0,-6,5),(0,1,1),160,3)
    shoot((-.9,-13.6,4.3),(.05,-1.6,1.35),30,f=11)
    spots((('1',(-5.35,-.7,2.95)),('2',(-5.35,-.8,.4)),('3',(2.5,.0,1.05)),('4',(.28,.5,1.2)),('5',(4.85,-5.1,2.95))))
def podium(g):
    # a pale lectern, so the light on each face is easy to see
    m=mat('pl',hexc('d9e2ee'),.55);box(.62,.42,1.0,m,(0,0,.52),parent=g,bev=.02);box(.74,.54,.06,m,(0,0,.03),parent=g,bev=.01);box(.84,.58,.05,m,(0,.02,1.09),(.22,0,0),parent=g,bev=.012)
    for s in(-1,1):rod((s*.16,.12,1.1),(s*.1,.14,1.4),.012,chrome,g);rod((s*.1,.14,1.4),(s*.05,.24,1.5),.012,chrome,g);cyl(.028,.1,satin,(s*.04,.26,1.52),(-1.1,0,0),parent=g)
@cover('av-room')
def _():
    # every main part of a small event in one room
    ballroom(F0=-17);stage(s_open,W=9,lect=-2.3,seats=False,sx=1.2,scr=(4.4,2.48));seats(6,6,-2.7,gap=1.0,skip=lambda r,s,i:s>0 and r==5 and i<2)
    for s in(-1,1):
        g=grp((s*5.3,-.35,0),(0,0,s*-.1));speaker(g,.9,.7,.7);cyl(.022,1.0,satin,(0,0,1.15),parent=g);openspk(grp((0,0,1.6),parent=g),.6,.48,1.0)
        g=grp((s*6.9,-1.6,0));pole(g,3.3);box(.95,.05,.05,satin,(0,0,3.3),parent=g)
        for k in(-1,1):head((s*6.9+k*.33,-1.6,3.32),(-2.3+k*.4,1.3,1.5),(1,.96,.88),70,5.5,.22,.035)
    cam_on_sticks(grp((0,-7.2,0),(0,0,.28)),1.5)
    g=grp((2.75,-9.7,0),(0,0,.12));table(g,2.7,.85,.76);deskgear(grp((-.45,0,.78),(0,0,0),1.0,g),True,12,1.4);laptop(grp((.85,.02,.78),(0,0,-.1),.42,g))
    key((-5,-10,5),(-1,-1,1.2),220,3);key((3.4,-13,4),(3.4,-9.9,.8),120,2)
    shoot((-2.6,-15.6,4.9),(.45,-3.0,1.05),30,f=11)
    spots((('mic',(-2.3,1.3,2.1)),('spk',(-5.3,-.6,2.2)),('screen',(1.2,3.2,2.6)),('light',(6.9,-1.6,3.3)),('cam',(0,-7.2,1.75)),('desk',(2.75,-9.7,.95))))
def lit(on):
    global WD
    WD=.035
    box(16,14,.1,mat('fl',hexc('1d2a44'),.55,spec=.25),(0,0,-.05),bev=0);drape(15,6.4,mat('dk',hexc('2455a8'),.92,spec=.08),(0,2.9,0),.13,.44);podium(grp((0,.1,0)))
    warm=(1,.95,.86);cool=(.72,.88,1)
    L={'front':((-1.55,-1.75,2.75),warm,520),'side':((2.35,.1,1.75),warm,330),'back':((.75,1.75,2.95),cool,620)}
    if on=='all':L['front']=(L['front'][0],warm,480);L['side']=(L['side'][0],warm,120)
    for k,(a,c,p) in L.items():
        if on not in(k,'all'):continue
        t=Vector((0,.1,.95));p0=Vector(a);v=(t-p0).normalized()
        lamp('SPOT',p0+v*.32,t,p,c,spot_size=.56,spot_blend=.45,shadow_soft_size=.06)
        h=grp(p0-v*.05);h.rotation_mode='QUATERNION';h.rotation_quaternion=v.to_track_quat('-Z','Y');cyl(.15,.42,black,(0,0,.22),parent=h,bev=.02);cyl(.125,.3,satin,(0,0,-.08),parent=h);cyl(.11,.01,emis(c,24),(0,0,-.235),parent=h)
        d=(t-p0).length;beamcone(p0+v*.24,t-v*.15,.11,.68,c,.34 if on!='all' else .2)
    lamp('AREA',(0,-5,4),(0,0,1),14,(.7,.85,1),size=5)
    shoot((.85,-4.9,1.7),(.12,.2,1.36),39,f=8)
for k in('front','side','back','all'):S['lit-'+k]=(lambda k:lambda:lit(k))(k)
S[A['name']]()
