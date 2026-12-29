# Covers for the concert guides. usage: concerts.py name=SLUG out=... res=... spp=...
exec(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'rooms.py')).read().rsplit("S[A['name']]()",1)[0])
SET.update({'artist-riders':dict(at='desk:stage'),'types-of-concerts':dict(at='desk:stage'),'stage-monitors':dict(at='deck',back=4.2,dim=.8)})
GOLD=(1,.62,.22);brass=mat('brass',(.86,.6,.2),.24,1)
def shell(r,h,c,parent,loc,rot):
    # a drum: a colored shell, two metal hoops, and a white head at each end
    g=grp(loc,rot,1,parent);cyl(r,h,mat('shell',c,.28,.25),(0,0,0),parent=g,seg=64)
    for s in(-1,1):torus(r*1.015,.016,chrome,(0,0,s*h/2),parent=g);cyl(r*.97,.006,mat('skin',(.86,.88,.9),.5),(0,0,s*(h/2+.002)),parent=g,seg=64)
    for i in range(8):a=i*math.pi/4;rod((r*1.03*math.cos(a),r*1.03*math.sin(a),-h/2),(r*1.03*math.cos(a),r*1.03*math.sin(a),h/2),.007,chrome,g,6)
    return g
def tripod(g,top,r=.26):
    rod((0,0,.12),(0,0,top),.013,chrome,g)
    for i in range(3):a=i*2.094+.5;rod((0,0,.34),(r*math.cos(a),r*math.sin(a),.02),.01,chrome,g)
def cymbal(g,x,y,z,r,tilt=.14):
    s=grp((x,y,0),(0,0,0),1,g);tripod(s,z);c=grp((0,0,z),(tilt,-x*.1,0),1,s);cyl(r,.05,brass,(0,0,0),r2=r*.16,parent=c,seg=72);cyl(.012,.08,chrome,(0,0,.05),parent=c)
def drums(g,c=BLUE):
    # the audience is toward -y
    k=shell(.29,.42,c,g,(0,0,.3),(math.pi/2,0,0));cyl(.1,.008,mat('port',(.02,.02,.025),.7),(.12,-.12,.22),parent=k,seg=48)
    for s in(-1,1):rod((s*.24,-.1,.2),(s*.4,-.24,.01),.012,chrome,g)
    shell(.16,.22,c,g,(-.19,.05,.8),(.36,0,0));shell(.17,.24,c,g,(.2,.05,.79),(.36,0,0));rod((0,.08,.55),(0,.08,.8),.016,chrome,g)
    shell(.21,.4,c,g,(.6,.32,.42),(0,0,0));[rod((.6+.23*math.cos(a),.32+.23*math.sin(a),.02),(.6+.23*math.cos(a),.32+.23*math.sin(a),.5),.01,chrome,g) for a in(.4,2.5,4.6)]
    shell(.18,.14,mat and hexc('dfe6ee'),g,(-.48,.36,.62),(.1,0,0));sn=grp((-.48,.36,0),parent=g);tripod(sn,.54,.2)
    cymbal(g,-.72,.02,1.28,.25,.2);cymbal(g,.72,.0,1.24,.29,.2);cymbal(g,-.86,.42,.86,.19,.0);cymbal(g,-.86,.42,.9,.19,.0)
    cyl(.17,.08,black,(0,.78,.5),parent=g,bev=.03,seg=48);st=grp((0,.78,0),parent=g);tripod(st,.46,.22)
def rollriser(g,w=2.4,d=2.0,h=.3):
    al=mat('al',(.62,.65,.69),.35,.9);box(w,d,.03,mat('rtop',(.045,.05,.06),.8),(0,0,h),parent=g,bev=.004)
    for q in(-1,1):
        box(w,.04,.1,al,(0,q*(d/2-.02),h-.06),parent=g,bev=.005);box(.04,d,.1,al,(q*(w/2-.02),0,h-.06),parent=g,bev=.005)
        for r in(-1,1):cyl(.07,.045,black,(q*(w/2-.16),r*(d/2-.14),.07),(0,math.pi/2,0),parent=g,bev=.01);box(.09,.09,.03,metal,(q*(w/2-.16),r*(d/2-.14),.17),parent=g,bev=.004);box(.05,.1,.02,mat('brk',(.85,.12,.06),.4),(q*(w/2-.16),r*(d/2-.14)-.07,.12),(.3,0,0),parent=g,bev=.004)
