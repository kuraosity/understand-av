# Covers for the professional AV guides. usage: pro.py name=SLUG out=... res=... spp=...
import re as _re
_d=__import__('os').path.dirname(__import__('os').path.abspath(__file__))
exec(open(__import__('os').path.join(_d,'concerts.py')).read().rsplit("S[A['name']]()",1)[0])
_c=open(__import__('os').path.join(_d,'covers.py')).read()
for _f in('coil','receiver'):exec(_re.search(r'^def '+_f+r'\(.*?(?=^@cover|^def )',_c,_re.S|_re.M).group(0))
SET.update({k:dict(at='desk:stage') for k in('live-interpretation','rigging-plan','gain-structure')});SET.update({k:dict(at='desk') for k in('av-networks','av-troubleshooting','gear-testing')});SET.update({'edid-explained':dict(at='desk')});SET.update({'big-show-power':dict(at='hall',back=3.2),'wireless-frequency-plan':dict(at='hall',back=3.4)})
OK=(79,227,154)
@cover('projection-mapping')
def _():
    night(9,'0d1c3f',.22);st=mat('stone',hexc('cfc4b2'),.85);import colorsys
    def f(im,d,F):
        from PIL import ImageFilter
        W,H=im.size
        for x in range(0,W,4):
            t=x/W;c=[int(255*v) for v in colorsys.hsv_to_rgb(.56+.3*t+.03*math.sin(t*18),.86,.62)];d.rectangle((x,0,x+4,H),fill=tuple(c))
        for i in range(-6,26):
            pts=[(i*90+60*math.sin(y/90+i*.5)+y*.35,y) for y in range(0,H+20,20)];d.line(pts,fill=((124,202,255),(255,190,80),(240,80,158))[i%3],width=16,joint='curve')
        for r in range(3):
            for k in range(5):
                x=150+k*325;y=110+r*280
                if r==2 and k==2:continue
                d.rounded_rectangle((x-72,y-14,x+72,y+176),70,fill=(8,18,46),outline=(255,240,205),width=12);d.rounded_rectangle((x-46,y+16,x+46,y+170),46,fill=((255,190,80),(63,157,255),(255,90,80))[(k+r)%3])
        d.rounded_rectangle((685,640,915,900),110,fill=(8,18,46),outline=(255,240,205),width=14)
    m=tex('facade',1600,900,f,1.35);box(12.4,.6,7.0,st,(0,6.2,3.5),bev=.03);panel(12,6.75,m,(0,5.88,3.42),(math.pi/2,0,0))
    for i in range(6):x=-6.0+i*2.4375*.985;x=-6.1+i*2.44;box(.26,.3,6.9,mat('col%d'%i,(0,0,0),.7,emit=hexc(('3f9dff','f0509e','ffbe50')[i%3]),es=.5),(x,5.8,3.45),bev=.05)
    for z in(2.28,4.36,6.86):box(12.6,.34,.13,mat('led%d'%int(z),(0,0,0),.7,emit=hexc('7ccaff'),es=.6),(0,5.8,z),bev=.03)
    lamp('AREA',(0,4.6,3.2),(0,0,0),420,hexc('6f8bff'),size=6);lamp('AREA',(-5,-5,4),(-2.6,-1,1),160,(1,.85,.68),size=2)
    t=grp((-3.1,-.9,0),(0,0,.1));[box(.05,.05,1.5,metal,(x,y,.75),parent=t,bev=.004) for x in(-.55,.55) for y in(-.45,.45)];[box(1.2,1.0,.04,metal,(0,0,z),parent=t,bev=.006) for z in(.12,.85,1.5)]
    for z in(.87,1.52):projector(grp((0,0,z),(0,0,math.pi-.32),1.02,t))
    o=mesh('ped',lambda bm:[bm.faces.new([bm.verts.new(v) for v in((-6.35,5.86,6.92),(6.35,5.86,6.92),(0,5.86,8.75))])],mat('pedm',(0,0,0),.7,emit=hexc('0b5ae8'),es=.75),0,False)
    for a,b in(((-6.4,5.8,6.95),(0,5.8,8.82)),((6.4,5.8,6.95),(0,5.8,8.82))):rod(a,b,.09,mat('pedr',(0,0,0),.7,emit=hexc('ffbe50'),es=.8))
    torus(.55,.07,mat('pedc',(0,0,0),.7,emit=hexc('7ccaff'),es=1),(0,5.8,7.65),(math.pi/2,0,0));shoot((-1.0,-8.6,1.8),(-.5,4.5,3.7),28,14,f=9,level=True)
