# Covers for lights on camera, show calling, crews, rooms, and trade shows. usage: events.py name=SLUG out=... res=... spp=...
_d=__import__('os').path.dirname(__import__('os').path.abspath(__file__))
exec(open(__import__('os').path.join(_d,'access.py')).read().rsplit("S[A['name']]()",1)[0])
SET['black-backdrop']=dict(at='hall',back=9,dim=.32);SET['camera-focus-and-exposure']=dict(at='desk:stage')
@cover('lighting-for-cameras')
def _():
    # A lit lectern on a stage, a camera pointed at it, and the camera's picture on a monitor beside it
    global WD,WT
    place('hall',4.4,.62);box(6.6,2.4,.4,mat('rs5',(.06,.065,.08),.5),(-.4,2.2,.2),bev=.02);box(6.5,2.3,.02,mat('rst5',hexc('cf9f6d'),.45),(-.4,2.2,.41),bev=.004)
    lectern(grp((-.95,1.9,.42)),.45)
    for x,y,c,p,b in((-3.0,-.6,WARM,420,.4),(1.4,-.6,WARM,260,.35),(-1.0,3.5,CYAN,520,.6)):head((x,y,4.3),(-.95,1.9,1.3),c,p,3.2,.42,b)
    truss((-4.4,-.6,4.45),(3.2,-.6,4.45),.26,.36)
    g=grp((.62,-1.35,0),(0,0,.52));tripod3(g,1.28);camcorder(grp((0,0,1.32),(0,0,0),1.35,g),False)
    def f(im,d,F):
        d.rectangle((0,0,1280,720),fill=(16,44,104))
        for i in range(0,1280,64):d.rectangle((i,0,i+26,720),fill=(20,58,138))
        d.rectangle((0,560,1280,720),fill=(178,136,96));d.ellipse((330,540,950,640),fill=(224,182,136))
        d.rounded_rectangle((500,250,780,590),16,fill=(28,34,48));d.rounded_rectangle((470,214,810,262),10,fill=(46,56,76));d.rounded_rectangle((536,300,744,520),8,fill=(47,125,255));d.line((560,214,600,120),fill=(150,160,176),width=9);d.line((720,214,680,120),fill=(150,160,176),width=9)
        for a,b,c,e in((40,40,1,1),(1240,40,-1,1),(40,680,1,-1),(1240,680,-1,-1)):d.line((a,b,a+c*70,b),fill='white',width=8);d.line((a,b,a,b+e*70),fill='white',width=8)
    m=grp((1.95,-.35,0),(0,0,-.34));screen(m,1.5,.844,tex('lfc',1280,720,f,1.15),False,1.42);rod((0,.06,0),(0,.06,1.1),.035,satin,m);cyl(.3,.03,satin,(0,.06,.015),parent=m,bev=.008)
    shoot((.35,-5.6,1.75),(.25,.6,1.3),40,4.6)
@cover('black-backdrop')
def _():
    # A black lectern on a black stage. Only the light behind it gives it an edge.
    global WD
    studio();WD=.05
    for o in [o for o in bpy.data.objects if o.type=='LIGHT' or o.name.startswith('drape')]:bpy.data.objects.remove(o)
    drape(16,7,mat('bk',(.012,.013,.017),.95),(0,2.6,0),.13,.5);box(16,10,.02,mat('bf',(.028,.03,.038),.42),(0,0,-.005),bev=0)
    lectern(grp((-.75,0,0),(0,0,.16)),.12)
    for x in(-2.3,.95):lamp('SPOT',(x,1.75,3.3),(-.75,0,.95),900,(.8,.9,1),spot_size=.5,spot_blend=.6,shadow_soft_size=.1)
    lamp('SPOT',(-2.4,-3.4,2.8),(-.75,0,.8),60,(1,.9,.78),spot_size=.5,spot_blend=.8,shadow_soft_size=.2)
    head((1.35,2.0,3.05),(-.75,0,.95),CYAN,90,3.2,.42,.85);truss((-5,2.0,3.3),(5,2.0,3.3),.26,.36)
    shoot((.55,-4.6,1.55),(-.05,.2,1.28),38)
