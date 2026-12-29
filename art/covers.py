# usage: covers.py name=SLUG out=... res=... spp=...
exec(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'kit.py')).read())
NAVY=(27,36,48);BL=(11,90,232);MUT=(112,128,150)
def pagelines(d,F,x,y,w,n,gap=44,c=(196,205,218)):
    for i in range(n):d.rounded_rectangle((x,y+i*gap,x+w*(1 if i%3 else .82),y+i*gap+12),6,fill=c)
def drops(p0,p1,r=.03,m=None,sag=.0):pass
S={}
def cover(n):
    def w(f):S[n]=f;return f
    return w
# Where each cover happens. Small gear sits on a table, and big gear stands in a room or on a stage.
SET.update({n:dict(at='desk:stage') for n in ('audio-mixers','av-technician','di-box','how-to-use-a-microphone','microphone-choice','show-calling','video-switchers','wireless-microphones','production','stage-plot')})
SET.update({n:dict(at='desk:room') for n in ('av-cables','av-glossary','hdmi-vs-sdi','presenting-on-stage','fundamentals','connect-laptop-to-projector','captions','no-signal','signal-flow','event-wifi','breakout-rooms')})
SET.update({n:dict(at='deck',back=3.4) for n in ('feedback','how-to-mix-sound','first-day-on-a-crew','event-power','types-of-stage-lights','audio','video','lighting','dmx-lighting')})
SET.update({n:dict(at='meeting',back=3) for n in ('slide-size','projection-screen-size','led-vs-projection')})
SET['live-stream-sound']=SET['record-an-event']=dict(at='desk:stage');SET['remote-speakers']=dict(at='desk:room');SET['lighting-cues']=dict(at='desk:stage');SET['gobos-and-haze']=dict(at='deck',back=9,dim=.3)
SET['breakout-rooms']=dict(at='desk:room',dim=.8)
SET['led-pixel-pitch']=dict(at='deck',back=6)
SET.update({'stage-lighting':dict(at='deck',back=4.4,dim=.62),'color-temperature':dict(at='deck',back=9,dim=.12),'uplighting':dict(at='meeting',back=3.4,dim=.2),'how-to-focus-stage-lights':dict(at='deck',back=4.6,dim=.55),'small-stage-lighting':dict(at='hall',back=3.2,dim=.6),'follow-spot':dict(at='hall',back=5.2,dim=.5),'video':dict(at='deck',back=6)})
@cover('bg-room')
def _():
    place('meeting',4.2,1.0);plant(grp((-2.6,3.4,0)));plant(grp((2.9,3.5,0),(0,0,2),1.1),1.5,8);shoot((0,-4,1.3),(0,2,1.3),30,f=8)
@cover('bg-stage')
def _():
    place('stage',4.6,1.0);dk=wood('deck','b98656','a57446');box(9,3.0,.06,dk,(0,3,.52),bev=.008);box(9,.04,.5,black,(0,1.52,.25),bev=.004)
    openspk(grp((-2.9,2.2,.55),(0,0,.22),1.1));openspk(grp((2.9,2.2,.55),(0,0,-.22),1.1));shoot((0,-4,1.45),(0,2,1.45),30,f=8)
@cover('audio-mixers')
def _():
    studio();deskgear(grp((-.72,.05,0),(0,0,.16)),False,8,1.05);deskgear(grp((.66,.1,0),(0,0,-.14)),True,12,1.35);shoot((0,-2.25,1.75),(0,-.02,.16),40)
@cover('av-glossary')
def _():
    studio();w=mat('tx',(.03,.036,.05),.35);b=mat('tb',hexc('0b5ae8'),.35);a=mat('ta',hexc('7ccaff'),.35)
    for s,z,x,y,r,m,k in(('FOH',.3,-1.12,.1,.12,w,.74),('SDI',.3,1.16,.05,-.14,b,.74),('IMAG',.27,.06,.95,0,w,.66),('DMX',.21,-.12,-.5,.04,a,.5),('XLR',.17,1.05,-.85,-.1,w,.38)):text(s,k,m,(x,y,z),(math.pi/2,0,r),.09)
    shoot((.15,-3.7,1.35),(.06,-.05,.36),42)
@cover('av-rfp')
def _():
    studio();
    def f(im,d,F):
        d.rectangle((0,0,900,150),fill=BL);d.text((60,48),'Request for Proposal',font=F(52),fill='white');y=205
        for h in('Event and dates','Rooms','Schedule','Equipment','Crew'):d.text((60,y),h,font=F(36),fill=BL);pagelines(d,F,60,y+58,780,2);y+=182
    for i,(x,r) in enumerate(((.09,-.12),(-.05,.05))):paper(grp((x,.02,.03+i*.02),(0,0,r)),1.2,1.6,'blank%d'%i,lambda im,d,F:pagelines(d,F,60,80,780,20))
    paper(grp((0,0,.075),(0,0,-.04)),1.2,1.6,'rfp',f)
    g=grp((.62,-.32,.13),(0,math.pi/2,.9));cyl(.028,.8,mat('pen',hexc('0b5ae8'),.25,.3),(0,0,0),parent=g,bev=.006);cyl(.028,.1,chrome,(0,0,.45),r2=.006,parent=g);cyl(.03,.05,chrome,(0,0,-.2),parent=g);handheld(grp((-.98,.25,.14),(math.pi/2,0,.5)))
    shoot((.1,-2.0,1.75),(0,-.02,.0),40)
@cover('av-technician')
def _():
    studio();headset_flat(grp((-.72,-.42,0),(0,0,-.2),1.05));deskgear(grp((.42,.62,0),(0,0,-.16)),True,12,1.55)
    t=mat('gaff',(.03,.032,.037),.85);cyl(.24,.14,t,(.5,-.62,.07),bev=.01,seg=64);cyl(.13,.145,mat('core',(.35,.25,.15),.8),(.5,-.62,.071),seg=64);cyl(.115,.147,mat('hole',hexc('cfdcec'),.8),(.5,-.62,.0715),seg=64)
    shoot((0,-3.0,1.95),(-.02,-.02,.1),44)
def room(g,m,rows=3,c=WARM):
    wl=mat('rw',hexc('ffffff'),.7);box(1.3,1.5,.05,mat('rf',hexc('dcebfa'),.6),(0,0,.025),parent=g,bev=.01);box(1.3,.05,.75,wl,(0,.75,.4),parent=g,bev=.008);box(.05,1.5,.75,wl,(-.65,0,.4),parent=g,bev=.008)
    panel(.8,.45,m,(.03,.715,.46),(math.pi/2,0,0),g)
    for r in range(rows):
        for k in range(4):x=-.38+k*.27;y=.25-r*.3;box(.15,.14,.035,fabric,(x,y,.13),parent=g,bev=.01);box(.15,.03,.15,fabric,(x,y-.07,.21),parent=g,bev=.01);rod((x,y,.05),(x,y,.12),.012,chrome,g)
    l=lamp('AREA',(0,0,1.6),None,16,c,size=.7);l.parent=g
@cover('breakout-rooms')
def _():
    studio()
    for x,m in((-1.5,imgmat('r1','wall.png',2.4)),(0,imgmat('r2','eq.png',2.2)),(1.5,imgmat('r3','meters.png',2.2))):room(grp((x,0,.02)),m)
    shoot((1.9,-4.4,3.5),(.03,.02,.2),44)
@cover('color-temperature')
def _():
    studio(dim=.13);panel(9,6,mat('cyc',(.7,.7,.7),.8),(0,1.5,2),(math.pi/2,0,0))
    for s,c in((-1,(1,.45,.13)),(1,(.25,.52,1))):
        g=grp((s*1.0,-.15,.62),(0,0,-s*.42));cyl(.27,.5,satin,(0,-.08,0),(math.pi/2,0,0),parent=g,bev=.03,seg=64);cyl(.3,.06,black,(0,.2,0),(math.pi/2,0,0),parent=g,bev=.01,seg=64);cyl(.24,.02,emis(c,16),(0,.225,0),(math.pi/2,0,0),parent=g,seg=64)
        for a in range(6):box(.02,.36,.03,black,(.28*math.cos(a*math.pi/3),-.1,.28*math.sin(a*math.pi/3)),(0,-a*math.pi/3,0),parent=g,bev=.004)
        for k in(-1,1):box(.03,.07,.5,satin,(k*.33,0,-.18),parent=g,bev=.01)
        box(.69,.1,.03,satin,(0,0,-.43),parent=g,bev=.01);cyl(.2,.03,satin,(0,0,-.6),parent=g,bev=.01);cyl(.03,.2,satin,(0,0,-.52),parent=g)
        lamp('SPOT',(s*.85,.15,.65),(-s*.0+s*.55,1.5,1.0),190,c,spot_size=1.25,spot_blend=.8,shadow_soft_size=.12)
    ball(.3,mat('ref',(.8,.8,.8),.55),(0,.35,.3))
    lamp('AREA',(-1.6,-.8,1.0),(0,.35,.3),16,(1,.45,.13),size=.5);lamp('AREA',(1.6,-.8,1.0),(0,.35,.3),16,(.25,.52,1),size=.5)
    shoot((0,-3.6,1.15),(0,.2,.62),42)
def quote(name,tot,hi):
    def f(im,d,F):
        d.rectangle((0,0,900,26),fill=hi);d.text((60,80),name,font=F(78),fill=NAVY)
        for i,t in enumerate(('Equipment','Crew','Rehearsal','Venue services')):y=250+i*105;d.text((60,y),t,font=F(38,500),fill=MUT);d.rounded_rectangle((660,y+8,840,y+34),10,fill=(196,205,218));d.line((60,y+74,840,y+74),fill=(224,229,236),width=3)
        d.text((60,740),'Total',font=F(52),fill=NAVY);d.text((840,740),tot,font=F(66),fill=hi,anchor='ra')
    return f
@cover('compare-av-quotes')
def _():
    studio();paper(grp((-.66,0,.03),(0,0,.09)),1.2,1.25,'qa',quote('Bid A','$5,900',(18,85,168)));paper(grp((.66,.02,.03),(0,0,-.07)),1.2,1.25,'qb',quote('Bid B','$5,700',(18,85,168)))
    g=grp((.3,-.38,.17),(.12,.06,-.75));torus(.3,.028,chrome,parent=g);cyl(.29,.012,mat('gl',(.85,.93,1),.05),(0,0,0),parent=g,seg=64);gm=bpy.data.materials['gl'].node_tree.nodes['Principled BSDF'];gm.inputs['Transmission Weight'].default_value=1;gm.inputs['IOR'].default_value=1.12;cyl(.045,.62,satin,(0,-.62,0),(math.pi/2,0,0),parent=g,bev=.015)
    shoot((0,-1.85,1.9),(0,-.03,0),36)
def checkf(im,d,F):
    d.text((70,90),'Before Doors Open',font=F(64),fill=NAVY)
    for i,t in enumerate(('Microphones','Slides and clicker','Video sound','Recording','Backup laptop')):
        y=240+i*150;d.rounded_rectangle((70,y,140,y+70),14,outline=BL,width=7,fill=BL if i<4 else 'white');d.text((180,y+8),t,font=F(48,500),fill=NAVY)
        if i<4:d.line((86,y+36,102,y+52,126,y+20),fill='white',width=10,joint='curve')
@cover('conference-av-equipment-checklist')
def _():
    studio();paper(grp((-.42,.05,.06),(0,0,.12)),1.15,1.4,'chk',checkf,True);handheld(grp((.52,.42,.14),(math.pi/2,0,2.55),1.15));g=grp((.98,-.12,.05),(0,0,-.35));box(.17,.52,.08,satin,(0,0,0),parent=g,bev=.035);cyl(.045,.02,mat('btnb',hexc('0b5ae8'),.4),(0,.12,.045),parent=g);cyl(.035,.02,mat('btng',(.25,.27,.3),.4),(0,0,.045),parent=g)
    shoot((.05,-2.1,1.95),(.08,-.02,0),40)