@cover('media-servers')
def _():
    night(9,'10275e',.3);box(15,4.4,.8,mat('dkb',(.03,.034,.045),.75),(0,4.2,.4),bev=.01);box(15,.03,.05,emis(hexc('3f9dff'),4),(0,1.98,.74),bev=0)
    def f(im,d,F):
        from PIL import Image
        W,H=im.size;w=Image.open('wall.png').convert('RGB').resize((W,int(W*900/1600)));im.paste(w,(0,-int((w.size[1]-H)*.46)))
        d.rounded_rectangle((1450,90,2350,610),22,fill=(247,251,255));d.text((1530,170),'Welcome',font=F(150),fill=BL);d.text((1536,350),'Day One',font=F(88,500),fill=NAVY);d.rounded_rectangle((1536,490,1960,512),10,fill=SKY)
    m=tex('canvas',3800,700,f,1.55);Wd=13.2;H=Wd*700/3800;box(Wd+.14,.1,H+.14,black,(0,5.0,2.9+.0),bev=.01);panel(Wd,H,m,(0,4.94,2.9),(math.pi/2,0,0))
    lectern(grp((-3.4,3.1,.8)));
    for x in(1.7,2.9):lchair(grp((x,3.3,.8),(0,0,.12 if x<2 else -.12)))
    lamp('AREA',(0,-2,5.5),(0,3.2,1.2),300,(1,.92,.8),size=3);lamp('AREA',(0,3.6,2.6),(0,-3,0),190,hexc('5fa8ff'),size=6)
    cm=chair()
    for r in range(4):
        for i in range(-13,14):
            if i in(0,):continue
            o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(i*.58,-.2-r*.98,0)
    shoot((-1.2,-7.6,2.7),(0,3.4,2.05),27,11,f=8)
@cover('teleprompters')
def _():
    ballroom();stage(s_open,9,3.6,.6,None,False,True,(4.6,2.59),1.7);lectern(grp((-1.25,.95,.6),s=1.12))
    gl=mat('glass',(.72,.86,1),.03,0,spec=.9);b=gl.node_tree.nodes['Principled BSDF']
    for k in('Transmission Weight','Transmission'):
        if k in b.inputs:b.inputs[k].default_value=.82
    for s in(-1,1):
        g=grp((-1.25+s*1.0,.32,.6),(0,0,s*-.42));cyl(.2,.035,black,(0,0,.018),parent=g,bev=.01,seg=56);cyl(.014,1.62,chrome,(0,0,.82),parent=g);box(.4,.3,.05,black,(0,.02,.09),parent=g,bev=.01);panel(.36,.26,emis(hexc('7ccaff'),1.6),(0,.02,.118),(0,0,0),g)
        q=grp((0,0,1.72),(math.radians(-38),0,0),1,g);box(.46,.012,.38,gl,(0,0,.05),parent=q,bev=.004);[box(.012,.018,.4,chrome,(x*.236,0,.05),parent=q,bev=.002) for x in(-1,1)];box(.48,.018,.012,chrome,(0,0,-.145),parent=q,bev=.002)
    seats(2,8,-1.5);key((-2.5,-4,4),(-1.2,.9,1.7),170,1.6);shoot((-2.5,-3.6,1.95),(-.55,1.4,1.75),36,4.6,f=5)