@cover('camera-focus-and-exposure')
def _():
    # The lens up close, and its picture on the fold-out screen
    studio();g=grp((-.34,.1,.0),(0,0,2.52),1.5);camcorder(g,False)
    def f(im,d,F):
        d.rectangle((0,0,1280,800),fill=(14,40,96))
        for i in range(0,1280,80):d.rectangle((i,0,i+34,800),fill=(18,54,128))
        d.rectangle((0,640,1280,800),fill=(176,134,94));d.rounded_rectangle((500,300,780,680),16,fill=(28,34,48));d.rounded_rectangle((466,258,814,312),10,fill=(46,56,76));d.rounded_rectangle((536,350,744,590),8,fill=(47,125,255))
        for a,b,c,e in((420,180,1,1),(860,180,-1,1),(420,720,1,-1),(860,720,-1,-1)):d.line((a,b,a+c*80,b),fill=(255,210,122),width=12);d.line((a,b,a,b+e*80),fill=(255,210,122),width=12)
        d.text((60,60),'f/4',font=F(64),fill='white')
    s=grp((.62,.1,0),(0,0,-.3));box(.98,.05,.64,black,(0,.03,.42),parent=s,bev=.018);panel(.92,.575,tex('cfe',1280,800,f,1.35),(0,-.002,.42),(math.pi/2,0,0),s);box(.4,.3,.03,satin,(0,.08,.015),parent=s,bev=.01);rod((0,.08,.02),(0,.06,.2),.03,satin,s)
    shoot((.1,-2.9,1.15),(.08,.05,.36),44,2.6)
@cover('projecting-from-a-balcony')
def _():
    # Looking along the beam from beside the projector: over the rail, over the seats, to the screen
    global WD,WT
    place('hall',13.5,.75);cm=chair()
    for o in [o for o in bpy.data.objects if o.type=='LIGHT' and o.location.y>9]:bpy.data.objects.remove(o)
    for r in range(8):
        for k in range(15):
            if k==7:continue
            o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(-4.6+k*.66,2.6+r*1.02,0);o.rotation_euler=(0,0,math.pi)
    box(9,1.9,.5,mat('rs6',(.06,.065,.08),.5),(0,12.1,.25),bev=.02);screen(grp((0,12.6,0)),5.6,3.15,tex('pfb',1280,720,lambda im,d,F:(d.rectangle((0,0,1280,720),fill=(11,90,232)),d.rectangle((0,560,1280,720),fill=(47,125,255)),d.text((640,300),'Welcome',font=F(170),fill='white',anchor='mm')),1.25),False,2.9)
    fl=mat('bal',hexc('6a5746'),.8);box(12,3.4,.3,fl,(0,-.9,2.5),bev=.02);box(12,.14,.62,mat('bfr',hexc('f3ead9'),.6),(0,.78,2.62),bev=.02);box(12,.08,.05,wood('rl','a8693a','8a5530'),(0,.78,3.5),bev=.02)
    for i in range(41):rod((-6+i*.3,.78,2.92),(-6+i*.3,.78,3.48),.013,chrome)
    g=grp((-.75,-.75,2.65),(0,0,math.pi));t=mat('tb',(.05,.055,.065),.45)
    for x in(-.6,.6):
        for y in(-.4,.4):rod((x,y,0),(x,y,.98),.03,satin,g)
    for z in(.25,.98):box(1.3,.9,.05,t,(0,0,z),parent=g,bev=.01)
    p=grp((0,0,1.0),(0,0,0),1.15,g);projector(p)
    beamcone((-.98,.0,3.92),(0,12.5,2.9),.09,2.5,(.62,.8,1),.5)
    lamp('AREA',(-3,-2.5,5.2),(-.5,-.4,3.4),180,(1,.93,.82),size=2);lamp('AREA',(3,6,6),(0,7,0),260,(1,.9,.75),size=4)
    shoot((1.75,-3.6,4.75),(-.12,4.2,2.75),30,4.2,f=5)
