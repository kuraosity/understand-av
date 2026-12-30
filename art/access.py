# Covers for the access guides and the careers pages. usage: access.py name=SLUG out=... res=... spp=...
_d=__import__('os').path.dirname(__import__('os').path.abspath(__file__))
exec(open(__import__('os').path.join(_d,'covers.py')).read().rsplit("S[A['name']]()",1)[0])
SET.update({k:dict(at='desk:stage') for k in('live-captions-setup','jobs-in-av','av-training')});SET.update({k:dict(at='desk:room') for k in('choose-captions','how-to-get-started-in-av','meeting-people-in-av')})
def words(lines,size,W=1280,H=720,bg=(9,18,44),fg=(255,210,122)):
    def f(im,d,F):
        d.rectangle((0,0,W,H),fill=bg)
        for i,t in enumerate(lines):d.text((W*.06,H/2+(i-(len(lines)-1)/2)*size*1.45),t,font=F(size),fill=fg,anchor='lm')
    return f
@cover('live-captions-setup')
def _():
    # The laptop and the big screen show the same words, and the mixer feeds the captioner
    studio();t=['Good morning, everyone,','and welcome. Let’s start','with today’s schedule.']
    screen(grp((.1,.95,0)),2.5,1.406,tex('cs1',1280,720,words(t,84),1.1),True,1.0)
    laptop(grp((.72,-.28,0),(0,0,-.3)),tex('cs2',1030,620,words(t,66,1030,620),1.8));deskgear(grp((-.66,-.2,0),(0,0,.16)),False,8,1.05)
    tube([(-.12,-.05,.09),(-.02,-.02,.05),(.02,-.2,.014),(-.02,-.45,.014),(.06,-.62,.014),(.2,-.52,.014),(.24,-.3,.02)],.013,black)
    shoot((0,-3.5,1.55),(.03,.1,.62),40,3.9)
@cover('choose-captions')
def _():
    studio()
    def f(im,d,F):
        d.text((60,54),'Questions to Ask',font=F(74),fill=NAVY)
        for i,t in enumerate(('Who makes the captions?','When do names go in?','Who do we call?','What’s the backup?','Who keeps the text?')):
            y=210+i*150;d.rounded_rectangle((60,y,118,y+58),12,outline=BL,width=7);d.text((150,y+29),t,font=F(48,500),fill=NAVY,anchor='lm')
            if i<2:d.line((73,y+30,86,y+44,108,y+14),fill=BL,width=9)
    paper(grp((-.62,-.12,.05),(0,0,.12)),1.12,1.3,'qs',f,True)
    laptop(grp((.62,.12,0),(0,0,-.24),1.1),tex('cq',1030,620,words(['Thanks for coming.','Any questions?'],84,1030,620),1.8))
    g=grp((-.02,-.62,.03),(0,math.pi/2,.5));cyl(.026,.72,mat('pen',hexc('0b5ae8'),.25,.3),(0,0,0),parent=g,bev=.006);cyl(.026,.1,chrome,(0,0,.41),r2=.006,parent=g);cyl(.028,.05,chrome,(0,0,-.18),parent=g)
    shoot((.02,-2.85,1.95),(0,.02,.24),40)
@cover('captioners-and-interpreters')
def _():
    # The stage before doors: a lectern, a lit spot beside it with a plain drape behind, and the captions next to the slides
    global WD,WT
    place('hall',4.6,.75);box(7.2,2.6,.42,mat('rs3',(.06,.065,.08),.5),(0,1.7,.21),bev=.02);box(7.1,2.5,.02,mat('rst3',hexc('cf9f6d'),.45),(0,1.7,.43),bev=.004)
    drape(7.4,3.3,mat('dr3',hexc('17305e'),.9),(0,3.5,.42) )
    screen(grp((1.95,3.1,.44)),2.5,1.406,imgmat('sl3','wall.png',1.0),True,1.75);screen(grp((-.62,3.1,.44)),2.1,1.18,tex('cw',1280,720,words(['Good morning,','and welcome.'],128),1.1),True,1.75)
    lectern(grp((-2.62,1.35,.44)),.35);cyl(.52,.012,emis(hexc('ffd27a'),.9),(-1.5,1.35,.446),seg=72);torus(.53,.014,emis(hexc('ffbe50'),4),(-1.5,1.35,.45))
    lamp('SPOT',(-1.5,-.6,4.4),(-1.5,1.35,.5),900,(1,.9,.74),spot_size=.36,spot_blend=.6)
    cm=chair()
    for r in range(3):
        for k in range(9):o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(-2.6+k*.66,-.55-r*.95,0);o.scale=(.85,)*3
    shoot((.55,-6.2,2.7),(-.1,1.5,1.05),40,7.2)