def stage_bits():pass
@cover('confidence-monitor')
def _():
    studio();deck=mat('dk',hexc('dcebfa'),.3);box(9,3.4,.1,deck,(0,-1.2,-.04));box(9,.03,.03,emis(hexc('4b9bff'),8),(0,.5,.0),bev=0)
    def f(im,d,F):
        d.rectangle((0,0,1280,720),fill=(239,247,255));d.rounded_rectangle((40,40,840,490),14,fill=BL);d.text((90,120),'Quarterly',font=F(104),fill='white');d.text((90,240),'Results',font=F(104),fill='white');d.text((900,60),'NEXT',font=F(40),fill=BL);d.rounded_rectangle((900,125,1240,316),10,fill=(143,208,255));d.text((40,535),'04:32',font=F(150),fill=(18,85,168));d.text((560,590),'Pause for applause',font=F(58,500),fill=NAVY)
    g=grp((0,-.35,.02),(0,0,0));t=grp((0,0,.42),(math.radians(-32),0,0),parent=g);box(1.75,.09,1.03,black,(0,.05,0),parent=t,bev=.02);panel(1.68,.945,tex('dsm',1280,720,f,2.1),(0,0,0),(math.pi/2,0,0),t)
    for r in range(5):
        for k in range(-7,8):
            o=box(.42,.1,.5,fabric,(k*.55+(.27 if r%2 else 0),2.6+r*.95,-.55),bev=.05)
    for x in(-2.6,-1.3,1.3,2.6):ball(.07,emis(BLUE if abs(x)>2 else WARM,60),(x,12,3.2))
    for x in(-2.2,2.2):head((x,11.5,4.3),(x*.3,0,-1),BLUE,300,9,.6,.25)
    shoot((.75,-3.1,1.55),(0,.15,.5),36,2.9)
@cover('di-box')
def _():
    studio();g=grp((0,.1,.02),(0,0,-.36));m=mat('dibody',hexc('0b5ae8'),.38,.55);box(1.15,.8,.5,m,(0,0,.27),parent=g,bev=.03);
    for s in(-1,1):box(.03,.86,.56,satin,(s*.585,0,.28),parent=g,bev=.02)
    y=-.405
    for x in(-.32,.04):cyl(.1,.03,chrome,(x,y-.01,.27),(math.pi/2,0,0),parent=g,bev=.006,seg=6);cyl(.055,.036,black,(x,y-.012,.27),(math.pi/2,0,0),parent=g)
    for i in range(2):box(.07,.02,.12,black,(.27+i*.16,y,.27),parent=g,bev=.004);box(.04,.05,.05,white,(.27+i*.16,y-.01,.29 if i else .25),parent=g,bev=.006)
    text('DI',.3,mat('w',(.85,.88,.92),.4),(0,-.12,.525),(0,0,0),.003,g);text('INPUT',.06,mat('w2',(.85,.88,.92),.4),(-.32,y-.002,.42),parent=g,ext=.001);text('THRU',.06,bpy.data.materials['w2'],(.04,y-.002,.42),parent=g,ext=.001)
    # instrument plug and cable
    p=grp((-.32,y-.13,.27),(0,0,0),parent=g);cyl(.03,.34,chrome,(0,.16,0),(math.pi/2,0,0),parent=p);cyl(.062,.34,mat('pl',(.5,.52,.55),.25,1),(0,-.12,0),(math.pi/2,0,0),parent=p,bev=.012);tube([(0,-.28,0),(0,-.62,-.03),(-.2,-1.0,-.2),(-.8,-1.1,-.24),(-1.7,-.5,-.24),(-2.8,.2,-.24)],.028,black,p)
    x=grp((.95,-.52,.115),(0,0,.95));xlr(x);tube([(0,-.36,0),(0,-.7,-.05),(.3,-1.0,-.08),(.9,-1.1,-.08),(1.8,-.6,-.08)],.034,black,x)
    shoot((-.25,-2.7,1.5),(.02,-.12,.2),43)
def moving(g,s=3.2,d=(0,-1,-.3),color=BLUE):pass
@cover('dmx-lighting')
def _():
    studio()
    truss((-4,.6,2.28),(4,.6,2.28))
    for x,t,c in((-1.25,(-2.6,-1.4,-1.2),BLUE),(0,(0,-1.7,-1.2),CYAN),(1.25,(2.6,-1.4,-1.2),BLUE)):
        n=len(bpy.data.objects);head((x,.6,2.1),t,c,120,3.6,.42,.7)
    shoot((.55,-3.0,1.0),(0,.4,1.5),40,3.4,ev=.5)
@cover('event-av-cost')
def _():
    studio();
    def f(im,d,F):
        d.text((60,70),'AV Budget',font=F(80),fill=NAVY)
        for i,(t,v) in enumerate((('Main room','3,200'),('Breakout rooms','1,100'),('Crew','2,400'),('Venue services','600'),('Travel','300'))):y=230+i*110;d.text((60,y),t,font=F(44,500),fill=NAVY);d.text((840,y),v,font=F(44,500),fill=MUT,anchor='ra');d.line((60,y+80,840,y+80),fill=(224,229,236),width=3)
        d.text((60,800),'Subtotal',font=F(52),fill=NAVY);d.text((840,796),'$7,600',font=F(60),fill=BL,anchor='ra')
    paper(grp((-.52,.02,.03),(0,0,.1)),1.2,1.27,'bud',f);g=grp((.7,0,.02),(.05,0,-.16));box(.86,1.2,.12,satin,(0,0,.06),parent=g,bev=.045)
    def lcd(im,d,F):d.rectangle((0,0,740,220),fill=(9,26,48));d.text((700,110),'7,600',font=F(150),fill=(125,205,255),anchor='rm')
    panel(.72,.214,tex('lcd',740,220,lcd,1.5),(0,.42,.123),(0,0,0),g)
    for r in range(4):
        for k in range(4):box(.14,.14,.05,mat('k%d%d'%(r,k),hexc('7ccaff') if k==3 else (.5,.53,.58),.45),(-.285+k*.19,.17-r*.19,.135),parent=g,bev=.02)
    shoot((.05,-2.0,1.95),(.08,-.03,.02),39)
@cover('feedback')
def _():
    studio();openspk(grp((.85,.35,0),(0,0,-.55),1.05));handheld(grp((-.95,-.35,.62),(-1.12,0,-1.02),.95))
    for i in range(4):
        o=torus(.2+i*.17,.011,emis(AMBER,9-i*1.6),(.42-i*.24,-.02-i*.1,.72-i*.012),(math.pi/2,0,-1.18),arc=(-.8,.8));o.rotation_euler=(math.pi/2,0,math.pi+.33)
    st=grp((-.7,-.2,0));cyl(.2,.03,black,(0,0,.015),parent=st,bev=.008,seg=64);cyl(.016,.66,chrome,(0,0,.35),parent=st);cyl(.03,.09,black,(0,0,.69),parent=st,bev=.006)
    shoot((-.05,-3.4,1.25),(0,0,.62),44)
@cover('hdmi-vs-sdi')
def _():
    studio();a=grp((-.42,-.05,.16),(0,0,-1.18),1.35);hdmi(a);tube([(0,-.7,0),(0,-1.0,0),(-.1,-1.5,-.04),(.2,-2.3,-.05)],.05,black,a);b=grp((.46,-.05,.2),(0,0,1.18),1.35);bnc(b);tube([(0,-.46,0),(0,-.8,-.03),(.1,-1.4,-.08),(-.2,-2.3,-.08)],.05,mat('sdi',hexc('0b5ae8'),.4),b)
    shoot((0,-2.4,1.5),(0,-.05,.1),46)
@cover('imag')
def _():
    studio();
    def f(im,d,F):
        from PIL import Image
        im.paste(Image.open('lectern.png').convert('RGB').resize(im.size),(0,0))
    screen(grp((.95,3.4,0)),3.6,2.025,tex('live',1280,720,f,.8),True,1.65)
    g=grp((-.75,-.75,.0),(0,0,-.28));tripod3(g,1.05);c=grp((0,0,1.08),parent=g,s=.95);camera_gear(c)
    v=grp((-.3,-.22,.36),parent=c);box(.44,.04,.29,black,(0,.02,0),parent=v,bev=.012);panel(.4,.235,tex('vf',1280,720,f,.9),(0,-.004,0),(math.pi/2,0,0),v);box(.03,.03,.22,black,(.25,.02,-.02),parent=v)
    rod((.17,-.2,.1),(.5,-.75,-.12),.018,satin,c)
    shoot((-.35,-3.2,1.75),(.1,.6,1.28),36,2.7)
@cover('in-house-av')
def _():
    studio();g=grp((-.95,.35,0),(0,0,.3));box(.95,.7,1.75,black,(0,0,.875),parent=g,bev=.02)
    for i in range(7):
        z=.2+i*.225;box(.84,.03,.2,satin,(0,-.352,z),parent=g,bev=.006)
        if i%3==1:
            for k in range(10):box(.04,.02,.04,emis(hexc('7ccaff' if k%4 else '7ccaff'),5),(-.33+k*.073,-.372,z),parent=g,bev=.004)
        elif i%3==2:panel(.4,.13,imgmat('rk%d'%i,'meters.png',1.6),(-.15,-.37,z),(math.pi/2,0,0),g);cyl(.05,.04,chrome,(.28,-.38,z),(math.pi/2,0,0),parent=g)
        else:
            for k in range(8):cyl(.03,.03,black,(-.32+k*.09,-.375,z),(math.pi/2,0,0),parent=g);torus(.03,.005,chrome,(-.32+k*.09,-.392,z),(math.pi/2,0,0),g)
    h=grp((.7,.1,0),(0,0,-.3));rcase(h,1.25,.75,.75);rcase(grp((-.12,.02,.87),(0,0,.1),parent=h),.95,.62,.45,'7ccaff')
    shoot((0,-3.9,1.5),(-.05,.1,.78),44)
def ledpix(g,nx,ny,p,img='wall.png',es=6,x0=0.,x1=1.,y0=0.,y1=1.):
    from PIL import Image
    im=Image.open(img).convert('RGB');me=bpy.data.meshes.new('px');bm=bmesh.new();cl=bm.loops.layers.color.new('c');box(nx*p,.06,ny*p,mat('mask',(.006,.006,.008),.7),(0,.034,ny*p/2),parent=g,bev=.004)
    for i in range(nx):
        for j in range(ny):
            c=im.getpixel((int((x0+(x1-x0)*(i+.5)/nx)*im.width),int((y0+(y1-y0)*(1-(j+.5)/ny))*im.height)));x=(i+.5-nx/2)*p;z=(j+.5)*p;vs=[bm.verts.new((x+p*.31*math.cos(a*math.pi/4),0,z+p*.31*math.sin(a*math.pi/4))) for a in range(8)];f=bm.faces.new(vs)
            for l in f.loops:l[cl]=(*c_lin(c),1)
    bm.to_mesh(me);bm.free();m=bpy.data.materials.new('px');m.use_nodes=True;n=m.node_tree;n.nodes.clear();v=n.nodes.new('ShaderNodeVertexColor');v.layer_name='c';e=n.nodes.new('ShaderNodeEmission');e.inputs[1].default_value=es;o=n.nodes.new('ShaderNodeOutputMaterial');n.links.new(v.outputs[0],e.inputs[0]);n.links.new(e.outputs[0],o.inputs[0]);ob=bpy.data.objects.new('px',me);link(ob,m,g);return ob
def c_lin(c):return tuple(((v/255+.055)/1.055)**2.4 if v>10 else v/255/12.92 for v in c)
@cover('led-pixel-pitch')
def _():
    studio();g=grp((0,0,.02),(0,0,.0));ledpix(g,116,52,.028,es=5,x0=.25,x1=1,y0=.1,y1=.95)
    shoot((1.55,-1.0,.82),(.35,0,.72),32,1.45,1.1)
@cover('led-vs-projection')
def _():
    studio();w=grp((-1.12,.95,.1),(0,0,.24));ledpix(w,62,38,.03,es=4.5,x0=.2,x1=.85);box(1.9,.34,.1,black,(0,.08,-.05),parent=w,bev=.01)
    for x in(-.62,0,.62):box(.012,.004,1.14,mat('seam',(.03,.032,.036),.6),(x,-.004,.57),parent=w,bev=0)
    fastfold(grp((1.12,1.0,0),(0,0,-.24)),1.72,.968,tex('pj1',1280,720,projected,1.35),.78)
    g=grp((-.12,-.8,.4),(0,0,math.pi-.62),.5);projector(g);t=grp((-.12,-.8,0),(0,0,-.62),.86);box(.86,.74,.035,black,(0,0,.45),parent=t,bev=.01);box(.86,.74,.03,black,(0,0,.14),parent=t,bev=.01);[rod((a*.39,b*.33,.03),(a*.39,b*.33,.45),.014,satin,t) for a in(-1,1) for b in(-1,1)];[cyl(.03,.02,black,(a*.39,b*.33,.03),(0,math.pi/2,0),parent=t) for a in(-1,1) for b in(-1,1)];beamcone((.03,-.6,.52),(1.1,.92,.78),.05,.56,CYAN,.75)
    shoot((-.25,-3.8,1.85),(.02,.2,.62),41)
