# Covers set in event spaces. usage: rooms.py name=SLUG out=... res=... spp=...
exec(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'kit.py')).read())
NAVY=(27,36,48);BL=(11,90,232);SKY=(143,208,255);MUT=(79,93,109);PALE=(239,247,255);HL=(216,227,238)
S={}
def cover(n):
    def w(f):S[n]=f;return f
    return w
def uv(im,x,y,s):
    from PIL import Image
    ic=Image.open('umark.png').convert('RGBA').resize((s,s),Image.LANCZOS);im.paste(ic,(x,y),ic)
# ---- slides ----
def s_open(im,d,F):
    from PIL import Image
    im.paste(Image.open('wall.png').convert('RGB').resize(im.size),(0,0))
def s_title(im,d,F):
    d.rectangle((0,0,1600,900),fill=BL);d.polygon([(1000,0),(1600,0),(1600,900),(1260,900)],fill=(20,96,190));d.polygon([(1240,0),(1600,0),(1600,620)],fill=(86,169,232));d.text((110,300),'Opening',font=F(150),fill='white');d.text((110,460),'Keynote',font=F(150),fill='white');uv(im,110,740,84)
def s_chart(im,d,F):
    d.rectangle((0,0,1600,900),fill='white');d.text((110,90),'Attendance',font=F(110),fill=NAVY)
    for i,h in enumerate((210,300,260,390,470)):d.rounded_rectangle((120+i*280,810-h,320+i*280,810),16,fill=BL if i==4 else SKY)
    d.line((90,814,1510,814),fill=MUT,width=5)
def s_agenda(im,d,F):
    d.rectangle((0,0,1600,900),fill=PALE);d.rectangle((0,0,560,900),fill=BL);d.text((80,360),"Today",font=F(130),fill='white')
    for i,(t,x) in enumerate((('9:00','Keynote'),('10:15','Panel'),('11:30','Breakouts'),('1:00','Demos'))):y=130+i*175;d.text((650,y),t,font=F(76),fill=BL);d.text((960,y),x,font=F(76,500),fill=NAVY)
def slide(f,e=1.25):return tex(f.__name__,1600,900,f,e)
# ---- the room ----
linen=mat('linen',(.60,.56,.50),.9,spec=.1);wallm=mat('wallm',hexc('efebe4'),.8,spec=.1);trim=mat('trim',hexc('ddd6cb'),.7);ceil=mat('ceil',hexc('f6f4f0'),.9);riser=mat('riser',hexc('26364a'),.6)
WASH=230
def wedge(loc,yaw):
    # wall light in the shape of the light in our logo
    g=grp(loc,(0,0,yaw));m=emis(hexc('ffe3b8'),3.2)
    o=mesh('w',lambda bm:[bm.faces.new([bm.verts.new((x,-.0,z)) for x,z in((-.17,.26),(.17,.26),(0,-.26))])],m,0,False);o.parent=g;o.location=(0,.05,0)
    q=mesh('w2',lambda bm:[bm.faces.new([bm.verts.new((x,0,z)) for x,z in((-.2,.29),(.2,.29),(0,-.31))])],mat('wb',hexc('0f1b36'),.5),0,False);q.parent=g;q.location=(0,.03,0)
def ballroom(W=20,B=5.2,F0=-15,H=6.4,rear=False,dim=1,warm=1):
    global WD,WT
    WD=1.0*dim;WT=(1,.94,.85)
    cm=mat('bc',hexc('3e4e63'),.95,spec=.06);n=cm.node_tree;b=n.nodes['Principled BSDF'];tc=n.nodes.new('ShaderNodeTexCoord');mp=n.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1/9,1/9,1);mp.inputs['Location'].default_value=(.5,.13,0);t=n.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(os.path.abspath('carpet.png'))
    n.links.new(tc.outputs['Object'],mp.inputs[0]);n.links.new(mp.outputs[0],t.inputs[0]);n.links.new(t.outputs[0],b.inputs['Base Color'])
    box(W,B-F0,.1,cm,(0,(B+F0)/2,-.05),bev=0);box(W,.2,H,wallm,(0,B+.1,H/2),bev=0)
    for s in(-1,1):
        box(.2,B-F0,H,wallm,(s*W/2,(B+F0)/2,H/2),bev=0);box(.08,B-F0,.24,trim,(s*(W/2-.12),(B+F0)/2,.12),bev=0)
        for y in range(int(F0)+1,int(B),3):box(.14,.34,H,trim,(s*(W/2-.12),y,H/2),bev=.01);box(.03,1.9,H*.62,mat('pan',hexc('e3ddd3'),.8),(s*(W/2-.12),y+1.5,H*.5),bev=.01);wedge((s*(W/2-.24),y,2.75),s*math.pi/2)
    box(W,B-F0,.1,ceil,(0,(B+F0)/2,H+.05),bev=0)
    for x in[W*k for k in(-.44,-.36,.36,.44)]:wedge((x,B-.06,2.75),math.pi)
    lamp('AREA',(0,-1.5,H-.6),(0,B,2.2),WASH*1.0*dim,(1,.9,.76),size=6)
    for s in(-1,1):lamp('AREA',(-s*W*.2,-4,H-.6),(s*W/2,-3,2.2),WASH*1.1*dim,(1,.9,.76),size=5)
    pl=emis((1,.93,.82),2.4)
    for x in(-W*.31,0,W*.31):
        for y in range(int(F0)+3,int(B),5):
            box(3.6,2.6,.1,trim,(x,y,H-.02),bev=.02);box(3.2,2.2,.06,pl,(x,y,H-.07),bev=0);lamp('AREA',(x,y,H-.25),(x,y,0),110*dim,(1,.91,.78),size=2.6)
    if rear:
        box(W,.2,H,wallm,(0,F0-.1,H/2),bev=0)
        for x in(-3,3):
            for k in(-.5,.5):box(.95,.08,2.5,mat('door',hexc('8a6b4d'),.5),(x+k,F0+.05,1.25),bev=.02);box(.05,.06,.5,chrome,(x+k*.25,F0+.13,1.2),bev=.01)
def stage(sl=s_title,W=9,D=3.6,h=.6,lect=-2.7,seats=True,drapes=True,scr=(4.6,2.59),sx=.5):
    box(W,D,h,riser,(0,D/2,h/2),bev=.02);box(W+.04,.03,.05,emis(hexc('3f9dff'),5),(0,-.01,h-.03),bev=0)
    if drapes:
        dm=mat('dr',hexc('2f6fc0'),.9,spec=.1);drape(13,5.7,dm,(0,D+.7,0),.12,.44)
        for x in(-5.4,-4.1,-2.7,2.7,4.1,5.4):lamp('SPOT',(x,D+.05,h if abs(x)<4.4 else .1),(x,D+.75,3.6),150,hexc('7ccaff'),spot_size=1.0,spot_blend=1,shadow_soft_size=.1)
    g=grp((sx,D-.35,h));screen(g,*scr,slide(sl,1.35),True,scr[1]/2+.55)
    if lect is not None:lectern(grp((lect,1.3,h)))
    if seats:
        for i,x in enumerate((.1,1.35,2.6)):
            e=grp((x+.2,1.5,h),(0,0,.25*(1-i)));lchair(e)
        t=grp((2.2,1.2,h));cyl(.25,.03,white,(-1.25,0,.45),parent=t);cyl(.015,.45,chrome,(-1.25,0,.22),parent=t)