@cover('accessible-events')
def _():
    # The stage is 0.3 m high, so the ramp is 3.6 m long: one unit of rise for every twelve of length
    global WD,WT
    place('hall',4.2,.8);dk=mat('rs4',(.06,.065,.08),.5);wd=mat('rst4',hexc('cf9f6d'),.45);H=.3;L=3.6
    box(4.4,2.2,H,dk,(-1.6,1.9,H/2),bev=.015);box(4.3,2.1,.02,wd,(-1.6,1.9,H+.008),bev=.004)
    def rp(bm):
        v=[bm.verts.new(p) for y in(1.0,2.3) for p in((.6,y,0),(.6,y,H+.016),(.6+L,y,.005))]
        for q in((0,1,2),(3,5,4),(0,3,4,1),(1,4,5,2),(0,2,5,3)):bm.faces.new([v[i] for i in q])
    mesh('ramp',rp,mat('rp',hexc('3f73c9'),.6))
    for y in(1.04,2.26):
        rod((.45,y,H+.88),(.6+L+.3,y,.88),.022,chrome);rod((.6,y,H+.5),(.6+L,y,.5),.016,chrome)
        for k in range(5):x=.6+L*k/4;z=H*(1-k/4);rod((x,y,z),(x,y,z+.88),.02,chrome)
        rod((.6,y,H+.05),(.6+L,y,.05),.018,mat('eg',hexc('ffbe50'),.4))
    lectern(grp((-2.5,1.8,H+.018)),.35);screen(grp((-.75,2.75,H)),2.4,1.35,imgmat('sl4','wall.png',1.0),True,1.6)
    cm=chair()
    for r in range(2):
        for k in range(11):
            if r==0 and k in(4,5):continue
            o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(-3.2+k*.68,-.55-r*.95,0);o.scale=(.85,)*3
    panel(1.2,.95,mat('wc',hexc('ffbe50'),.7),(-.14,-.5,.012),(0,0,0));panel(1.12,.87,mat('wc2',hexc('34558f'),.85),(-.14,-.5,.016),(0,0,0))
    shoot((1.5,-6.4,3.5),(.45,1.0,.62),38,7.6)
def badge(x,y,r,name,c,z=.02):
    # A name badge on a strap
    g=grp((x,y,z),(0,0,r));paper(g,.5,.68,'bg'+name,lambda im,d,F:(d.rectangle((0,0,900,1224),fill=(255,255,255)),d.rectangle((0,0,900,330),fill=c),d.text((450,170),'CREW',font=F(170),fill='white',anchor='mm'),d.text((450,760),name,font=F(150 if len(name)<7 else 128),fill=NAVY,anchor='mm'),d.rounded_rectangle((180,960,720,1000),20,fill=(196,205,218))))
    m=mat('st'+name,tuple((v/255)**2.2 for v in c),.8);box(.12,.05,.014,chrome,(0,.36,.012),parent=g,bev=.004)
    for s in(-1,1):tube([(s*.02,.38,.012),(s*.06,.6,.012),(s*.2,.95,.012),(s*.12,1.4,.012),(0,1.75,.012)],.018,m,g)
@cover('jobs-in-av')
def _():
    studio()
    for i,(n,c) in enumerate((('Audio',(11,90,232)),('Video',(8,67,179)),('Lighting',(63,157,255)),('Stage',(15,27,54)))):badge(-1.05+i*.7,-.3+(i%2)*.09,(.09,-.06,.05,-.1)[i],n,c)
    shoot((0,-2.3,1.95),(0,.0,.0),38)