def array(x,y,z,n=9,tilt=.03,curve=.62,s=1,yaw=0):
    # a line array: straight at the top, curved toward the audience (-y) at the bottom
    g=grp((x,y,z),(0,0,yaw),s);box(.9,.6,.07,metal,(0,.05,.05),parent=g,bev=.01);p=Vector((0,-.25,0))
    for i in range(n):
        a=tilt+curve*(i/(n-1))**1.7;b=grp(p,(a,0,0),1,g);box(1.0,.5,.26,mat('cab2',(.028,.03,.036),.5),(0,.25,-.135),parent=b,bev=.014);box(.97,.015,.23,holes(30,(.05,.055,.065)),(0,-.008,-.135),parent=b,bev=.004)
        for q in(-1,1):box(.02,.3,.2,metal,(q*.505,.25,-.135),parent=b,bev=.004)
        box(.1,.01,.022,emis(hexc('4b9bff'),4),(0,-.02,-.235),parent=b,bev=.002);p=p+Vector((0,math.sin(a)*.275,-math.cos(a)*.275))
    return g
def chain(x,y,z0,z1):
    rod((x,y,z0+.5),(x,y,z1),.012,chrome);box(.24,.2,.36,mat('motor',hexc('ffbe50'),.45,.2),(x,y,z0+.4),bev=.03);rod((x,y,z0),(x,y,z0+.25),.012,chrome)
def amp(g,w=.72,h=.62):
    box(w,.34,h,mat('ampb',(.03,.032,.04),.75),(0,0,h/2),parent=g,bev=.025);box(w*.9,.02,h*.62,mat('grl',hexc('6f7f95'),.9),(0,-.175,h*.36),parent=g,bev=.01);box(w*.9,.02,h*.18,mat('pnl',hexc('c9d3df'),.4,.5),(0,-.175,h*.82),parent=g,bev=.006)
    for i in range(6):cyl(.018,.03,black,(-w*.36+i*w*.13,-.195,h*.82),(math.pi/2,0,0),parent=g)
def stand(g,h=1.5,tilt=-58):
    cyl(.16,.03,black,(0,0,.015),parent=g,bev=.008,seg=56);cyl(.013,h,chrome,(0,0,h/2),parent=g);handheld(grp((0,-.05,h+.03),(math.radians(90+tilt),0,math.pi),.34,g))