@cover('live-interpretation')
def _():
    studio();bk=mat('cons',(.05,.056,.068),.45)
    for s,c in((-1,'3f9dff'),(1,'ffbe50')):
        g=grp((s*.72,-.05,0),(0,0,-s*.12));box(.78,.5,.09,bk,(0,0,.05),(.12,0,0),parent=g,bev=.025);panel(.3,.12,tex('con%d'%s,600,240,lambda im,d,F,s=s:(d.rectangle((0,0,600,240),fill=(16,44,96)),d.text((300,120),'English' if s<0 else 'Spanish',font=F(110),fill=(214,235,255),anchor='mm')),1.5),(-.14,.1,.112),(.12,0,0),g)
        cyl(.055,.05,satin,(.2,.1,.13),(.12,0,0),parent=g,bev=.01,seg=48)
        for i in range(4):box(.1,.07,.03,emis(hexc(c),1.8) if i==0 else mat('kb1',(.2,.23,.28),.5),(-.24+i*.15,-.12,.085),(.12,0,0),parent=g,bev=.012)
        tube([(-.3,.22,.1),(-.31,.27,.42),(-.28,.1,.62),(-.22,-.06,.66)],.012,black,g);ball(.045,mat('fm3',(.02,.02,.024),.95),(-.2,-.11,.66),(1,1.6,1),g);torus(.03,.007,emis(hexc('ff5a50'),6),(-.215,-.045,.66),(math.pi/2,0,0),g)
    headset_flat(grp((0,-.62,0),(0,0,.25),.72),False)
    shoot((0,-2.75,1.5),(0,.02,.33),42,f=4)
@cover('stages-in-the-round')
def _():
    global WD,WT
    place('hall',11,1.0);WD=.55;box(40,40,.02,mat('fl2',hexc('394a63'),.95),(0,0,.0),bev=0)
    cyl(2.2,.42,mat('rs',(.06,.065,.08),.5),(0,0,.21),bev=.02,seg=96);cyl(2.0,.02,mat('rst',hexc('cf9f6d'),.45),(0,0,.43),bev=.004,seg=96);torus(2.21,.022,emis(hexc('3f9dff'),5),(0,0,.36))
    cyl(.32,.03,mat('tt',hexc('e9d2ae'),.4),(.55,.35,1.02),bev=.008,seg=56);cyl(.03,.58,chrome,(.55,.35,.73));cyl(.2,.03,chrome,(.55,.35,.45),seg=48)
    cm=chair()
    for r in range(6):
        R=3.3+r*.92;n=int(2*math.pi*R/.62)
        for i in range(n):
            a=2*math.pi*i/n;k=(a%(math.pi/2));w=.62/R*1.0
            if min(abs(((a+math.pi/4)%(math.pi/2))-math.pi/4-0),9)<0:continue
            q=(a-math.pi/4)%(math.pi/2);q=min(q,math.pi/2-q)
            if q*R<.7:continue
            o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(R*math.cos(a),R*math.sin(a),0);o.rotation_euler=(0,0,a+math.pi/2)
    z=4.15
    for i in range(4):
        a=i*math.pi/2;g=grp((0,0,z),(0,0,a));screen(grp((0,-1.55,0),(0,0,0),1,g),2.75,1.55,slide(s_title,1.5),False,0)
    for s in(-1,1):truss((-2.6,s*2.1,5.5),(2.6,s*2.1,5.5),.3,.42);truss((s*2.1,-2.6,5.5),(s*2.1,2.6,5.5),.3,.42)
    for i in range(8):a=i*math.pi/4+.39;head((2.55*math.cos(a),2.55*math.sin(a),5.35),(0,0,.5),WARM,60,1,.4,0)
    lamp('AREA',(0,0,3.2),(0,0,0),220,(1,.9,.75),size=2);lamp('AREA',(-6,-8,7),(0,0,0),520,(1,.9,.78),size=5);lamp('AREA',(7,-6,6),(0,2,0),260,hexc('9cc8ff'),size=5)
    shoot((-2.6,-10.4,5.0),(0,.2,2.15),29,10,f=11)