@cover('air-walls')
def _():
    # A ballroom with its wall half closed: panels on a ceiling track, seats on one side, tables on the other
    global WD,WT
    place('meeting',6.4,.95);cl=mat('ceil',hexc('fbf7f0'),.8);H=3.9
    box(16,.34,.34,cl,(0,0,0),bev=.02).location=(0,0,-20)
    # the track runs away from us
    box(.42,12,.26,cl,(0,1,H+.1),bev=.02);box(.1,12,.03,mat('tk',(.2,.21,.23),.3,1),(0,1,H-.03),bev=.004)
    pf=mat('pf',hexc('3f73c9'),.85);pe=mat('pe',(.6,.63,.68),.35,1)
    for y in(5.55,4.3,3.05,1.8):
        box(.12,1.2,H-.1,pf,(0,y,H/2-.02),bev=.008)
        for s in(-.6,.6):box(.14,.025,H-.08,pe,(0,y+s,H/2-.02),bev=.004)
        box(.13,1.2,.1,pe,(0,y,.06),bev=.006)
    # the next panel, turned as it rolls into place
    g=grp((-.12,-.05,0),(0,0,.62));box(.12,1.2,H-.1,pf,(0,0,H/2-.02),parent=g,bev=.008)
    for s in(-.6,.6):box(.14,.025,H-.08,pe,(0,s,H/2-.02),parent=g,bev=.004)
    box(.13,1.2,.1,pe,(0,0,.06),parent=g,bev=.006)
    cm=chair()
    for r in range(5):
        for k in range(5):
            o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(-1.35-k*.62,.4+r*.95,0);o.rotation_euler=(0,0,math.pi)
    screen(grp((-2.7,6.0,0)),2.5,1.4,imgmat('sl9','wall.png',1.1),False,2.2)
    ln=mat('lin',hexc('f4f7fb'),.85)
    for x,y in((1.9,1.2),(3.7,2.8),(1.95,4.0),(3.9,.2)):
        cyl(.72,.74,ln,(x,y,.37),r2=.66,seg=64);cyl(.68,.02,ln,(x,y,.75),seg=64,bev=.006);cyl(.07,.16,mat('vs',hexc('2f7dff'),.2),(x,y,.84),bev=.02)
        for i in range(6):
            a=i*math.pi/3+.2;o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(x+.98*math.cos(a),y+.98*math.sin(a),0);o.rotation_euler=(0,0,a+math.pi/2)
    for x in(-2.6,2.8):lamp('AREA',(x,2.2,5.6),(x,2.4,0),210,(1,.93,.82),size=3)
    shoot((.62,-5.9,1.9),(.12,1.6,1.62),30,6.2,f=5.6,level=True)

SET.update({n:dict(at='desk:stage') for n in ('who-runs-the-show','crew-headsets','cue-to-cue','ways-to-call-a-show')})
@cover('who-runs-the-show')
def _():
    # Four folded name cards on a desk, and one headset
    studio();w=mat('card',(.86,.89,.94),.6)
    for i,(a,b,c) in enumerate((('Show','Caller',BLUE),('Stage','Manager',hexc('0a1a40')),('Show','Director',hexc('ffbe50')),('Technical','Director',hexc('3f9dff')))):
        g=grp((-1.2+i*.8,.38-abs(i-1.5)*.1,0),(0,0,(1.5-i)*.09));m=mat('nc%d'%i,c,.5)
        box(.7,.012,.46,w,(0,-.07,.215),(-.32,0,0),bev=.003,parent=g);box(.7,.012,.46,w,(0,.075,.215),(.32,0,0),bev=.003,parent=g);q=grp((0,-.079,.215),(-.32,0,0),1,g);box(.7,.008,.13,m,(0,0,.165),bev=.002,parent=q)
        for s,z in((a,.02),(b,-.11)):text(s,.115,mat('ink',hexc('0f1b36'),.5),(0,-.006,z),(math.pi/2,0,0),.001,q)
    headset_flat(grp((.04,-1.12,0),(0,0,-.1),.92));shoot((0,-3.7,2.15),(0,-.2,.12),46)