def floorwedge(g,w=.78):
    def f(bm):
        pr=((-.32,0),(.3,0),(.3,.1),(.02,.42),(-.32,.34));v=[[bm.verts.new((x,y,z)) for y,z in pr] for x in(-w/2,w/2)]
        bm.faces.new(v[0]);bm.faces.new(v[1][::-1])
        for i in range(5):j=(i+1)%5;bm.faces.new((v[0][j],v[0][i],v[1][i],v[1][j]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    o=mesh('wedge',f,mat('wcab',(.03,.032,.038),.55),.012,False);o.parent=g
    f2=grp((0,.166,.268),(-math.atan2(.32,.28),0,0),1,g);box(w*.92,.36,.012,holes(34),(0,0,.0),parent=f2,bev=.01);box(.09,.02,.008,emis(hexc('4b9bff'),4),(0,-.155,.01),parent=f2,bev=.002)
def deck(w=11,d=6,h=.9,y=2.2):
    box(w,d,h,mat('dkb',(.03,.034,.045),.75),(0,y,h/2),bev=.01);box(w,d,.02,mat('dkt',(.075,.08,.095),.42),(0,y,h),bev=.003);box(w,.03,.04,emis(hexc('3f9dff'),3),(0,y-d/2-.01,h-.05),bev=0)
def night(back=6.4,c='1c4496',wd=.3):
    global WD,WT
    WD=wd;WT=(.55,.7,1);box(40,40,.02,mat('fl',(.03,.034,.045),.6),(0,0,-.01),bev=0);drape(44,17,mat('bk',hexc(c),.9,spec=.1),(0,back,0),.13,.46)
def rig(xs,y,z,half=5.4):
    truss((-half,y,z),(half,y,z),.36,.45);truss((-half,y+.0,z-3.4),(-half,y,z),.3,.45);truss((half,y,z-3.4),(half,y,z),.3,.45)
@cover('concert-crew')
def _():
    # Load-in: the lighting truss is still low on its motors, the cases are open, and the drums are the first thing on stage
    place('hall',6.6,1.05);deck(11,5.4,.9,3.0)
    for y in(2.6,):
        truss((-4.6,y,3.0),(4.6,y,3.0),.36,.45);[chain(x,y,3.2,9) for x in(-3.6,3.6)]
        for x in(-2.8,-1.4,0,1.4,2.8):head((x,y,2.84),(x*.8,y-.6,0),WARM,1,1,.01,0)
    g=grp((-.2,3.7,.9));rollriser(g,2.6,2.0);drums(grp((0,-.1,.31),parent=g),hexc('0b5ae8'))
    amp(grp((-2.5,3.8,.91),(0,0,.1)));amp(grp((2.35,3.7,.91),(0,0,-.1)))
    rcase(grp((-2.6,-.7,0),(0,0,.16)),1.25,.65,.72);rcase(grp((-2.45,-.62,.86),(0,0,.1)),.8,.5,.34,'33435a',False);rcase(grp((2.5,-.55,0),(0,0,-.2)),1.15,.65,.95,'ffbe50');rcase(grp((1.15,-.95,0),(0,0,.12)),.75,.55,.5,'33435a')
    c=grp((-1.0,-1.15,0),(0,0,.3))
    for i in range(7):torus(.24+i*.004,.02,black,(0,0,.03+i*.03),parent=c)
    key((-1,-6,4),(0,2,1.4),330,3);shoot((-.9,-7.4,1.85),(.0,2.0,1.72),31,8.5,f=8)
def model(g,w,d,h,roof=0,screens=False,towers=False,seats_=0):
    b=mat('mb',hexc('e9d2ae'),.55);n=mat('mn',hexc('0b5ae8'),.4);k=mat('mk',(.04,.045,.055),.5);box(w+.32+(.75 if screens else 0),d+(1.0 if screens else .7),.05,b,(0,-.25,.025),parent=g,bev=.015)
    y=d/2-.1;box(w,d*.55,h,k,(0,y,.05+h/2),parent=g,bev=.008);box(w*.92,.03,h*3.2,mat('mdr',hexc('1f56b8'),.8),(0,y+d*.25,.05+h*2.4),parent=g,bev=.004)
    if roof:
        for x in(-1,1):box(.035,.035,roof,metal,(x*w*.5,y-d*.2,.05+roof/2),parent=g,bev=.003);box(.035,.035,roof,metal,(x*w*.5,y+d*.2,.05+roof/2),parent=g,bev=.003)
        box(w*1.16,d*.62,.05,n,(0,y,.07+roof),parent=g,bev=.02)
        for i in range(5):cyl(.022,.06,emis(WARM if i%2 else CYAN,9),(-w*.36+i*w*.18,y-d*.24,.0+roof),parent=g)
    for x in(-1,1):
        q=grp((x*w*.6,y-d*.28,.05),(0,0,x*-.12),1,g)
        if roof:[box(.12,.08,.055,k,(0,-.012*i*i*.35,roof*.94-i*.06),(i*.07,0,0),parent=q,bev=.006) for i in range(7 if screens else 4)]
        else:rod((0,0,0),(0,0,.3),.008,chrome,q);box(.1,.09,.16,k,(0,0,.37),parent=q,bev=.01)
        if screens:pn=grp((x*w*.88,y-.02,.05),(0,0,x*-.18),1,g);box(.46,.03,.3,k,(0,.02,roof*.62),parent=pn,bev=.006);panel(.43,.27,imgmat('ms','wall.png',1.6),(0,0,roof*.62),(math.pi/2,0,0),pn)
        if towers:t=grp((x*w*.42,-d*.62,.05),parent=g);box(.03,.03,.5,metal,(0,0,.25),parent=t,bev=.002);[box(.1,.07,.05,k,(0,-.03,.5-i*.055),(i*.06,0,0),parent=t,bev=.004) for i in range(4)]
    sn=grp((0,y-.06,.05+h),(0,0,0),.17,g);drums(sn,hexc('0b5ae8') if not screens else hexc('ff5a50'))
    rn=random.Random(int(w*100));cs=[mat('p%d'%i,hexc(c),.55) for i,c in enumerate(('0b5ae8','7ccaff','ffbe50','ffffff','33435a'))]
    for r in range(seats_):
        m=int(w*7)
        for i in range(m):x=-w*.5+w*(i+.5)/m+rn.uniform(-.02,.02);yy=-d*.12-r*.12+rn.uniform(-.02,.02);cyl(.026,.07,cs[rn.randrange(5)],(x,yy,.085),parent=g,bev=.012,seg=20)
@cover('types-of-concerts')
def _():
    studio();model(grp((-1.85,-.1,0),(0,0,.2)),.7,.8,.07,0,False,False,3);model(grp((-.62,.16,0),(0,0,.05)),.86,.95,.1,.62,False,False,4);model(grp((1.3,.5,0),(0,0,-.06)),1.35,1.25,.13,.95,True,True,7)
    shoot((-.3,-4.7,2.15),(-.12,.0,.38),41,f=5)
@cover('artist-riders')
def _():
    studio()
    def f(im,d,F):
        d.rectangle((0,0,900,170),fill=BL);d.text((60,44),'Artist Rider',font=F(76),fill='white')
        for i,(t,ok) in enumerate((('Stage size',1),('Input list',1),('Monitors',0),('Backline',1),('Power',1),('Sound check',0))):
            y=230+i*146;d.text((60,y+6),t,font=F(50),fill=NAVY);d.rounded_rectangle((60,y+82,470,y+96),7,fill=(205,213,225));d.rounded_rectangle((748,y+4,828,y+84),18,fill=BL if ok else (255,201,40))
            if ok:d.line((766,y+44,782,y+62,812,y+26),fill='white',width=11,joint='curve')
            else:d.text((776,y+6),'?',font=F(62),fill=NAVY)
    paper(grp((-.4,-.02,.06),(0,0,.1)),1.2,1.5,'rider',f,True)
    def plot(im,d,F):
        d.rectangle((0,0,1600,1000),fill=PALE);d.text((90,56),'Stage Plot',font=F(92),fill=NAVY);d.rounded_rectangle((180,230,1420,860),26,outline=BL,width=12,fill='white')
        for x,y,w,h,t in((640,300,320,190,'Drums'),(280,340,230,120,'Bass'),(1090,340,230,120,'Guitar'),(700,640,200,90,'Vocal')):d.rounded_rectangle((x,y,x+w,y+h),18,fill=BL if t!='Vocal' else (255,190,80));d.text((x+w/2,y+h/2),t,font=F(48),fill='white' if t!='Vocal' else NAVY,anchor='mm')
    laptop(grp((.82,.42,0),(0,0,-.3),1.0),tex('plot',1600,1000,plot,1.15))
    ps=grp((.5,-.62,.012),(0,0,-.35));box(.3,.44,.016,mat('pass',hexc('0b5ae8'),.35),(0,0,.008),parent=ps,bev=.012);text('CREW',.085,mat('ptx',(.9,.94,1),.4),(0,-.03,.018),(0,0,0),.002,ps);box(.09,.02,.02,chrome,(0,.2,.014),parent=ps,bev=.004)
    lan=mat('lan',hexc('0f1b36'),.8);tube([(0,.21,.02),(-.05,.36,.03),(.12,.52,.02),(.38,.42,.02),(.44,.16,.02),(.2,.1,.03),(.05,.22,.03)],.012,lan,ps)
    g=grp((-1.14,-.4,.05),(0,math.pi/2,1.2));cyl(.026,.72,mat('pen',hexc('ffbe50'),.3),(0,0,0),parent=g,bev=.006);cyl(.026,.09,chrome,(0,0,.4),r2=.005,parent=g)
    shoot((.05,-2.25,1.95),(.1,.02,.06),38,f=4)
@cover('concert-speakers')
def _():
    # One side of an outdoor stage, late in the day: a line array on its motor, subwoofers on the ground, and front fills on the stage
    park(sun=(-7,-7,4.6),warm=(1,.82,.62),power=3.3,top='4c93e4',low='ffd3a0',tree=('4d6a48','36523a'),far=30)
    for x in(-2.1,2.1):truss((x,3.0,.06),(x,3.0,8.6),.4,.5);box(1.2,1.2,.06,metal,(x,3.0,.03),bev=.01)
    truss((-2.3,3.0,8.6),(2.3,3.0,8.6),.4,.5);chain(0,2.75,6.55,8.5);array(0,2.85,6.4,11,.03,.72,1.5)
    for i in range(3):
        for z in(0,.78):speaker(grp((-1.45+i*1.45,1.1,z)),1.36,.9,.74)
    box(7,5,1.2,riser,(6.4,3.4,.6),bev=.02);box(7,.03,.05,emis(hexc('3f9dff'),3),(6.4,.88,1.14),bev=0)
    for i in range(3):speaker(grp((3.6+i*1.5,1.25,1.2)),.62,.4,.36)
    shoot((-2.2,-7.4,1.5),(.75,2.3,3.2),29,10,f=9)
@cover('stage-monitors')
def _():
    studio();w=grp((-.42,-.3,0),(0,0,math.pi+.42),1.35);floorwedge(w)
    st=grp((.18,.72,0));stand(st,1.42)
    tube([(.18,.72,.06),(.5,.55,.02),(.85,.9,.02),(1.5,1.3,.02),(2.4,1.2,.02)],.013,black)
    c=grp((1.0,-.55,-.1),(0,0,-.3));rcase(c,.95,.62,.4,'0b5ae8',False);t=grp((0,-.02,.545),(0,0,0),1.9,c)
    pk=grp((-.11,.0,.035),(0,0,.35),1,t);box(.15,.23,.06,mat('pack',(.05,.055,.065),.45),(0,0,0),parent=pk,bev=.016);box(.085,.045,.012,emis(hexc('4fe39a'),3),(0,.045,.03),parent=pk,bev=.003);cyl(.009,.15,black,(.05,.18,0),(math.pi/2,0,0),parent=pk);box(.05,.02,.014,chrome,(-.03,.118,0),parent=pk,bev=.003)
    bud=mat('bud',hexc('3f9dff'),.12);tip=mat('tip',(.9,.92,.95),.55)
    for x,y,r in((.1,-.055,.5),(.2,.02,-.45)):
        e=grp((x,y,.03),(0,0,r),1.0,t);ball(.034,bud,(0,0,0),(1.25,.9,.75),e);cyl(.009,.03,chrome,(-.046,-.008,.004),(0,math.pi/2,0),parent=e);ball(.017,tip,(-.064,-.01,.005),(.8,1,1),e)
    tube([(.13,-.04,.045),(.17,.0,.05),(.13,.1,.012),(.03,.13,.01),(-.06,.1,.03)],.0045,black,t);tube([(.23,.035,.045),(.23,.08,.03),(.13,.11,.012),(.03,.135,.01)],.0045,black,t)
    shoot((-.1,-3.75,1.72),(.2,.1,.7),37,3.1,f=4)
def show(beams,power=170,bs=.75,spread=.5,front=170,c=hexc('0b5ae8')):
    # the band's gear on a dark stage, ready for the lights
    night();deck(12,6.4,.9,2.8);rig(0,2.6,6.6)
    g=grp((0,3.6,.9));rollriser(g,3.0,2.2,.5);drums(grp((0,-.1,.51),s=1.25,parent=g),c)
    for s in(-1,1):amp(grp((s*2.35,3.7,.91),(0,0,-s*.12),1.15));amp(grp((s*3.35,3.5,.91),(0,0,-s*.18),1.15))
    stand(grp((-.75,.9,.91)),1.45)
    for s in(-1,1):floorwedge(grp((s*1.7,.15,.91),(0,0,math.pi+s*.45),.9))
    for x,t,cl in beams:head((x,2.6,6.42),t,cl,power,8,spread,bs)
    lamp('AREA',(0,-5,5),(0,2.8,1.4),front,(1,.88,.72),size=3)
@cover('concert-lighting')
def _():
    show([(-4.2,(-6.4,1.0,.9),GOLD),(-2.6,(-3.6,1.2,.9),BLUE),(-1.0,(-1.5,1.6,.9),BLUE),(1.0,(1.5,1.6,.9),BLUE),(2.6,(3.6,1.2,.9),BLUE),(4.2,(6.4,1.0,.9),GOLD),(0,(0,3.4,1.2),GOLD)],240,1.0,.56,190)
    for x in(-4.4,-3.0,3.0,4.4):beamcone((x,5.4,1.0),(x*1.5,5.0,7.5),.08,.5,CYAN,.55)
    shoot((-1.2,-6.6,2.0),(.0,2.6,3.1),28,9,f=8)
@cover('stage-effects')
def _():
    show([(-4.0,(-3.0,2.0,.9),BLUE),(-2.2,(-1.8,2.2,.9),BLUE),(2.2,(1.8,2.2,.9),BLUE),(4.0,(3.0,2.0,.9),BLUE)],230,.6,.5,300)
    rn=random.Random(5);from PIL import Image,ImageDraw,ImageFilter
    im=Image.new('L',(700,1500),0)
    for i in range(420):
        k=(i/420)**.8;y=1470-k*1330;w=14+190*k**1.05;x=350+rn.uniform(-1,1)*w*.75;r=(16+62*k)*rn.uniform(.6,1.25);t=Image.new('L',im.size,0);ImageDraw.Draw(t).ellipse((x-r,y-r,x+r,y+r),fill=int((190-110*k)*rn.uniform(.5,1)));t=t.filter(ImageFilter.GaussianBlur(5+20*k)) if i%2 else t.filter(ImageFilter.GaussianBlur(3+9*k))
        im=__import__('PIL.ImageChops',fromlist=['x']).screen(im,t)
    fd=Image.new('L',(1,1500));[fd.putpixel((0,y),int(255*min(1,max(0,(y-60)/520))**.8)) for y in range(1500)];im=__import__('PIL.ImageChops',fromlist=['x']).multiply(im,fd.resize(im.size));im.convert('RGB').save('tx_plume.png')
    pm=bpy.data.materials.new('plume');pm.use_nodes=True;N=pm.node_tree;N.nodes.clear();L=N.links.new;ti=N.nodes.new('ShaderNodeTexImage');ti.image=bpy.data.images.load(os.path.abspath('tx_plume.png'));ti.image.colorspace_settings.name='Non-Color';ti.extension='CLIP'
    e=N.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(.8,.9,1,1);e.inputs[1].default_value=1.05;tr=N.nodes.new('ShaderNodeBsdfTransparent');mx=N.nodes.new('ShaderNodeMixShader');o=N.nodes.new('ShaderNodeOutputMaterial');L(ti.outputs[0],mx.inputs[0]);L(tr.outputs[0],mx.inputs[1]);L(e.outputs[0],mx.inputs[2]);L(mx.outputs[0],o.inputs[0])
    for s in(-1,1):
        x=s*3.45;y=.35;box(.34,.3,.24,mat('jet',(.05,.055,.065),.5),(x,y,1.03),bev=.02);cyl(.05,.1,chrome,(x,y,1.2));panel(2.45*s,5.0,pm,(x,y,3.62),(math.pi/2,0,0));lamp('POINT',(x,y-.6,2.4),None,60,(.8,.9,1),shadow_soft_size=.8)
    ms=[mat('cf%d'%i,hexc(c),.5,emit=hexc(c),es=.25) for i,c in enumerate(('ffbe50','0b5ae8','ff5a50','ffffff','7ccaff','f0509e'))]
    for j,m in enumerate(ms):
        def f(bm):
            for _ in range(150):
                p=Vector((rn.uniform(-5.2,5.2),rn.uniform(-2.6,4.2),rn.uniform(1.0,6.4)));q=Quaternion((rn.uniform(-1,1),rn.uniform(-1,1),rn.uniform(-1,1),rn.uniform(-1,1))).normalized()
                bm.faces.new([bm.verts.new(p+q@Vector((a,b,0))) for a,b in((-.055,-.026),(.055,-.026),(.055,.026),(-.055,.026))])
            for _ in range(60):
                x,y,a=rn.uniform(-5.6,5.6),rn.uniform(-.2,5),rn.uniform(0,6.3);bm.faces.new([bm.verts.new((x+u*math.cos(a)-v*math.sin(a),y+u*math.sin(a)+v*math.cos(a),.918+j*.001)) for u,v in((-.055,-.026),(.055,-.026),(.055,.026),(-.055,.026))])
        mesh('confetti',f,m,0,False)
    shoot((.6,-6.9,2.0),(.0,2.2,2.95),28,8.6,f=8)
@cover('festival-changeovers')
def _():
    # The side of a festival stage: one kit rolls on from the ramp side while the other waits to roll off
    park(sun=(-6,-8,5),warm=(1,.84,.64),power=3.2,top='4c93e4',low='ffd9ac',tree=('55754d','3b5a3d'));deck(13,6.2,.7,3.1)
    for x in(-6,6):
        for y in(.5,5.8):truss((x,y,.1),(x,y,5.6),.3,.42)
    for y in(.5,5.8):truss((-6.2,y,5.6),(6.2,y,5.6),.3,.42)
    box(13,6.4,.12,mat('roof2',hexc('0b5ae8'),.6),(0,3.1,5.95),bev=.02)
    for x in(-3.6,-1.8,0,1.8,3.6):parcan(aim((x,.5,5.2),(x*.8,2.6,.8)),WARM,7)
    a=grp((-1.75,2.3,.71),(0,0,.2));rollriser(a,2.5,2.0,.34);drums(grp((0,-.05,.35),parent=a),hexc('0b5ae8'));b=grp((1.95,3.0,.71),(0,0,-.16));rollriser(b,2.5,2.0,.34);drums(grp((0,-.05,.35),parent=b),hexc('d8432f'))
    ye=mat('spk',hexc('ffc928'),.7)
    for q in(-1,1):box(.34,.05,.004,ye,(-1.75+q*1.35,.98,.714),(0,0,.2),bev=0);box(.05,.34,.004,ye,(-1.75+q*1.52,1.1,.714),(0,0,.2),bev=0)
    amp(grp((4.3,3.4,.71),(0,0,-.3),1.15));rcase(grp((-4.5,2.2,.71),(0,0,.25)),1.1,.6,.7,'33435a')
    shoot((-.5,-6.0,2.3),(.1,2.3,1.75),31,8,f=8)
@cover('concerts')
def _():
    show([(-3.6,(-5.4,1.2,.9),BLUE),(-1.8,(-2.6,1.4,.9),BLUE),(0,(0,3.2,1.1),GOLD),(1.8,(2.6,1.4,.9),BLUE),(3.6,(5.4,1.2,.9),BLUE)],240,.95,.55,180)
    for s in(-1,1):array(s*6.4,.6,6.6,10,.04,.7,1.25,s*.14);[speaker(grp((s*6.4,.4,z)),1.4,.9,.72) for z in(0,.76)]
    lamp('AREA',(-6,-6,4),(-6,.6,4),150,CYAN,size=2);lamp('AREA',(6,-6,4),(6,.6,4),150,CYAN,size=2)
    shoot((0,-8.6,2.1),(0,2.2,3.5),25,10,f=9)
S[A['name']]()
