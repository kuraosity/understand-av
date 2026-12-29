"""Builds the fillable PDF downloads into public/. Run: python3 art/downloads/sheets_pdf.py"""
import os
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor as H
from reportlab.pdfbase.pdfmetrics import stringWidth
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public')
S,D,B,F,P,K,G,L,E=map(H,('#0b5ae8','#0843b3','#7ccaff','#f1f7ff','#c2e0ff','#0f1b36','#4a5a75','#dae5f3','#7488a6'))
W=H('#ffffff');N,X='Helvetica','Helvetica-Bold'
class Doc:
    def __init__(s,file,title,sub,size=(612,792)):
        s.c=canvas.Canvas(os.path.join(OUT,file),pagesize=size,invariant=1);s.c.setTitle(title);s.c.setAuthor('Understand AV');s.c.setSubject(sub);s.c.setCreator('understandav.com')
        s.w,s.h=size;s.m=40;s.n=0;s.names=set();s.file=file
    def band(s,title,sub):
        c=s.c;s.n+=1;c.setFillColor(S);c.rect(0,s.h-86,s.w,86,0,1);c.setFillColor(W);c.setFont(X,23);c.drawString(s.m,s.h-46,title);c.setFont(N,10.5);c.drawString(s.m,s.h-66,sub);s.y=s.h-86
        c.setFillColor(G);c.setFont(N,7.5);c.drawString(s.m,22,'understandav.com   ·   For education only');c.drawRightString(s.w-s.m,22,'Page %d'%s.n)
    def text(s,x,y,t,size=9.5,bold=False,color=K,right=False):
        s.c.setFillColor(color);s.c.setFont(X if bold else N,size);(s.c.drawRightString if right else s.c.drawString)(x,y,t)
    def wrap(s,t,w,size=9.5):
        out=[''];
        for q in t.split():
            if stringWidth((out[-1]+' '+q).strip(),N,size)>w:out.append(q)
            else:out[-1]=(out[-1]+' '+q).strip()
        return out
    def field(s,name,x,y,w,h=17,tip='',multi=False,size=9):
        assert name not in s.names,name;s.names.add(name)
        s.c.acroForm.textfield(name=name,tooltip=tip or name,x=x,y=y,width=w,height=h,fontName='Helvetica',fontSize=size,borderWidth=.6,borderColor=L,fillColor=F,textColor=S,borderStyle='solid',forceBorder=True,fieldFlags='multiline' if multi else '',maxlen=600)
    def box(s,name,x,y,tip,size=12):
        assert name not in s.names,name;s.names.add(name)
        s.c.acroForm.checkbox(name=name,tooltip=tip,x=x,y=y,size=size,buttonStyle='check',borderWidth=1,borderColor=E,fillColor=W,textColor=S,forceBorder=True)
    def label(s,name,t,x,y,w,lab=None):
        lab=lab or stringWidth(t,X,8.5)+7;s.text(x,y+5,t,8.5,True,G);s.field(name,x+lab,y,w-lab,tip=t)
    def head(s,x,y,t):s.text(x,y,t,11.5,True,S)
    def checks(s,x,y,w,items,pre,step=5,notes=0):
        for i,t in enumerate(items):
            rows=s.wrap(t,w-20-(notes+8 if notes else 0));s.box('%s %d'%(pre,i+1),x,y-9.5,t)
            for j,r in enumerate(rows):s.text(x+20,y-7-j*11.6,r)
            if notes:s.field('%s %d answer'%(pre,i+1),x+w-notes,y-12.5,notes,17,'Answer: '+t)
            y-=max(len(rows)*11.6,17 if notes else 12)+step
        return y
    def tip(s,x,y,w,t,h=None):
        rows=s.wrap(t,w-28);h=len(rows)*12+14;s.c.setFillColor(F);s.c.rect(x,y-h,w,h,0,1);s.c.setFillColor(S);s.c.rect(x,y-h,4,h,0,1)
        for j,r in enumerate(rows):s.text(x+16,y-17-j*12,r)
        return y-h
    def table(s,x,y,widths,heads,n,pre,rh=19,first=()):
        c=s.c;c.setFillColor(D);c.rect(x,y-20,sum(widths),20,0,1);a=x
        for w,t in zip(widths,heads):s.text(a+6,y-13.5,t,8.5,True,W);a+=w
        y-=20
        for i in range(n):
            a=x
            for j,(w,t) in enumerate(zip(widths,heads)):
                if not j and i<len(first):
                    c.setStrokeColor(L);c.setLineWidth(.6);c.rect(a,y-rh,w,rh,1,0);s.text(a+6,y-rh/2-3,first[i],8.5,True)
                else:s.field('%s %s %d'%(pre,t,i+1),a,y-rh,w,rh,'%s, row %d'%(t,i+1),size=8.5)
                a+=w
            y-=rh
        return y
    def next(s):s.c.showPage()
    def save(s):s.c.save();print(s.file)