@cover('crew-headsets')
def _():
    # One headset, two belt packs on two channels, and a two-way radio
    studio();headset_flat(grp((-.86,.3,0),(0,0,.16),1.1))
    bs=[]
    for x,y,r,c in((.12,-.3,.14,'4fe39a'),(.72,.16,-.08,'ffbe50')):
        b=grp((x,y,0),(0,0,r),1.12);beltpack(b);bs.append(b)
    r=grp((1.32,-.28,0),(0,0,-.2),1);d=mat('rad',(.05,.056,.07),.5);box(.3,.62,.17,d,(0,0,.085),parent=r,bev=.03);cyl(.034,.5,d,(-.09,.55,.1),(math.pi/2,0,0),r2=.024,parent=r,bev=.008);cyl(.04,.07,satin,(.09,.34,.1),(math.pi/2,0,0),parent=r,bev=.006)
    box(.2,.13,.006,mat('rl',hexc('7ccaff'),.3,emit=hexc('7ccaff'),es=.7),(0,.17,.172),parent=r,bev=.004)
    for k in range(4):box(.2,.018,.004,mat('gr',(.012,.014,.02),.7),(0,-.05-k*.045,.171),parent=r,bev=.002)
    bpy.context.view_layer.update();w=lambda x,y,z:tuple(bs[0].matrix_basis@Vector((x,y,z)))
    tube([(-1.29,.56,.14),(-1.36,.44,.05),(-1.42,.15,.017),(-1.34,-.4,.017),(-.8,-.98,.017),(-.2,-1.12,.017),w(-.11,-.72,.05),w(-.11,-.6,.085),w(-.11,-.48,.085)],.016,black);shoot((.16,-3.1,2.3),(.12,-.08,.05),45)
@cover('cue-to-cue')
def _():
    # A marked-up script: the words in gray, the cues in color, a pencil, and a stopwatch
    studio()
    def f(im,d,F):
        d.text((60,46),'Welcome Session',font=F(52),fill=NAVY);d.line((60,122,840,122),fill=(214,223,234),width=4)
        for y,n,skip in((150,3,0),(420,0,1),(620,3,0)):
            if n:pagelines(d,F,60,y+12,500,n,52)
        d.rounded_rectangle((60,366,560,560),18,fill=(241,247,255),outline=(116,136,166),width=5);d.text((310,463),'Speech: skip',font=F(50),fill=(74,90,117),anchor='mm')
        for y,s in((180,'Lights 12'),(262,'Video 3'),(650,'Sound 7'),(732,'Lights 13')):d.rounded_rectangle((600,y-30,860,y+32),14,fill=BL);d.text((730,y),s,font=F(40),fill='white',anchor='mm')
        d.line((580,150,580,300),fill=(255,90,54),width=8);d.line((580,150,600,150),fill=(255,90,54),width=8);d.line((580,300,600,300),fill=(255,90,54),width=8)
        pagelines(d,F,60,820,780,4,52)
    paper(grp((-.42,.06,.045),(0,0,.1),1.15),1.0,1.15,'q2q',f,True)
    p=grp((.42,-.42,.035),(0,math.pi/2,.85));cyl(.024,.72,mat('pen',hexc('ffbe50'),.4),(0,0,0),parent=p,bev=.004,seg=6);cyl(.024,.09,mat('wood',(.72,.52,.32),.7),(0,0,.405),r2=.005,parent=p)
    g=grp((1.02,.22,0),(0,0,-.16));cyl(.34,.09,chrome,(0,0,.045),parent=g,bev=.02,seg=64);cyl(.3,.004,mat('fc',(.88,.91,.95),.5),(0,0,.092),parent=g,seg=64);cyl(.045,.12,chrome,(0,.4,.045),(math.pi/2,0,0),parent=g,bev=.006);cyl(.07,.06,mat('btn',hexc('0b5ae8'),.35),(0,.48,.045),(math.pi/2,0,0),parent=g,bev=.01)
    for k in range(12):
        a=k*math.pi/6;box(.014,.05,.003,mat('tick',hexc('0f1b36'),.5),(math.sin(a)*.255,math.cos(a)*.255,.096),(0,0,-a),parent=g,bev=0)
    a=2.1;box(.018,.23,.006,mat('hand',hexc('ff5a36'),.4),(math.sin(a)*.1,math.cos(a)*.1,.1),(0,0,-a),parent=g,bev=0);cyl(.024,.014,mat('hub',hexc('0f1b36'),.4),(0,0,.1),parent=g)
    shoot((.18,-2.7,2.25),(.2,.02,.04),45)