@cover('big-show-power')
def _():
    studio();g=grp((-.2,.55,.12),(0,0,.24));b=mat('dbx',hexc('0b5ae8'),.42);box(1.9,.8,1.5,b,(0,0,.75),parent=g,bev=.03);box(1.72,.02,1.32,mat('fp',(.07,.078,.095),.45,.3),(0,-.405,.76),parent=g,bev=.01)
    for x in(-1,1):
        for y in(-1,1):box(.06,.06,1.54,mat('alu3',(.55,.57,.6),.3,1),(x*.94,y*.39,.76),parent=g,bev=.008);cyl(.07,.05,black,(x*.8,y*.28,-.05),(math.pi/2,0,0),parent=g)
    for r in range(2):
        for i in range(6):
            x=-.7+i*.28;z=.36+r*.28;cyl(.1,.03,satin,(x,-.42,z),(math.pi/2,0,0),parent=g,bev=.006,seg=48);cyl(.076,.034,mat('soc',hexc('e9eef5'),.5),(x,-.422,z),(math.pi/2,0,0),parent=g,seg=48)
            for dx in(-.026,.026):box(.012,.006,.034,black,(x+dx,-.441,z+.014),parent=g,bev=0)
            cyl(.012,.006,black,(x,-.441,z-.034),(math.pi/2,0,0),parent=g,seg=20)
    for i in range(12):x=-.72+i*.131;box(.095,.03,.17,black,(x,-.42,.94),parent=g,bev=.006);box(.035,.03,.06,mat('hd',(.85,.88,.92),.4),(x,-.44,.955),parent=g,bev=.004)
    for i,c in enumerate(('33435a','d8432f','0b5ae8')):cyl(.045,.02,emis(hexc(('ffffff','ff5a50','7ccaff')[i]),5),(-.62+i*.18,-.42,1.24),(math.pi/2,0,0),parent=g,seg=40,bev=.004)
    panel(.62,.16,tex('dl',930,240,lambda im,d,F:(d.rectangle((0,0,930,240),fill=(16,44,96)),d.text((465,120),'STAGE POWER',font=F(110),fill=(214,235,255),anchor='mm')),1.1),(.42,-.418,1.24),(math.pi/2,0,0),g)
    for i,c in enumerate(('2f9e57','e9eef5','15181f','d8432f','2f6fe8')):
        m=mat('fd%d'%i,hexc(c),.5);x=1.1+i*.0;z=.32+i*.2;cyl(.05,.16,m,(1.02,-.2+i*.1,z),(0,math.pi/2,0),parent=g,bev=.01);tube([(1.08,-.2+i*.1,z),(1.45,-.25+i*.08,z*.75),(1.75,-.55-i*.06,.07),(1.5,-1.25-i*.11,.05),(2.4,-1.5-i*.12,.05),(4.6,-1.2-i*.12,.05)],.042,m,g)
    for i in(0,2,3):x=-.7+i*.28;cyl(.07,.14,black,(x,-.5,.36),(math.pi/2,0,0),parent=g,bev=.012);tube([(x,-.56,.36),(x-.03,-.82,.22),(x-.12,-1.0,.03),(x-.8,-1.3,.03),(-3.6,-1.5-i*.1,.03)],.022,black,g)
    shoot((.3,-4.5,1.7),(.35,.1,.72),40,f=5)