# ---- Conference checklist
d=Doc('av-checklist.pdf','Conference AV Equipment Checklist','A one-page show-day check for conference rooms');d.band('Conference AV Equipment Checklist','One copy per room. Check each box after you test it. Type here or print it.')
y=d.y-32;d.label('Room','Room',40,y,190);d.label('Date','Date',240,y,130);d.label('Lead','Lead',380,y,192)
A=[('Room and access',['The layout, setup time, power, and network contact are confirmed','You walked to the last row and the side seats','Captions and hearing assistance are working','Every seat can see the screen, the speaker, and the interpreter']),
('Speech and sound',['Every speaking position has a mic','You tested how audience questions get heard','Speech and laptop sound are clear from the last row','Spare batteries are at the desk','Remote guests hear the room without hearing themselves']),
('Screens and stage',['The final deck and videos ran on the show computer','The backup computer is loaded and ready','Adapters, clicker, and presenter monitor work','Faces look right at the lectern and in the panel seats'])]
B2=[('Other spaces',['Lobby and overflow screens show today’s room names','Breakout rooms rehearsed starting at the same time','Everyone has the shared support number','Reception announcements are clear over the music','The awards walk-up was rehearsed']),
('Recording and stream',['You know which sessions are approved to record','One named person calls the stop','A short test file plays back with sound','The stream was checked on a separate device']),
('If something fails',['Backup files are on a second computer','Someone is named to decide when to switch','The host knows what to say during a fix','The sign-off person has checked the room'])]
top=y-30;low=[]
for x,G2 in((40,A),(316,B2)):
    q=top
    for h,it in G2:d.head(x,q,h);d.c.setStrokeColor(L);d.c.line(x,q-6,x+256,q-6);q=d.checks(x,q-15,256,it,h)-15
    low.append(q)
y=min(low)-12;d.head(40,y,'Still Open');y=d.table(40,y-8,[272,150,110],['Item','Who’s on it','Due'],7,'Open',19)
d.tip(40,y-12,532,'Doors stay closed until this list is done. If one box can’t be checked, tell the host what to expect and who is fixing it.');d.next();d.save()

# ---- Live stream checklist
d=Doc('av-live-stream-checklist.pdf','Live Stream Checklist','A one-page check before an event goes live online');d.band('Live Stream Checklist','Work down the page before you go live. Check each box after you test it. Type here or print it.')
y=d.y-32;d.label('Event','Event',40,y,190);d.label('Date','Date',240,y,130);d.label('Lead','Lead',380,y,192);y-=24
d.label('Platform','Streaming to',40,y,190);d.label('Stream bitrate','Bitrate',240,y,130);d.label('Tested upload speed','Tested upload speed',380,y,192)
A=[('Internet',['The stream has a wired connection that guests don’t share','You tested the upload speed in the room, not from the office','A second connection is ready, and you practiced switching to it']),
('Cameras',['One wide shot shows the whole stage','Close shots frame people from the chest up','Every camera has steady power, not only a battery','Faces look right with the show lights on']),
('Sound',['The stream has its own mix, apart from the room','Someone listened to the stream on headphones and on a phone','A room mic picks up applause and laughter','You have permission to stream any music'])]
B2=[('Remote guests',['Each guest tested from the same spot, on the same computer','They hear everyone except themselves','You have a phone number for each guest']),
('Captions and slides',['Captions are on, and someone checked them on a phone','Names and unusual words went to the captioner early','Small slide text is readable on a phone']),
('Recording and backup',['A separate recording is running, not only the stream','There’s enough storage for the whole event','A “We’ll be right back” picture is ready']),
('Going live',['A private test played back on a separate device','One named person starts and stops the stream','The link works for someone who isn’t signed in'])]
top=y-30;low=[]
for x,G2 in((40,A),(316,B2)):
    q=top
    for h,it in G2:d.head(x,q,h);d.c.setStrokeColor(L);d.c.line(x,q-6,x+256,q-6);q=d.checks(x,q-15,256,it,h)-15
    low.append(q)