@cover('microphone-choice')
def _():
    studio();handheld(grp((-.8,.05,-.024),(0,0,.4),1.25));st=grp((.02,-.1,0));cyl(.16,.03,satin,(0,0,.015),parent=st,bev=.008,seg=64);rod((0,0,.02),(0,0,.42),.012,chrome,st);l=grp((0,-.02,.52),(0,0,.3),1.6,st);lav(l);bodypack(grp((.38,-.32,0),(0,0,-.2),1.05));tube([(.02,-.1,.4),(.04,-.06,.25),(.08,.02,.05),(.18,-.02,.02),(.24,-.12,.1),(.27,-.3,.42),(.31,-.31,.56),(.32,-.31,.46)],.011,black)
    # headworn microphone, resting on its ear hooks
    h=grp((1.12,-.12,-.235),(0,0,-.5),1.15);tn=satin;R=.3
    tube([(R*math.cos(a),R*.9*math.sin(a),.42) for a in [math.pi*(-.02+1.04*i/12) for i in range(13)]],.017,tn,h)
    for s in(-1,1):tube([(s*R,0,.42),(s*(R+.0),-.07,.5),(s*(R),-.15,.44),(s*R,-.13,.3)],.017,tn,h)
    tube([(-R,-.1,.42),(-R*1.02,-.26,.34),(-R*.8,-.42,.26),(-R*.5,-.5,.23)],.013,tn,h);ball(.032,mat('hf',(.02,.02,.022),.9),(-R*.46,-.51,.23),(1.3,1,1),h)
    lamp('AREA',(.8,-2.4,1.8),(.4,0,.4),60,(1,.97,.92),size=1.2);shoot((.1,-3.5,1.25),(.13,0,.5),43)
@cover('how-to-use-a-microphone')
def _():
    # a handheld in a stand clip, tilted to speak into, and a gooseneck on its base
    studio();st=grp((-.42,.05,0));cyl(.34,.035,satin,(0,0,.018),parent=st,bev=.01,seg=96);rod((0,0,.03),(0,0,.55),.022,satin,st);g=grp((0,.2,.42),(.62,0,0),1.0,st);st.rotation_euler=(0,0,-.75)
    handheld(g);cyl(.108,.17,black,(0,0,.3),r2=.125,parent=g,bev=.01,seg=48);cyl(.036,.12,black,(0,0,.56),parent=st,bev=.01)
    b=grp((.78,-.02,0),(0,0,-.3));box(.44,.34,.09,satin,(0,0,.045),parent=b,bev=.03);cyl(.045,.02,emis(hexc('4fe39a'),5),(0,-.1,.095),parent=b,bev=.004,seg=48)
    tube([(0,.06,.08),(0,.07,.35),(0,.06,.66),(-.03,-.02,.9),(-.1,-.17,.98)],.017,black,b);k=grp((-.1,-.17,.98),(1.25,0,-.55),1,b);cyl(.03,.12,satin,(0,0,.04),parent=k,bev=.006);ball(.062,mat('gf',(.02,.021,.024),.95),(0,0,.15),(1,1,1.3),k)
    lamp('AREA',(.8,-2.4,1.8),(.2,0,.6),60,(1,.97,.92),size=1.2);shoot((0,-3.2,1.2),(.1,0,.6),50)
@cover('pa-system')
def _():
    studio();openspk(grp((-.72,.1,0),(0,0,.3),1.05));speaker(grp((.72,.25,0),(0,0,-.28)),1.0,.75,.78);g=grp((.72,.25,.8),(0,0,-.28));rod((0,0,0),(0,0,.36),.028,satin,g);speaker(grp((0,0,.34),parent=g),.5,.42,.78)
    lamp('AREA',(.6,-3.2,2.4),(0,0,.8),90,(.9,.95,1),size=1.6);shoot((0,-4.3,1.35),(.02,.1,.98),42)
@cover('projection-screen-size')
def _():
    studio();fastfold(grp((0,.6,0)),2.5,1.406,tex('ps',1280,720,projected,1.35),1.12);am=emis(AMBER,2.5);y=.35
    rod((-1.25,y,2.0),(1.25,y,2.0),.01,am);rod((-1.5,y,.42),(-1.5,y,1.82),.012,am)
    for s in(-1,1):rod((s*1.25,y,1.94),(s*1.25,y,2.06),.01,am);rod((-1.56,y,1.12+s*.7),(-1.44,y,1.12+s*.7),.012,am)
    tw=emis((.004,.05,.26),1);text('12 ft',.2,tw,(0,y,2.2),ext=.004);text('6.75 ft',.19,tw,(-1.98,y,1.12),ext=.004)
    cm=chair()
    for y in(-.5,-1.15):
        for k in range(9):o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(-1.6+k*.4,y,0);o.scale=(.63,)*3
    shoot((.35,-4.6,1.75),(-.28,.2,1.18),41,4.9)
@cover('run-of-show')
def _():
    studio();
    def f(im,d,F):
        d.text((60,60),'Run of Show',font=F(76),fill=NAVY);rows=(('Q01','8:58','Stand by'),('Q02','9:00','Music fades'),('Q03','9:04','Video, go'),('Q04','9:06','Host mic on'),('Q05','9:45','Panel'))
        for i,(q,t,x) in enumerate(rows):
            y=200+i*128
            if i==2:d.rounded_rectangle((36,y-26,864,y+86),16,fill=(214,237,255))
            d.text((60,y),q,font=F(46),fill=BL);d.text((210,y),t,font=F(46,500),fill=MUT);d.text((390,y),x,font=F(46,500),fill=NAVY);d.line((60,y+92,840,y+92),fill=(224,229,236),width=3)
    paper(grp((-.42,0,.06),(0,0,.1)),1.2,1.2,'ros',f,True)
    g=grp((.72,.12,.0),(0,0,-.2));cyl(.36,.12,satin,(0,0,.06),parent=g,bev=.03,seg=96)
    def w(im,d,F):
        d.rectangle((0,0,800,800),fill=(240,244,250))
        for i in range(60):
            a=i*math.pi/30;r=330 if i%5 else 295;d.line((400+r*math.sin(a),400-r*math.cos(a),400+360*math.sin(a),400-360*math.cos(a)),fill=NAVY,width=10 if i%5==0 else 4)
        for i in range(12):a=i*math.pi/6;d.text((400+235*math.sin(a),400-235*math.cos(a)),str(i*5 or 60),font=F(52),fill=NAVY,anchor='mm')
        d.line((400,460,400+260*math.sin(.8),400-260*math.cos(.8)),fill=(18,85,168),width=14);d.ellipse((370,370,430,430),fill=NAVY)
    cyl(.325,.008,tex('sw',800,800,w),(0,0,.123),parent=g,seg=96)
    me=g.children[-1];uv=me.data.uv_layers.new()
    for lp in me.data.loops:c=me.data.vertices[lp.vertex_index].co;uv.data[lp.index].uv=(.5+c.x/.8*.98,.5+c.y/.8*.98)
    torus(.335,.022,chrome,(0,0,.12),parent=g);cyl(.05,.1,chrome,(0,.42,.07),(math.pi/2,0,0),parent=g,bev=.01)
    shoot((.05,-2.0,1.9),(.08,0,.0),40)
@cover('signal-flow')
def _():
    studio();laptop(grp((-1.45,-.35,0),(0,0,.35),.95));g=grp((-.1,-.1,0),(0,0,.05));box(.95,.55,.16,satin,(0,0,.1),parent=g,bev=.02)
    for r in range(2):
        for k in range(8):box(.075,.075,.03,emis(hexc('ff5a4a') if (r,k)==(0,2) else hexc('7ccaff') if (r,k)==(1,3) else hexc('0b5ae8'),4) if (r+k)%2==0 else mat('kk',(.35,.37,.41),.4),(-.36+k*.103,-.14+r*.14,.19),parent=g,bev=.01)
    screen(grp((1.25,.95,0),(0,0,-.2)),1.35,.76,imgmat('sf','wall.png',1.7),True,.68);speaker(grp((1.5,-.45,0),(0,0,-.35)),.42,.36,.72)
    b=emis(hexc('5aa8ff'),7);a=emis(AMBER,7);tube([(-1.02,-.2,.03),(-.85,-.1,.02),(-.7,-.05,.02),(-.57,-.08,.05)],.014,b);tube([(.38,.0,.05),(.6,.1,.02),(.75,.6,.02),(1.05,.9,.02),(1.22,1.02,.05),(1.24,1.03,.34)],.014,b);tube([(.38,-.16,.05),(.65,-.25,.02),(.95,-.5,.02),(1.3,-.42,.04)],.014,a)
    shoot((-.05,-3.95,2.0),(.05,.1,.34),40)
@cover('slide-size')
def _():
    studio()
    def f(im,d,F):
        from PIL import Image
        d.rectangle((0,0,1920,1080),fill=(3,5,10));w=Image.open('wall.png').convert('RGB').resize((2300,1080)).crop((450,0,1890,1080));im.paste(w,(240,0));d.text((360,300),'4:3 slide',font=F(170),fill='white');d.text((364,520),'on a 16:9 screen',font=F(84,500),fill=(200,222,250))
    screen(grp((0,.4,0)),2.7,1.52,tex('sl',1920,1080,f,1.7),True,1.02);a=emis(AMBER,7)
    for sx in(-1,1):
        for sz in(-1,1):
            x=sx*(1440/1920*1.35);z=1.02+sz*.7;rod((x,.37,z),(x-sx*.22,.37,z),.012,a);rod((x,.37,z),(x,.37,z-sz*.22),.012,a)
    shoot((.55,-3.9,1.25),(0,.3,.95),44)
def lectern(g,lit=.5):
    lec=mat('lec',(.05,.06,.08),.35);box(.62,.42,1.0,lec,(0,0,.52),parent=g,bev=.015);box(.72,.52,.05,lec,(0,0,.03),parent=g);box(.8,.55,.045,lec,(0,.02,1.09),(.22,0,0),parent=g);box(.5,.012,.62,mat('lf',hexc('0f55ad'),.4,emit=hexc('0b5ae8'),es=lit),(0,-.216,.56),parent=g,bev=.004)
    for s in(-1,1):rod((s*.16,.12,1.1),(s*.1,.14,1.38),.008,satin,g);rod((s*.1,.14,1.38),(s*.05,.2,1.47),.008,satin,g);cyl(.02,.08,satin,(s*.04,.2,1.49),(-1.1,0,0),parent=g)
@cover('stage-lighting')
def _():
    # From the side of the stage: two lights hang in front of the lectern, and one hangs behind it.
    studio(dim=.74,back=5.4);lectern(grp((0,0,0)),.35)
    for y,z in((-2.1,3.3),(1.9,3.3)):truss((-3.4,y,z),(3.4,y,z),.26,.36)
    for x,y,c,p,b in((-1.5,-2.1,WARM,330,.62),(1.5,-2.1,WARM,240,.62),(0,1.9,CYAN,420,.7)):head((x,y,3.14),(0,-.05,.85),c,p,2.35,.42,b)
    shoot((5.2,-6.4,1.7),(-.05,-.15,1.95),38,8.4)
@cover('stage-plot')
def _():
    studio()
    def f(im,d,F):
        d.rectangle((0,0,1600,1000),fill=(247,251,255))
        for i in range(0,1600,50):d.line((i,0,i,1000),fill=(214,230,246),width=3 if i%200==0 else 1)
        for i in range(0,1000,50):d.line((0,i,1600,i),fill=(214,230,246),width=3 if i%200==0 else 1)
        d.rounded_rectangle((120,110,1480,770),10,outline=(18,85,168),width=8);d.text((800,900),'AUDIENCE',font=F(58),fill=(18,85,168),anchor='mm');d.text((150,800),'Stage right',font=F(40,500),fill=(170,205,250));d.text((1450,800),'Stage left',font=F(40,500),fill=(170,205,250),anchor='ra')
        for i,x in enumerate((640,800,960,1120)):d.text((x,585),'P%d'%(i+1),font=F(44),fill=(18,85,168),anchor='mm')
        d.text((330,640),'L1',font=F(44),fill=(18,85,168),anchor='mm')
    panel(3.2,2.0,tex('plot',1600,1000,f,rough=.7),(0,0,.012),(0,0,0));box(3.24,2.04,.02,white,(0,0,0),bev=.004);lectern(grp((-.94,-.1,.012),s=.36))
    for i,x in enumerate((-.32,0,.32,.64)):lounge(x,.1,0);e=[o for o in bpy.data.objects if o.name.startswith('e')][-1]
    for o in [o for o in bpy.data.objects if o.type=='EMPTY' and o.name.startswith('e')]:o.scale=(.36,)*3;o.location.z=.012
    screen(grp((.0,.66,.012)),1.5,.56,imgmat('sp','wall.png',1.5),True,.45)
    for x,r in((-.6,.25),(.42,-.1)):
        w=grp((x,-.47,.014),(0,0,r))
        def f(bm):
            P=[(-.085,0),(.085,0),(.085,.045),(-.03,.15),(-.085,.15)];a=[bm.verts.new((-.13,y,z)) for y,z in P];b=[bm.verts.new((.13,y,z)) for y,z in P];bm.faces.new(a[::-1]);bm.faces.new(b)
            for i in range(5):bm.faces.new((a[i],a[(i+1)%5],b[(i+1)%5],b[i]))
        mesh('wedge',f,satin,0,False).parent=w;panel(.23,.135,mat('grl',(.01,.011,.014),.95),(0,.0285,.0995),(-.76,0,0),w)
    shoot((.55,-2.7,2.0),(.0,-.03,.12),43)