@cover('ways-to-call-a-show')
def _():
    # A script, a clock that runs with the music, and a small video switcher
    studio()
    def f(im,d,F):
        d.text((60,50),'Act Two',font=F(64),fill=NAVY);pagelines(d,F,60,170,520,8,70)
        for y,s in((200,'LX 41'),(480,'SQ 9')):d.rounded_rectangle((610,y-40,850,y+40),14,fill=BL);d.text((730,y),s,font=F(48),fill='white',anchor='mm')
        pagelines(d,F,60,780,780,4,70)
    paper(grp((-1.04,-.02,.03),(0,0,.14)),.9,1.15,'act',f)
    c=grp((0,.34,0),(0,0,0));box(1.02,.24,.44,satin,(0,0,.22),parent=c,bev=.03);panel(.92,.31,tex('tcd',1200,404,lambda im,d,F:(d.rectangle((0,0,1200,404),fill=(8,14,32)),d.text((600,205),'01:24:08:12',font=F(190),fill=(255,190,80),anchor='mm')),1.3),(0,-.1225,.23),(math.pi/2,0,0),c)
    s=grp((1.06,-.06,0),(0,0,-.16));box(.98,.72,.12,satin,(0,0,.06),parent=s,bev=.03)
    for r,y in enumerate((.12,-.14)):
        for k in range(5):
            on=(r,k) in((0,1),(1,2));m=emis(hexc('ff5a50' if r==0 else '4fe39a'),1.7) if on else mat('key',(.72,.77,.84),.45)
            box(.13,.17,.05,m,(-.36+k*.18,y,.14),parent=s,bev=.014)
    label('LIVE',.055,(-.36,.265,.122),s);label('NEXT',.055,(-.35,-.012,.122),s);shoot((.0,-3.2,2.05),(.02,.02,.12),45)
SET.update({n:dict(at='desk:stage') for n in ('event-floor-plan','room-layouts','booth-power')})
def ruler(g,n=1.5):
    box(n,.16,.03,mat('ru',hexc('ffbe50'),.45),(0,0,.015),parent=g,bev=.006)
    for k in range(int(n*20)-1):box(.005,.07 if k%5==0 else .04,.002,mat('rk',hexc('0f1b36'),.5),(-n/2+.05+k*.05,.075-(.035 if k%5==0 else .02),.031),parent=g,bev=0)
def pencil(g):
    cyl(.024,.72,mat('pen',hexc('0b5ae8'),.4),(0,0,0),parent=g,bev=.004,seg=6);cyl(.024,.09,mat('wood',(.72,.52,.32),.7),(0,0,.405),r2=.005,parent=g)
@cover('event-floor-plan')
def _():
    # A room drawing on a desk, a scale ruler, and a pencil
    studio()
    def f(im,d,F):
        d.rectangle((0,0,1500,960),fill=(248,251,255))
        for i in range(0,1500,50):d.line((i,0,i,960),fill=(226,235,247),width=2);d.line((0,i,1500,i),fill=(226,235,247),width=2)
        K=(15,27,54);w=14
        d.line((90,90,1410,90),fill=K,width=w);d.line((90,83,90,570),fill=K,width=w);d.line((90,730,90,877),fill=K,width=w);d.line((83,870,1060,870),fill=K,width=w);d.line((1220,870,1417,870),fill=K,width=w);d.line((1410,83,1410,877),fill=K,width=w)
        # Exit doors swing out of the room.
        d.arc((10,490,170,650),90,180,fill=BL,width=7);d.line((10,570,90,570),fill=BL,width=7);d.arc((10,650,170,810),180,270,fill=BL,width=7);d.line((10,730,90,730),fill=BL,width=7);d.arc((980,790,1140,950),0,90,fill=BL,width=7);d.line((1060,870,1060,950),fill=BL,width=7);d.arc((1140,790,1300,950),90,180,fill=BL,width=7);d.line((1220,870,1220,950),fill=BL,width=7)
        d.rounded_rectangle((520,150,980,300),8,fill=BL);d.text((750,226),'Stage',font=F(64),fill='white',anchor='mm');d.line((560,122,940,122),fill=(63,157,255),width=14)
        for r in range(6):
            for k in range(16):
                if k in(7,8):continue
                d.rounded_rectangle((400+k*44,370+r*50,430+k*44,396+r*50),6,fill=(124,202,255))
        d.rounded_rectangle((640,730,860,800),10,fill=(10,26,64));d.text((750,766),'FOH',font=F(46),fill='white',anchor='mm')
        for x,y in((250,300),(1260,300),(1260,540)):
            d.ellipse((x-48,y-48,x+48,y+48),fill='white',outline=K,width=6)
            for i in range(6):a=i*math.pi/3;q,z=x+76*math.cos(a),y+76*math.sin(a);d.rounded_rectangle((q-14,z-14,q+14,z+14),5,fill=(124,202,255))
        d.text((1140,826),'Exit',font=F(44),fill=BL,anchor='mm');d.text((122,626),'Exit',font=F(44),fill=BL)
    paper(grp((-.06,.1,.01),(0,0,.09)),2.5,1.6,'flp',f,res=1500)
    ruler(grp((.72,-.72,.02),(0,0,.2)),1.5);pencil(grp((-.62,-.82,.04),(0,math.pi/2,.2)))
    shoot((.1,-2.85,2.35),(.0,-.02,.02),43)