@cover('wireless-frequency-plan')
def _():
    studio();g=grp((-.25,.5,0),(0,0,.16));rcase(g,1.5,.8,.6,'0b5ae8');fr=mat('rkf',(.05,.056,.066),.45);box(1.5,.78,1.24,fr,(0,0,1.36),parent=g,bev=.02)
    for r in range(4):
        z=.9+r*.29;box(1.36,.03,.25,mat('rkp',(.09,.1,.12),.4,.4),(0,-.4,z),parent=g,bev=.008)
        for k in range(2):
            n=r*2+k+1;x=-.34+k*.68
            panel(.44,.15,tex('rk%d'%n,880,300,lambda im,d,F,n=n:(d.rectangle((0,0,880,300),fill=(16,44,96)),d.text((44,150),'MIC %d'%n,font=F(120),fill=(214,235,255),anchor='lm'),[d.rounded_rectangle((520+i*66,50,566+i*66,250),10,fill=OK if i<3+(n%3) else (60,86,130)) for i in range(5)]),1.5),(x-.05,-.418,z),(math.pi/2,0,0),g);cyl(.034,.03,chrome,(x+.24,-.42,z),(math.pi/2,0,0),parent=g,seg=32,bev=.004)
    def paddle(x,y,yaw):
        a=grp((x,y,0),(0,0,yaw));tripod3(a,1.75);q=grp((0,0,2.12),parent=a);o=mesh('fin',lambda bm:[bm.faces.new([bm.verts.new(v) for v in((-.05,0,-.34),(.05,0,-.34),(.36,0,.2),(.36,0,.34),(-.36,0,.34),(-.36,0,.2))])],mat('fin',(.05,.056,.066),.4),0,False);o.parent=q;md=o.modifiers.new('s','SOLIDIFY');md.thickness=.035;mark(.2,.248,(0,-.03,.12),parent=q);tube([(0,.02,-.34),(.1,.1,-.7),(.05,.12,-1.5),(.3,.4,-2.08),(1.0*(1 if x<0 else -1),.7,-2.08)],.012,black,q)
    paddle(-1.85,.7,.25);paddle(1.65,.75,-.25);t=grp((1.0,-.55,0),(0,0,-.15));box(1.0,.6,.6,mat('ply2',hexc('33435a'),.5),(0,0,.3),parent=t,bev=.02)
    for i in range(3):handheld(grp((-.3+i*.29,-.05,.655),(math.pi/2-.02,0,math.pi+.12*(i-1)),.4,t))
    shoot((.05,-5.2,1.7),(.0,.3,1.22),38,f=5)
@cover('rigging-plan')
def _():
    studio()
    def f(im,d,F):
        W,H=im.size;d.rectangle((0,0,W,H),fill=(247,251,255))
        for i in range(0,W,60):d.line((i,0,i,H),fill=(222,234,247),width=2)
        for i in range(0,H,60):d.line((0,i,W,i),fill=(222,234,247),width=2)
        d.text((80,50),'Rigging Plan',font=F(92),fill=NAVY);d.rounded_rectangle((480,820,1320,1010),10,outline=NAVY,width=8,fill=(216,227,238));d.text((900,915),'Stage',font=F(64),fill=NAVY,anchor='mm')
        for i in range(210,1060,40):d.line((900,i,900,i+20),fill=(240,80,80),width=5)
        for y,xs in((330,(320,900,1480)),(620,(420,1380))):
            a,b=xs[0]-110,xs[-1]+110;d.rectangle((a,y-28,b,y+28),outline=BL,width=8,fill='white');[d.line((x,y-26 if k%2 else y+26,x+50,y+26 if k%2 else y-26),fill=BL,width=5) for k,x in enumerate(range(a+6,b-46,50))]
            for x in xs:d.ellipse((x-42,y-42,x+42,y+42),fill=(255,201,40),outline=NAVY,width=7);d.line((x-24,y,x+24,y),fill=NAVY,width=7);d.line((x,y-24,x,y+24),fill=NAVY,width=7);d.rounded_rectangle((x-90,y+62,x+90,y+118),10,fill=NAVY);d.text((x,y+90),{320:'950 lb',900:'1,150 lb',1480:'950 lb',420:'700 lb',1380:'700 lb'}[x],font=F(38),fill='white',anchor='mm')
    paper(grp((-.2,0,.03),(0,0,.06)),2.1,1.28,'rig',f,False,1800)
    h=grp((1.22,.42,.0),(0,0,-.55),1.0);hm=mat('hat',hexc('ffc928'),.32,spec=.6);ball(.36,hm,(0,0,.1),(1,1.22,.86),h);cyl(.43,.035,hm,(0,-.05,.09),parent=h,bev=.012,seg=72);[tube([(x,-.4,.14),(x,-.24,.355),(x,0,.425),(x,.24,.355),(x,.4,.14)],.022,hm,h) for x in(-.09,0,.09)];mark(.14,.174,(0,-.418,.235),(math.pi/2-.38,0,0),h)
    t=grp((-1.3,-.8,0),(0,0,-.06));box(.3,.13,.28,mat('tpm',hexc('0b5ae8'),.4),(0,0,.14),parent=t,bev=.045);cyl(.09,.135,mat('tpc',hexc('ffbe50'),.4),(0,0,.15),(math.pi/2,0,0),parent=t,bev=.008,seg=48);box(.78,.07,.006,mat('tpb',hexc('ffd27a'),.4),(.52,0,.03),parent=t,bev=0);[box(.005,.03 if i%4 else .06,.002,black,(.18+i*.036,-.01,.0345),parent=t,bev=0) for i in range(20)];box(.02,.08,.06,chrome,(.91,0,.02),parent=t,bev=.004)
    p=grp((.42,-.78,.03),(0,math.pi/2,.5));cyl(.024,.66,mat('pen',hexc('0b5ae8'),.3),(0,0,0),parent=p,bev=.006);cyl(.024,.08,chrome,(0,0,.37),r2=.005,parent=p)
    shoot((.05,-2.65,1.98),(.02,.02,.06),38,f=4.5)