@cover('uplighting')
def _():
    studio(dim=.16,back=3.2);drape(16,6,mat('dr',(.9,.93,.97),.85),(0,2.4,0),.1,.5)
    for x,c in((-1.95,BLUE),(-.65,hexc('7ccaff')),(.65,BLUE),(1.95,hexc('7ccaff'))):
        g=grp((x,1.98,0),(-.12,0,0));cyl(.15,.24,satin,(0,0,.17),parent=g,bev=.02,seg=48);cyl(.12,.01,emis(c,16),(0,0,.292),parent=g,seg=48);box(.36,.05,.03,black,(0,0,.03),parent=g);lamp('SPOT',(x,1.98,.34),(x,2.42,2.6),330,c,spot_size=1.35,spot_blend=.9,shadow_soft_size=.06)
    t=grp((.0,-.3,0));cyl(.42,.03,white,(0,0,1.02),parent=t,bev=.01,seg=96);cyl(.03,1.0,chrome,(0,0,.5),parent=t);cyl(.26,.02,chrome,(0,0,.01),parent=t,seg=64)
    for x,y in((-.12,.05),(.14,-.04),(0,-.16)):cyl(.035,.09,mat('cand',(1,.8,.5),.5,emit=(1,.55,.2),es=3),(x,y,1.09),parent=t)
    lamp('AREA',(.4,-1.6,2.6),(0,-.3,1),22,WARM,size=.8)
    shoot((.3,-4.6,1.45),(0,.6,1.18),42,4.9)
@cover('venue-walkthrough')
def _():
    studio();w=mat('ew',hexc('dcebfa'),.7);al=mat('dr2',(.45,.47,.5),.35,1)
    for s in(-1,1):box(3,.3,3.2,w,(s*2.75,1.9,1.6),bev=.01);box(.12,.36,2.7,al,(s*1.25,1.85,1.35),bev=.01);box(.55,.06,2.6,al,(s*.98,2.0,1.3),bev=.005)
    box(3,.3,.8,w,(0,1.9,3.0),bev=.01);box(2.6,.36,.12,al,(0,1.85,2.68),bev=.01);box(2.5,2.4,.04,al,(0,3.2,.02));box(2.5,.05,2.6,al,(0,4.3,1.3));
    for s in(-1,1):box(.05,2.4,2.6,al,(s*1.25,3.2,1.3))
    lamp('AREA',(0,3.1,2.55),(0,3.1,0),130,(1,.9,.76),size=1.6)
    for k in range(2):cyl(.05,.03,emis(AMBER,14) if k else black,(1.62,1.73,1.15+k*.16),(math.pi/2,0,0))
    rcase(grp((-.35,2.9,.03),(0,0,.06)),1.1,.8,.9);g=grp((.55,.35,0),(0,0,-.3));rcase(g,1.25,.75,.8);rcase(grp((.05,0,.92),(0,0,.12),parent=g),.9,.6,.42,'7ccaff')
    paper(grp((-1.15,-.2,.05),(.0,0,.3)),.85,.85,'walk',lambda im,d,F:(d.text((60,60),'Walkthrough',font=F(84),fill=NAVY),pagelines(d,F,60,230,780,10,66)),True)
    lamp('AREA',(-1.5,-3,3),(0,.3,.6),110,(.85,.92,1),size=2);shoot((-.25,-4.5,1.9),(-.05,.8,.95),37,4.9)
@cover('what-is-av')
def _():
    studio();openspk(grp((-1.2,.2,0),(0,0,.36),1.0));screen(grp((.28,.65,0),(0,0,-.06)),1.85,1.04,imgmat('wa','wall.png',1.6),True,.84);handheld(grp((.62,-.62,.1),(math.pi/2-.05,0,-1.2),1.0));rod((1.55,.35,0),(1.55,.35,1.45),.025,satin);cyl(.22,.03,satin,(1.55,.35,.015),bev=.01)
    h=grp((1.55,.35,1.5));h.rotation_mode='QUATERNION';h.rotation_quaternion=Vector((-.75,-1.5,-.45)).to_track_quat('-Z','Y');cyl(.17,.34,satin,(0,0,.05),parent=h,bev=.03,seg=48);cyl(.14,.01,emis(WARM,7),(0,0,-.125),parent=h,seg=48)
    shoot((0,-4.1,1.35),(.1,.05,.7),42,4.3)
@cover('fundamentals')
def _():
    studio();x=grp((-.72,-.1,.13),(0,0,math.pi-.45),1.3);xlr(x);tube([(0,-.36,0),(0,-.8,-.05),(.2,-1.4,-.07),(.9,-2.2,-.07)],.036,black,x);h=grp((.02,-.05,.13),(0,0,math.pi),1.25);hdmi(h);tube([(0,-.7,0),(0,-1.0,-.04),(-.05,-1.6,-.07),(0,-2.6,-.07)],.05,black,h);b=grp((.76,-.1,.18),(0,0,math.pi+.45),1.3);bnc(b);tube([(0,-.46,0),(0,-.8,-.04),(-.2,-1.4,-.08),(-.9,-2.2,-.08)],.05,mat('sd',hexc('0b5ae8'),.4),b)
    shoot((0,-2.3,1.35),(0,-.02,.08),42)
@cover('audio')
def _():
    studio();openspk(grp((-.62,.1,0),(0,0,.34),1.05));openspk(grp((.72,.25,0),(0,0,-.2),1.05));lamp('AREA',(0,-3,2.2),(0,0,.7),90,(.9,.95,1),size=1.4);shoot((-.35,-3.15,1.1),(.05,.1,.66),42)
@cover('video')
def _():
    studio();g=grp((0,0,.02));ledpix(g,130,56,.028,es=5,x0=0,x1=.9,y0=.12,y1=.98);shoot((-1.7,-1.35,.7),(-.1,0,.8),30,1.7,1.4)
@cover('lecternshot')
def _():
    studio();lectern(grp((0,.3,0)),.5);lamp('SPOT',(-1.4,-2,2.6),(0,.3,1),380,WARM,spot_size=.6,spot_blend=.5);shoot((.2,-2.4,1.35),(0,.3,1.0),50)