@cover('room-layouts')
def _():
    # Three small model rooms: rows, tables in rows, and round tables with a gap toward the stage
    studio();b=mat('mb',hexc('eaf2fd'),.7);sg=mat('msg',hexc('0b5ae8'),.45);sc_=mat('msc',hexc('0a1a40'),.4);wd=wood('mw','d9b48a','c0946a');pe=mat('pg',hexc('3f9dff'),.5);wh=mat('mwh',(.88,.91,.95),.5)
    def seat(g,x,y,r=0):
        q=grp((x,y,.03),(0,0,r),1,g);box(.056,.056,.032,pe,(0,0,.02),parent=q,bev=.006);box(.056,.013,.066,pe,(0,-.026,.053),parent=q,bev=.004)
    for i,(x,y,r) in enumerate(((-1.12,.02,.14),(0,.16,0),(1.12,.02,-.14))):
        g=grp((x,y,0),(0,0,r));box(.98,1.15,.03,b,(0,0,.015),parent=g,bev=.01);box(.98,.025,.36,wh,(0,.56,.2),parent=g,bev=.004);box(.56,.2,.05,sg,(0,.4,.055),parent=g,bev=.006);box(.42,.014,.2,sc_,(0,.535,.24),parent=g,bev=.003);box(.38,.004,.165,emis(hexc('7ccaff'),1.3),(0,.525,.24),parent=g,bev=0)
        if i==0:
            for k in range(6):
                for c in range(9):
                    if c!=4:seat(g,-.36+c*.09,.14-k*.112,math.pi)
        if i==1:
            for k in range(4):
                box(.72,.07,.014,wd,(0,.12-k*.18,.105),parent=g,bev=.003)
                for s in(-.33,.33):box(.014,.06,.075,wh,(s,.12-k*.18,.065),parent=g,bev=0)
                for c in range(6):seat(g,-.29+c*.116,.045-k*.18,math.pi)
        if i==2:
            for tx,ty in((-.25,.04),(.25,.04),(-.25,-.34),(.25,-.34)):
                cyl(.105,.014,wh,(tx,ty,.108),parent=g,seg=48,bev=.003);cyl(.014,.08,sc_,(tx,ty,.066),parent=g);cyl(.018,.03,mat('mv',hexc('ffbe50'),.4),(tx,ty,.13),parent=g)
                for a in(195,232,270,308,345):t=math.radians(a);seat(g,tx+.155*math.cos(t),ty+.155*math.sin(t),t+math.pi/2)
    shoot((0,-3.5,2.35),(0,-.02,.12),47)
def boothwall(g,W=3.2,H=2.45,c='0b5ae8'):
    box(W,.08,H,mat('bw'+c,hexc(c),.85),(0,0,H/2),parent=g,bev=.02)
def counter(g):
    box(1.0,.5,.94,mat('ct',hexc('0a1a40'),.5),(0,0,.47),parent=g,bev=.02);box(1.1,.6,.05,wood('ctw'),(0,0,.965),parent=g,bev=.012)