@cover('av-networks')
def _():
    studio();g=grp((0,.35,0),(0,0,.12));box(2.3,.85,.42,mat('sw',(.07,.078,.095),.42,.3),(0,0,.24),parent=g,bev=.025);box(2.22,.02,.34,mat('swf',(.035,.04,.05),.5),(0,-.425,.24),parent=g,bev=.008);bl=mat('cat',hexc('0b5ae8'),.42);wh=mat('boot',(.8,.88,.97),.3);yl=mat('caty',hexc('ffbe50'),.42)
    for r in range(2):
        for i in range(8):
            x=-.62+i*.21;z=.165+r*.155;box(.15,.02,.115,chrome,(x,-.432,z),parent=g,bev=.004);box(.12,.02,.085,black,(x,-.438,z),parent=g,bev=0)
            on=(i*3+r)%7!=5
            if on:[box(.024,.008,.014,emis(hexc(c),7),(x+dx,-.444,z+.052),parent=g,bev=0) for dx,c in((-.05,'4fe39a'),(.05,'4fe39a' if i%3 else 'ffae48'))]
            if on and (r==0 or i%2==0):
                m=yl if i==5 and r==0 else bl;box(.115,.16,.08,wh,(x,-.5,z),parent=g,bev=.01);cyl(.034,.1,m,(x,-.61,z),(math.pi/2,0,0),parent=g,bev=.006);k=(i-3.5);tube([(x,-.65,z),(x,-.86,z-.02),(x+k*.05,-1.05,.05+r*.05),(x+k*.13,-1.35,.03+r*.05),(x+k*.3,-2.2,.03),(x+k*.7,-4.2,.03)],.026,m,g)
    panel(.36,.2,tex('swl',540,300,lambda im,d,F:(d.rectangle((0,0,540,300),fill=(16,44,96)),d.text((270,150),'SHOW',font=F(130),fill=(214,235,255),anchor='mm')),1.0),(-.92,-.437,.24),(math.pi/2,0,0),g)
    shoot((-.35,-3.5,1.35),(.05,-.15,.24),42,f=4)