y=min(low)-12;d.head(40,y,'If Something Fails');y=d.table(40,y-8,[150,232,150],['What fails','What we do first','Who does it'],5,'Fails',19,('The internet','A camera','The sound','A guest’s call','The platform'))
d.tip(40,y-12,532,'Don’t write your stream key on this page. Anyone who has it can broadcast to your channel.');d.next();d.save()

# ---- Venue walkthrough
d=Doc('av-venue-walkthrough.pdf','Venue Walkthrough Checklist','What to check and ask on an AV site visit');d.band('Venue Walkthrough Checklist','Walk three routes, write down the answers, and leave with a name next to every open question.')
y=d.y-32;d.label('Venue','Venue and room',40,y,300);d.label('Visit date','Visit date',350,y,222);y-=24;d.label('Venue contact','Venue contact',40,y,300);d.label('Phone','Phone',350,y,222)
y-=30
def route(y,h,why,items,pre,notes=190):
    d.head(40,y,h);d.text(40+stringWidth(h,X,11.5)+10,y,why,9,False,G);d.c.setStrokeColor(L);d.c.line(40,y-7,572,y-7);return d.checks(40,y-14,532,items,pre,6,notes)-13
y=route(y,'1. From the Truck to the Stage','Can everything get in, on time?',['Earliest time the crew can enter','Dock booking and check-in rules','Freight elevator: size, booking, who shares it','Smallest door on the way, width and height','Where empty cases wait during the show','Badges, parking, and insurance papers'],'Route 1')
y=route(y,'2. From the Stage to the Control Desk','Can the people running it see and hear?',['Stage width, depth, and height','Separate power circuits, and where they are','Who controls the room lights, and can they dim','Internet for the show: wired or not, and the price','Where the control desk can go','Safe path for cables, and who can lay them','Ceiling height, and what can hang from it'],'Route 2')
y=route(y,'3. Through the Seats','Can the last row follow along?',['Farthest seat from the screen','Columns, chandeliers, or low lights in the way','Windows, and whether they can be covered','Wheelchair seating, with a clear view','Noise from next door, the kitchen, or the air system'],'Route 3')
d.tip(40,y+6,532,'Bring a sample slide, the seating plan, and a tape measure. Ask before you take photos.')
d.next();d.band('Before You Leave the Venue','The visit isn’t finished until every open question has a name and a date.')
y=d.y-34;d.head(40,y,'Will the Room Be Ready in Time?');y-=10
y=d.table(40,y,[212,100,100,120],['Step','Minutes','Can start at','Done by'],5,'Time',21,['Truck to the room','Setup','Testing','Rehearsal','Doors open'])
y=d.tip(40,y-10,532,'Work backward from the rehearsal. If setup takes 35 minutes, moving cases takes 15, and rehearsal is at 8:00, the crew needs the elevator by 7:10. That leaves no time for a late truck, so ask for more.')
y-=28;d.head(40,y,'Open Questions');y=d.table(40,y-10,[262,150,120],['Question','Who will answer','By when'],6,'Question',21)
y-=28;d.head(40,y,'What Costs Extra');y=d.table(40,y-10,[212,110,210],['Service','Price','What’s included'],5,'Extra',21,['Power','Internet','Cleaning','Security','Overtime'])
y-=28;d.head(40,y,'Notes');d.field('Notes',40,44,532,y-54,'Notes',True);d.next();d.save()

# ---- Stage plot and input list
d=Doc('av-stage-plot.pdf','Stage Plot and Input List','A grid to draw your stage and a list for every sound source',(792,612));d.band('Stage Plot','Draw the stage from above. The audience is always at the bottom.')
y=d.y-30;d.label('Event','Event',40,y,250);d.label('Room','Room',300,y,190);d.label('Version','Version and date',500,y,252)
x0,y0,g=40,112,20;cols,rows=26,18;gw,gh=cols*g,rows*g
c=d.c;c.setFillColor(W);c.rect(x0,y0,gw,gh,0,1);c.setLineWidth(.5);c.setStrokeColor(L)
for i in range(cols+1):c.line(x0+i*g,y0,x0+i*g,y0+gh)
for i in range(rows+1):c.line(x0,y0+i*g,x0+gw,y0+i*g)
c.setStrokeColor(S);c.setLineWidth(2);c.roundRect(x0,y0,gw,gh,4,1,0);c.setDash(3,4);c.setLineWidth(.9);c.line(x0+gw/2,y0,x0+gw/2,y0+gh);c.setDash()
def pill(t,cx,cy):
    w=stringWidth(t,X,8)+16;c.setFillColor(F);c.setStrokeColor(P);c.setLineWidth(.6);c.roundRect(cx-w/2,cy-8,w,16,8,1,1);c.setFillColor(D);c.setFont(X,8);c.drawCentredString(cx,cy-2.8,t)