seatf=mat('seatf',hexc('c8b091'),.92,spec=.15)
def rslab(w,h,t,r,m,loc,rot=(0,0,0)):
    # upright pad with round corners
    def f(bm):
        P=[]
        for cx,cz,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
            for k in range(7):a=math.radians(a0+k*15);P.append((cx+r*math.cos(a),cz+r*math.sin(a)))
        A=[bm.verts.new((x,-t/2,z)) for x,z in P];B=[bm.verts.new((x,t/2,z)) for x,z in P];bm.faces.new(A);bm.faces.new(B[::-1])
        for i in range(len(P)):j=(i+1)%len(P);bm.faces.new((A[i],B[i],B[j],A[j]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    o=mesh('pad',f,m,.018);o.location=loc;o.rotation_euler=rot;return o
def chair():
    # stacking banquet chair
    fr=mat('fr',(.55,.56,.58),.25,1);P=[rslab(.44,.44,.075,.07,seatf,(0,0,.46),(math.pi/2,0,0)),rslab(.42,.42,.05,.09,seatf,(0,-.235,.76),(.14,0,0))]
    for a in(-.205,.205):P+=[rod((a,-.2,.42),(a*1.04,-.27,0),.0125,fr),rod((a,.2,.42),(a*1.04,.23,0),.0125,fr),rod((a,-.19,.42),(a,-.275,.95),.0125,fr),rod((a,-.21,.42),(a,.21,.42),.0125,fr)]
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();bm=bmesh.new()
    for p in P:
        me=bpy.data.meshes.new_from_object(p.evaluated_get(dg));me.transform(p.matrix_world);n=len(bm.faces);bm.from_mesh(me);bm.faces.ensure_lookup_table();k=0 if p.data.materials[0]==seatf else 1
        for f in bm.faces[n:]:f.material_index=k;f.smooth=True
        bpy.data.objects.remove(p)
    me=bpy.data.meshes.new('chair');bm.to_mesh(me);me.materials.append(seatf);me.materials.append(fr);return me
def lchair(e):
    m=mat('lc',(.60,.62,.65),.8)
    box(.66,.62,.17,m,(0,0,.4),parent=e,bev=.05);box(.66,.15,.5,m,(0,.29,.62),(-.16,0,0),parent=e,bev=.06)
    for s in(-1,1):box(.12,.6,.3,m,(s*.33,0,.5),parent=e,bev=.05)
    for a in(-.24,.24):
        for b in(-.22,.22):rod((a,b,.33),(a*1.15,b*1.15,0),.014,chrome,e)
def mark(w,h,loc,rot=(math.pi/2,0,0),parent=None,e=1.0):panel(w,h,imgmat('lm','lecmark.png',e),loc,rot,parent)
def lectern(g,mic=True):
    m=mat('lec',(.045,.052,.066),.4);box(.62,.42,1.0,m,(0,0,.52),parent=g,bev=.015);box(.72,.52,.05,m,(0,0,.03),parent=g);box(.8,.55,.045,m,(0,.02,1.09),(.22,0,0),parent=g);mark(.44,.546,(0,-.2135,.56),parent=g)
    if mic:
        for s in(-1,1):rod((s*.16,.12,1.1),(s*.1,.14,1.38),.008,black,g);rod((s*.1,.14,1.38),(s*.05,.24,1.47),.008,black,g);cyl(.02,.08,black,(s*.04,.26,1.49),(-1.1,0,0),parent=g)
def seats(rows,n,y0=-1.9,gap=.98,ais=.85,skip=lambda r,s,i:False):
    cm=chair()
    for r in range(rows):
        for s in(-1,1):
            for i in range(n):
                if skip(r,s,i):continue
                o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(s*(ais+i*.56),y0-r*gap+random.uniform(-.015,.015),0);o.rotation_euler=(0,0,random.uniform(-.03,.03))
def table(g,w=1.8,d=.75,h=.74):
    box(w,d,.04,linen,(0,0,h),parent=g,bev=.012)
    for s in(-1,1):
        a=drape(w,h-.02,linen,(0,s*d/2,0),.018,.2);a.parent=g
        a=drape(d,h-.02,linen,(s*w/2,0,0),.018,.2);a.rotation_euler=(0,0,math.pi/2);a.parent=g
def pole(g,h=1.5):
    cyl(.02,h,satin,(0,0,h/2),parent=g)
    for a in(math.pi/2,math.pi*7/6,math.pi*11/6):rod((0,0,.55),(.42*math.cos(a),.42*math.sin(a),0),.014,satin,g)
def cam_on_sticks(g,h=1.35):
    t=grp((0,0,0),parent=g);cyl(.065,.09,satin,(0,0,h-.07),parent=t,bev=.015);box(.1,.2,.035,black,(0,0,h),parent=t,bev=.01)
    for a in(math.pi/2,math.pi*7/6,math.pi*11/6):
        c,q=math.cos(a),math.sin(a)
        for d in(-.022,.022):rod((.03*c-d*q,.03*q+d*c,h-.09),(.38*c-d*q,.38*q+d*c,h*.42),.011,satin,t)
        rod((.36*c,.36*q,h*.46),(.58*c,.58*q,0),.013,chrome,t);rod((0,0,h*.36),(.42*c,.42*q,h*.34),.007,satin,t)
    c=grp((0,0,h+.02),parent=g);camcorder(c);return c
def tag(t,loc,w=None,s=1,bg=BL,fg='white',yaw=0,tilt=math.pi/2):
    W=w or int(90+58*len(t));m=tex('tag'+str(abs(hash(t))%9999),W,150,lambda im,d,F:(d.rectangle((0,0,W,150),fill=bg),d.text((W/2,72),t,font=F(92),fill=fg,anchor='mm')),1.0)
    g=grp(loc,(tilt-math.pi/2,0,yaw));k=.0026*s;box(W*k+.03,.02,150*k+.03,mat('tb',hexc('0b5ae8') if bg==BL else (.9,.93,.97),.4),(0,.014,0),parent=g,bev=.01);panel(W*k,150*k,m,(0,0,0),(math.pi/2,0,0),g);return g
def tri(w,h,m,loc,rot,parent=None):pass
def key(loc,at,p,s=1.6):lamp('AREA',loc,at,p,(1,.98,.95),size=s)
# ---- pictures ----
@cover('feed')
def _():
    ballroom();stage(s_title,sx=3.2,seats=False,lect=0);key((-1.5,-2.2,3.4),(0,1.3,1.5),120);shoot((-.55,-2.0,1.95),(.12,1.3,1.62),62,f=2.4)
@cover('feed-lectern')
def _():
    # What the camera sees in the imag cover, where there is no screen behind the lectern
    ballroom();stage(s_title,scr=(.02,.02),sx=0,seats=False,lect=0);key((-1.5,-2.2,3.4),(0,1.3,1.5),120);shoot((-.35,-2.0,1.95),(0,1.3,1.62),62,f=2.4)
@cover('conference-av')
def _():
    ballroom();stage(s_title);seats(9,8)
    for s in(-1,1):g=grp((s*5.6,-.1,0),(0,0,s*-.25));pole(g,1.9);speaker(grp((0,0,1.9),parent=g),.42,.38,.72)
    shoot((-4.4,-12.6,3.9),(.3,0,1.35),33,f=9)
@cover('live-streaming')
def _():
    ballroom();stage(s_title);seats(5,7,-2.4)
    c=cam_on_sticks(grp((-.74,-8.7,0),(0,0,-.16)),1.1);t=grp((-.02,-.05,.50),(math.radians(-8),0,.28),parent=c);box(.44,.035,.27,black,(0,.02,0),parent=t,bev=.012);rod((0,.03,-.12),(0,.06,-.2),.012,satin,t);panel(.41,.231,imgmat('fd','feed.png',1.1),(0,0,0),(math.pi/2,0,0),t);panel(.09,.036,tex('lv',200,80,lambda im,d,F:(d.rectangle((0,0,200,80),fill=(180,64,31)),d.text((100,38),'LIVE',font=F(56),fill='white',anchor='mm')),1.2),(-.145,-.003,.085),(math.pi/2,0,0),t)
    g=grp((.72,-8.75,0),(0,0,-.12));table(g,1.35,.62,.98)
    def en(im,d,F):
        from PIL import Image
        d.rectangle((0,0,1030,620),fill=PALE);im.paste(Image.open('feed.png').convert('RGB').resize((600,338)),(40,110));d.text((40,30),'Stream',font=F(50),fill=NAVY);d.rounded_rectangle((680,110,990,270),14,fill='white');d.text((705,130),'Upload',font=F(34,500),fill=MUT);d.text((705,180),'Steady',font=F(58),fill=BL);d.rounded_rectangle((680,290,990,448),14,fill='white');d.text((705,310),'Recording',font=F(34,500),fill=MUT);d.text((705,360),'On',font=F(58),fill=BL)
        for i in range(24):h=20+70*abs(math.sin(i*.7)*math.cos(i*.31));d.rectangle((40+i*40,580-h,66+i*40,580),fill=SKY if i%4 else BL)
    laptop(grp((-.08,.0,1.0),(0,0,.0),.66,g),tex('enc',1030,620,en,1.15));key((0,-10.5,3.2),(0,-8.3,1.3),110,2.2)
    shoot((-.02,-11.0,1.92),(.03,-5,1.42),42,2.35,f=4)
@cover('imag')
def _():
    ballroom(W=24);stage(s_title,W=5.6,seats=False,lect=0,scr=(.02,.02),sx=0,drapes=True);seats(8,9)
    for s in(-1,1):
        g=grp((s*5.0,.6,1.0),(0,0,s*-.16));box(4.4,.1,2.52,black,(0,.06,1.7),parent=g,bev=.02);panel(4.27,2.4,imgmat('fd','feed-lectern.png',1.25),(0,0,1.7),(math.pi/2,0,0),g);[(rod((k*1.7,.1,-1),(k*1.7,.1,1.7),.035,satin,g),box(.08,1.0,.05,satin,(k*1.7,.1,-.97),parent=g)) for k in(-1,1)]
    cam_on_sticks(grp((-.05,-7.4,0),(0,0,0)),1.4);key((0,-2,4.5),(0,1.3,1.5),90)
    shoot((-1.5,-12.4,2.5),(.1,0,1.8),31,f=9)
@cover('pa-system')
def _():
    ballroom();stage(s_chart,lect=-1.4,seats=False,sx=1.7);seats(6,7,-2.0,skip=lambda r,s,i:s<0 and i>3)
    for s in(-1,1):g=grp((s*4.9,-1.0,0),(0,0,s*-.12));speaker(g,.85,.7,.8);cyl(.02,1.1,satin,(0,0,1.3),parent=g);h=grp((0,0,1.8),parent=g);openspk(h,.55,.46,.95) if s<0 else speaker(h,.5,.45,.85)
    key((-6.4,-6,3),(-4.9,-1,1.8),130);shoot((-6.6,-6.6,1.9),(-3.1,-.6,1.5),38,f=5.6,focus=5.6)
@cover('what-is-av')
def _():
    ballroom();stage(s_open,lect=-1.95,seats=False,sx=.75,scr=(4.2,2.36))
    g=grp((-3.6,-.75,.0),(0,0,.12));speaker(g,.8,.65,.7);cyl(.02,1.1,satin,(0,0,1.2),parent=g);speaker(grp((0,0,1.65),parent=g),.5,.45,.9)
    g=grp((3.75,-.6,0));pole(g,2.75);box(.9,.05,.05,satin,(0,0,2.75),parent=g)
    for s_ in(-1,1):head((3.75+s_*.32,-.6,2.77),(-1.95,1.3,1.5),(1,.96,.88),60,3.4,.32,.035)
    tag('Sound',(-3.6,-1.35,.2),s=1.0);tag('Video',(.75,-.12,.3),s=1.0);tag('Light',(3.75,-1.35,.2),s=1.0)
    key((0,-6,4),(0,0,1),150,3);shoot((0,-9.3,2.0),(.05,.5,1.55),34,f=8)
@cover('confidence-monitor')
def _():
    ballroom(B=5,F0=-14,rear=True);box(11,4.4,.6,riser,(0,2.2,.3),bev=.02);seats(9,9,-1.9);bpy.context.view_layer.update()
    for o in[o for o in col.objects if o.name.startswith('c') and o.type=='MESH' and o.location.y<-1.5 and o.data.name.startswith('chair')]:pass
    lectern(grp((-1.35,1.5,.6)))
    def f(im,d,F):
        d.rectangle((0,0,1280,720),fill=PALE);d.rounded_rectangle((36,36,830,482),14,fill=BL);d.text((86,130),'Opening',font=F(108),fill='white');d.text((86,250),'Keynote',font=F(108),fill='white');d.text((880,40),'NEXT',font=F(44),fill=BL);d.rounded_rectangle((880,110,1244,315),12,fill=SKY);d.text((915,175),'Panel',font=F(76),fill=NAVY);d.text((36,520),'04:32',font=F(170),fill=BL);d.text((590,570),'Slow down here',font=F(64,500),fill=NAVY)
    g=grp((.72,.5,.6),(0,0,math.pi-.08));t=grp((0,0,.42),(math.radians(-24),0,0),parent=g);box(1.42,.1,.84,black,(0,.056,0),parent=t,bev=.02);panel(1.34,.754,tex('dsm2',1280,720,f,1.3),(0,0,0),(math.pi/2,0,0),t);box(1.0,.5,.1,black,(0,.2,.05),parent=g,bev=.02)
    key((.3,3.6,4.2),(0,1,1),130,2);shoot((.12,4.35,2.35),(-.05,-1.2,1.05),35,f=6,focus=3.9)
@cover('venue-walkthrough')
def _():
    ballroom(W=18.3,B=6,F0=-12);bl=emis(hexc('0b5ae8'),1.0)
    def arrow(a,b):
        a,b=Vector(a),Vector(b);d=(b-a).normalized();rod(a,b,.022,bl)
        for p,s in((a,1),(b,-1)):c=cyl(.085,.24,bl,p+d*s*.12,r2=0);c.rotation_mode='QUATERNION';c.rotation_quaternion=(-d*s).to_track_quat('Z','Y')
    arrow((-9.0,4.6,.12),(9.0,4.6,.12));arrow((6.6,5.2,.1),(6.6,5.2,6.3));tag('60 ft wide',(0,4.5,.62),s=1.7);tag('21 ft',(5.4,5.1,3.3),s=1.5)
    for x in(-5.4,):
        for k in(-.55,.55):box(1.05,.08,2.9,mat('door',hexc('8a6b4d'),.5),(x+k,5.95,1.45),bev=.02);box(.05,.06,.5,chrome,(x+k*.2,5.88,1.3),bev=.01)
    g=grp((.0,-6.6,0));table(g,1.9,.8,.78)
    def f(im,d,F):
        d.text((60,54),'Walkthrough',font=F(84),fill=NAVY)
        for i,(t,ok) in enumerate((('Ceiling height',1),('Loading door',1),('Power outlets',1),('Internet',0),('Rigging points',0))):
            y=210+i*132;d.rounded_rectangle((60,y,126,y+66),12,outline=BL,width=7,fill=BL if ok else 'white');d.text((165,y+2),t,font=F(54,500),fill=NAVY)
            if ok:d.line([(76,y+34),(90,y+50),(112,y+18)],fill='white',width=9)
    paper(grp((-.42,.02,.88),(.32,0,.12),.5,g),1.25,1.2,'wk2',f,True)
    m=grp((.42,.02,.80),(0,0,-.35),1,g);box(.17,.17,.08,mat('tm',hexc('0b5ae8'),.4),(0,0,.045),parent=m,bev=.03);cyl(.05,.005,white,(0,0,.088),parent=m);box(.5,.026,.003,mat('tp',(.9,.92,.95),.5),(.32,-.05,.02),parent=m,bev=0)
    key((-.6,-8.6,2.6),(0,-6.6,.8),40,1.4);shoot((0,-8.75,2.05),(.02,-4.2,1.02),27,f=7,focus=3.2,level=True)
@cover('in-house-av')
def _():
    ballroom(W=16,B=3.4,F0=-9,H=5.4);drape(10,4.6,mat('bd',hexc('33435a'),.9,spec=.1),(-1.8,2.7,0),.12,.44)
    g=grp((-1.35,.9,0),(0,0,.14));box(.85,.8,1.9,satin,(0,0,1.06),parent=g,bev=.02);[cyl(.05,.05,black,(a*.33,b*.3,.05),(0,math.pi/2,0),parent=g) for a in(-1,1) for b in(-1,1)]
    for i in range(9):
        z=.29+i*.19;box(.74,.03,.165,black,(0,-.405,z),parent=g,bev=.008)
        if i in(2,5):panel(.3,.12,imgmat('mt','meters.png',1.3),(-.18,-.424,z),(math.pi/2,0,0),g);[cyl(.022,.03,chrome,(.1+k*.075,-.43,z),(math.pi/2,0,0),parent=g,seg=24) for k in range(3)]
        else:[cyl(.018,.03,chrome if i%2 else mat('kk',hexc('3f9dff'),.4),(-.28+k*.08,-.43,z),(math.pi/2,0,0),parent=g,seg=24) for k in range(8)]
    a=grp((.45,.75,0),(0,0,-.1));rcase(a,1.35,.75,.78);b=grp((.45,.75,.835),(0,0,.06),.85);rcase(b,1.0,.65,.5,'7ccaff',False)
    c=grp((2.35,1.0,0),(0,0,-.3));rcase(c,.9,.7,1.25,'0b5ae8');mark(.2,.25,(0,-.4,.85),parent=c)
    for k in range(5):torus(.3-.004*k,.016,black,(-.35+.012*k,-.55,.02+.03*k))
    box(.62,.4,.1,linen,(1.5,-.5,.02),bev=.02) if 0 else None
    key((-3,-4.5,3.6),(0,.6,1),160,2.2);shoot((-.35,-5.3,1.75),(.45,.9,1.08),36,f=6)
@cover('run-of-show')
def _():
    ballroom();stage(s_title);seats(5,8,-2.2)
    g=grp((0,-9.0,0));table(g,2.7,.95,.76)
    def f(im,d,F):
        d.rectangle((0,0,1030,620),fill='white');d.rectangle((0,0,1030,92),fill=BL);d.text((36,20),'Run of Show',font=F(50),fill='white');d.text((994,20),'9:03',font=F(50),fill='white',anchor='ra')
        for i,(q,t,x) in enumerate((('Q1','8:58','Stand by'),('Q2','9:00','Music fades'),('Q3','9:04','Video, go'),('Q4','9:06','Host mic on'),('Q5','9:45','Panel'))):
            y=112+i*100
            if i==2:d.rounded_rectangle((16,y-6,1014,y+88),12,fill=SKY)
            d.text((40,y+14),q,font=F(50),fill=BL);d.text((190,y+14),t,font=F(50,500),fill=NAVY);d.text((400,y+14),x,font=F(50,500),fill=NAVY)
    laptop(grp((-.18,.05,.79),(0,0,.05),.92,g),tex('cue',1030,620,f,1.1));headset_flat(grp((.92,-.14,.775),(0,0,-.35),.55,g))
    c=grp((-.98,-.02,.79),(0,0,.3),1,g);box(.4,.12,.24,black,(0,0,.13),parent=c,bev=.03);panel(.35,.17,tex('clk',700,340,lambda im,d,F:(d.rectangle((0,0,700,340),fill=(12,22,38)),d.text((350,165),'9:03',font=F(230),fill=SKY,anchor='mm')),1.3),(0,-.0615,.13),(math.pi/2,0,0),c)
    key((-1,-11,2.8),(0,-9,1),55,1.6);shoot((.05,-11.15,1.92),(.03,-7.5,1.12),36,f=3.2,focus=2.3)
@cover('av-rfp')
def _():
    ballroom();stage(s_agenda,seats=True);seats(4,8,-2.2)
    g=grp((0,-8.0,0));table(g,2.7,1.0,.76)
    def f(im,d,F):
        d.rectangle((0,0,900,170),fill=BL);d.text((60,50),'Request for Proposal',font=F(64),fill='white');y=225
        for h in('1. Event and dates','2. Rooms','3. Equipment','4. Crew','5. How to reply'):
            d.text((60,y),h,font=F(50),fill=NAVY);[d.rounded_rectangle((60,y+78+i*30,60+w,y+90+i*30),6,fill=HL) for i,w in enumerate((760,560))];y+=182
    q=grp((-.22,.02,.80),(.38,0,.05),1,g);box(.76,.98,.014,mat('bd2',hexc('0b5ae8'),.5),(0,0,-.012),parent=q,bev=.005);box(.5,.03,.3,mat('ez',hexc('26364a'),.5),(0,.36,-.16),(-.2,0,0),parent=q,bev=.01)
    for i,(x,r) in enumerate(((.06,-.1),(-.03,.04))):paper(grp((x*.2,0,.0+i*.006),(0,0,r*.25),.56,q),1.2,1.6,'bk%d'%i,lambda im,d,F:None)
    paper(grp((0,0,.02),(0,0,0),.56,q),1.2,1.55,'rfp2',f);p=grp((.27,-.05,.815),(0,math.pi/2,.9),.55,g);cyl(.028,.8,mat('pen',hexc('0b5ae8'),.25,.3),(0,0,0),parent=p,bev=.006);cyl(.028,.1,chrome,(0,0,.45),r2=.006,parent=p)
    m=grp((.72,-.05,.82),(0,math.pi/2,.5),.55,g);handheld(m);key((-1,-10,2.6),(0,-8,.8),45,1.6);shoot((-.05,-9.72,2.0),(-.0,-6.7,1.2),27,f=5,focus=2.0)
def bird(tags):
    # the room from above, like a model with one side open
    ballroom(W=17,B=5,F0=-9,H=6.4)
    for o in list(col.objects):
        if o.type=='MESH' and (o.location.z>6 or (o.location.x>8 and o.name.startswith('box')) or (o.location.x>7.9)):bpy.data.objects.remove(o)
@cover('event-av-cost')
def _():
    ballroom(W=20,B=5.2,F0=-15,H=9);stage(s_title);seats(8,8,-2.0,skip=lambda r,s,i:r>5 and i<4)
    g=grp((0,-8.3,0));table(g,2.6,.8,.76);deskgear(grp((0,0,.78),(0,0,0),1.0,g),True,12,1.4)
    for s in(-1,1):q=grp((s*5.6,-.1,0),(0,0,s*-.25));pole(q,1.9);speaker(grp((0,0,1.9),parent=q),.42,.38,.72)
    c=grp((5.4,-6.6,0),(0,0,-.3));rcase(c,1.2,.7,.8)
    bpy.context.view_layer.update();k=.55
    tag('Main Room',(.5,2.95,4.35),s=1.75,tilt=1.35);tag('Crew',(0,-8.05,1.75),s=1.15,tilt=1.25);tag('Venue',(5.3,-6.3,2.15),s=1.2,tilt=1.25,bg=SKY,fg=NAVY)
    shoot((-1.1,-15.2,6.3),(.35,-3.6,1.3),34,f=11)
@cover('compare-av-quotes')
def _():
    ballroom(W=18,B=4.5,F0=-10,dim=.78);
    def pad(x,t):
        box(3.6,2.7,.03,mat('pad'+t,hexc('93a9c2'),.85),(x,0,.015),bev=.01);tag(t,(x,-1.62,.26),s=.95,tilt=1.35)
    pad(-2.05,'Quote A');pad(2.05,'Quote B')
    def kit(x,n):
        g=grp((x,.55,0));screen(grp((0,.1,.03),parent=g),1.9,1.07,slide(s_title,1.25),True,1.35)
        for s in(-1,1):
            if s>0 and n<2:continue
            q=grp((s*1.36,.15,0),parent=g);pole(q,1.25);speaker(grp((0,0,1.25),parent=q),.4,.34,.64)
        t=grp((x-.62,-.62,.03));rcase(t,.75,.5,.42);[(cyl(.13,.02,satin,(x+.45+i*.6,-.55,.04),bev=.004),rod((x+.45+i*.6,-.55,.04),(x+.45+i*.6,-.55,1.0),.011,satin),handheld(grp((x+.45+i*.6,-.52,.98),(-.5,0,0),.3))) for i in range(2 if n>1 else 1)]
    kit(-2.05,2);kit(2.05,1)
    # what the second quote leaves out
    dm=emis(hexc('b4401f'),1.0);X=2.05+1.36
    for z0,z1 in((1.25,1.95),):
        a=[(X-.24,z0),(X+.24,z0),(X+.24,z1),(X-.24,z1)]
        for (x0,p),(x1,q) in zip(a,a[1:]+a[:1]):
            L=math.hypot(x1-x0,q-p);n=max(3,int(L/.12))
            for i in range(n):u,v=(i+.15)/n,(i+.75)/n;rod((x0+(x1-x0)*u,.5,p+(q-p)*u),(x0+(x1-x0)*v,.5,p+(q-p)*v),.014,dm)
    text('?',.5,dm,(X,.5,1.6),ext=.02);key((0,-5,3.8),(0,0,.8),110,3);shoot((0,-7.6,2.5),(0,.1,.98),36,f=9)
@cover('conference-av-equipment-checklist')
def _():
    ballroom(W=18,B=6,F0=-9);g=grp((0,0,0));box(3.3,2.0,.06,wood('ctop','bf966a','ad8459',k=4.6,rough=.5),(0,0,.74),bev=.02);Z=.77
    def badge(x,y,ok=True):
        cyl(.075,.012,mat('bg',hexc('0b5ae8'),.5) if ok else white,(x,y,Z+.008),bev=.003,seg=48)
        if ok:rod((x-.035,y,Z+.018),(x-.01,y-.028,Z+.018),.008,white);rod((x-.01,y-.028,Z+.018),(x+.038,y+.03,Z+.018),.008,white)
        else:torus(.075,.008,mat('bg2',hexc('0b5ae8'),.5),(x,y,Z+.012))
    for i in range(2):handheld(grp((-1.12+i*.26,.18,Z+.06),(math.pi/2,0,math.pi),.5))
    laptop(grp((.0,.28,Z),(0,0,0),.62),tex('lp',1030,620,lambda im,d,F:s_title(im.resize((1600,900)),d,F) or d.rectangle((0,0,1030,620),fill=(11,90,232)) or d.text((70,200),'Keynote',font=F(150),fill='white') or uv(im,70,480,70),1.1))
    r=grp((.86,.38,Z),(0,0,-.1),1);box(.17,.42,.05,satin,(0,0,.03),parent=r,bev=.03);cyl(.045,.012,mat('bb',hexc('3f9dff'),.4),(0,.08,.06),parent=r);cyl(.03,.012,white,(0,-.04,.06),parent=r)
    headset(grp((-.95,-.48,Z+.02),(-math.pi/2+.15,0,.2),.42),True)
    for k in range(5):torus(.17-.003*k,.011,black,(.0+.006*k,-.52,Z+.015+.018*k));
    x=grp((.17,-.7,Z+.04),(0,0,-1.1),.55);xlr(x)
    p=grp((.86,-.45,Z),(0,0,.12));box(.62,.16,.09,mat('ps',hexc('46566b'),.5),(0,0,.05),parent=p,bev=.02)
    for k in range(4):
        X=-.2+k*.13;cyl(.052,.006,white,(X,0,.097),parent=p,seg=32)
        for s in(-1,1):box(.008,.026,.003,black,(X+s*.018,.01,.1012),parent=p,bev=0)
        cyl(.009,.003,black,(X,-.024,.1012),parent=p,seg=20)
    for x,y,ok in((-.6,.12,1),(.5,.12,1),(1.13,.4,1),(-.55,-.35,1),(.34,-.5,1),(1.32,-.38,0)):badge(x,y,ok)
    key((-1.4,-1.4,3.2),(0,0,.8),34,2);shoot((0,-1.95,3.35),(0,.0,.74),40,f=9)
@cover('event-planning')
def _():
    ballroom(W=22,B=5.2,F0=-15,H=8);stage(s_title)
    cm=chair();rt=random.Random(4)
    for r in range(3):
        for i in range(4):
            x=(i-1.5)*4.0+(r%2)*.0;y=-3.4-r*3.5;cyl(.92,.04,linen,(x,y,.75),bev=.01,seg=64);cyl(.90,.74,linen,(x,y,.37),r2=.88,seg=64);cyl(.085,.2,mat('vs',hexc('0b5ae8'),.25),(x,y,.87),bev=.012);cyl(.055,.09,emis((1,.80,.52),3),(x,y,.985),bev=.01)
            for k in range(8):
                a=k*math.pi/4+.2;o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(x+1.28*math.cos(a),y+1.28*math.sin(a),0);o.rotation_euler=(0,0,a+math.pi/2)
                cyl(.13,.01,white,(x+.66*math.cos(a),y+.66*math.sin(a),.777),seg=32)
    shoot((-4.6,-14.6,5.2),(.1,-2.8,1.0),33,f=11)
def s_remote(im,d,F):
    d.rectangle((0,0,1600,900),fill=PALE);d.text((60,34),'Online guests',font=F(72),fill=BL)
    for i,t in enumerate(('JM','AK','RS','LT','DP','EW')):
        x=60+(i%3)*500;y=150+(i//3)*365;d.rounded_rectangle((x,y,x+470,y+335),22,fill=BL if i in(1,3) else SKY);d.ellipse((x+145,y+75,x+325,y+255),fill='white');d.text((x+235,y+165),t,font=F(78),fill=BL,anchor='mm')
@cover('hybrid-events')
def _():
    ballroom();stage(s_title,W=10,lect=-.0,seats=False,sx=-2.6,scr=(3.9,2.19));screen(grp((2.6,3.25,.6)),3.9,2.19,slide(s_remote,1.3),True,1.65);seats(6,8,-2.0)
    cam_on_sticks(grp((-1.0,-6.6,0),(0,0,-.16)),1.45)
    key((0,-6,4),(0,0,1),90,3);shoot((-1.9,-9.9,2.15),(.15,0,1.62),32,f=8)
@cover('breakout-rooms')
def _():
    # three meeting rooms side by side, full size, with the ceiling off
    ballroom(W=40,B=12,F0=-14,H=16);wt=mat('brw',hexc('efe6d8'),.85);tp=mat('brt',hexc('fbf7f0'),.6);cf=mat('brf',hexc('6f7f96'),.95,spec=.05);d=mat('door2',hexc('a9825a'),.5);cm=chair()
    X=5.6
    for i in range(-2,3):
        x=i*X;box(X-.2,6.4,.02,cf,(x,0,.01),bev=0)
        box(X+.2,.2,2.8,wt,(x,3.3,1.4),bev=0);box(X+.24,.24,.06,tp,(x,3.3,2.83),bev=.01)
        for a,w in((-1.9,1.8),(1.3,3.0)):box(w,.2,2.8 if 0 else .9,wt,(x+a,-3.3,.45),bev=0);box(w+.04,.24,.06,tp,(x+a,-3.3,.93),bev=.01)
        box(1.0,.05,2.1,d,(x-1.0+.5,-3.75,1.05),(0,0,1.35),bev=.01)
        m=[slide(s_chart,1.2),imgmat('bw','wall.png',1.5),slide(s_chart,1.2),imgmat('bw2','eq.png',1.5),slide(s_chart,1.2)][i+2]
        screen(grp((x+.2,2.7,.02)),2.4,1.35,m,True,1.55);lectern(grp((x-1.75,2.0,.02)),False)
        for r in range(4):
            for k in range(6):
                if k==5 and r==3:continue
                o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(x-1.55+k*.62,.35-r*.92+random.uniform(-.015,.015),.02);o.rotation_euler=(0,0,random.uniform(-.03,.03))
        lamp('AREA',(x,0,5.4),(x,0,0),150,(1,.92,.8),size=2.6)
    for i in range(-3,4):box(.2,6.58,2.8,wt,((i-.5)*X,.1,1.4),bev=0);box(.24,6.6,.06,tp,((i-.5)*X,.1,2.83),bev=.01)
    shoot((2.6,-10.6,9.2),(.15,-.35,.7),46,f=14)
@cover('stage-plot')
def _():
    # a finished stage with the plot's labels lying on the floor, seen from the back of the room
    ballroom(B=6.4,F0=-15,H=8.5);stage(s_open,W=9,D=4.4,lect=-3.0,seats=False,sx=.9,scr=(4.6,2.59))
    for k in range(4):lounge(-.75+k*1.12,2.0,0)
    for o in [o for o in bpy.data.objects if o.type=='EMPTY' and o.name.startswith('e') and abs(o.location.y-2.0)<.01]:o.location.z=.6
    for x,r in((-1.95,.3),(.93,0)):
        w=grp((x,.36,.6),(0,0,r),.95);P=[(-.27,0),(.27,0),(.27,.14),(-.1,.46),(-.27,.46)]
        def f(bm):
            a=[bm.verts.new((-.36,y,z)) for y,z in P];b=[bm.verts.new((.36,y,z)) for y,z in P];bm.faces.new(a[::-1]);bm.faces.new(b)
            for i in range(5):bm.faces.new((a[i],a[(i+1)%5],b[(i+1)%5],b[i]))
            bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
        o=mesh('wedge',f,black,.02);o.parent=w
    bpy.context.view_layer.update()
    tag('L1',(-3.0,.55,.78),s=1.05,tilt=.75)
    for k in range(4):tag('P%d'%(k+1),(-.75+k*1.12,1.36,.76),s=.92,tilt=.75)
    tag('Stage Right',(-3.1,-.5,.3),s=.9,tilt=1.25,bg=SKY,fg=NAVY);tag('Stage Left',(3.1,-.5,.3),s=.9,tilt=1.25,bg=SKY,fg=NAVY)
    seats(4,8,-2.9);key((0,-7,5),(0,1,1),190,3);shoot((-.5,-9.4,6.1),(.0,.75,.95),38,f=11)
@cover('cameras-for-live-events')
def _():
    # Two cameras at different spots on the same side of the stage, both aimed at the lectern. The nearer one has a small screen with its close-up.
    ballroom();stage(s_title);seats(5,6,-2.6,ais=2.6)
    c=cam_on_sticks(grp((-.98,-7.1,0),(0,0,-.05)),1.3);t=grp((-.2,-.16,.4),(math.radians(-6),0,.02),parent=c);box(.5,.035,.31,black,(0,.02,0),parent=t,bev=.012);rod((.1,.03,-.14),(.16,.08,-.2),.012,satin,t);panel(.46,.259,imgmat('fd','feed-lectern.png',1.15),(0,0,0),(math.pi/2,0,0),t)
    cam_on_sticks(grp((1.15,-5.2,0),(0,0,.5)),1.3)
    key((0,-9,3.4),(-.5,-6.6,1.3),110,2.2);shoot((-.45,-10.2,1.98),(-.2,-4.6,1.5),35,3.3,f=5)
# ---- outside ----
def park(sun=(-6,-5,7),warm=(1,.93,.82),power=3.2,far=24,top='5aa9ef',low='fbeedd',tree=('6f9a58','4c7a44'),blank=False):
    # Grass, a line of soft trees, and a sky that gets warmer near the ground
    global WD,WT
    WD=1.15;WT=(.86,.93,1)
    def sky(im,d,F):
        from PIL import ImageFilter
        W,H=im.size;a,b=[tuple(int(c[i:i+2],16) for i in(0,2,4)) for c in(top,low)];hz=int(H*.62)
        mid=tuple(int(v*.3+255*.7) for v in a)
        for y in range(H):
            k=min(1,y/hz);p,q,k=(a,mid,k/.72) if k<.72 else (mid,b,(k-.72)/.28);d.line((0,y,W,y),fill=tuple(int(p[i]*(1-k)+q[i]*k) for i in range(3)))
        rn=random.Random(4)
        for x,y,s in((420,420,1),(1150,300,1.3),(1700,470,.9),(2300,330,1.2),(3000,430,1)):
            for k in range(9):r=s*rn.uniform(26,60);cx=x+s*(k-4)*42;cy=y+rn.uniform(-10,16);d.ellipse((cx-r*1.5,cy-r*.55,cx+r*1.5,cy+r*.55),fill=tuple(min(255,int(v*.35+255*.65)) for v in(a[0]//2+b[0]//2,a[1]//2+b[1]//2,a[2]//2+b[2]//2)))
        im.paste(im.filter(ImageFilter.GaussianBlur(20)));q=__import__('PIL.ImageDraw',fromlist=['x']).Draw(im)
        for c,h0,s in((tree[0],78,1),(tree[1],48,2)):
            col_=tuple(int(c[i:i+2],16) for i in(0,2,4));x=-40
            while x<W+60:r=rn.uniform(26,58);h=h0+rn.uniform(-14,34);q.ellipse((x-r,hz-h-r*.7,x+r,hz+60),fill=col_);x+=r*.9
        q.rectangle((0,hz+2,W,H),fill=(98,138,72));im.paste(im.filter(ImageFilter.GaussianBlur(3)))
    w=far*5.4;H=w/3;panel(w,H,tex('sky',3600,1200,sky,1.0),(far*.35,far,H*.12),(math.pi/2,0,0))
    g=mat('grass',(.10,.20,.045),.95,spec=.05);n=g.node_tree;b=n.nodes['Principled BSDF'];tc=n.nodes.new('ShaderNodeTexCoord');r=n.nodes.new('ShaderNodeValToRGB');z=n.nodes.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=5;z.inputs['Detail'].default_value=12;z.inputs['Roughness'].default_value=.8
    r.color_ramp.elements[0].color=(.065,.15,.028,1);r.color_ramp.elements[1].color=(.21,.33,.085,1);r.color_ramp.elements[0].position=.32;r.color_ramp.elements[1].position=.7
    fine=n.nodes.new('ShaderNodeTexNoise');fine.inputs['Scale'].default_value=60;fine.inputs['Detail'].default_value=6;bp=n.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.9
    L=n.links.new;L(tc.outputs['Object'],z.inputs['Vector']);L(tc.outputs['Object'],fine.inputs['Vector']);L(z.outputs[0],r.inputs[0]);L(r.outputs[0],b.inputs['Base Color']);L(fine.outputs[0],bp.inputs['Height']);L(bp.outputs[0],b.inputs['Normal'])
    box(90,70,.1,g,(0,0,-.05),bev=0)
    # blades of grass near the camera, so the lawn isn't a flat green sheet
    rn=random.Random(8)
    def f(bm):
        for _ in range(26000):
            x=rn.uniform(-9,9);y=rn.uniform(-13,7)
            if blank and abs(x)<.78 and -5.3<y<1.5:continue
            h=rn.uniform(.03,.075);a=rn.uniform(0,6.3);dx,dy=.006*math.cos(a),.006*math.sin(a);q=(rn.uniform(-.025,.025),rn.uniform(-.025,.025))
            bm.faces.new((bm.verts.new((x-dx,y-dy,0)),bm.verts.new((x+dx,y+dy,0)),bm.verts.new((x+q[0],y+q[1],h))))
    mesh('blades',f,mat('blade',(.13,.27,.05),.8,spec=.1),0,False)
    s=lamp('SUN',sun,(0,0,0),power,warm);return s
@cover('wedding-sound')
def _():
    # A garden ceremony: a flower arch, two microphones on stands off to the side, chairs, and a speaker by each side of the front row
    park(blank=True,power=3.8);rn=random.Random(5);w=mat('wh',hexc('fbf7f0'),.55)
    pts=[(-1.15,2.2,0),(-1.15,2.2,1.5)]+[(-1.15*math.cos(a),2.2,1.5+1.0*math.sin(a)) for a in[i*math.pi/14 for i in range(1,14)]]+[(1.15,2.2,1.5),(1.15,2.2,0)]
    for y in(-.16,.16):
        for a,b in zip(pts,pts[1:]):rod((a[0],a[1]+y,a[2]),(b[0],b[1]+y,b[2]),.022,w)
    lf=mat('lf',(.07,.19,.055),.7);pet=[mat('pt%d'%i,hexc(c),.7) for i,c in enumerate(('fff6ea','ffd7c9','f7a99a','7ccaff'))]
    for i in range(620):
        k=rn.random()**.62*(len(pts)-1);k=len(pts)-1-k if i%2 else k;j=min(int(k),len(pts)-2);p=Vector(pts[j]).lerp(Vector(pts[j+1]),k-j)
        if p.z<.5:continue
        q=p+Vector((rn.gauss(0,.12),rn.gauss(0,.14),rn.gauss(0,.11)))
        if i%3:ball(rn.uniform(.05,.09),lf,q,(1,.8,rn.uniform(.35,.8)))
        else:
            m=pet[rn.choice((0,0,1,1,2,3))];r=rn.uniform(.05,.085)
            for n in range(5):a=n*1.257;ball(r*.62,m,q+Vector((r*.55*math.cos(a),-r*.35,r*.55*math.sin(a))),(1,.55,1))
            ball(r*.34,mat('ey',hexc('ffbe50'),.7),q+Vector((0,-r*.75,0)))
    box(1.5,6.6,.012,mat('run',hexc('f7f1e6'),.9),(0,-1.9,.012),bev=0)
    cm=chair()
    for r in range(4):
        for s in(-1,1):
            for i in range(4):o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(s*(1.12+i*.6),-1.0-r*1.05,0)
    seatf.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*hexc('f3ece0'),1)
    for s in(-1,1):g=grp((s*2.75,.25,0),(0,0,s*-.22));pole(g,1.75);speaker(grp((0,0,1.7),parent=g),.42,.38,.72)
    m=grp((.78,1.75,0),(0,0,0));cyl(.15,.03,black,(0,0,.015),parent=m,bev=.008,seg=48);cyl(.012,1.35,chrome,(0,0,.7),parent=m);h=grp((0,.05,1.4),(math.radians(-58),0,0),.34,m);handheld(h)
    shoot((-1.15,-6.7,2.15),(.05,.6,1.32),36,8.2,f=5)
@cover('outdoor-events')
def _():
    # A park stage: a roof on four truss legs with weights, a video wall, and speakers beside it
    park(sun=(-8,-6,4.4),warm=(1,.8,.58),power=3.4,top='4c93e4',low='ffd3a0',tree=('4d6a48','36523a'))
    box(8.4,4.2,.9,riser,(0,2.2,.45),bev=.02);box(8.44,.03,.05,emis(hexc('3f9dff'),3),(0,.09,.86),bev=0)
    for x in(-4.6,4.6):
        for y in(.4,4.2):truss((x,y,.06),(x,y,5.0),.3,.4);box(1.0,1.0,.05,metal,(x,y,.03),bev=.01);[box(.36,.62,.42,mat('blk',hexc('c9d3df'),.8),(x+q*.4,y-.1,.26),bev=.03) for q in(-1,1)]
    for y in(.4,4.2):truss((-4.75,y,5.0),(4.75,y,5.0),.3,.4)
    for x in(-4.6,4.6):truss((x,.4,5.0),(x,4.2,5.0),.3,.4)
    rf=mat('roof',hexc('0b5ae8'),.6)
    def f(bm):
        v=[bm.verts.new(p) for p in((-5.1,-.1,5.25),(5.1,-.1,5.25),(5.1,4.7,5.25),(-5.1,4.7,5.25),(-3.2,2.3,6.5),(3.2,2.3,6.5))]
        for q in((0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)):bm.faces.new([v[i] for i in q])
        lo=[bm.verts.new((p.co.x,p.co.y,4.95)) for p in v[:4]]
        for i in range(4):j=(i+1)%4;bm.faces.new((v[i],lo[i],lo[j],v[j]))
    mesh('roof',f,rf,0,False)
    for x in range(-3,4):
        if x:parcan(aim((x*1.05,.36,4.62),(x*.7,2.2,1.6)),(1,.9,.7),7)
    drape(9,4,mat('bk',hexc('1b2c4c'),.9),(0,4.1,.9),.1,.42)
    g=grp((0,3.1,.9));box(5.3,.16,3.0,black,(0,.1,1.75),parent=g,bev=.02);panel(5.2,2.92,slide(s_open,1.5),(0,0,1.75),(math.pi/2,0,0),g)
    for s in(-1,1):
        for z in(.0,.72):speaker(grp((s*3.5,.55,.9+z),(0,0,s*-.12)),.7,.6,.7)
        speaker(grp((s*3.5,.55,2.34),(0,0,s*-.12)),.5,.45,.9);wd=grp((s*1.45,.55,.9),(0,0,0));box(.62,.42,.3,black,(0,0,.15),(-.35,0,0),parent=wd,bev=.02)
    st=grp((1.1,1.2,.9));cyl(.17,.03,black,(0,0,.015),parent=st,bev=.008,seg=48);cyl(.014,1.35,chrome,(0,0,.7),parent=st);handheld(grp((0,.05,1.4),(math.radians(-58),0,0),.34,st))
    shoot((-3.6,-10.6,1.75),(.1,1.6,2.75),32,12,f=9)
@cover('stages-truss-drape')
def _():
    # A stage partway through being built: decks on legs with one skirted end, a lighting truss on two towers, and drape behind
    ballroom(B=6.2,F0=-13,H=6.4);drape(13,4.6,mat('bd',hexc('1f56b8'),.9,spec=.1),(0,4.6,0),.12,.44)
    for x in(-6.5,-3.25,0,3.25,6.5):box(.5,.5,.03,metal,(x,4.5,.015),bev=.006)
    rod((-6.6,4.6,4.62),(6.6,4.6,4.62),.025,metal);top=wood('dk','c79a68','b58756');al=mat('al',(.62,.65,.69),.35,.9)
    for i in range(3):
        for j in range(2):
            x=-2.46+i*2.46;y=1.2+j*1.24;box(2.42,1.2,.03,top,(x,y,.775),bev=.004)
            for q in(-1,1):box(2.44,.04,.13,al,(x,y+q*.6,.705),bev=.006);box(.04,1.2,.13,al,(x+q*1.2,y,.705),bev=.006)
            for a in(-1,1):
                for b in(-1,1):rod((x+a*1.12,y+b*.52,0),(x+a*1.12,y+b*.52,.7),.026,al);cyl(.05,.02,black,(x+a*1.12,y+b*.52,.01))
    sk=drape(2.5,.74,mat('sk',hexc('0b2c6e'),.9),(-2.46,.5,0),.02,.16)
    for z in(1.3,1.78):rod((-3.68,3.1,z),(3.68,3.1,z),.022,al)
    for i in range(7):rod((-3.68+i*1.2267,3.1,.75),(-3.68+i*1.2267,3.1,1.78),.022,al)
    for k,(z,y) in enumerate(((.6,-.02),(.4,-.3),(.2,-.58))):
        box(1.1,.3,.04,top,(2.46,.42+y,z),bev=.006);box(1.1,.04,.012,white,(2.46,.29+y,z+.022),bev=.002)
    for q in(-1,1):rod((2.46+q*.57,.56,.6),(2.46+q*.57,-.32,.02),.03,al);rod((2.46+q*.6,-.3,.1),(2.46+q*.6,-.3,1.05),.02,al);rod((2.46+q*.6,.55,.6),(2.46+q*.6,.55,1.7),.02,al);rod((2.46+q*.6,-.3,1.05),(2.46+q*.6,.55,1.7),.02,al)
    for s in(-1,1):
        truss((s*4.5,1.7,.06),(s*4.5,1.7,4.1),.3,.4);box(1.0,1.0,.05,metal,(s*4.5,1.7,.03),bev=.01)
        for q in(-1,1):b=grp((s*4.5+q*.34,1.5,.05),(0,0,q*.2));ball(.2,mat('sand',hexc('33435a'),.9),(0,0,.09),(1.0,1.5,.5),b)
    truss((-4.8,1.7,4.25),(4.8,1.7,4.25),.3,.4)
    for x in(-2.7,-.9,.9,2.7):p=(x,1.6,3.72);parcan(aim(p,(x*.6,2.0,.8)),WARM,6);[rod((x+q*.19,1.6,3.72),(x+q*.12,1.68,4.1),.013,satin) for q in(-1,1)]
    key((0,-5,3.6),(0,1.4,1),150,3);shoot((-3.0,-7.2,2.1),(.15,1.5,1.95),31,8.6,f=8)
@cover('video-call-room')
def _():
    # A meeting room: the camera under the screen, one microphone on the table, and one laptop
    place('meeting',4.2);W=tex('vc',1600,900,lambda im,d,F:(d.rectangle((0,0,1600,900),fill=(15,27,54)),[(d.rounded_rectangle((x,70,x+710,690),34,fill=c),d.ellipse((x+235,190,x+475,430),fill=(241,247,255)),d.text((x+355,310),t,font=F(118),fill=c,anchor='mm'),d.text((x+355,560),n,font=F(74),fill='white',anchor='mm')) for x,c,t,n in((60,(11,90,232),'A','At home'),(830,(8,67,179),'B','Office 2'))],[d.ellipse((520+k*150,740,630+k*150,850),fill=c) for k,c in enumerate(((60,210,150),(60,210,150),(63,157,255),(255,90,80)))]),1.05)
    g=grp((0,4.02,0));box(3.3,.07,1.88,black,(0,.0,2.05),parent=g,bev=.02);panel(3.2,1.8,W,(0,-.045,2.05),(math.pi/2,0,0),g)
    box(.95,.13,.12,black,(0,-.05,.98),parent=g,bev=.04);cyl(.042,.03,satin,(0,-.12,.98),(math.pi/2,0,0),parent=g,seg=48);cyl(.026,.01,mat('ln',(.02,.05,.12),.05),(0,-.139,.98),(math.pi/2,0,0),parent=g,seg=48);ball(.01,emis(hexc('4fe39a'),8),(.12,-.115,.98),parent=g)
    tw=wood('mt','d8b083','c99d6c',k=4.2,rough=.4)
    def f(bm):
        P=[(1.28*(abs(math.cos(a))**.55)*(1 if math.cos(a)>0 else -1),2.05*(abs(math.sin(a))**.55)*(1 if math.sin(a)>0 else -1)) for a in[i*math.pi/48 for i in range(96)]];lo=[bm.verts.new((x,y,-.025)) for x,y in P];hi=[bm.verts.new((x,y,.025)) for x,y in P];bm.faces.new(hi);bm.faces.new(lo[::-1])
        for i in range(96):j=(i+1)%96;bm.faces.new((lo[i],lo[j],hi[j],hi[i]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    t=mesh('table',f,tw,.008,False);t.location=(0,1.0,.74)
    for y in(.0,2.0):box(.9,.12,.7,mat('tl',hexc('33435a'),.6),(0,y,.36),bev=.02)
    seatf.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*hexc('2f6fc0'),1);cm=chair()
    for s in(-1,1):
        for y in(.0,.95,1.9):o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(s*1.55,y,0);o.rotation_euler=(0,0,s*math.pi/2+random.uniform(-.1,.1))
    m=grp((0,1.0,.765));cyl(.15,.035,black,(0,0,.018),r2=.12,parent=m,bev=.012,seg=64);cyl(.09,.008,meshmat(),(0,0,.038),parent=m,seg=64);torus(.108,.006,emis(hexc('4fe39a'),6),(0,0,.037),parent=m)
    laptop(grp((-.38,-.32,.765),(0,0,.12),.36),slide(s_agenda,1.1));tube([(-.18,-.2,.775),(.0,.1,.772),(-.05,.5,.772),(0,.86,.775)],.008,black)
    c=grp((.5,-.2,.765));cyl(.042,.09,white,(0,0,.045),parent=c,bev=.006,seg=48);torus(.026,.006,white,(.052,0,.048),(math.pi/2,0,0),c)
    nb=grp((.42,.45,.765),(0,0,-.2));box(.2,.28,.02,mat('nb',hexc('0b5ae8'),.6),(0,0,.01),parent=nb,bev=.005)
    plant(grp((2.35,3.5,0)),1.25);shoot((-.42,-2.75,1.92),(.02,2.2,1.22),29,3.6,f=5)
@cover('crew-schedule')
def _():
    # The ballroom half way through setup: the stage is ready, one side of the chairs is out, the rest are in stacks, and the day is posted on a board
    ballroom();stage(s_title,lect=None,seats=False);cm=chair()
    def put(x,y,z=0,r=0):o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(x,y,z);o.rotation_euler=(0,0,r)
    for r in range(7):
        for s in(-1,1):
            for i in range(8):
                if s<0 or r<2 or(r==2 and i<3):put(s*(.85+i*.56),-1.9-r*.98+random.uniform(-.015,.015),0,random.uniform(-.03,.03))
    for i,(x,y) in enumerate(((1.35,-5.9),(2.05,-5.95),(2.75,-5.88),(3.45,-5.93))):
        for k in range((8,7,8,5)[i]):put(x,y-k*.012,k*.115,random.uniform(-.012,.012))
    for s in(-1,1):g=grp((s*5.6,-.1,0),(0,0,s*-.25));pole(g,1.9);speaker(grp((0,0,1.9),parent=g),.42,.38,.72)
    g=grp((5.4,-4.0,0),(0,0,.12));rcase(g,1.2,.75,.8);rcase(grp((.05,0,.93),(0,0,-.06),parent=g),1.0,.65,.5,'7ccaff',False);rcase(grp((6.0,-5.6,0),(0,0,-.2)),1.1,.7,1.0)
    def f(im,d,F):
        d.rectangle((0,0,900,900),fill='white');d.rectangle((0,0,900,200),fill=BL);d.text((64,48),'Show Day',font=F(100),fill='white')
        for i,(t,x) in enumerate((('8:00','Truck'),('10:30','Stage'),('3:00','Rehearsal'),('5:00','Doors'))):
            y=236+i*156
            if i==1:d.rounded_rectangle((28,y-4,872,y+138),18,fill=SKY)
            d.text((64,y+28),t,font=F(76),fill=BL);d.text((350,y+28),x,font=F(76,500),fill=NAVY)
    g=grp((-1.45,-9.35,0),(0,0,.24));t=grp((0,0,1.6),(-.13,0,0),parent=g);box(.95,.03,.95,mat('brd',hexc('0f1b36'),.5),(0,.02,0),parent=t,bev=.008);panel(.9,.9,tex('sday',900,900,f,1.05),(0,0,0),(math.pi/2,0,0),t);box(1.0,.09,.03,satin,(0,-.01,-.49),parent=t,bev=.006)
    for s in(-1,1):rod((s*.1,.12,2.15),(s*.46,-.08,0),.016,satin,g)
    rod((0,.14,2.1),(0,.75,0),.016,satin,g)
    key((-1.6,-12.4,3.4),(-1,-10,1.4),60,1.8);shoot((.35,-12.9,2.75),(.35,-3,1.3),31,f=8,focus=4.5)
@cover('support-presenters')
def _():
    # A speaker ready room: laptops on a table to check slides, one larger screen, chairs, water, and a sign by the wall
    ballroom(W=11,B=3.4,F0=-7.5,H=4.2,dim=.42);seatf.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*hexc('2f6fc0'),1);cm=chair()
    for x in(-1.25,1.25):
        t=grp((x,.6,0));table(t,2.3,.8,.75)
        for k,sl in((-.55,s_title if x<0 else s_agenda),(.55,s_chart if x<0 else s_open)):
            laptop(grp((k,.05,.775),(0,0,random.uniform(-.06,.06)),.42,t),slide(sl,1.15))
            o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(x+k,-.42,0);o.rotation_euler=(0,0,random.uniform(-.12,.12))
        for k in(-.05,.08):cyl(.032,.11,mat('gl',(.75,.88,.95),.12),(k,.16,.83),parent=t,r2=.036,bev=.004,seg=40)
    def nx(im,d,F):
        d.rectangle((0,0,1600,900),fill=PALE);d.rectangle((0,0,1600,200),fill=BL);d.text((90,48),'Speakers Today',font=F(96),fill='white')
        for i,(t,x,r) in enumerate((('9:00','Keynote','Slides checked'),('10:15','Panel','Slides checked'),('11:30','Awards','Arrives 10:30'))):y=270+i*200;d.text((90,y),t,font=F(92),fill=BL);d.text((420,y),x,font=F(92),fill=NAVY);d.text((900,y+12),r,font=F(72,500),fill=MUT)
    screen(grp((0,2.7,0)),2.6,1.46,tex('nx',1600,900,nx,1.2),True,1.95)
    def sg(im,d,F):
        d.rectangle((0,0,700,1000),fill=BL)
        for i,w in enumerate(('Speaker','Ready','Room')):d.text((70,150+i*170),w,font=F(136),fill='white')
        d.text((70,790),'Check your slides',font=F(62,500),fill=SKY)
    g=grp((-3.35,.9,0),(0,0,.3));box(.76,.03,1.06,white,(0,.02,1.45),parent=g,bev=.008);panel(.7,1.0,tex('srr',700,1000,sg,1.0),(0,0,1.45),(math.pi/2,0,0),g);rod((0,.06,0),(0,.06,1.5),.018,satin,g);cyl(.2,.025,satin,(0,.06,.012),parent=g)
    plant(grp((3.6,2.3,0)),1.4);key((-1.5,-3.6,3.2),(0,.4,.9),70,2);shoot((-.75,-4.7,2.05),(-.25,1.0,1.12),29,f=7,focus=5)
def hall():
    # An exhibit hall: a wide, tall room with the show carpet
    ballroom(W=26,B=7,F0=-14,H=8,dim=.9)
def booth(x,y,c,name,w=3.6,d=3.0,scr=None,wall='f3f7fd'):
    # A back wall, two low side walls, and a carpet
    m=mat('bwl'+wall,hexc(wall),.85);box(w,d,.03,mat('bcp'+c,hexc(c),.95),(x,y-d/2,.015),bev=.01);box(w,.1,2.5,m,(x,y,1.25),bev=.02);box(w,.12,.34,mat('bhd'+c,hexc(c),.6),(x,y-.02,2.36),bev=.01)
    for s in(-1,1):box(.06,d*.55,1.0,m,(x+s*(w/2-.03),y-d*.275,.5),bev=.012)
    text(name,.2,mat('btx',(1,1,1),.5,emit=(1,1,1),es=.35),(x,y-.09,2.36),(math.pi/2,0,0),.002)
    if scr:screen(grp((x,y-.12,0)),1.7,.956,scr,False,1.5)
def bcount(x,y,r=0):
    c=grp((x,y,0),(0,0,r));box(1.1,.5,.94,mat('bct',hexc('0a1a40'),.5),(0,0,.47),parent=c,bev=.02);box(1.2,.6,.05,wood('bctw'),(0,0,.965),parent=c,bev=.012);return c
@cover('tech-table')
def _():
    # The control desk at the back of the room, looking at the stage: sound on the left, graphics in the middle, video on the right
    ballroom();stage(s_title);seats(5,8,-2.2)
    g=grp((0,-8.9,0));table(g,3.7,1.0,.76)
    deskgear(grp((-1.12,-.02,.785),(0,0,.1),.92,g),w=1.05)
    def f(im,d,F):d.rectangle((0,0,1030,620),fill=(8,67,179));d.text((70,190),'Next Up',font=F(64),fill=(124,202,255));d.text((68,276),'Opening Video',font=F(104),fill='white')
    laptop(grp((-.08,.04,.79),(0,0,.02),.78,g),tex('ttl2',1030,620,f,1.15))
    s=grp((1.06,-.2,.79),(0,0,-.12),.82,g);box(1.0,.5,.1,satin,(0,0,.05),parent=s,bev=.025)
    for r,y in enumerate((.11,-.11)):
        for k in range(6):
            on=(r,k) in((0,1),(1,2));mm=emis(hexc('ff5a50' if r==0 else '4fe39a'),1.7) if on else mat('key3',(.72,.77,.84),.45);box(.12,.14,.04,mm,(-.38+k*.152,y,.115),parent=s,bev=.012)
    def v(im,d,F):
        d.rectangle((0,0,1280,720),fill=(8,14,32))
        for i,(n,c) in enumerate((('Camera 1',(11,90,232)),('Slides',(20,96,190)),('Camera 2',(33,120,220)),('Video',(86,169,232)))):x,y=14+i%2*632,14+i//2*352;d.rectangle((x,y,x+620,y+340),fill=c);d.text((x+310,y+170),n,font=F(82),fill='white',anchor='mm')
    screen(grp((1.12,.24,.78),(0,0,-.12),1,g),.86,.484,tex('mv2',1280,720,v,1.15),True,.36)
    key((-1,-11,2.9),(0,-8.8,1),70,1.8);shoot((.05,-11.75,2.3),(.0,-7.2,1.2),33,f=5,focus=3.0)
@cover('booth-sound')
def _():
    # Two booths side by side. The left one has small speakers at the aisle, turned to point back into the booth, and rings on the carpet show where the sound goes.
    hall()
    def a(im,d,F):d.rectangle((0,0,1280,720),fill=(8,67,179));d.text((90,220),'Live Demo',font=F(170),fill='white');d.text((96,430),'Every hour',font=F(92),fill=(124,202,255))
    def b(im,d,F):d.rectangle((0,0,1280,720),fill=(241,247,255));d.text((640,360),'Welcome',font=F(180),fill=BL,anchor='mm')
    booth(-1.95,2.6,'0b5ae8','Your Booth',3.7,3.2,tex('bsa',1280,720,a,1.1));booth(1.95,2.6,'4a5a75','Next Door',3.7,3.2,tex('bsb',1280,720,b,.95))
    for x in(-6.2,6.2):booth(x,2.6,'2f6fc0','',3.7,3.2,None,'dde8f5')
    bcount(-1.95,1.2);bcount(2.3,1.0,-.15)
    rg=emis(hexc('7ccaff'),2.2)
    for x,t in((-3.35,-.62),(-.55,.62)):
        g=grp((x,-.3,.03),(0,0,math.pi+t));pole(g,1.75);speaker(grp((0,0,1.75),(.2,0,0),1,g),.34,.3,.56)
        for k in(.55,.95,1.35):
            q=torus(k,.022,rg,(x,-.3,.05),(0,0,0),None,(math.pi/2+t-.55,math.pi/2+t+.55))
    plant(grp((4.05,-.2,.0)),1.0,4)
    key((-2,-4.5,4),(-1.9,1,1),120,2.4);shoot((-.5,-6.1,2.7),(-.5,1.1,1.0),35,f=8,focus=6.5)
@cover('show-floor-stage')
def _():
    # A small stage in an exhibit hall: a low platform, a big screen, short wide rows, booths on both sides, and a table of headsets at the back
    hall()
    for x in(-6.6,6.6):booth(x,3.4,'4a5a75','',3.8,3.0,None,'dde8f5')
    box(6.4,2.4,.3,riser,(0,2.3,.15),bev=.02);box(6.44,.03,.04,emis(hexc('3f9dff'),5),(0,1.09,.27),bev=0);box(6.8,.12,3.6,mat('sbk',hexc('0b5ae8'),.8),(0,3.6,1.8),bev=.02)
    def f(im,d,F):d.rectangle((0,0,1600,900),fill=(10,26,64));d.text((110,240),'Next Talk',font=F(180),fill='white');d.text((116,480),'2:00',font=F(150),fill=(255,190,80));d.text((116,690),'Headsets: Channel 1',font=F(92),fill=(124,202,255))
    screen(grp((.75,3.45,.3)),3.3,1.86,tex('sf2',1600,900,f,1.15),False,1.85);lectern(grp((-2.2,2.1,.3)))
    cm=chair()
    for r in range(3):
        for i in range(10):
            x=(i-4.5)*.58+(.3 if i>4 else -.3);y=-.2-r*1.02;o=bpy.data.objects.new('c',cm);col.objects.link(o);o.location=(x,y,0);o.rotation_euler=(0,0,random.uniform(-.03,.03))
    g=grp((-.1,-4.15,0));table(g,2.5,.75,.76)
    for i,x in enumerate((-.88,-.4,.08)):headset_flat(grp((x,-.04+.04*(i%2),.785),(0,0,(.12,-.1,.08)[i]),.5,g),False)
    def h(im,d,F):d.rectangle((0,0,900,620),fill='white');d.rectangle((0,0,900,150),fill=BL);d.text((450,300),'Take a Headset',font=F(104),fill=NAVY,anchor='mm');d.text((450,460),'Bring it back after',font=F(74,500),fill=MUT,anchor='mm')
    q=grp((.78,.02,.93),(-.2,0,-.1),1,g);box(.46,.012,.32,white,(0,.008,0),parent=q,bev=.003);panel(.45,.31,tex('hds',900,620,h,1.0),(0,0,0),(math.pi/2,0,0),q)
    key((-1,-5.8,3.4),(0,-3.5,.9),70,1.8);key((-1,-3.5,4.5),(0,0,.8),110,2.6);shoot((-.25,-6.75,2.0),(.02,.6,1.18),31,f=6,focus=3.4)
S[A['name']]()