def torch(g):
    b=mat('tor',(.06,.066,.08),.35,.6);cyl(.075,.62,b,(0,0,0),(math.pi/2,0,0),parent=g,bev=.012,seg=56);cyl(.115,.2,b,(0,-.4,0),(math.pi/2,0,0),parent=g,bev=.015,seg=56);[torus(.077,.006,black,(0,-.12+i*.06,0),(math.pi/2,0,0),g) for i in range(8)];cyl(.1,.01,emis((1,.95,.82),16),(0,-.502,0),(math.pi/2,0,0),parent=g,seg=56);box(.05,.1,.02,mat('tsw',hexc('0b5ae8'),.4),(0,-.2,.077),parent=g,bev=.008)
def tester(g,lit=5):
    box(.86,.56,.2,mat('tst',hexc('ffbe50'),.42),(0,0,.1),parent=g,bev=.04);box(.76,.46,.02,mat('tsf',(.05,.056,.066),.45),(0,0,.2),parent=g,bev=.01)
    for i in range(6):cyl(.026,.016,emis(hexc('4fe39a'),7) if i<lit else mat('off',(.12,.05,.05),.4),(-.29+i*.116,.13,.214),parent=g,seg=32,bev=.004);label(str(i+1),.055,(-.29+i*.116,.055,.2115),g)
    for x in(-.24,.0):cyl(.075,.02,chrome,(x,-.11,.212),parent=g,seg=48,bev=.004);cyl(.055,.024,black,(x,-.11,.213),parent=g,seg=48);[cyl(.01,.03,mat('gp',(.9,.62,.22),.25,1),(x+.026*math.cos(a),-.11+.026*math.sin(a),.216),parent=g,seg=12) for a in(1.57,3.66,5.76)]
    cyl(.05,.04,mat('tkn',hexc('0b5ae8'),.4),(.25,-.11,.225),parent=g,bev=.008,seg=48)
@cover('av-troubleshooting')
def _():
    studio();tester(grp((-.38,.08,0),(0,0,.16),1.15),4);bl=mat('cblue2',hexc('0b5ae8'),.42)
    a=grp((-.66,-.0,.42),(-math.pi/2,0,.16),.85);xlr(a,True);tube([(0,-.4,0),(0,-.62,-.05),(-.25,-.85,-.32),(-.8,-.75,.0),(-1.3,-.5,.33),(-3,-.4,.33)],.04,black,a)
    torch(grp((.86,-.42,.12),(0,0,-.95)));lamp('SPOT',(.45,-.72,.12),(-.3,-.9,.02),40,(1,.94,.8),spot_size=1.0,spot_blend=.8)
    c=grp((.95,.6,0));coil(c,.42,5,.034,bl,mat('v3',(.03,.032,.04),.95),3);xlr(grp((.52,.28,.1),(0,0,2.2),.8))
    shoot((.05,-3.0,1.85),(.0,-.05,.13),41,f=4.5)
@cover('gain-structure')
def _():
    studio();deskgear(grp((-.05,-.05,0),(0,0,.12),1.55),False,14,1.75)
    g=grp((-.05,-.05,0),(0,0,.12),1.55);s=grp((0,0,.12),(.14,0,0),parent=g);mb=grp((0,.36,.09),(.62,0,0),parent=s);box(1.75,.05,.3,mat('mb',(.045,.05,.06),.45),(0,.03,.1),parent=mb,bev=.015)
    for i in range(14):
        n=5+int(3.4*abs(math.sin(i*1.7+.6)))
        for k in range(10):box(.05,.01,.017,emis(hexc('45e0a0' if k<7 else 'ffae48' if k<9 else 'ff5a50'),4.5) if k<n else mat('mo',(.09,.11,.13),.5),(-.755+i*.1164,.002,.0+k*.0235),parent=mb,bev=0)
    handheld(grp((1.62,-.62,.13),(math.pi/2-.03,0,.55),.72));shoot((.5,-2.55,1.6),(.03,.02,.27),42,f=3.6)