def tiles(im,d,F):
    d.rectangle((0,0,1280,720),fill=(239,247,255))
    for i in range(6):
        x=40+(i%3)*406;y=40+(i//3)*326;d.rounded_rectangle((x,y,x+388,y+308),18,fill=[(11,90,232),(143,208,255),(255,255,255)][(i+i//3)%3])
        c=[(143,208,255),(11,90,232),(11,90,232)][(i+i//3)%3]
        if i==0:
            for k,h in enumerate((60,120,170,90,140,50)):d.rounded_rectangle((x+90+k*36,y+154-h//2,x+110+k*36,y+154+h//2),9,fill=c)
        elif i%2:d.rounded_rectangle((x+110,y+90,x+278,y+200),12,outline=c,width=12);d.line((x+80,y+226,x+308,y+226),fill=c,width=12)
        else:d.polygon([(x+150,y+90),(x+150,y+218),(x+262,y+154)],fill=c)
@cover('live-streaming')
def _():
    studio()
    def f(im,d,F):
        from PIL import Image
        im.paste(Image.open('wall.png').convert('RGB').resize((1280,720)),(0,0));d.rounded_rectangle((60,54,300,140),20,fill=(255,255,255));d.ellipse((88,80,122,114),fill=(180,64,31));d.text((140,70),'LIVE',font=F(52),fill=(27,36,48))
    screen(grp((.95,1.0,0),(0,0,-.2)),1.9,1.07,tex('lv',1280,720,f,1.0),True,.95)
    g=grp((-.85,-.1,0),(0,0,-.75));tripod3(g,1.05);camera_gear(grp((0,0,1.08),parent=g,s=.95))
    shoot((0,-4.0,1.5),(.05,.2,.85),42,4.1)
@cover('hybrid-events')
def _():
    studio();screen(grp((.15,.75,0)),2.3,1.29,tex('tl',1280,720,tiles,1.0),True,1.0);laptop(grp((-1.35,-.55,0),(0,0,.5),.95));handheld(grp((1.15,-.75,.1),(math.pi/2-.05,0,-1.0),1.05))
    shoot((.05,-3.9,1.6),(.02,.1,.72),40,4.2)
@cover('event-power')
def _():
    studio();g=grp((-.25,.1,0),(0,0,.26));box(1.45,.75,.72,mat('pd',hexc('0b5ae8'),.42),(0,0,.42),parent=g,bev=.04)
    for s in(-1,1):box(.05,.82,.8,satin,(s*.74,0,.42),parent=g,bev=.02)
    for i in range(6):
        x=-.52+(i%3)*.34;z=.28+(i//3)*.29;cyl(.115,.03,satin,(x,-.385,z),(math.pi/2,0,0),parent=g,bev=.008,seg=48);cyl(.09,.034,white,(x,-.387,z),(math.pi/2,0,0),parent=g,seg=48)
        # slots go into the face, so they are dark and flat
        for k in(-1,1):box(.016,.004,.05,black,(x+k*.032,-.4045,z+.015),parent=g,bev=0)
        cyl(.016,.004,black,(x,-.4045,z-.04),(math.pi/2,0,0),parent=g)
    for k in range(3):box(.1,.03,.15,black,(.55,-.385,.24+k*.2),parent=g,bev=.01);box(.05,.05,.07,white,(.55,-.41,.26+k*.2),parent=g,bev=.01)
    p=grp((.95,-.72,.12),(0,0,.9));cyl(.12,.34,satin,(0,0,0),(math.pi/2,0,0),parent=p,bev=.03,seg=48);cyl(.1,.05,mat('pf',hexc('7ccaff'),.4),(0,.19,0),(math.pi/2,0,0),parent=p,bev=.01,seg=48)
    for k in(-1,1):box(.02,.16,.06,chrome,(k*.045,.28,-.025),parent=p,bev=.004)
    cyl(.02,.2,chrome,(0,.3,.05),(math.pi/2,0,0),parent=p,bev=.006);tube([(0,-.16,0),(0,-.6,-.05),(.5,-1.1,-.07),(1.4,-1.0,-.07),(2.6,-.2,-.07)],.045,black,p)
    shoot((.15,-3.0,1.55),(.06,-.08,.34),42)
@cover('video-switchers')
def _():
    studio();g=grp((0,-.25,.02),(.16,0,.1));box(2.1,1.05,.14,satin,(0,0,.1),parent=g,bev=.04)
    for r in range(2):
        for k in range(8):
            on=(r,k) in((0,2),(1,4));c=hexc('b4401f') if (r,k)==(0,2) else hexc('3cd296');box(.155,.155,.07,emis(c,1.0) if on else mat('ky',hexc('f4f9ff'),.4),(-.85+k*.19,.12-r*.24,.2),parent=g,bev=.02)
    box(.05,.62,.02,black,(.84,-.02,.18),parent=g,bev=.005);box(.24,.09,.13,mat('tb',hexc('0b5ae8'),.35),(.84,.12,.24),parent=g,bev=.025)
    screen(grp((-.62,.95,0),(0,0,.12)),1.05,.59,imgmat('m1','wall.png',1.0),True,.66);screen(grp((.62,.95,0),(0,0,-.12)),1.05,.59,tex('m2',1280,720,tiles,1.0),True,.66)
    shoot((.1,-2.9,1.75),(.02,.05,.34),40)
@cover('show-calling')
def _():
    studio();L=.92
    def f(im,d,F):
        d.rectangle((0,0,900,120),fill=BL);d.text((50,28),'Cue Sheet',font=F(58),fill='white');d.text((850,60),'Page 4',font=F(38,500),fill='white',anchor='rm')
        for i,(a,b,c) in enumerate((('Standby','Lights 12, Video 3',0),('GO','Lights 12',1),('GO','Video 3',0),('Standby','Sound 7, Lights 13',0),('GO','Sound 7',0),('GO','Lights 13',0))):
            y=150+i*132
            if c:d.rounded_rectangle((26,y,874,y+116),14,fill=(150,214,255))
            d.text((54,y+58),a,font=F(50),fill=BL if a=='GO' else MUT,anchor='lm');d.text((310,y+58),b,font=F(48,500),fill=NAVY,anchor='lm');d.line((40,y+124,860,y+124),fill=(214,223,234),width=3)
    paper(grp((-.98,-.2,.045),(0,0,.12),1.05),1.0,1.08,'cues',f,True)
    p=grp((-.32,-.48,.035),(0,math.pi/2,1.25));cyl(.024,.62,mat('pen',hexc('0b5ae8'),.3),(0,0,0),parent=p,bev=.005,seg=6);cyl(.024,.09,mat('wood',(.72,.52,.32),.7),(0,0,.355),r2=.005,parent=p)
    # a cue light: amber means stand by, green means go
    c=grp((-.05,.72,0),(0,0,-.05));box(.5,.26,.2,satin,(0,0,.1),parent=c,bev=.025)
    for x,m in((-.12,mat('cl0',(.35,.12,.03),.3)),(.12,emis(hexc('4fe39a'),2.2))):cyl(.085,.02,black,(x,0,.205),parent=c,bev=.004,seg=48);ball(.07,m,(x,0,.215),(1,1,.75),c)
    label('STANDBY',.05,(-.12,-.1315,.1),c,rot=(math.pi/2,0,0));label('GO',.05,(.12,-.1315,.1),c,rot=(math.pi/2,0,0))
    headset_flat(grp((.72,.28,0),(0,0,-.12),.95))
    b=grp((1.0,-.34,0),(0,0,.16),1.0);beltpack(b)
    # headset cable: out of the ear cup, around, and into the pack. The other cable runs off to the rest of the crew.
    w=lambda x,y,z:tuple(b.matrix_basis@Vector((x,y,z)));bpy.context.view_layer.update()
    tube([(.40,.6,.12),(.385,.5,.05),(.33,.36,.017),(.2,.02,.017),(.2,-.62,.017),(.52,-1.02,.017),(.98,-1.1,.017),w(-.11,-.66,.05),w(-.11,-.56,.085),w(-.11,-.48,.085)],.015,black)
    tube([w(.11,-.48,.085),w(.11,-.56,.085),w(.11,-.68,.05),(1.3,-1.1,.017),(1.7,-1.05,.017),(2.6,-.7,.017),(4.5,-.4,.017)],.017,black)
    shoot((.12,-3.1,2.45),(.13,-.08,.05),45)
@cover('captions')
def _():
    studio()
    def f(im,d,F):
        from PIL import Image
        im.paste(Image.open('wall.png').convert('RGB').resize((1280,720)),(0,0));d.rounded_rectangle((90,470,1190,670),18,fill=(27,36,48));d.text((640,525),'Welcome, everyone.',font=F(62),fill='white',anchor='mm');d.text((640,612),'Let’s get started.',font=F(62),fill='white',anchor='mm')
    screen(grp((-.15,.7,0)),2.5,1.406,tex('cp',1280,720,f,1.0),True,1.05)
    g=grp((1.18,-.75,.0),(-.2,0,-.35),1.25);box(.3,.12,.5,mat('rc',hexc('0b5ae8'),.35),(0,0,.27),parent=g,bev=.045);panel(.2,.12,tex('rs',400,240,lambda im,d,F:(d.rectangle((0,0,400,240),fill=(239,247,255)),d.text((200,120),'CH 1',font=F(110),fill=(18,85,168),anchor='mm')),1.0),(0,-.063,.38),(math.pi/2,0,0),g);cyl(.05,.03,black,(0,-.065,.2),(math.pi/2,0,0),parent=g,bev=.008)
    cyl(.018,.05,black,(.08,0,.54),parent=g,bev=.004);tube([(.08,0,.56),(.08,0,.62),(.0,-.02,.66),(-.14,-.06,.56),(-.22,-.12,.3),(-.26,-.2,.06),(-.34,-.34,.012),(-.52,-.42,.012),(-.66,-.3,.012),(-.8,-.22,.012),(-.9,-.3,.02)],.008,black,g);e=grp((-.95,-.34,.035),(0,0,.5),1,g);cyl(.052,.05,black,(0,0,0),parent=e,bev=.014,seg=48);cyl(.034,.02,mat('pad',(.18,.19,.21),.9),(0,0,.032),parent=e,bev=.006);tube([(.03,.04,0),(.02,.12,0),(-.08,.17,0),(-.16,.1,0),(-.16,0,-.01)],.01,black,e)
    shoot((.1,-4.0,1.4),(.05,.1,.78),41,4.2)
@cover('conference-av')
def _():
    studio();box(5.2,2.0,.16,mat('dk',hexc('dcebfa'),.5),(0,1.5,.08),bev=.02);screen(grp((.35,2.0,.16)),2.7,1.52,imgmat('cv','wall.png',1.0),True,1.25);lectern(grp((-1.55,1.35,.16)),.35);cm=chair()
    for r in range(2):
        for k in range(6):o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(-2.0+k*.8,-.55-r*.95,0);o.scale=(.95,)*3
    shoot((.7,-5.6,2.3),(-.02,.4,1.0),42,6)
@cover('event-planning')
def _():
    studio()
    def f(im,d,F):
        d.text((60,60),'Event Plan',font=F(84),fill=NAVY)
        for i,(t,v) in enumerate((('Rooms','3'),('Rehearsal','8:00'),('Doors','8:30'),('Keynote','9:00'),('Load out','5:00'))):y=230+i*118;d.text((60,y),t,font=F(48,500),fill=NAVY);d.text((840,y),v,font=F(50),fill=BL,anchor='ra');d.line((60,y+84,840,y+84),fill=(216,227,238),width=3)
    def pl(im,d,F):
        d.rectangle((0,0,1000,1000),fill=(247,251,255));d.rectangle((60,60,940,940),outline=BL,width=10);d.rectangle((300,60,700,200),fill=BL)
        for r in range(7):
            for k in range(10):
                if k not in(4,5):d.rounded_rectangle((130+k*76,290+r*84,178+k*76,338+r*84),8,fill=(143,208,255))
    paper(grp((.62,.12,.03),(0,0,-.14)),1.25,1.25,'fp',pl);paper(grp((-.5,-.02,.06),(0,0,.1)),1.2,1.15,'ep',f,True);g=grp((.72,-.55,.05),(0,math.pi/2,.5));cyl(.028,.8,mat('pen',hexc('0b5ae8'),.25,.3),(0,0,0),parent=g,bev=.006);cyl(.028,.1,chrome,(0,0,.45),r2=.006,parent=g)
    shoot((.05,-2.1,1.85),(.05,-.03,0),39)
@cover('lighting')
def _():
    studio();truss((-4,.6,2.28),(4,.6,2.28))
    for x,t in((-1.1,(-2.2,-1.4,-1.2)),(.35,(.5,-1.7,-1.2)),(1.7,(2.9,-1.4,-1.2))):head((x,.6,2.1),t,CYAN,40,3.6,.42,.5)
    shoot((-.75,-2.7,1.2),(.1,.4,1.62),40,3.2)
@cover('production')
def _():
    studio();deskgear(grp((.35,.25,0),(0,0,-.12)),True,12,1.7);headset_flat(grp((-.96,-.4,0),(0,0,.32),1.15));shoot((-.12,-2.95,1.7),(-.1,-.04,.17),42)
@cover('no-signal')
def _():
    studio()
    def f(im,d,F):
        d.rectangle((0,0,1920,1080),fill=(13,68,136));d.text((960,500),'No Signal',font=F(210),fill='white',anchor='mm');d.text((960,690),'HDMI 1',font=F(84,500),fill=(143,208,255),anchor='mm')
    screen(grp((.55,.55,0),(0,0,-.1)),2.3,1.294,tex('ns',1920,1080,f,1.3),True,1.0)
    laptop(grp((-1.25,.1,0),(0,0,.34),.95));b=grp((.62,-.72,.1),(0,0,-1.15),.8);hdmi(b);tube([(0,-.7,0),(0,-1.0,-.03),(.1,-1.6,-.07),(-.25,-2.4,-.07),(-.1,-4.2,-.07)],.045,black,b)
    shoot((-.1,-4.4,1.85),(-.05,.0,.62),40)
def jack(g):
    # quarter-inch plug, tip at +y
    s=mat('jk',(.72,.74,.78),.2,1);cyl(.085,.34,satin,(0,-.2,0),(math.pi/2,0,0),parent=g,bev=.012,seg=64);cyl(.05,.2,black,(0,-.46,0),(math.pi/2,0,0),r2=.07,parent=g);cyl(.045,.36,s,(0,.15,0),(math.pi/2,0,0),parent=g,seg=48)
    for y in(.18,.27):cyl(.0465,.014,black,(0,y,0),(math.pi/2,0,0),parent=g,seg=48)
    ball(.047,s,(0,.36,0),(1,1.5,1),g)
@cover('av-cables')
def _():
    studio();sd=mat('sdi',hexc('0b5ae8'),.4)
    for fn,x,y,r,s,m in((hdmi,-1.12,-.1,2.75,1.0,black),(xlr,-.38,-.2,2.95,1.35,black),(jack,.42,-.12,3.4,1.15,sd),(bnc,1.12,-.1,3.62,1.15,sd)):
        g=grp((x,y,.2),(0,0,r),s);fn(g);tube([(0,-.4,0),(0,-.75,-.03),(.03,-1.2,-.1),(-.1,-2.4,-.12),(-.1,-6,-.12)],.045,m,g)
    shoot((0,-3.0,1.5),(0,.02,.16),44)
def coil(g,R,n,r,m,tie=None,seed=1):
    # a cable coiled in loose, even loops, lying flat, with a tie around one side
    rn=random.Random(seed);pts=[]
    for k in range(n*24+1):
        a=k/24*2*math.pi;j=.035*R*math.sin(k/24*2.4+seed);pts.append(((R+j)*math.cos(a)+.03*R*math.sin(k*.11),(R+j)*math.sin(a)+.03*R*math.cos(k*.13),r+(k/24)*r*1.15+.004*math.sin(k*.7)))
    tube(pts,r,m,g,6)
    if tie:
        h=n*r*1.15+r*2.2;q=grp((-R*1.0,0,h/2),parent=g);box(R*.34,.09,h+.02,tie,(0,0,0),parent=q,bev=.02);box(.05,.09,.16,tie,(-R*.2,0,-.02),(0,.5,0),parent=q,bev=.01)
@cover('how-to-mix-sound')
def _():
    # A small event from behind the mixer: two speakers on stands in front of a low stage, and a microphone lying ready
    place('stage',4.6,1.0);box(5.4,2.4,.36,wood('deck','cf9f6d','bd8a58'),(0,3.2,.18),bev=.01)
    m=grp((0,2.7,.36));cyl(.16,.03,black,(0,0,.015),parent=m,bev=.008,seg=48);cyl(.013,1.3,chrome,(0,0,.66),parent=m);handheld(grp((0,.05,1.31),(math.radians(-48),0,.12),.36,m))
    for x in(-1.95,1.95):
        rod((x,1.35,.1),(x,1.35,1.4),.022,satin);cyl(.04,.1,black,(x,1.35,.75),bev=.006)
        for a in(.5,2.6,4.7):rod((x,1.35,.72),(x+.5*math.cos(a),1.35+.5*math.sin(a),.02),.016,satin)
        openspk(grp((x,1.35,1.4),(0,0,-.13*x)),.5,.42,.84)
    box(3.0,1.0,.05,wood('top','e2bd8d','d3a975',k=4.6),(.1,-1.25,.74),bev=.012);deskgear(grp((-.15,-1.2,.765)),True,14,1.55);handheld(grp((.98,-1.22,.82),(math.pi/2,0,.35),.4))
    shoot((.55,-4.1,2.0),(.08,.4,1.16),34,4.8,f=5.6)
def receiver(g):
    box(1.25,.62,.2,satin,(0,0,.14),parent=g,bev=.02);box(1.2,.02,.15,black,(0,-.312,.14),parent=g,bev=.006)
    for s,n in((-.3,'MIC 1'),(.3,'MIC 2')):
        panel(.34,.095,tex('rx'+n[-1],680,190,lambda im,d,F,n=n:(d.rectangle((0,0,680,190),fill=(16,44,96)),d.text((28,95),n,font=F(74),fill=(214,235,255),anchor='lm'),[d.rounded_rectangle((330+i*62,30,330+i*62+44,160),8,fill=(79,227,154) if i<4 else (60,86,130)) for i in range(5)]),1.5),(s-.03,-.3235,.14),(math.pi/2,0,0),g)
        cyl(.03,.03,chrome,(s+.2,-.33,.14),(math.pi/2,0,0),parent=g,seg=32,bev=.004)
    for s in(-1,1):rod((s*.56,-.25,.2),(s*.72,-.25,1.05),.017,black,g);cyl(.028,.07,chrome,(s*.565,-.25,.24),(0,s*.18,0),parent=g);ball(.02,black,(s*.72,-.25,1.05),parent=g)
    for x in(-.5,.5):cyl(.04,.04,black,(x,-.2,.02),parent=g)
@cover('wireless-microphones')
def _():
    studio();receiver(grp((0,.35,0),(0,0,0),1.05));handheld(grp((-1.0,-.42,0),(0,0,.1),.98))
    p=grp((.92,-.45,0),(0,0,-.16),1.15);bodypack(p,.42);tube([(-.06,0,.5),(-.06,-.01,.62),(-.24,-.06,.56),(-.36,-.18,.14),(-.44,-.26,.02),(-.62,-.22,.02),(-.72,-.3,.035)],.009,black,p);lav(grp((-.74,-.33,.05),(math.pi/2,0,.9),.8,p))
    shoot((0,-3.35,1.45),(0,-.05,.42),42)
@cover('first-day-on-a-crew')
def _():
    studio();bl=mat('cblue',hexc('0b5ae8'),.42);bk=mat('cblack',(.016,.017,.021),.5);tie=mat('vel',(.03,.032,.04),.95);tw=mat('velb',hexc('7ccaff'),.9)
    c=grp((-.62,.1,0),(0,0,-.5));coil(c,.56,6,.034,bk,tw,1);xlr(grp((-.02,-.33,.12),(0,0,-1.1),.8,c))
    c2=grp((.72,.55,0),(0,0,.5));coil(c2,.46,5,.032,bl,tie,4)
    t=mat('gaff',(.03,.032,.037),.85);cyl(.25,.16,t,(.42,-.42,.08),bev=.01,seg=64);cyl(.135,.165,mat('core',(.35,.25,.15),.8),(.42,-.42,.081),seg=64);cyl(.12,.167,mat('hole',hexc('cfdcec'),.8),(.42,-.42,.0815),seg=64)
    f=grp((1.16,-.36,.085),(math.pi/2,0,-.42));cyl(.062,.5,satin,(0,0,0),parent=f,bev=.01,seg=48);cyl(.085,.16,satin,(0,0,.3),r2=.092,parent=f,bev=.008,seg=48);cyl(.078,.012,emis((1,.95,.82),9),(0,0,.383),parent=f,seg=48);torus(.064,.008,mat('fl',hexc('0b5ae8'),.4),(0,0,-.16),parent=f);torus(.064,.008,mat('fl2',hexc('0b5ae8'),.4),(0,0,.1),parent=f)
    shoot((.05,-2.75,2.05),(.04,.0,.06),42)
@cover('load-in-and-load-out')
def _():
    # The loading dock from inside the venue: a truck is backed up to the open door, and cases roll across the dock plate.
    place('dock',30,.75);w=mat('dkw',hexc('ece2d2'),.85,spec=.1);box(30,30,.02,mat('conc',hexc('b9afa2'),.6),(0,0,-.012),bev=0);al=mat('alr',(.5,.52,.56),.36,1);rub=mat('rub',(.02,.022,.027),.8);fl=mat('fl',(.3,.2,.12),.6);am=mat('saf',hexc('ffbe50'),.5);inn=mat('inn',(.82,.86,.92),.5)
    D=1.5;W=1.35;H=2.75
    for s in(-1,1):box(6,.3,6,w,(s*(W+3),D,3),bev=.01);box(5.9,.06,.22,rub,(s*(W+3.1),D-.17,.42),bev=.02);box(5.9,.05,.16,al,(s*(W+3.1),D-.17,1.15),bev=.01);box(.1,.12,H+.3,al,(s*(W+.02),D-.2,(H+.3)/2),bev=.01);box(.24,.5,H,rub,(s*(W-.02),D+.4,H/2),bev=.03)
    box(2*W+.4,.29,3.3,w,(0,D,H+1.65),bev=0);box(2*W,.5,.26,rub,(0,D+.4,H-.05),bev=.03)
    # the door, rolled up into its drum
    cyl(.16,2*W+.3,al,(0,D-.3,H+.2),(0,math.pi/2,0),bev=.02,seg=48)
    for k in range(3):box(2*W-.04,.04,.11,al,(0,D-.2,H-.02-k*.12),bev=.02)
    # inside the truck: wood floor, ribbed walls, a white roof
    L=5.2;y=D+.5+L/2;box(2.5,L,.06,fl,(0,y,-.01),bev=.004);box(2.5,L,.05,inn,(0,y,2.66));box(2.5,.05,2.7,inn,(0,D+.5+L,1.33))
    for k in range(1,9):box(.008,L,.004,rub,(-1.25+k*.278,y,.022),bev=0)
    for s in(-1,1):
        box(.05,L,2.7,inn,(s*1.24,y,1.33))
        for k in range(12):box(.03,.05,2.6,al,(s*1.205,D+.75+k*.42,1.32),bev=.006)
        for z in(.75,1.5):box(.02,L,.09,al,(s*1.19,y,z),bev=.004)
    lamp("AREA",(0,D+1.7,2.55),(0,D+1.9,0),62,(1,.96,.9),size=1.7)
    # the steel plate that bridges the gap
    box(2.1,1.35,.035,al,(0,D+.12,.03),bev=.01)
    for i in range(16):
        for k in range(9):
            o=box(.07,.014,.008,al,(-.97+i*.13,D-.44+k*.14,.05),bev=0);o.rotation_euler=(0,0,.7 if (i+k)%2 else -.7)
    for s in(-1,1):box(.09,2.3,.004,am,(s*1.2,D-1.35,.003),bev=0)
    # what is left in the truck, held by a load bar
    rcase(grp((-.68,D+3.1,.03)),1.0,.75,1.0);rcase(grp((-.68,D+3.1,1.14)),1.0,.72,.62,'12315f');rcase(grp((.52,D+3.15,.03)),1.15,.75,1.25,'12315f')
    rod((-1.2,D+2.58,1.0),(1.2,D+2.58,1.0),.028,am)
    # one on the plate, and a stack already inside
    rcase(grp((-.3,D-.05,.05),(0,0,.06)),1.0,.7,.85)
    g=grp((1.55,-.35,0),(0,0,-.3));rcase(g,1.15,.72,.78);rcase(grp((.03,0,.84),(0,0,.05),1.0,g),.86,.6,.46,'12315f')
    c=grp((-1.72,-.1,0),(0,0,.4));coil(c,.27,5,.019,mat('cblack',(.016,.017,.021),.5),mat('vel',(.03,.032,.04),.95),2)
    shoot((-1.15,-5.5,1.75),(.08,.9,1.3),42,6)
@cover('event-wifi')
def _():
    studio();w=mat('apw',(.8,.82,.86),.35)
    g=grp((-.15,.75,1.32),(math.radians(68),0,.12));cyl(.42,.09,w,(0,0,0),parent=g,bev=.035,seg=96);torus(.2,.014,emis(hexc('2f7dff'),7),(0,0,.05),parent=g);cyl(.06,.02,mat('apb',hexc('0b5ae8'),.4),(0,0,.045),parent=g,seg=48)
    rod((-.15,.86,0),(-.15,.86,1.3),.035,satin);cyl(.3,.03,satin,(-.15,.86,.015),bev=.008,seg=64)
    for k,q in enumerate((.72,1.0,1.28)):
        a=grp((-.15,.68,1.34),(math.radians(80),0,.1));torus(q,.018,emis(hexc('4b9bff'),(2.6,1.7,1.0)[k]),(0,0,0),(0,0,0),a,(math.radians(-24),math.radians(24)));torus(q,.018,emis(hexc('4b9bff'),(2.6,1.7,1.0)[k]),(0,0,0),(0,0,0),a,(math.radians(156),math.radians(204)))
    laptop(grp((-1.12,-.38,0),(0,0,.32),.98))
    def scr(im,d,F):
        d.rectangle((0,0,420,860),fill=(11,90,232));d.text((210,160),'9:41',font=F(96),fill='white',anchor='mm')
        for i,c in enumerate(((255,255,255),(194,224,255),(124,202,255))):d.rounded_rectangle((40,290+i*170,380,430+i*170),26,fill=c)
    for i,(x,y,r) in enumerate(((.34,-.62,-.12),(.86,-.38,-.3),(1.36,-.72,-.42))):
        q=grp((x,y,.03),(0,0,r));box(.36,.74,.045,mat('ph',(.02,.022,.027),.25),(0,0,0),parent=q,bev=.02);panel(.325,.69,tex('ph%d'%i,420,860,scr,1.35),(0,0,.0245),(0,0,0),q)
    shoot((.1,-4.35,2.1),(.0,.0,.66),42)
@cover('presenting-on-stage')
def _():
    studio();bk=mat('clk',(.022,.026,.034),.38)
    g=grp((.42,-.42,.07),(0,0,-.5),1.25);box(.24,.86,.11,bk,(0,0,0),parent=g,bev=.05);cyl(.082,.03,mat('kn1',hexc('0b5ae8'),.35),(0,.17,.055),parent=g,bev=.01,seg=64);cyl(.06,.03,satin,(0,-.05,.055),parent=g,bev=.01,seg=64);text('\u203a',.13,white,(.004,.178,.073),(0,0,0),.002,g);text('\u2039',.1,white,(-.004,-.044,.073),(0,0,0),.002,g);ball(.012,emis(hexc('4fe39a'),8),(0,.33,.056),parent=g)
    def card(t,ls):
        def f(im,d,F):
            d.rectangle((0,0,900,96),fill=BL);d.text((50,48),t,font=F(50),fill='white',anchor='lm')
            for i,l in enumerate(ls):d.ellipse((52,170+i*108,78,196+i*108),fill=BL);d.text((108,183+i*108),l,font=F(50),fill=NAVY,anchor='lm')
        return f
    for i,(x,y,r) in enumerate(((-.74,.02,.3),(-.62,-.1,.16))):paper(grp((x,y,.02+i*.022),(0,0,r)),1.0,.64,'nc%d'%i,card('1. Hello','Why we came,One story,First slide'.split(',')))
    h=grp((.42,.86,.0),(0,0,-.08));m=tex('conf',1240,696,lambda im,d,F:(d.rectangle((0,0,1240,696),fill=(10,24,52)),d.rounded_rectangle((44,44,760,452),16,fill=(11,90,232)),d.text((402,248),'Our Story',font=F(96),fill='white',anchor='mm'),d.rounded_rectangle((800,44,1196,268),14,fill=(63,157,255)),d.text((998,156),'Next',font=F(58),fill='white',anchor='mm'),d.text((620,580),'12:40',font=F(150),fill=(255,210,122),anchor='mm')),1.7)
    t=grp((0,0,.46),(math.radians(-24),0,0),parent=h);box(1.72,.09,1.0,black,(0,.05,0),parent=t,bev=.025);panel(1.62,.91,m,(0,.003,0),(math.pi/2,0,0),t);box(1.5,.7,.05,satin,(0,.25,.025),parent=h,bev=.012)
    lv=grp((1.18,-.28,.05),(math.pi/2,0,-.5),1.1);lav(lv);tube([(1.2,-.36,.04),(1.24,-.52,.015),(1.1,-.72,.015),(1.35,-.9,.015),(1.7,-.8,.015),(2.6,-.9,.015)],.01,black)
    shoot((0,-2.95,1.95),(.06,.06,.26),42)
@cover('connect-laptop-to-projector')
def _():
    # The same slide on the laptop and the big screen, joined by a small adapter and a cable
    studio()
    def f(im,d,F):
        d.rectangle((0,0,1280,720),fill=(245,249,255));d.rectangle((0,0,1280,196),fill=BL);d.text((70,98),'Our Plan',font=F(104),fill='white',anchor='lm')
        for i,w in enumerate((560,680,470)):d.ellipse((74,292+i*126,112,330+i*126),fill=BL);d.rounded_rectangle((150,296+i*126,150+w,326+i*126),14,fill=(160,174,196))
        d.rounded_rectangle((950,290,1200,640),20,fill=(255,190,80))
    m=tex('plan',1280,720,f,1.15);screen(grp((.72,.85,0),(0,0,-.14)),1.95,1.097,m,True,.86);laptop(grp((-.92,-.3,0),(0,0,.3),1.12),m)
    g=grp((-.02,-.62,.04),(0,0,.5));box(.2,.12,.05,satin,(0,0,0),parent=g,bev=.014);box(.03,.06,.02,chrome,(.112,0,0),parent=g,bev=.004)
    tube([(-.34,-.31,.03),(-.24,-.46,.03),(-.12,-.6,.04),(-.1,-.665,.04)],.012,satin);tube([(.09,-.565,.04),(.4,-.44,.02),(.95,-.55,.02),(1.35,-.1,.02),(1.18,.5,.02),(.98,.92,.02),(.92,.95,.5)],.024,black)
    shoot((0,-3.5,1.5),(.02,.1,.56),42)
@cover('projector-setup')
def _():
    # A projector on a stand, square to its screen, with the light filling it edge to edge
    place('meeting',4.0,1.0);plant(grp((-2.25,3.2,0)));plant(grp((3.6,3.1,0),(0,0,2),.9),1.3,8);q=math.pi/4;fastfold(grp((1.15,1.85,0),(0,0,-q)),2.5,1.406,tex('pj2',1280,720,projected,2.0),1.3)
    x,y=-1.178,-.722;g=grp((x,y,.98),(0,0,3*q),.86);projector(g)
    for k in range(9):box(.012,.34,.012,black,(-.476,.06,.1+k*.024),parent=g,bev=0);box(.3,.012,.012,black,(.24,.402,.1+k*.024),parent=g,bev=0)
    for k,(w,h) in enumerate(((.12,.045),(.12,.045),(.07,.07))):box(w,.014,h,black,(-.32+k*.15,.4,.2),parent=g,bev=.004)
    b=grp((x,y,0),(0,0,-q));box(.92,.78,.035,black,(0,0,.965),parent=b,bev=.01);cyl(.035,.9,chrome,(0,0,.5),parent=b)
    for a in(.5,.5+2*math.pi/3,.5+4*math.pi/3):rod((0,0,.42),(.5*math.cos(a),.5*math.sin(a),.02),.02,satin,b)
    beamcone((-1.0,-.3,1.16),(1.12,1.82,1.3),.07,.78,(.8,.9,1),.55)
    shoot((.75,-4.3,1.75),(-.05,.35,1.06),38,f=5)
@cover('sound-check')
def _():
    # From the mixing desk: the mixer on its table, and on stage a microphone with a floor monitor turned toward whoever will stand there
    place('stage',4.2,.9);dk=wood('deck','cf9f6d','bd8a58');box(6.4,3.0,.06,dk,(0,2.6,.52),bev=.008);box(6.4,.04,.5,black,(0,1.12,.25),bev=.004)
    m=grp((.1,2.75,.55));cyl(.16,.03,black,(0,0,.015),parent=m,bev=.008,seg=48);cyl(.013,1.32,chrome,(0,0,.67),parent=m);cyl(.022,.1,black,(0,0,1.32),parent=m,bev=.006);handheld(grp((0,.05,1.33),(math.radians(-48),0,.12),.36,m))
    bk=grp((0,0,0),(math.radians(-38),0,0),1,grp((.1,1.75,.53),(0,0,math.pi+.12)));box(.72,.38,.46,black,(0,.12,.3),parent=bk,bev=.03)
    openspk(grp((-2.05,1.9,.55),(0,0,.22),.95));openspk(grp((2.3,1.9,.55),(0,0,-.22),.95))
    box(2.5,.85,.05,wood('top','e2bd8d','d3a975',k=4.6),(0,-1.35,.74),bev=.012);deskgear(grp((.12,-1.35,.765),(0,0,0)),True,14,1.55)
    shoot((-.3,-3.75,1.9),(.08,.6,1.02),35,4.6,f=5.6)
@cover('types-of-stage-lights')
def _():
    # Left to right: a theater spotlight, a Fresnel with its flaps open, and an LED PAR
    studio()
    standing(ers,-1.08,.2,.86,.05,.17,.56,on=6);standing(fresnel,.1,.0,.3,.03,.21,.5,on=4.5);standing(parcan,1.2,.1,-.42,.05,.185,.44,on=5)
    shoot((.0,-3.6,.98),(.02,.0,.52),48,3.4,f=5)
@cover('how-to-focus-stage-lights')
def _():
    # A spotlight on a truss, aimed at a lectern. The beam stops before the projection screen.
    studio(dim=.34,back=6);lectern(grp((.75,1.7,0),(0,0,-.08)),.35)
    truss((-4,-.35,2.62),(4,-.35,2.62),.26,.36)
    p=(-.95,-.35,2.12);t=(.75,1.65,1.05);h=aim(p,t);ers(h,WARM,10)
    d=(Vector(t)-Vector(p)).normalized()
    for s in(-1,1):rod(Vector(p)+Vector((s*.21,0,0)),Vector(p)+Vector((s*.12,0,.36)),.014,satin)
    box(.3,.06,.03,satin,(p[0],p[1],p[2]+.36),bev=.008);cyl(.05,.09,satin,(p[0],p[1],p[2]+.42),bev=.01)
    tube([(p[0]-.1,p[1],p[2]+.5),(p[0]-.2,p[1]-.1,p[2]+.2),(p[0]-.05,p[1]-.16,p[2]+.1)],.006,chrome)
    beamcone(Vector(p)+d*.5,Vector(t)+d*.5,.1,.62,WARM,1.5);lamp('SPOT',Vector(p)+d*.55,t,560,WARM,spot_size=.5,spot_blend=.12,shadow_soft_size=.03)
    shoot((-2.9,-3.5,2.0),(-.1,.6,1.55),40,4.6,f=4)
@cover('small-stage-lighting')
def _():
    # A low platform with two lights on each stand, crossing on one microphone, and one light behind
    studio(dim=.34,back=5)
    box(5.4,2.6,.3,wood('st','cf9f6d','bd8a58'),(0,1.55,.15),bev=.02);box(5.42,.03,.05,emis(BLUE,1.4),(0,.24,.27))
    m=grp((0,1.45,.3));cyl(.17,.03,black,(0,0,.015),parent=m,bev=.008,seg=48);cyl(.013,1.35,chrome,(0,0,.7),parent=m);hh=grp((0,-.05,1.45),(math.radians(62),0,0),.42,m);cyl(.09,.62,satin,(0,0,-.3),r2=.07,parent=hh,bev=.02);ball(.135,meshmat(),(0,0,.09),(1,1,1),hh)
    for s in(-1,1):
        x=s*2.15;y=-.55
        for a in(.5,2.6,4.7):rod((x,y,.42),(x+.5*math.cos(a),y+.5*math.sin(a),.02),.018,satin)
        rod((x,y,.3),(x,y,2.35),.022,satin);rod((x-.42,y,2.35),(x+.42,y,2.35),.022,satin)
        for q in(-1,1):
            P=(x+q*.29,y-.02,2.1);T=(q*.5+s*.05,1.5,1.35);h=aim(P,T);parcan(h,WARM,7);rod((P[0]-.19,P[1],P[2]),(P[0],y,2.35),.011,satin);rod((P[0]+.19,P[1],P[2]),(P[0],y,2.35),.011,satin)
            d=(Vector(T)-Vector(P)).normalized();beamcone(Vector(P)+d*.15,Vector(T)+d*.5,.13,.5,WARM,.2);lamp('SPOT',Vector(P)+d*.25,T,120,WARM,spot_size=.55,spot_blend=.7,shadow_soft_size=.08)
    truss((-3.4,2.55,3.1),(3.4,2.55,3.1),.22,.32);head((0,2.55,2.98),(0,1.4,1.0),BLUE,170,2.6,.45,.5)
    shoot((.3,-6.1,1.9),(0,.6,1.5),39,7,f=5)
@cover('follow-spot')
def _():
    # A long-throw follow spot on its stand, with its handle at the back, on a microphone at the curtain
    studio(dim=.26,back=6.4)
    P=(-1.15,-.1,1.42);T=(2.3,4.2,1.3);h=aim(P,T);d=(Vector(T)-Vector(P)).normalized()
    cyl(.17,.62,satin,(0,0,.3),parent=h,bev=.03,seg=56)
    for i in range(6):cyl(.177,.012,black,(0,0,.18+.07*i),parent=h,seg=56)
    cyl(.14,.12,black,(0,0,.65),parent=h,bev=.03,seg=48);cyl(.125,.5,black,(0,0,-.24),parent=h,bev=.012,seg=56);cyl(.15,.1,satin,(0,0,-.5),parent=h,bev=.012,seg=56);lens(h,.125,-.552,WARM,14)
    box(.09,.05,.2,mat('bb',hexc('0b5ae8'),.4),(0,.19,.1),parent=h,bev=.012)
    for s in(-1,1):cyl(.026,.07,chrome,(s*.19,.03,-.08),(0,math.pi/2,0),parent=h,bev=.006);rod((s*.13,.0,.68),(s*.22,.03,.94),.016,chrome,h)
    rod((-.22,.03,.94),(.22,.03,.94),.02,black,h);cyl(.03,.16,chrome,(0,.23,-.05),parent=h,bev=.006)
    b=grp((P[0],P[1],0),(0,0,math.atan2(d.y,d.x)-math.pi/2))
    for s in(-1,1):rod((s*.215,.0,P[2]),(s*.215,0,P[2]-.36),.018,satin,b);cyl(.05,.03,black,(s*.215,0,P[2]),(0,math.pi/2,0),parent=b,bev=.01)
    box(.48,.09,.04,satin,(0,0,P[2]-.37),parent=b,bev=.01);cyl(.035,.55,satin,(0,0,P[2]-.64),parent=b);cyl(.05,.12,black,(0,0,.62),parent=b,bev=.01)
    for a in(math.pi/2,math.pi*7/6,math.pi*11/6):rod((0,0,.66),(.58*math.cos(a),.58*math.sin(a),.02),.022,satin,b)
    m=grp((2.3,4.2,0));cyl(.17,.03,black,(0,0,.015),parent=m,bev=.008,seg=48);cyl(.014,1.38,chrome,(0,0,.7),parent=m);hh=grp((0,-.05,1.48),(math.radians(62),0,0),.42,m);cyl(.09,.62,satin,(0,0,-.3),r2=.07,parent=hh,bev=.02);ball(.135,meshmat(),(0,0,.09),(1,1,1),hh)
    beamcone(Vector(P)+d*.56,Vector(T)+d*.9,.12,.92,WARM,1.1);lamp('SPOT',Vector(P)+d*.62,T,1500,WARM,spot_size=.36,spot_blend=.08,shadow_soft_size=.03)
    shoot((-.25,-4.3,1.85),(.2,1.2,1.32),35,4.4,f=4)
@cover('live-stream-sound')
def _():
    # The stream's own mix: a small mixer, headphones to check it, and a laptop showing the sound level of the stream
    studio()
    def f(im,d,F):
        d.rectangle((0,0,1030,620),fill=(10,24,52));d.text((60,46),'Stream Mix',font=F(76),fill='white')
        for k,(n,v) in enumerate((('Voice',.74),('Video',.66),('Music',.42),('Crowd',.28))):
            y=180+k*104;d.text((60,y-6),n,font=F(50),fill=(194,224,255));d.rounded_rectangle((270,y,960,y+44),12,fill=(26,44,86));d.rounded_rectangle((270,y,270+690*v,y+44),12,fill=(60,210,150))
    laptop(grp((-.62,.42,0),(0,0,.2),1.12),tex('strm',1030,620,f,1.5));deskgear(grp((.72,.18,0),(0,0,-.16)),True,10,1.2)
    headset_flat(grp((-.02,-.66,0),(0,0,.3),.86),False)
    shoot((0,-3.0,1.75),(.02,.02,.3),41)
@cover('remote-speakers')
def _():
    # A guest's desk at home: the laptop raised to eye level on books, a lamp in front of the guest, earbuds, and a network cable
    studio()
    for k,(w,d,h,c,r) in enumerate(((.98,.74,.13,'0b5ae8',.05),(.94,.7,.11,'f4efe6',-.04),(.96,.72,.12,'ffbe50',.02),(.9,.68,.1,'7ccaff',-.03))):
        z=(0,.13,.24,.36)[k];b=grp((-.12,.35,z),(0,0,r));box(w,d,h,mat('bk%d'%k,hexc(c),.6),(0,0,h/2),parent=b,bev=.012);box(w-.05,.02,h-.035,mat('pg',hexc('fbf7f0'),.9),(0,-d/2+.004,h/2),parent=b,bev=0)
    def f(im,d,F):
        d.rectangle((0,0,1030,620),fill=(239,247,255));d.rounded_rectangle((40,40,990,500),24,fill=(11,90,232));d.rounded_rectangle((280,150,750,390),24,fill='white');d.text((515,232),'You’re on in',font=F(58),fill=NAVY,anchor='mm');d.text((515,318),'5 minutes',font=F(78),fill=BL,anchor='mm')
        for k,c in enumerate(((60,210,150),(60,210,150),(255,90,80))):d.ellipse((400+k*90,524,460+k*90,584),fill=c)
    lp=grp((-.12,.32,.46),(0,0,0),.94);laptop(lp,tex('call',1030,620,f,1.3));cyl(.013,.012,black,(0,-.0,.72),(math.pi/2,0,0),parent=lp)
    lm=grp((1.12,.5,0));sh=mat('lsh',hexc('0843b3'),.4);cyl(.2,.035,sh,(0,0,.018),parent=lm,bev=.012,seg=64);rod((0,0,.03),(.12,.1,.78),.018,satin,lm);rod((.12,.1,.78),(-.2,-.12,1.12),.018,satin,lm)
    hd=grp((-.24,-.15,1.1),(math.radians(-32),math.radians(24),0),parent=lm);cyl(.2,.24,sh,(0,0,.02),r2=.07,parent=hd,bev=.01,seg=64);ball(.085,emis((1,.86,.62),9),(0,0,-.07),parent=hd);lamp('POINT',(.86,.32,.98),(0,0,0),14,(1,.85,.62),shadow_soft_size=.1)
    for s in(-1,1):e=grp((.72+s*.1,-.56,.045),(math.pi/2.1,0,s*.5));ball(.05,white,(0,0,0),(1,1,.8),e);cyl(.03,.05,mat('tip',(.05,.055,.065),.8),(0,0,.05),parent=e,bev=.012);cyl(.018,.12,white,(0,-.05,-.03),(math.pi/2,0,0),parent=e,bev=.006)
    bl=mat('net',hexc('0b5ae8'),.45);tube([(-.62,.35,.49),(-.86,.3,.46),(-.98,.05,.12),(-1.05,-.35,.02),(-.7,-.7,.02),(-1.2,-.95,.02),(-2.4,-.7,.02)],.02,bl);box(.1,.05,.045,mat('rj',(.75,.8,.86),.25),(-.62,.36,.492),bev=.005)
    m=grp((-1.2,.42,0));cyl(.13,.26,white,(0,0,.13),parent=m,bev=.012,seg=64);cyl(.118,.01,mat('cof',(.06,.03,.015),.4),(0,0,.25),parent=m,seg=48);torus(.075,.018,white,(-.15,0,.135),(math.pi/2,0,0),m)
    shoot((0,-3.7,1.55),(.02,.1,.62),41)
@cover('record-an-event')
def _():
    # The same show recorded twice: once in the camera, and once in a recorder with two drives plugged in
    studio()
    camcorder(grp((-.84,.2,-.035),(0,0,-2.45),1.75),False)
    g=grp((.5,.1,0),(0,0,-.12));box(1.3,.62,.6,satin,(0,.2,.32),parent=g,bev=.03);box(1.24,.03,.54,black,(0,-.115,.32),parent=g,bev=.01)
    for x in(-.5,.5):box(.14,.4,.03,black,(x,.2,.012),parent=g,bev=.006)
    panel(.68,.383,imgmat('fd','feed-lectern.png',1.15),(-.25,-.133,.33),(math.pi/2,0,0),g)
    panel(.42,.383,tex('rec',440,400,lambda im,d,F:(d.rectangle((0,0,440,400),fill=(10,24,52)),d.ellipse((34,42,94,102),fill=(255,90,80)),d.text((116,72),'REC',font=F(66),fill='white',anchor='lm'),d.text((34,176),'0:42:18',font=F(70),fill=(255,210,122),anchor='lm'),[(d.text((34,262+i*78),n,font=F(38),fill=(194,224,255),anchor='lm'),d.rounded_rectangle((200,248+i*78,406,276+i*78),10,fill=(26,44,86)),d.rounded_rectangle((200,248+i*78,310,276+i*78),10,fill=(60,210,150))) for i,n in enumerate(('Drive 1','Drive 2'))]),1.4),(.36,-.133,.33),(math.pi/2,0,0),g)
    for i,(x,y,r,c) in enumerate(((.12,-.62,.22,'0b5ae8'),(.68,-.66,-.16,'7ccaff'))):
        q=grp((x,y,0),(0,0,r));box(.36,.26,.07,mat('dv%d'%i,hexc(c),.4),(0,0,.035),parent=q,bev=.02);ball(.012,emis(hexc('4fe39a'),7),(.13,-.08,.071),parent=q);text(str(i+1),.12,white,(-.02,-.04,.071),(0,0,0),.002,q)
        tube([(x-math.sin(r)*.13,y+.14,.035),(x,y+.26,.03),(x+.02,-.05,.05),(x+.03,.0,.06)],.013,black)
    shoot((0,-3.1,1.6),(-.02,.02,.32),41)
@cover('lighting-cues')
def _():
    # A small lighting console: a screen with four cues, faders, look buttons, and one big Go button
    studio();g=grp((0,.05,0),(0,0,-.1));sur=grp((0,0,.16),(.16,0,0),parent=g);box(2.5,1.3,.16,satin,(0,0,0),parent=sur,bev=.035);box(2.4,1.2,.01,black,(0,0,.082),parent=sur,bev=.004)
    for s in(-1,1):box(.05,1.34,.24,mat('ck',hexc('0b5ae8'),.4),(s*1.27,0,0),parent=sur,bev=.02)
    cap=mat('cap',(.78,.81,.86),.35);sl=mat('slot',(.002,.002,.002),.8)
    for i in range(8):
        x=-1.08+i*.155;box(.014,.44,.004,sl,(x,-.28,.088),parent=sur,bev=0);f=(.8,.8,.35,.35,.62,.62,.1,.9)[i];box(.085,.13,.05,cap,(x,-.28+(f-.5)*.34,.112),parent=sur,bev=.014);box(.085,.012,.004,black,(x,-.28+(f-.5)*.34,.138),parent=sur,bev=0);box(.09,.05,.02,emis(hexc(('ffbe50','ffbe50','3b8dff','3b8dff','3b8dff','3b8dff','45e0a0','ffffff')[i]),2.2),(x,.04,.094),parent=sur,bev=.008)
    for i in range(4):
        for j in range(3):box(.15,.1,.04,mat('kk',(.2,.23,.28),.5) if (i,j)!=(1,2) else emis(hexc('3b8dff'),2.5),(.34+i*.2,.2-j*.15,.1),parent=sur,bev=.014)
    go=emis(hexc('28b878'),.75);box(.62,.24,.03,sl,(.64,-.48,.088),parent=sur,bev=.02);box(.56,.19,.09,go,(.64,-.48,.125),parent=sur,bev=.03);text('GO',.14,white,(.64,-.482,.171),(0,0,0),.002,sur)
    def scr(im,d,F):
        d.rectangle((0,0,1500,560),fill=(10,24,52));d.text((50,30),'Cues',font=F(62),fill=(194,224,255));d.text((1450,40),'Fade',font=F(50),fill=(116,136,166),anchor='ra')
        for i,(n,t,s) in enumerate((('10','Walk-in','5'),('20','Speaker','3'),('30','Video','0'),('40','Room up','5'))):
            y=126+i*104;on=i==1;d.rounded_rectangle((36,y,1464,y+92),18,fill=(11,90,232) if on else (22,40,78));d.text((74,y+46),n,font=F(58),fill=(255,210,122),anchor='lm');d.text((220,y+46),t,font=F(58),fill='white',anchor='lm');d.text((1424,y+46),s+' sec',font=F(52),fill='white' if on else (194,224,255),anchor='rm')
    h=grp((0,.5,.1),(math.radians(-16),0,0),parent=g);box(.5,.06,.5,satin,(0,.05,.2),parent=h,bev=.02);box(1.86,.07,.8,black,(0,.04,.72),parent=h,bev=.02);panel(1.76,.657,tex('cues',1500,560,scr,1.15),(0,-.001,.72),(math.pi/2,0,0),h)
    shoot((.25,-3.5,2.1),(.02,.08,.56),40)
@cover('gobos-and-haze')
def _():
    # A theater spotlight with a gobo holder in its slot. Its light passes through a picture of leaves, so the pattern on the wall is cast by the lamp.
    studio(dim=.2,back=3.6);wl=mat('plain',hexc('e9eef6'),.9,spec=.05);box(14,.1,8,wl,(0,3.2,4),bev=0)
    lamp('AREA',(-2.2,1.6,.3),(-1.5,3.2,2.4),95,BLUE,size=2.5);lamp('AREA',(3.4,1.6,.3),(3.0,3.2,2.4),95,BLUE,size=2.5)
    P=Vector((-1.25,-.1,.98));T=Vector((1.25,3.15,1.72));b=standing(ers,P.x,P.y,-math.atan2(T.x-P.x,T.y-P.y),.0,.17,.98,on=9);b.rotation_euler=(math.pi/2+math.atan2(T.z-P.z,(T.xy-P.xy).length),0,0)
    hd=mat('gh',(.72,.76,.82),.3,.9);box(.24,.36,.012,hd,(0,.2,.045),parent=b,bev=.004);box(.12,.07,.02,mat('gt',hexc('0b5ae8'),.4),(0,.4,.045),parent=b,bev=.006)
    from PIL import Image,ImageDraw,ImageFilter
    im=Image.new('L',(900,900),0);d=ImageDraw.Draw(im);rn=random.Random(11)
    def leaf(x,y,r,a):
        pts=[]
        for i in range(41):t=i/40;w=.24*math.sin(math.pi*t**.8);pts.append((t,w))
        P2=pts+[(t,-w) for t,w in pts[::-1]];R=lambda u,v:(x+r*(u*math.cos(a)-v*math.sin(a)),y+r*(u*math.sin(a)+v*math.cos(a)));d.polygon([R(*p) for p in P2],fill=255);d.line([R(.0,0),R(.86,0)],fill=0,width=6)
        for k in(.25,.42,.58,.72):
            for s in(-1,1):d.line([R(k,0),R(k+.14,s*.24)],fill=0,width=4)
    # loose leaves, close together but not touching, out to the edge of the circle
    got=[]
    for _ in range(9000):
        r=430*math.sqrt(rn.random());a=rn.uniform(0,6.283);x=450+r*math.cos(a);y=450+r*math.sin(a)
        if all((x-u)**2+(y-v)**2>112**2 for u,v in got):got.append((x,y));q=rn.uniform(0,6.283);R=rn.uniform(128,150);leaf(x-R/2*math.cos(q),y-R/2*math.sin(q),R,q)
    ms=Image.new('L',(900,900),0);ImageDraw.Draw(ms).ellipse((20,20,880,880),fill=255);im=Image.composite(im,Image.new('L',(900,900),0),ms).filter(ImageFilter.GaussianBlur(2.2));im.convert('RGB').save('tx_gobo.png')
    D=(T-P).normalized();o=lamp('SPOT',P+D*.5,T,1500,WARM,spot_size=.8,spot_blend=.02,shadow_soft_size=.004);L=o.data;L.use_nodes=True;n=L.node_tree;K=n.links.new;e=n.nodes['Emission']
    tc=n.nodes.new('ShaderNodeTexCoord');sp=n.nodes.new('ShaderNodeSeparateXYZ');K(tc.outputs['Normal'],sp.inputs[0]);c=n.nodes.new('ShaderNodeCombineXYZ');k=1/(2*math.tan(.33))
    for i,ax in enumerate('XY'):
        q=n.nodes.new('ShaderNodeMath');q.operation='DIVIDE';K(sp.outputs[ax],q.inputs[0]);K(sp.outputs['Z'],q.inputs[1]);r=n.nodes.new('ShaderNodeMath');r.operation='MULTIPLY_ADD';r.inputs[1].default_value=k;r.inputs[2].default_value=.5;K(q.outputs[0],r.inputs[0]);K(r.outputs[0],c.inputs[i])
    t=n.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(os.path.abspath('tx_gobo.png'));t.extension='CLIP';K(c.outputs[0],t.inputs[0]);mx=n.nodes.new('ShaderNodeMixRGB');mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1;mx.inputs[2].default_value=(*WARM,1);K(t.outputs[0],mx.inputs[1]);K(mx.outputs[0],e.inputs[0])
    beamcone(P+D*.48,T,.1,1.18,WARM,1.1)
    shoot((.1,-4.2,1.55),(.12,.9,1.38),35,4.6,f=5)
S[A['name']]()
