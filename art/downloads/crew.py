"""Builds the cue sheet, the strike checklist, and the booth planner into public/. Run: python3 art/downloads/crew.py"""
import os
here=os.path.dirname(os.path.abspath(__file__))
exec(open(here+'/sheets_pdf.py').read().split('# ---- Conference checklist')[0])
def head(x,y,t,w=532):d.head(x,y,t);d.c.setStrokeColor(L);d.c.line(x,y-6,x+w,y-6);return y-15
# ---- Cue sheet and rehearsal plan
d=Doc('av-cue-sheet.pdf','Cue Sheet and Rehearsal Plan','For the person calling the show');d.band('Cue Sheet','For the person calling the show. Type in it, or print it and use a pencil. Cues move.')
y=d.y-32;d.label('Show','Show',40,y,190);d.label('Caller','Caller',240,y,190);d.label('Draft','Date or draft',440,y,132)
y=d.table(40,y-16,[52,70,150,104,156],['Cue','Standby at','The words that set it off','Who goes','What happens'],25,'Cue',21)
d.tip(40,y-10,532,'Say it in this order: “Lights 12, go.” The word go is always last. If several cues share one moment, give them one standby.')
d.next();d.band('Rehearsal Plan','Run the changes and skip the speeches. Start with the moments everyone will see.')
y=d.y-32;d.label('Stage','Stage ready at',40,y,190);d.label('Doors','Doors open at',240,y,190);d.label('Minutes','Minutes we have',440,y,132)
y-=30;d.head(40,y,'What to Run, Most Important First');y=d.table(40,y-8,[230,62,140,100],['The moment','Minutes','Who has to be there','Run it again?'],12,'Moment',27)
a=d.checks(40,head(40,y-24,'Before You Start',256),256,['Everyone who needs a headset has one, and it works','The final slides and videos are loaded','Someone is standing in for each speaker','Everyone knows that anyone can call “hold”'],'Before')
b=d.checks(316,head(316,y-24,'When You Finish',256),256,['Every change is written on the cue sheet','Speakers know where to stand and which way to leave','The crew knows when to be back','The stage is reset for the opening'],'After')
d.tip(40,min(a,b)-8,532,'After a hold, say exactly where to start again, such as “from the end of the video.”');d.next();d.save()
# ---- Strike checklist
d=Doc('av-strike-checklist.pdf','Strike Checklist','A one-page plan for taking the show down');d.band('Strike Checklist','Everyone’s tired, so let the list remember. Go in this order.')
y=d.y-32;d.label('Show','Show',40,y,190);d.label('Lead','Crew lead',240,y,190);d.label('Empty','Room empty by',440,y,132)
T=[('Before anyone touches a cable',['The client has said the show is over','Guests have left the area','Recordings are saved and copied to a second drive','Everyone knows who’s leading and where the empty cases are']),
('Small things first',['Microphones are back from every speaker','Clickers, adapters, and headsets are counted','Rented and borrowed items are set apart','The client’s laptops and signs are handed back']),
('Then the big things',['Lights and projectors have cooled down','Power is off before it’s unplugged','Every cable is coiled and tied','The people trained for it lower anything overhead'])]
U=[('Into the cases',['Each item goes back in the case it came from','Broken gear has a note that says what’s wrong','Every lid is latched, and labels face out']),
('Onto the truck',['The dock is clear, and the time is confirmed','What’s needed first next time goes in last','Someone checks each case off the list','Everything is strapped so it can’t slide']),
('One last look',['Under the stage and behind the curtain','Tape is up from the floor','Doors, walls, and floor are how you found them, with photos','The venue contact knows you’re done'])]
top=y-30;low=[]
for x,Z in((40,T),(316,U)):
    q=top
    for h,it in Z:d.head(x,q,h);d.c.setStrokeColor(L);d.c.line(x,q-6,x+256,q-6);q=d.checks(x,q-15,256,it,h)-15
    low.append(q)
y=min(low)-12;d.head(40,y,'Missing or Broken');y=d.table(40,y-8,[190,212,130],['Item','What happened','Who’s on it'],7,'Item',21)
d.tip(40,y-12,532,'Hanging equipment is for trained people only. Keep everyone else out from under it.');d.next();d.save()
# ---- Booth AV planner
d=Doc('av-booth-planner.pdf','Trade Show Booth AV Planner','A two-page plan for a booth with screens or sound');d.band('Trade Show Booth AV Planner','Fill it in with the show’s own exhibitor manual beside you. Its rules come first.')
y=d.y-32;d.label('Show','Show',40,y,190);d.label('Booth','Booth number and size',240,y,190);d.label('Date','Date',440,y,132)
y-=30;d.head(40,y,'What’s Going In');y=d.table(40,y-8,[196,116,110,110],['Equipment','How many','Needs power?','Internet cable?'],11,'Gear',27)
y=d.checks(40,head(40,y-24,'Find These in the Exhibitor Manual'),532,['How loud can the booth be, and where do they measure it?','Which way do speakers have to face?','How tall can the booth be, at the back and at the sides?','Can we hang anything? Who’s allowed to do it?','When does power switch off at night?','What’s our move-in time, and does it depend on where our booth is?'],'Manual',notes=170)
d.tip(40,y-6,532,'Order power, internet, and rigging early. Many shows charge more after a deadline.')
d.next();d.band('Booth Plan','A sketch, the orders, and the list for opening day.')
y=d.y-30;d.head(40,y,'Draw the Booth');d.text(572,y,'Mark the aisles, the power, and which way the speakers face',8.5,False,G,True)
d.c.setStrokeColor(L);d.c.setLineWidth(.6)
for i in range(39):d.c.line(40+i*14,y-10,40+i*14,y-10-14*14)
for i in range(15):d.c.line(40,y-10-i*14,572,y-10-i*14)
y=y-10-196-26;d.head(40,y,'Orders');y=d.table(40,y-8,[150,130,120,132],['What','Who we order from','Order by','Confirmed?'],6,'Order',22,('Power','Internet','Screens and stands','Labor or rigging','Shipping to the show'))
a=d.checks(40,head(40,y-24,'Opening Day',256),256,['Videos loop without sound, with captions','We stood in the aisle and listened','Both neighbors said the sound is fine','Cables are covered where people walk','A spare laptop has the same files'],'Open')
b=d.checks(316,head(316,y-24,'Every Night',256),256,['Laptops and small screens are locked away','The computers are set to wake up again','Anything that needs power overnight is on a 24-hour outlet'],'Night')
d.next();d.save()