@cover('gear-testing')
def _():
    studio();bl=mat('cb3',hexc('0b5ae8'),.42);tester(grp((.05,.42,0),(0,0,-.08),1.0),6);coil(grp((-1.0,.35,0),(0,0,.3)),.42,5,.034,bl,mat('v4',(.03,.032,.04),.95),1)
    c=grp((.98,-.12,0),(0,0,.4));og=mat('org',hexc('ff7a3d'),.5);coil(c,.42,4,.04,og,None,5)
    rd=mat('rt',hexc('d8202f'),.55);t=grp((.5,-.62,.02),(0,0,.32));box(.36,.62,.012,rd,(0,0,.02),parent=t,bev=.006);panel(.31,.44,tex('rtag',620,880,lambda im,d,F:(d.rectangle((0,0,620,880),fill='white'),d.rectangle((0,0,620,250),fill=(200,30,45)),d.text((310,125),"DON’T USE",font=F(98),fill='white',anchor='mm'),d.text((50,310),'Cut near the plug',font=F(62),fill=NAVY),[d.rounded_rectangle((50,470+i*120,570-i*90,482+i*120),5,fill=(170,184,202)) for i in range(3)])),(0,-.05,.0275),(0,0,0),t);cyl(.03,.016,chrome,(0,.25,.02),parent=t,seg=32);tube([(0,.25,.035),(.1,.36,.06),(.2,.42,.11),(.27,.46,.05)],.007,black,t)
    handheld(grp((-.42,-.62,.13),(math.pi/2-.03,0,-.75),.74));box(.4,.52,.03,mat('cloth',hexc('7ccaff'),.95),(-1.12,-.62,.015),(0,0,.3),bev=.012)
    shoot((.02,-3.05,1.95),(.0,-.1,.08),41,f=4.5)
@cover('panel-microphones')
def _():
    # Close to a small table with four handhelds at true size, one for each of the four chairs behind it
    place('stage',4.2,1.0);box(12,9,.02,wood('deck','cf9f6d','bd8a58'),(0,.6,.0),bev=0)
    for i,x in enumerate((-1.5,-.5,.5,1.5)):
        lchair(grp((x,2.0,.01),(0,0,-x*.16)))
    t=grp((0,-.05,0));cyl(.4,.035,mat('ttop',hexc('6b4a33'),.35),(0,0,.5),parent=t,bev=.012,seg=96);cyl(.028,.5,chrome,(0,0,.25),parent=t);cyl(.24,.02,chrome,(0,0,.02),parent=t,seg=64)
    for k,x in enumerate((-.24,-.085,.07,.225)):handheld(grp((x-.01,.03,.545),(math.pi/2+.02,0,.42),.235,t))
    shoot((0,-1.16,.95),(0,.32,.6),30,1.06,f=5)
@cover('edid-explained')
def _():
    # The cable is in and both machines are on, but the screen can't show what the laptop sends
    place('desk:room')
    def f(im,d,F):
        d.rectangle((0,0,1920,1080),fill=(9,18,44));d.rounded_rectangle((430,330,1490,750),40,fill=(20,48,110));d.text((960,480),'Unsupported',font=F(150),fill='white',anchor='mm');d.text((960,640),'3840 x 2160 at 60 Hz',font=F(66,500),fill=(143,208,255),anchor='mm')
    screen(grp((.62,.72,0),(0,0,-.12)),2.2,1.2375,tex('uns',1920,1080,f,1.3),True,.92)
    laptop(grp((-1.12,.0,0),(0,0,.36),1.0));p=grp((-1.12,0,0),(0,0,.36));box(.09,.055,.022,black,(.595,.1,.02),parent=p,bev=.005);box(.02,.045,.012,chrome,(.553,.1,.02),parent=p,bev=.001)
    tube([(-.6,.302,.02),(-.5,.338,.018),(-.32,.38,.012),(-.08,.34,.012),(.14,.44,.012),(.3,.76,.012),(.36,1.0,.03),(.42,1.02,.3),(.46,.93,.7)],.0115,black)
    shoot((-.1,-4.1,1.75),(-.02,.1,.66),40)
S[A['name']]()