@cover('trade-show-av')
def _():
    # A small booth: one screen on the back wall, a counter with three products, two clip-on lights, and a carpet
    global WD
    place('hall',6,.72);box(4.2,3.2,.03,mat('cpt',hexc('2c5fb8'),.95),(0,.55,.015),bev=.01);g=grp((0,2.0,0));boothwall(g,3.9,2.5,'f3f7fd')
    box(3.9,.09,.3,mat('hd',hexc('0b5ae8'),.6),(0,-.005,2.36),parent=g,bev=.01);text('Your Name Here',.17,mat('hw',(1,1,1),.5,emit=(1,1,1),es=.35),(0,-.056,2.36),(math.pi/2,0,0),.002,g)
    def f(im,d,F):d.rectangle((0,0,1280,720),fill=(8,67,179));d.text((90,200),'See It Work',font=F(150),fill='white');d.text((96,400),'in ten seconds',font=F(84),fill=(124,202,255));d.polygon([(1040,500),(1180,580),(1040,660)],fill=(255,190,80))
    screen(grp((-.62,1.9,0)),1.75,.984,tex('tsb',1280,720,f,1.2),False,1.45)
    c=grp((1.2,.75,0),(0,0,-.16));counter(c)
    for x,k,h in((-.28,'ff5a36',.24),(0,'ffbe50',.32),(.28,'2fb57c',.2)):box(.17,.17,h,mat('pr'+k,hexc(k),.45),(x,0,.99+h/2),(0,0,.2),parent=c,bev=.02)
    for x,tx in((-1.6,-.6),(1.6,1.2)):
        rod((x,2.0,2.5),(x,1.55,2.72),.014,satin);cyl(.06,.16,black,(x,1.5,2.7),(.75,0,0),r2=.08,bev=.01);cyl(.07,.01,emis(hexc('ffd9a0'),9),(x,1.45,2.63),(.75,0,0));lamp('SPOT',(x,1.42,2.6),(tx,.95,1.0),120,(1,.86,.66),spot_size=.9,spot_blend=.7,shadow_soft_size=.08)
    plant(grp((-2.35,1.5,.0)),1.0,4);shoot((.45,-5.4,1.65),(.0,1.1,1.28),36,6.4,f=5.6,level=True)
@cover('booth-power')
def _():
    # A power box with two outlets, a plug on its cable, and a network cable
    studio();b=grp((-.62,.3,0),(0,0,.16));box(1.2,.62,.5,mat('pb',(.055,.06,.075),.45),(0,0,.25),parent=b,bev=.04);box(1.04,.012,.36,mat('pbf',hexc('ffbe50'),.45),(0,-.312,.25),parent=b,bev=.01)
    for x in(-.25,.25):
        box(.36,.012,.27,mat('ow',(.86,.89,.94),.4),(x,-.322,.25),parent=b,bev=.02)
        for q in(-.055,.055):box(.018,.006,.075,black,(x+q,-.33,.28),parent=b,bev=0)
        cyl(.022,.006,black,(x,-.33,.18),(math.pi/2,0,0),parent=b)
    cyl(.02,.014,emis(hexc('4fe39a'),5),(.545,-.322,.4),(math.pi/2,0,0),parent=b)
    p=grp((-.1,-.72,.1),(0,0,1.2));pm=mat('pg2',(.1,.11,.13),.5);box(.26,.3,.19,pm,(0,0,0),parent=p,bev=.04)
    for q in(-.055,.055):box(.018,.16,.075,chrome,(q,.22,.02),parent=p,bev=.002)
    cyl(.022,.16,chrome,(0,.22,-.055),(math.pi/2,0,0),parent=p,bev=.005)
    tube([(.05,-.76,.1),(.3,-.84,.05),(.7,-1.0,.03),(1.2,-.9,.03),(1.9,-1.1,.03)],.03,pm)
    e=grp((.52,-.18,.07),(0,0,.5));cl=mat('rj',(.62,.76,.9),.15);box(.17,.3,.13,cl,(0,0,0),parent=e,bev=.012)
    for k in range(8):box(.01,.12,.004,mat('gd',(.9,.62,.2),.25,1),(-.056+k*.016,.09,.067),parent=e,bev=0)
    box(.07,.22,.012,cl,(0,-.02,-.075),(.1,0,0),parent=e,bev=.003);bm_=mat('nc',hexc('0b5ae8'),.45);box(.15,.16,.12,bm_,(0,-.2,0),parent=e,bev=.03)
    tube([(.65,-.38,.07),(.78,-.55,.05),(1.05,-.62,.034),(1.42,-.3,.034),(1.3,.18,.034),(.9,.42,.034),(1.2,.75,.034),(1.9,.8,.034)],.034,bm_)
    shoot((.1,-3.0,1.75),(.1,-.1,.16),44)