pill('Upstage (back)',x0+gw/2,y0+gh-14);pill('Downstage (front)',x0+gw/2,y0+14);pill('Stage right',x0+42,y0+gh/2);pill('Stage left',x0+gw-40,y0+gh/2)
c.setFillColor(S);c.roundRect(x0+110,y0-30,gw-220,20,10,0,1);c.setFillColor(W);c.setFont(X,9);c.drawCentredString(x0+gw/2,y0-23,'Audience');d.text(x0,54,'One square is',9,True,G);d.field('Scale',x0+66,48,60,17,'One square is how many feet or meters');d.text(x0+132,54,'Stage size',9,True,G);d.field('Stage size',x0+184,48,150,17,'Stage width, depth, and height')
kx=584;q=y0+gh-6;d.head(kx,q-4,'Symbols to Use');q-=26
def key(t,f):
    global q
    c.saveState();c.setStrokeColor(S);c.setFillColor(S);c.setLineWidth(1.5);f(kx+13,q+3);c.restoreState();d.text(kx+36,q,t);q-=23
def tri(a,b):
    p=c.beginPath();p.moveTo(a-8,b-6);p.lineTo(a+8,b-6);p.lineTo(a,b+8);p.close();c.drawPath(p,1,0)
key('Mic (add its label)',lambda a,b:c.circle(a,b,4.5,0,1));key('Lectern',lambda a,b:c.rect(a-7,b-5,14,10,1,0));key('Chair',lambda a,b:c.roundRect(a-6,b-6,12,12,4,1,0));key('Table',lambda a,b:c.rect(a-12,b-4,24,8,1,0));key('Stage monitor',tri)
key('Power needed',lambda a,b:(c.circle(a,b,7,1,0),c.line(a-2.5,b-3,a-2.5,b+3),c.line(a+2.5,b-3,a+2.5,b+3)));key('Screen',lambda a,b:(c.setLineWidth(4),c.line(a-12,b,a+12,b)));key('Stairs',lambda a,b:[c.line(a-8,b-6+k*4,a+8,b-6+k*4) for k in range(4)])
q-=6;d.head(kx,q,'Before You Send It');d.checks(kx,q-13,168,['Stage left and right are the performer’s, not yours','Every label is also on the input list','Stairs, exits, and power are marked','The version and date match the list'],'Plot check',6)
d.next();d.band('Input List','One row for every sound that reaches the mixer. Use the same labels as your drawing.')
lab=['L1','P1','P2','P3','P4','P5','Q1','V1'];ex=[('Lectern','Gooseneck mic','Built in'),('Guest 1','Lapel mic','None'),('Guest 2','Lapel mic','None'),('Guest 3','Lapel mic','None'),('Guest 4','Lapel mic','None'),('Moderator','Lapel mic','None'),('Audience questions','Wireless handheld','Floor stand in the aisle'),('Show laptop','Laptop audio','None')]
ws=[52,164,150,150,196];hs=['Label','Sound source','Mic or connection','Stand or location','Notes'];y=d.y-18;d.head(40,y,'Example: One Panel Session');y-=9;c.setFillColor(P);c.rect(40,y-16,712,16,0,1);a=40
for w,t in zip(ws,hs):d.text(a+6,y-11.5,t,8,True,D);a+=w
y-=16
for l,(p1,p2,p3) in zip(lab,ex):
    a=40;c.setStrokeColor(L);c.setLineWidth(.5);c.line(40,y-14,752,y-14)
    for w,t in zip(ws,(l,p1,p2,p3,'The one people forget' if l=='V1' else '')):d.text(a+6,y-10,t,8.5,not a-40,S if a==40 else K);a+=w
    y-=14
y-=22;d.head(40,y,'Your List');d.table(40,y-9,ws,hs,13,'Input',17.5);d.next();d.save()
