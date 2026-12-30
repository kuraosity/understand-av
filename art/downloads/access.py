"""Builds the event access checklist into public/. Run: python3 art/downloads/access.py"""
import os
here=os.path.dirname(os.path.abspath(__file__))
exec(open(here+'/sheets_pdf.py').read().split('# ---- Conference checklist')[0])
d=Doc('av-access-checklist.pdf','Event Access Checklist','A two-page guide to welcoming every guest');d.band('Event Access Checklist','For the planner, the venue, and the AV crew. Type in it or print it.')
def head(x,y,t,w=532):d.head(x,y,t);d.c.setStrokeColor(L);d.c.line(x,y-6,x+w,y-6);return y-15
y=d.y-32;d.label('Event','Event',40,y,190);d.label('Venue','Venue and room',240,y,190);d.label('Date','Date',440,y,132)
y-=30;y=d.checks(40,head(40,y,'Ask Early'),532,['The registration page says what’s already in place, such as captions and a step-free entrance','It asks what else would help, with a name, a phone number, and a date to ask by','Every speaker has been asked about the stage, the lectern, and the microphone','Someone answers each request, and writes down what was agreed'],'Ask')-14
a=d.checks(40,head(40,y,'Getting In and Around',256),256,['There’s a step-free way from the street to the seats, with signs','Doors, ramps, and paths are clear and wide enough. The venue has confirmed it','Cables run along walls or overhead, or under covers a wheelchair can cross','Wheelchair spaces are in more than one part of the room','Some front seats are saved for guests who need a closer view'],'Way')
b=d.checks(316,head(316,y,'The Stage',256),256,['There’s a ramp or lift if a speaker needs one. The stage company and venue have checked it','The steps and the ramp are lit, with clear edges','The lectern or table works for someone who’s sitting','The interpreter has a clear, well-lit spot near the speaker','The interpreter’s light stays on during videos'],'Stage')
y=min(a,b)-14
a=d.checks(40,head(40,y,'Captions and Sound',256),256,['Captions are on, and can be read from the back row','The captioner has the names, slides, and script','Listening receivers are charged, tested, and at the welcome desk','Every speaker and every question gets a microphone'],'Sound')
b=d.checks(316,head(316,y,'Slides, Video, and Light',256),256,['Text is big, with strong contrast','Speakers will say what’s on each slide','Videos have captions. Audio description is ready if it was planned','Flashing lights are out, or guests have been told in advance'],'Slides')
d.tip(40,min(a,b)-4,532,'This is general information, not legal advice. Rules depend on the place and the event. Check with the venue and a qualified professional.')
d.next();d.band('Access Plan','Who asked for what, and who’s taking care of it. Keep this page private.');y=d.y-26
y=d.table(40,y,[118,190,130,94],['Guest or speaker','What will help','Who’s arranging it','Ready?'],12,'Plan',27)
y=d.checks(40,head(40,y-24,'On the Day'),532,['Walk the step-free route again. Nothing is parked in the way','Sit in the saved seats. The stage, the captions, and the interpreter are all in view','Put on a receiver and listen to every microphone','The whole crew knows where the ramp, the receivers, and the quiet room are','One person is the contact for guests, and their name is on the sign'],'Day')-14
d.label('Contact','Contact for guests',40,y-14,256);d.label('Phone','Phone',316,y-14,256)
d.next();d.save()