@cover('how-to-get-started-in-av')
def _():
    studio()
    def f(im,d,F):
        d.text((60,54),'What I Learned Today',font=F(66),fill=NAVY)
        for i,t in enumerate(('Coil cables over, then under','Ask before you lift','Label both ends','Say “standing by”')):
            y=210+i*170;d.text((60,y),t,font=F(50,500),fill=BL);d.line((60,y+86,840,y+86),fill=(216,227,238),width=4)
    paper(grp((-.3,-.08,.03),(0,0,.08)),1.15,1.2,'nb',f);t=mat('gaff',(.03,.032,.037),.85);cyl(.25,.15,t,(.72,.3,.075),bev=.01,seg=64);cyl(.135,.155,mat('core',(.35,.25,.15),.8),(.72,.3,.076),seg=64);cyl(.12,.157,mat('hole',(.28,.17,.1),.8),(.72,.3,.0765),seg=64)
    g=grp((.68,-.4,.07),(0,math.pi/2,.35));cyl(.055,.62,satin,(0,0,0),parent=g,bev=.01,seg=48);cyl(.085,.16,satin,(0,0,.36),parent=g,bev=.012,seg=48);cyl(.07,.012,emis((1,.95,.82),6),(0,0,.442),parent=g,seg=48)
    g=grp((-.98,-.42,.03),(0,math.pi/2,1.9));cyl(.024,.66,mat('pen',hexc('0b5ae8'),.25,.3),(0,0,0),parent=g,bev=.006);cyl(.024,.09,chrome,(0,0,.375),r2=.006,parent=g)
    shoot((.05,-2.35,1.85),(0,.02,.03),40)
@cover('av-training')
def _():
    studio()
    for i,(w,h,c,n) in enumerate(((1.15,.15,'0843b3','LIGHTING'),(1.08,.13,'3f9dff','VIDEO'),(1.0,.15,'0f1b36','SOUND'))):
        z=(0,.15,.28)[i];g=grp((-.55,.12,z),(0,0,(.05,-.06,.08)[i]));m=mat('bk%d'%i,hexc(c),.55);box(w,.78,h,m,(0,0,h/2),parent=g,bev=.012);box(w-.05,.74,h-.04,mat('pgs',hexc('f3ead8'),.9),(.035,.0,h/2),parent=g,bev=.003);label(n,.085,(0,-.392,h/2),g,rot=(math.pi/2,0,0))
    headset_flat(grp((-.55,.1,.43),(0,0,.2),.78),False);deskgear(grp((.68,.02,0),(0,0,-.18)),False,8,1.05)
    shoot((0,-3.0,1.45),(.02,0,.24),42)
def mug(x,y,r,c):
    g=grp((x,y,0),(0,0,r));m=mat('mg'+c,hexc(c),.25);cyl(.16,.34,m,(0,0,.17),parent=g,bev=.02,seg=72);cyl(.14,.01,mat('cof',(.09,.04,.02),.12),(0,0,.336),parent=g,seg=64);torus(.1,.024,m,(.19,0,.17),(math.pi/2,0,0),g)
@cover('meeting-people-in-av')
def _():
    studio();mug(-.42,.25,2.6,'0b5ae8');mug(.42,.3,.5,'ffffff');badge(-.55,-.5,.22,'Hello',(11,90,232));badge(.6,-.46,-.16,'Hello!',(63,157,255))
    shoot((0,-2.6,1.75),(0,.0,.1),40)
@cover('careers')
def _():
    # The door the crew uses
    place('hall',2.4,.55);w=mat('ew2',hexc('33496f'),.85);al=mat('dr4',hexc('0843b3'),.45)
    box(1.12,.1,2.3,mat('fr4',(.05,.055,.065),.5),(0,2.22,1.15),bev=.01);box(.98,.08,2.2,al,(0,2.17,1.12),bev=.01);box(.34,.02,.5,emis(hexc('ffe2ae'),2.2),(0,2.13,1.62),bev=.01);rod((.38,2.06,1.0),(.38,2.06,1.3),.018,chrome)
    panel(1.5,.4,tex('sd',1500,400,lambda im,d,F:(d.rectangle((0,0,1500,400),fill=(8,18,44)),d.text((750,205),'STAGE DOOR',font=F(190),fill=(255,226,174),anchor='mm')),1.8),(0,2.2,2.62),(math.pi/2,0,0));box(1.6,.1,.5,black,(0,2.27,2.62),bev=.02)
    lamp('AREA',(0,1.2,3.1),(0,1.6,0),130,(1,.86,.62),size=.8);rcase(grp((-1.45,1.35,0),(0,0,.24)),1.2,.7,.8);rcase(grp((-1.42,1.35,.9),(0,0,.1)),.9,.6,.4,'7ccaff');rcase(grp((1.5,1.5,0),(0,0,-.2)),1.0,.65,.9,'0f1b36')
    shoot((0,-3.4,1.65),(0,1.7,1.32),38,5.2)
S[A['name']]()