@cover('trade-show-move-in')
def _():
    # Wooden crates with colored labels beside a booth that is half built
    global WD
    place('hall',7,.75);wd=wood('cr','c99a63','ad7a45');dk=wood('cr2','b38350','946536')
    def crate(x,y,w,d,h,r,c,n,z=0):
        g=grp((x,y,z),(0,0,r));box(w,d,h,wd,(0,0,h/2+.1),parent=g,bev=.008)
        for s in(-1,1):box(.09,.02,h,dk,(s*(w/2-.045),-d/2-.01,h/2+.1),parent=g,bev=.004);box(w,.02,.09,dk,(0,-d/2-.01,h/2+.1+s*(h/2-.045)),parent=g,bev=.004);box(.1,d,.1,dk,(s*w*.36,0,.05),parent=g,bev=.006)
        box(.4,.006,.3,mat('lb'+c,hexc(c),.55),(0,-d/2-.024,h/2+.12),parent=g,bev=.003);text(n,.19,mat('lw',(1,1,1),.5) if c!='ffbe50' else mat('ld',hexc('0f1b36'),.5),(0,-d/2-.03,h/2+.115),(math.pi/2,0,0),.001,g)
    crate(-1.75,.3,1.15,.8,.95,.2,'0b5ae8','1');crate(-1.62,.34,.9,.65,.5,.06,'ff5a36','2',1.06);crate(-.45,-.25,.95,.7,.62,-.12,'ffbe50','3')
    box(3.2,2.6,.03,mat('cpt2',hexc('2c5fb8'),.95),(1.75,1.35,.015),bev=.01)
    for k in range(2):box(1.25,.08,2.4,mat('bwx',hexc('f3f7fd'),.85),(1.25+k*1.27,2.5,1.22),bev=.02)
    g=grp((3.15,1.75,.03),(0,-.0,-1.1));box(1.25,.08,2.4,mat('bwx',hexc('f3f7fd'),.85),(0,0,1.2),parent=g,bev=.02)
    cyl(.17,1.3,mat('roll',hexc('2c5fb8'),.95),(1.3,.0,.17),(0,math.pi/2,.12),bev=.02,seg=48)
    shoot((.3,-5.4,1.75),(.2,.6,1.0),36,5.6,f=5.6,level=True)
@cover('digital-signs')
def _():
    # A tall screen in a lobby: the session, the time, and an arrow. A plant and a chair beside it.
    global WD
    place('meeting',2.6,.95);g=grp((-.25,1.1,0),(0,0,.06));W,H=1.12,1.99
    def f(im,d,F):
        d.rectangle((0,0,1080,1920),fill=(8,67,179));d.rectangle((0,0,1080,250),fill=(10,26,64));d.text((540,128),'Today',font=F(110),fill=(124,202,255),anchor='mm')
        d.text((540,520),'Keynote',font=F(210),fill='white',anchor='mm');d.text((540,800),'9:00',font=F(300),fill=(255,190,80),anchor='mm');d.text((540,1120),'Hall A',font=F(180),fill='white',anchor='mm')
        d.line((300,1520,760,1520),fill='white',width=64);d.line((580,1320,780,1520,580,1720),fill='white',width=64,joint='curve')
        for x,y in((300,1520),(580,1320),(580,1720)):d.ellipse((x-32,y-32,x+32,y+32),fill='white')
    box(W+.12,.12,H+.26,black,(0,.07,H/2+.13),parent=g,bev=.03);panel(W,H,tex('dgs',1080,1920,f,1.05),(0,.005,H/2+.17),(math.pi/2,0,0),g);box(W+.3,.55,.05,satin,(0,.07,.025),parent=g,bev=.015)
    plant(grp((-1.75,1.35,0)),1.5,5);sf=mat('sf',hexc('3f73c9'),.85);c=grp((1.72,1.25,0),(0,0,-.35))
    box(.85,.75,.3,sf,(0,0,.32),parent=c,bev=.08);box(.85,.2,.6,sf,(0,.34,.6),(-.12,0,0),parent=c,bev=.08)
    for s in(-1,1):
        box(.16,.75,.5,sf,(s*.46,0,.42),parent=c,bev=.07)
        for t in(-.28,.28):cyl(.02,.17,chrome,(s*.38,t,.085),parent=c)
    shoot((.55,-4.2,1.35),(-.02,1.0,1.1),36,5.2,f=5.6,level=True)
S[A['name']]()
