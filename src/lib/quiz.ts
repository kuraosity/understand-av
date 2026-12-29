// Questions for The AV Quiz. Each one comes from the guide it's filed under, and the topic is that guide's topic.
// Order: level (1 easy, 2 medium, 3 hard), question, right answer, two wrong answers, why, and an optional picture.
type Q=[1|2|3,string,string,string,string,string,string?]
export const quiz:Record<string,Q[]>={
 'how-to-use-a-microphone':[
  [1,'Where should you point a handheld mic?','At your mouth','At the ceiling','At the audience','Most handheld mics hear best straight into the top of the grille.','how-to-use-a-microphone'],
  [1,'What’s the best way to test a mic?','Talk the way you will on stage','Blow into it','Tap it a few times','The operator needs your voice to set the level. Taps and breath only make loud bumps.'],
  [2,'Every P you say makes a thump. What helps?','Move the mic back a little','Hold the metal part','Talk louder','Those thumps are puffs of air. A little distance, or a slight angle, lets them miss the mic.'],
  [2,'Why keep your hand off the metal grille?','It muffles your voice and invites feedback','It drains the battery','It mutes the mic','Covering the grille changes what the mic hears, so your voice sounds boxed in and the mic rings sooner.']],
 'microphone-choice':[
  [1,'Which microphone leaves both hands free and stays next to the mouth on every turn?','A headset','A handheld','A lectern mic','A headset moves with the head, so the voice stays even while the speaker turns.','microphone-choice'],
  [1,'What’s the fastest fix when a wireless mic goes silent on stage?','Hand over a tested spare handheld','Restart the mixer and wait a minute','Ask the speaker to stand closer','Keep one handheld switched on, tested, and within reach of the stage.'],
  [2,'A lavalier sounds scratchy whenever the speaker moves. What’s the likely cause?','A jacket rubbing the mic','The room speakers are too far away','The battery is too new','Clothing and necklaces are the usual suspects. Test the mic on the outfit the speaker will wear.'],
  [2,'Two rooms next door use wireless mics too. What must every wireless mic have?','Its own frequency','Its own speaker on stage','The same frequency as the others','Shared frequencies cause dropouts. Have the audio operator scan the room on site.']],
 feedback:[
  [1,'What causes the squeal called feedback?','A mic hears its own sound from a speaker','The mic cable is too short for the room','Two people talk at the same time','The sound goes around the loop again and again, and one note gets louder each time.','feedback'],
  [1,'A mic starts to ring. What do you do first?','Turn that mic down','Turn the main speakers up','Start adjusting the EQ','Break the loop first. You can find the cause once the room is quiet.'],
  [2,'Where should the main speakers be?','In front of the mic, pointed away from it','Behind the mic, pointed straight at it','Right beside the mic, facing the stage','When the mic sits behind the speakers, it hears much less of them.'],
  [2,'Which step comes last when you’re fighting feedback?','Adjusting EQ','Muting unused mics','Moving the mic closer to the mouth','A small EQ cut helps, but it can’t rescue a mic that’s standing in front of a speaker.']],
 'pa-system':[
  [1,'What does a subwoofer play?','Only the lowest notes','Only voices','Only the sound for the back row','Music and video need the low notes. Speech usually doesn’t.','pa-system'],
  [2,'What does a delay speaker do?','Helps the back of a long room hear clearly','Records the show a few seconds late','Adds an echo to the music as an effect','It sits partway down the room, so the front doesn’t have to be too loud.'],
  [3,'About how long does sound take to travel 60 feet?','53 milliseconds','5 seconds','Less than 1 millisecond','Sound covers close to one foot each millisecond, so far speakers are timed to match.'],
  [2,'Walk-in music plays, but the lectern mic is silent. What does that tell you?','The speakers are working','The speakers are broken','The power is off','One source gets through, so check the lectern channel before you touch the main level.'],
  [2,'What are front fills?','Small speakers for the first rows','Lights along the edge of the stage','Large speakers for the low notes','The main speakers often miss the first rows. Front fills cover them.'],
  [1,'A singer can’t hear themselves on stage. Which speaker helps?','A monitor','A subwoofer','A delay speaker','Monitors point at the people on stage. The others point at the audience.'],
  [2,'A voice sounds rough, even when it’s quiet. What do you turn down?','The gain','The master','The house music','Too much gain makes the sound rough as it enters the mixer. The master only makes the rough sound quieter.'],
  [3,'Why would a big hall use a line array?','More of the sound reaches the back rows','The sound travels through the air faster','It works well under a low ceiling','A line array sends sound in a wide, flat shape, so less of it hits the ceiling.']],
 'audio-mixers':[
  [1,'What can a digital mixer do that a simple analog mixer can’t?','Save a whole setup and recall it','Make a quiet microphone louder','Accept more than one microphone','Saved scenes help when sessions change all day.','audio-mixers'],
  [2,'A musician’s monitor should stay steady when the room is turned down. Which send do you use?','Pre-fader','Post-fader','No send at all','A pre-fader send takes its copy before the channel fader, so moving the fader doesn’t change it.'],
  [2,'Four panel mics, one audience mic, and a stereo laptop. How many input channels is that?','Seven','Five','Six','Stereo uses one channel for the left and one for the right.'],
  [1,'You’re done with a microphone for now. What’s the best thing to do on the mixer?','Mute its channel','Turn off the whole mixer','Unplug the speakers','An open mic nobody is using picks up noise and can start to ring.']],
 'di-box':[
  [1,'What is this blue box for?','Connecting an instrument to the sound system','Charging wireless mics between sessions','Sending one picture to two screens','A DI box turns an instrument’s signal into the balanced kind that can travel a long way.','di-box'],
  [2,'A laptop hums when its charger is plugged in. Which DI switch might stop it?','Ground lift','Pad','Power','Ground lift breaks the loop that causes many hums.'],
  [3,'Which source is the best match for an active DI?','A bass guitar with no battery','A keyboard with a strong output','A laptop playing a video','Quiet sources suit an active DI. Strong ones work well with a passive DI.'],
  [3,'An active DI is connected, but nothing comes out. What’s missing?','Phantom power','A longer cable','A second mixer','Most active DI boxes need 48 volts sent up the cable from the mixer.']],
 'led-pixel-pitch':[
  [1,'What does pixel pitch measure?','The space between pixels','The height of the wall','The brightness of the picture','It’s the distance from the center of one pixel to the center of the next, in millimeters.','led-pixel-pitch'],
  [2,'Which pitch gives the sharpest picture up close?','2.5 mm','4 mm','6 mm','A smaller number means more pixels in the same space.'],
  [3,'A wall has a 2.5 mm pitch. What’s a common minimum distance for the first row?','2.5 meters','25 centimeters','25 meters','A simple rule allows one meter for each millimeter of pitch.'],
  [3,'A wall is 4.8 m wide with a 2.5 mm pitch. How many pixels across?','1,920','480','4,800','4,800 mm divided by 2.5 is 1,920.']],
 'led-vs-projection':[
  [1,'Which one makes its own light?','An LED wall','A projection screen','Both of them do','A projector shines light onto a screen. An LED wall is made of tiny lights.','led-vs-projection'],
  [1,'Projector brightness is measured in what?','Lumens','Watts','Decibels','The larger the screen, the more those lumens spread out.'],
  [2,'Your event is in a bright lobby with daylight. Which display do you test first?','An LED wall','A projector','A printed poster','Daylight washes out a projected picture.'],
  [3,'What is a projector’s throw ratio?','Distance to the screen divided by picture width','Picture width divided by picture height','Brightness divided by the distance','Use it to check whether a projector and lens fit the room.'],
  [3,'A picture is 5 meters wide and the lens is 8.2 meters away. What’s the throw ratio?','1.64','0.61','13.2','8.2 divided by 5 is 1.64.']],
 'projection-screen-size':[
  [2,'The last row is 60 feet away. About how tall should the picture be for normal slides?','10 feet','3 feet','30 feet','Divide the distance by 6 for normal slides. Fine detail needs a larger picture.'],
  [3,'A widescreen picture is 16 feet wide. How tall is it?','9 feet','12 feet','16 feet','In 16:9, multiply the width by 9 and divide by 16.'],
  [2,'What’s the best test of a screen size?','Read the smallest text from the last row','Look at the whole room from the stage','Compare the price with a smaller one','If the last row can’t read it, simplify the slide or use a larger picture.'],
  [2,'Why can’t the bottom of the screen sit near the floor?','Heads in front block it','The picture gets blurry down there','The projector only aims up','People in the back look over everyone else, so keep the bottom edge above their heads.']],
 'slide-size':[
  [1,'Why does this slide have black bars at the sides?','It’s 4:3 on a 16:9 screen','The projector is too close to the screen','The HDMI cable is loose','The bars mean the whole slide is showing. That’s often better than cropping it.','slide-size'],
  [2,'What happens if you stretch a 4:3 slide to fill a widescreen?','Circles turn into ovals','The text gets sharper and easier to read','The sound falls behind the picture','Stretching distorts faces and diagrams.'],
  [2,'Which shape is widescreen?','16:9','4:3','1:1','Sixteen units wide for every nine units high.'],
  [1,'When is the best time to check the shape of a slide deck?','Before the speaker starts designing','When the doors open','After the first session','Changing the shape later can move everything on every slide.']],
 imag:[
  [1,'What is IMAG?','A live camera picture on big screens in the room','A slide format made for very wide screens','A way to record several cameras','It lets the back rows see faces and details.','imag'],
  [2,'What’s the best way to show a software menu to a big room?','Send the laptop picture straight to the screen','Point a camera at the laptop from the aisle','Print the menu and hand it out','A camera adds a step and makes small labels harder to read.'],
  [3,'On a 120 fps recording, the screen is six frames behind the stage. How late is it?','50 milliseconds','6 seconds','200 milliseconds','Six divided by 120 is 0.05 seconds.'],
  [2,'You’re sitting up front, and the big screen looks a little late. What are you noticing?','The camera picture takes time to travel','The speaker is talking too fast','The screen is too big for the room','Every box the picture passes through adds a little delay.']],
 'confidence-monitor':[
  [1,'Who is this screen for?','The speaker on stage','Guests in the last row','People watching online','A confidence monitor faces the speaker and can show slides, notes, or a timer.','confidence-monitor'],
  [2,'The audience can see the speaker’s private notes. What probably happened?','The laptop’s two outputs are swapped','The confidence monitor is too bright','The slide file is too large','Show a holding slide, then swap the displays in the presentation settings.'],
  [2,'Which timer is easiest for a speaker to act on?','Time left','Time used','Time of day','“Five minutes left” tells the speaker what to do next.'],
  [1,'Where does a confidence monitor usually go?','At the front edge of the stage, facing the speaker','On the back wall, behind the speaker','In the lobby, facing the guests','The speaker can glance down and still face the crowd.']],
 'live-streaming':[
  [1,'Which internet speed matters most when you’re sending a live stream?','Upload','Download','Neither','Your stream travels out of the building. Venues often advertise the download speed.'],
  [2,'Your stream and other traffic use 8 Mbps. What tested upload speed do many crews want?','At least 16 Mbps','Exactly 8 Mbps','4 Mbps','Twice the total leaves room for dips.'],
  [2,'What does an encoder do?','Turns the program video into a stream','Makes the room mix louder','Turns speech into captions','It squeezes the video into a steady flow of data for the platform.'],
  [3,'Twice as many people watch your stream. What happens to the upload speed you need?','It stays the same','It doubles','It gets cut in half','You send one stream. The platform makes the copies.'],
  [2,'How do you find out what viewers see?','Watch the public stream on another network','Look at the screen on the camera','Check that the encoder light is on','A phone off the venue network shows you the same thing viewers get.']],
 'video-switchers':[
  [1,'On a video switcher, what is “program”?','The picture the audience sees now','The picture coming up next','The printed schedule for the day','Preview holds the next picture. Program is what’s on the screen.','video-switchers'],
  [1,'Where do you check a picture before the audience sees it?','Preview','Program','The projector','Preview catches a mistake while nobody else can see it.'],
  [2,'You’re changing from one camera to another and aren’t sure which move to use. What’s safest?','A cut','A long fade','A blank screen','A long fade between cameras can look like a mistake.'],
  [2,'What does a multiview show?','Every source on one monitor','One source on every monitor','The audience from several angles','The operator can see all the choices at once.']],
 'stage-lighting':[
  [1,'Which light do you set first?','Front light','Back light','Side light','Front light shows the face, and that’s what the audience came to see.','stage-lighting'],
  [2,'What does back light do?','Separates the speaker from the background','Helps the back row see the screen','Makes the speaker’s notes easier to read','It puts a thin bright edge on the shoulders and hair.'],
  [2,'A light is too high. What do you see?','Shadows under the eyes','A shadow on the ceiling','A bright patch on the floor','If it’s too low, it shines in the speaker’s eyes.'],
  [2,'What’s a common starting angle for front light?','About 45 degrees up and to the side','Straight up from the front of the stage','Directly overhead, pointing down','Start there, then adjust for the ceiling, the screen, and the cameras.'],
  [1,'What’s a gobo?','A stencil that projects a pattern','A clamp that holds a light','A switch for the room lights','It sits inside the light, so the beam makes a shape or a logo.'],
  [2,'What does haze do on a stage?','Makes the light beams easy to see','Keeps the lights from overheating','Makes the screen look brighter','It’s a fine mist. Ask the venue about smoke detectors first.'],
  [2,'Stage light is landing on the screen. What’s that called?','Spill','Fill light','A wash','Spill makes slides look faded. Move the light or trim its beam.']],
 'dmx-lighting':[
  [1,'What does DMX do?','Controls lights','Carries microphone sound','Measures how bright a room is','A controller sends each light values for brightness, color, and movement.','dmx-lighting'],
  [2,'How many channels are in one DMX universe?','512','100','1,080','Every light uses some of them, so count before you add more.'],
  [2,'Light 1 starts at address 1 and uses 12 channels. Where does light 2 start?','13','12','2','Light 1 uses 1 through 12, so the next free address is 13.'],
  [3,'What goes in the last light on a DMX line?','A terminator','A Y cable','A second controller','It stops the signal from bouncing back and causing flicker.'],
  [3,'Lights flicker at random. What do you check first?','Cables and the terminator','Every light’s address','The brightness setting','Address mistakes usually make the wrong light respond. Random flicker points to the wiring.']],
 'color-temperature':[
  [1,'Which light looks warmer?','3200 K','5600 K','They look the same','Lower numbers look more orange. Higher numbers look more blue.','color-temperature'],
  [2,'A speaker looks fine in the room but orange on screen. What do you check?','The camera’s white balance','The microphone','The slide size','The camera has to be told what counts as white under the show lights.'],
  [3,'Two lights are set to the same kelvin number, but one looks slightly green. Is that possible?','Yes, the tint can differ','No, the same number always matches','Only when one is much brighter','Kelvin describes warm to cool. It doesn’t cover green or magenta tint.'],
  [1,'You want two stage lights to look the same. What should match?','Their kelvin number','Their cable length','Their height from the floor','Kelvin tells you how warm or cool a light is. Match the number first, then check by eye.']],
 uplighting:[
  [1,'What are these lights doing?','Coloring the wall from the floor','Lighting the speaker’s face from below','Marking the way to the exits','Uplights point up a wall or drape to add color to a room.','uplighting'],
  [2,'Which surface shows colored uplighting best?','A white wall','A black curtain','A window','Dark fabric soaks up most of the light.'],
  [2,'There’s a dark gap between two uplights. What’s the simplest thing to try?','Move them closer together','Turn both of them down','Switch them to a second color','Moving both farther from the wall also makes each pool of light wider.'],
  [1,'Where does an uplight sit?','On the floor, near the wall','On the ceiling, near the stage','On each guest table','It shines up from below, which is how it got the name.']],
 'event-power':[
  [1,'What happens when a circuit carries too much?','The breaker switches off','The lights slowly get brighter','The power moves to another circuit','Everything on that circuit goes dark or silent at once.','event-power'],
  [2,'Which of these uses the most power?','A coffee urn','A laptop','A wireless mic receiver','Anything that makes heat can fill most of a circuit.'],
  [3,'A projector uses 600 watts at 120 volts. How many amps is that?','5','20','72','Watts divided by volts gives amps.'],
  [3,'For gear that runs for hours, how much of a 20-amp, 120-volt circuit do US planners commonly use?','1,920 watts','2,400 watts','600 watts','That’s 80 percent of the 2,400-watt maximum.'],
  [2,'A breaker trips during the show. What’s the right move?','Unplug something and call the venue','Keep resetting it until it holds','Plug in a longer power strip','A power strip adds outlets, not power.']],
 captions:[
  [1,'Who types CART captions?','A trained captioner','Speech recognition software','The speaker’s assistant','Send names and technical words early so the captioner can prepare.','captions'],
  [2,'An audience member asks a question without a mic. What do the captions show?','Nothing, or very little','The full question','The question, a few seconds late','Captions and listening systems both depend on the microphone.'],
  [3,'Which listening system stays inside the room, which helps with private meetings?','Infrared','FM radio','Induction loop','It travels as invisible light, so walls stop it. Sunlight can interfere.'],
  [2,'Where should you leave space on slides if captions will be shown?','At the bottom','At the top left','Down the middle','That’s where captions usually go.']],
 'hybrid-events':[
  [2,'A remote guest hears their own voice come back late. What fixes it?','A mix-minus','A louder room mix','A faster download speed','Send the guest everything except their own voice.'],
  [1,'Who should watch the chat during a hybrid event?','A person with no other job','The audio operator, between cues','The moderator on stage','Online guests can’t catch the moderator’s eye, so give them a person in the room.','hybrid-events'],
  [2,'What should every remote speaker wear?','Headphones or earbuds','A second microphone','A lavalier from the venue','Laptop speakers can feed the room’s sound back into their mic.'],
  [1,'What makes an event hybrid?','Some guests are in the room and some join online','It has two sponsors','It runs both day and night','Both groups should be able to see, hear, and ask questions.']],
 'conference-av':[
  [2,'Four panelists sit on stage and guests will ask questions. What’s the least number of mics to plan if nobody shares?','Five','Four','Two','Four on stage and one for the audience.'],
  [1,'What should you start with when you plan AV?','The agenda','Last year’s equipment list','The size of the screen','Who is speaking and what people must see and hear decides the equipment.','conference-av'],
  [2,'A laptop is on stage until 10:15. Another room needs it at 10:10. What’s the fix?','Bring a second laptop','Ask someone to walk faster','Start the second room without it','Nobody can move it before it’s free. Check the plan for anything needed in two places.'],
  [2,'Which part of a conference schedule should you look at first?','The shortest gap with the most to do','The longest session','The first coffee break','The sessions are the easy part. The changes between them are where things slip.']],
 'conference-av-equipment-checklist':[
  [1,'When should you check off an item on an equipment list?','When someone has seen or heard it work','When the truck driver says it was loaded','When it has been ordered and paid for','A mic can be in the room and still be missing from the recording.'],
  [2,'What do you do in the last 30 minutes before doors?','Stop changing things and test the opening','Install updates on the show laptop','Move the chairs and screens one last time','Turn off notifications and updates too.'],
  [1,'You’re packing a small kit for a meeting room. Which of these saves the most sessions?','A spare HDMI adapter','A second lectern','An extra banner','The small parts go missing first. Leave one in every room.'],
  [2,'The room hears a microphone clearly. What should you still check?','The recording can hear it too','The microphone’s color','The size of the mixer','A mic can reach the speakers and never reach the recording.']],
 'av-rfp':[
  [2,'Which line helps a bidder most?','“Six people may speak at once. Two will walk around.”','“Good sound for a room of about 250 guests.”','“Standard microphones for our speakers.”','Say what must happen, and let each company suggest how.'],
  [1,'What does RFP stand for?','Request for proposal','Room floor plan','Ready for production','It gives every company the same event to price.'],
  [2,'You want useful answers from every company. What should you tell them?','What must happen in each room','The brand of every speaker','Only the date and the city','Describe the moment, and let each company suggest how to do it.'],
  [2,'Who should get your answer when one company asks a question?','Every company','Only the one who asked','Nobody, until you decide','If everyone has the same facts, their plans are easier to compare.']],
 'event-av-cost':[
  [2,'What is a minimum call?','The shortest shift you can be billed for','The fewest people allowed on a crew','The earliest time a crew can start','A two-hour job can still cost a full minimum.'],
  [2,'Two events have 250 guests each. Which usually costs more to run?','Three rooms at the same time','One ballroom','They always cost the same','Each room needs its own sound, picture, and help.','breakout-rooms'],
  [3,'Four crew cost $75 an hour each. What does one extra hour cost?','$300','$75','$750','Four people times $75. Check whether overtime applies too.'],
  [1,'Why does setup time show up in the price of an event?','The crew works those hours too','The equipment wears out faster','The venue is larger in the morning','The show may last an hour, but the crew is there long before and after.']],
 'compare-av-quotes':[
  [2,'Quote A has a lower total than Quote B. What might explain it?','They include different work','Quote B is out of date','Quote A was sent first','A missing operator or rehearsal can turn the low total into the high one.'],
  [2,'A quote says “one technician.” What’s the most useful question?','Which hours and rooms?','Which company?','How many years of experience?','One person can’t start two rooms at the same time.'],
  [1,'One quote says nothing about recording. What should you do?','Ask that company the same question you asked the other','Assume it’s included','Cross recording off your list','“Not mentioned” isn’t a yes or a no.'],
  [2,'What’s a change order?','A written change to something already approved','A list of who speaks when','A plan for moving the chairs','It keeps everyone clear about what changed and who agreed to it.']],
 'in-house-av':[
  [3,'A venue contract lists rigging as “exclusive.” What does that mean?','Only the house team may do it','You get a discount for ordering early','Any licensed crew may do it','Ask for these terms before you sign the room contract.'],
  [2,'What is a liaison fee for?','A house technician who watches the outside crew','The first hour of parking for the truck','A deposit in case something breaks','Ask how many hours a day it covers.'],
  [1,'What is an in-house AV team?','A crew based at the venue','A crew that works from home','A crew that only does weddings','They know the building. An outside company comes in for your event.'],
  [2,'Two teams will share one event. What does each room need?','One person in charge','Two of everything','A separate entrance','When something breaks, nobody should have to guess who to call.']],
 'venue-walkthrough':[
  [2,'The room opens at 8:00. Delivery takes 15 minutes, setup 35, and testing 20. When are you ready?','9:10','8:35','9:00','That adds up to 70 minutes, one step after another.'],
  [1,'What should you bring to a venue walkthrough?','The seating plan and a sample slide','A spare projector and its cables','The final invoice for the room','Bring the latest agenda too, and photograph the view from the seats.','venue-walkthrough'],
  [1,'Which seat tells you the most when you visit a room?','The worst one, in the far corner','The best one, in the front row','The one nearest the door','If you can see and hear from there, everyone else can too.'],
  [2,'The venue says, “Yes, the lights dim.” What’s your next move?','Ask to see it','Write down “yes”','Order more lights','It might mean every light at once, or a switch that nobody has the key to.']],
 'show-calling':[
  [1,'Who uses this headset?','The crew during a show','The audience during a film','Remote guests on a call','One person gives the timing, and everyone else listens for it.','show-calling'],
  [1,'Which word makes the change happen?','Go','Standby','Ready','That’s why nobody says it on headset for any other reason.'],
  [2,'Which call is in the right order?','“Lights 12, go”','“Go lights 12”','“Lights go 12”','“Go” always comes last, right when the action should happen.'],
  [2,'You hear “Standby sound 7.” What do you answer?','“Sound standing by”','“Go”','Nothing','The caller needs to know you’re ready. Then stay quiet.'],
  [2,'You didn’t catch a call on headset. What do you say?','“Say again”','Nothing, and guess','“Go”','A quick question costs less than a wrong cue.']],
 'run-of-show':[
  [1,'What is a run of show?','A timed list of everything that happens and who does it','A list of the equipment and where each piece is stored','A map of the room with the seats marked','It gives the whole crew one shared sequence.','run-of-show'],
  [2,'What’s the best trigger for starting a video?','The host’s last words','The time on the clock','The first applause','If the talk runs long, the cue still lands in the right place.'],
  [3,'A new item goes in after cue Q02. What do you call it?','Q02B','Q03, and renumber the rest','Q02 again','The other cue numbers stay the same, so nobody’s notes are wrong.'],
  [1,'You’re writing a cue. What should start it?','Something you can hear or see','A good feeling about the timing','Whoever is closest','A sentence or a handshake is hard to miss, and it still works if the show runs late.']],
 'stage-plot':[
  [1,'What does a stage plot show?','Where people and equipment go on stage','When each speaker goes on and comes off','Which seats have a clear view of the screen','Use the same labels on the drawing and the input list.'],
  [1,'Stage left is on whose left?','The performer facing the audience','The audience','The camera operator','From the seats, stage left is on your right.'],
  [2,'Which way is downstage?','Toward the audience','Toward the back wall','Under the stage','Upstage is the back.'],
  [3,'Stage left is the same side of the room as which one?','House right','House left','Upstage','House directions are from the audience’s view.']],
 'av-technician':[
  [2,'A video plays with no sound, but the mic works. What do you check first?','The playback channel on the mixer','The projector’s brightness setting','The microphone’s battery','If the channel shows no activity, look at the laptop’s sound output next.'],
  [2,'Which note helps the next technician most?','“Slide seven has audio. Slides on input 1.”','“Everything is fine, nothing to report.”','“The mixer was acting up earlier.”','Say what works, what’s open, and what happens next.'],
  [1,'It’s the end of a shift. What does a good technician leave behind?','A short note on what works and what doesn’t','An empty desk and no notes','Every light switched on','The next person can start without calling you.'],
  [1,'What’s the first thing to do when a guest reports a problem?','Ask what they see or hear','Restart everything','Tell them it’s fine','A good description often points straight to the cause.']],
 'breakout-rooms':[
  [2,'One technician finishes at 9:57. The next room is two minutes away and starts at 10:00. How much time is left to set up?','One minute','Three minutes','Five minutes','Any delay in the first room breaks the plan.'],
  [2,'Three rooms start at 10:00. Which one needs its own operator most?','The one with a live remote guest','The one with the most chairs','The one closest to the lobby','Match the crew to what could go wrong, not to the number of seats.'],
  [1,'A clicker stops working in a room with no technician. What should the host try first?','The arrow keys on the laptop','A different room','A new set of slides','The show goes on while help is on the way.'],
  [2,'What’s the simplest way to let one technician cover two rooms?','Start one of them 15 minutes later','Ask both speakers to talk louder','Prop the doors open','It gives them time to finish, walk, and set up again.']],
 'how-to-mix-sound':[
  [1,'Someone new steps up to a microphone. What do you set first?','The gain','The master fader','The reverb','Gain decides how strong the voice is when it enters the mixer. Everything after that depends on it.'],
  [1,'The host is a little quiet during the show. What do you move?','The host’s fader','The host’s gain','The master fader','The gain stays where you set it. The fader is for changes during the show.'],
  [2,'Someone bumps the table and the room hears a low thump. Which button helps?','High-pass filter','Phantom power','Solo','A high-pass filter, or low cut, removes the rumble and leaves the voice.'],
  [2,'Four guests are on stage and one is talking. What do you do with the other three microphones?','Lower or mute them','Turn them up to match','Leave them wide open','Every open microphone adds more of the room, so the voice sounds hollow.'],
  [2,'A video is about to play. What do you do with the stage microphones?','Mute them','Turn them up','Unplug them','Nobody’s whisper should end up in the soundtrack.']],
 'wireless-microphones':[
  [1,'A wireless mic cuts out at the same spot on stage every time. What’s the likely cause?','Something blocks the path to the receiver','The speaker is talking too fast','The slides are too large','Walk the path again, and move the receiver where it can see that spot.'],
  [1,'Where does the receiver belong?','Where it can see the stage','Inside a closed metal case','On the floor behind the LED wall','Metal, walls, and people all weaken the signal.'],
  [2,'You’re about to scan for a clear channel. What do you do with the mic you’re setting up?','Turn it off','Hold it next to the receiver','Turn it up','Otherwise the scan finds your own mic and thinks that channel is busy.'],
  [2,'Two wireless mics need to work at the same time. What does each one need?','Its own channel','The same channel','Its own speaker','Two mics on one channel disturb each other, even on opposite sides of the stage.'],
  [3,'In the US, which range did most wireless mics have to leave by July 13, 2020?','600 MHz','50 Hz','5 GHz','Check the label on older microphones before you use them.']],
 'first-day-on-a-crew':[
  [1,'What’s the usual way to coil a cable on a crew?','Over and under','Around your elbow','Folded in half','Each under loop cancels the twist from the over loop, so it lies flat.'],
  [1,'Your call time is 7:00. When should you arrive?','Ten to fifteen minutes before','At 7:00 exactly','As soon as the doors open','Call time is when work starts. Use the extra minutes to find the crew chief.'],
  [1,'Which shoes suit a load-in?','Sturdy closed shoes','Sandals','Socks','Cases are heavy, and they roll.'],
  [2,'Someone shouts “heads up.” What do you do?','Stop, look up, and move clear','Raise your hand','Keep walking faster','It means something is moving overhead or might fall.'],
  [2,'You finish a job early. What’s next?','Ask the person who gave it to you for another','Sit on a road case','Go home','The crew chief decides when you’re done.']],
 'load-in-and-load-out':[
  [1,'What usually goes up first at a build?','Whatever hangs from the ceiling','The chairs','The flowers','Nobody may work below something that’s being lifted, so it’s done while the floor is empty.'],
  [2,'When do the cables go down?','After the big pieces have stopped moving','Before the truck arrives','After the guests sit down','Otherwise a case rolls over them.'],
  [2,'What is a line check?','A quick test of every connection, one by one','A count of the people waiting outside','A look at whether the chairs are straight','It proves each microphone and screen works before the rehearsal starts.'],
  [2,'What should go into the truck last?','What you’ll need first next time','The heaviest case','Anything that’s broken','The last thing in is the first thing out.'],
  [1,'How do you plan the times for a show day?','Backward from when the doors open','Forward from when you wake up','By guessing and adding an hour','Take away the rehearsal, the testing, and the build. What’s left is when the truck arrives.']],
 'event-wifi':[
  [1,'Which of these should get its own cable?','The live stream','Guests’ phones','A smart watch','If the stream loses its connection, the show stops for everyone watching.'],
  [1,'A video plays from a website and keeps freezing. What would have prevented it?','Saving it on the laptop','A bigger screen','A louder speaker','A video on the laptop doesn’t need the internet.'],
  [2,'What do you count when you ask about Wi-Fi?','Devices','Chairs','Screens','Many guests bring two or three devices each.'],
  [2,'Which speed matters most for a live stream?','Upload','Download','Shutter speed','A stream sends video out, and that uses the upload.'],
  [2,'The Wi-Fi was great when the room was empty. What changes on show day?','Hundreds of devices share it','The walls get thicker','The cables get longer','Leave plenty to spare, because an empty room flatters every network.']],
 'presenting-on-stage':[
  [1,'What should you take off before you go on stage with a clip-on mic?','Your name badge','Your shoes','Your glasses','It knocks against the microphone and shines in photos.'],
  [2,'Why do crews ask speakers to skip tight stripes?','They can shimmer on camera','They make the voice quieter','They drain the battery','Fine patterns and camera pixels can clash. The effect is called moire.'],
  [1,'You press the clicker and nothing changes. What do you do?','Wait a moment before pressing again','Press it five times quickly','Leave the stage','There’s often a short delay, and extra presses skip slides.'],
  [1,'When is your microphone on?','Assume always, until someone takes it off','Only while you’re talking','Only when you look at it','That includes the hallway and the restroom.'],
  [2,'What does a confidence monitor show?','Slides, notes, or a clock, for the speaker only','The audience’s phones','The name of the next guest, for the audience','Ask the crew which one you’ll get, and read it from your spot.']],
 'types-of-stage-lights':[
  [1,'Which light can make a sharp, straight edge?','A theater spotlight','A Fresnel','An LED bar','Metal blades inside, called shutters, cut the beam into a shape.','types-of-stage-lights'],
  [1,'You want one smooth sheet of color on a wall. What do you use?','An LED bar','A follow spot','A theater spotlight','A row of small lights spreads the color evenly.'],
  [2,'What’s the easiest way to spot a Fresnel?','Rings on the lens','A very long tube','A person standing behind it','The ringed lens gives it a wide, soft edge.'],
  [2,'What does a gobo do?','Projects a pattern or a logo','Cools the lamp','Holds the light to the truss','It’s a small stencil that slides inside a spotlight.']],
 'how-to-focus-stage-lights':[
  [1,'You’re focusing a light. What do you do first?','Aim it at the person’s face','Push in the shutters','Make the edge sharp','Aim, size, edge, trim. Trimming before you aim means doing it twice.','how-to-focus-stage-lights'],
  [2,'You push in the top blade of a theater spotlight. What gets cut?','The bottom of the pool','The top of the pool','The left side','The picture flips inside the lenses, so the blades work backward.'],
  [1,'Two pools meet, and there’s a hard line between them. What helps?','Soften the edges','Add a third light','Turn both up','Soft edges blend. A sharp edge is for patterns and logos.'],
  [2,'What backs up the clamp on a hanging light?','A safety cable','Strong tape','The power cable','If the clamp ever slips, the steel cable holds the light.']],
 'connect-laptop-to-projector':[
  [1,'You want your notes on the laptop and only the slides on the big screen. What do you choose?','Extend','Duplicate','Second screen only','Extend gives each screen its own picture.','connect-laptop-to-projector'],
  [1,'The picture is on the TV, but the sound comes from the laptop. What do you change?','The laptop’s sound output','The HDMI cable','The slide size','Pick the TV in the laptop’s sound settings.'],
  [2,'Your laptop has only USB-C sockets, and the projector takes HDMI. What goes in between?','A USB-C to HDMI adapter','A longer HDMI cable','A USB drive','Bring your own. It’s the part a room is least likely to have.'],
  [2,'On Windows, which keys open the choice between Duplicate and Extend?','The Windows key and P','Control and C','The Windows key and L','P is easy to remember: think of projector.']],
 'projector-setup':[
  [2,'Your screen is 10 feet wide and the throw ratio is 1.5. How far back does the projector go?','15 feet','6 feet','25 feet','Multiply the width by the throw ratio.','projector-setup'],
  [1,'The picture is wider at the top than at the bottom. What should you try first?','Raise the projector so it doesn’t have to tilt','Turn the focus ring','Use a brighter slide','Move the projector before you use the keystone menu.'],
  [2,'Which adjustment moves the picture without losing quality?','Lens shift','Keystone correction','Making the slide smaller','The lens itself moves, so the picture isn’t squeezed.'],
  [1,'What do you do last?','Focus','Set the distance','Center the projector','Moving anything else would undo your focus.']],
 'sound-check':[
  [1,'What does a line check prove?','Each microphone reaches the right channel','The band is ready','The room is full','Prove it works first. Make it sound good after that.','sound-check'],
  [2,'Someone talks into the Host microphone, and the Guest meter moves. What happened?','Two cables traded places','The battery is dead','The gain is too low','The signal is fine. It’s just arriving on the wrong channel.'],
  [1,'What’s a good way to test a microphone?','Talk into it','Blow on it','Tap it on the table','A voice shows you what the audience will hear.'],
  [3,'Five bands are playing. Whose sound check comes last?','The band that plays first','The band that plays last','The loudest band','Their gear is then already on stage when the doors open.']],
 'cameras-for-live-events':[
  [1,'What does a wide shot show?','The whole stage','One face','The speaker from the waist up','Use it at the start, and whenever you’re lost.','cameras-for-live-events'],
  [1,'Someone is walking to the right. Where do you leave extra space?','On the right, in front of them','On the left, behind them','Above their head','That’s called lead room. Without it, they seem to run into the edge.'],
  [2,'Two people are talking on stage. Why keep every camera on the same side of them?','They seem to swap places if you cross over','The cables are shorter','The light is brighter there','Crews call the invisible line between them the line of action.'],
  [2,'The speaker looks like a shadow in front of a bright screen. What do you set by hand?','The exposure','The zoom','The microphone','Set it for the face. The automatic setting is fooled by the screen.'],
  [3,'You’re filming at 30 frames a second. What shutter speed is a good place to start?','1/60','1/30','1/1000','Double the frame rate keeps movement looking natural.']],
 'live-stream-sound':[
  [1,'The drums are loud in the room, but viewers hardly hear them. Why?','They’re turned down at the mixer','Drums can’t be streamed','The stream is late','The room hears them through the air. Viewers hear only what the mixer sends.','live-stream-sound'],
  [2,'What is an aux send good for?','Giving the stream its own mix','Making the room louder','Charging a phone','Each channel gets a second level that only the stream hears.'],
  [1,'Why point a microphone at the audience?','So viewers hear them laugh and clap','So the room gets louder','So you can record the doors','Without it, every joke seems to end in silence.'],
  [2,'Viewers hear words before the lips move. What do you do?','Delay the sound a little','Turn up the sound','Zoom in on the speaker','Pictures take longer to process, so the sound has to wait.'],
  [2,'Where should the audience microphones never go?','Into the room’s speakers','Into the stream','Into the recording','They would hear the speakers and squeal.']],
 'remote-speakers':[
  [1,'Your guest looks like a dark shape. What’s behind them?','A bright window','A bookshelf','A closed door','Ask them to turn around, so the light lands on their face.','remote-speakers'],
  [1,'What puts a laptop’s camera at eye level?','A stack of books','A bigger screen','Sitting farther away','Nobody looks their best from below.'],
  [1,'The room hears an echo when the guest talks. What should the guest put in?','Earbuds','New batteries','A second microphone','Then their microphone can’t hear their own speakers.'],
  [2,'When should you test with a guest?','Days before, from the same chair','One minute before they’re on','After the event','The same place, computer, and time of day show you what you’ll get.'],
  [2,'The guest’s video freezes, but you can still hear them. What’s the first step?','Ask them to turn off their camera','End the call','Restart the big screen','Sound needs far less internet than video. Show their photo.']],
 'record-an-event':[
  [1,'How many recordings should you make?','At least two','One good one','None, if you’re streaming','A card can fail, and the show happens only once.','record-an-event'],
  [2,'A recording runs at 10 Mbps. About how much space is one hour?','4.5 GB','450 GB','45 MB','Multiply Mbps by 0.45 to get gigabytes per hour.'],
  [1,'Where does good sound for a recording come from?','The audio mixer','The camera’s own microphone','A phone in the back row','The camera hears the room. The mixer hears the microphones.'],
  [3,'What does an iso recording give you?','Each camera saved by itself','A smaller file','A quieter room','If the operator picked the wrong shot, you can change it later.'],
  [1,'When is it safe to erase a card?','After both copies have been played','As soon as the show ends','When it’s full','A copy you haven’t opened is only a guess.']],
 'small-stage-lighting':[
  [1,'You have two lights for a small stage. Where do they go?','In front, one from each side','Both behind the speaker','On the floor, pointing up','Faces come first. Two from the front fill in each other’s shadows.','small-stage-lighting'],
  [1,'What does a light behind the performer do?','Separates them from the curtain','Lights their face','Keeps the screen dark','It draws a bright edge around their head and shoulders.'],
  [2,'The front light is too high. What happens to the face?','The eyes fall into shadow','It turns blue','The shadow disappears','Bring it down to about halfway between level and straight up.'],
  [3,'Dark bands roll through the live stream. What do you try first?','A different shutter speed on the camera','A brighter back wall','A longer microphone cable','The light and the camera are out of step.']],
 'follow-spot':[
  [1,'You’re told “stand by.” What should your follow spot be doing?','Pointing at the right place, with the light closed','Shining on the empty stage','Swinging around to find them','Aim and set the size early, so “go” only means open.','follow-spot'],
  [2,'What does the iris change?','The size of the circle','The color','How fast you can turn','Close it for a head shot. Open it for the whole body.'],
  [2,'The host enters stage left, and you’re facing the stage. Which side is that?','Your right','Your left','The middle','Left and right belong to the performer, not to you.'],
  [1,'You can’t fit all of them in the circle. What do you keep lit?','The face','The shoes','The floor in front','Whatever the size, the face stays in it.']],
 'no-signal':[
  [1,'The TV says No Signal on HDMI 2. The cable is in the HDMI 1 socket. What do you do?','Change the input to HDMI 1','Restart the laptop','Buy a longer cable','The TV was listening to the wrong socket.','no-signal'],
  [2,'The big screen shows wallpaper but not your slides. What’s going on?','The laptop is set to Extend','The cable is broken','The screen is switched off','Extend makes a second desktop. Choose Duplicate to show the same picture on both.'],
  [2,'A laptop works on a small monitor but not on the ballroom screen. What did you learn?','The laptop is fine','The laptop is broken','The slides are damaged','The fault is somewhere after the laptop, so look there next.'],
  [1,'A screen says No Signal. What does that tell you about the screen?','It’s switched on and waiting','It’s broken','It’s too far from the wall','The screen works. It just isn’t getting a picture yet.']],
 'av-cables':[
  [1,'Which plug has three pins and clicks into a microphone?','XLR','HDMI','RCA','The metal shell locks in place, so it’s hard to pull out by accident.'],
  [2,'Which cable runs from an amplifier to a passive speaker?','A speaker cable','A guitar cable','A microphone cable','An amplifier sends a lot of power, and thin cables can overheat.'],
  [2,'Which plug has two cut corners at the bottom?','HDMI','DisplayPort','USB-C','DisplayPort has only one cut corner.'],
  [3,'A three-pin cable came from the lighting case. Can you be sure it’s a microphone cable?','No, it could be DMX','Yes, three pins always means audio','Yes, if it fits','DMX uses its own type of cable. Read the print along the jacket.']],
 'hdmi-vs-sdi':[
  [1,'Which connector twists and locks?','SDI','HDMI','USB-C','An HDMI plug is held in by friction and can be pulled out by a foot.','hdmi-vs-sdi'],
  [2,'The switcher is 200 feet from the laptop. Which cable covers the distance?','SDI','HDMI','USB-C','Put a converter by the laptop and let SDI do the long run.'],
  [3,'A streaming movie goes black through a converter, but slides look fine. Why?','The movie is copy protected','The movie file is too long','The converter is too warm','Some movies and streams are locked and won’t pass through.'],
  [2,'A converter is labeled SDI to HDMI. Can it send your HDMI laptop to an SDI switcher?','No, it works the other way','Yes, converters work both ways','Yes, if you turn it around','Many converters work in one direction only. Read the label.']],
 'signal-flow':[
  [1,'What does a signal flow diagram show?','The path from each source to each destination','The order of cues from the first to the last','The route from the loading dock to the stage','Start with every place someone needs to see or hear something.','signal-flow'],
  [2,'The room hears a video, but the recording is silent. Where do you look?','The mixer’s feed to the recorder','The speakers in the room','The laptop’s video settings','The shared part of the path works. Check the branch that goes to the recorder.'],
  [2,'What’s the best place to start when a picture is missing?','The last point that still works','The most expensive piece of gear','The newest cable in the room','The problem is just after it.'],
  [1,'Which one is a source?','A microphone','A speaker','A big screen','A source is where the sound or picture starts. The others are where it ends up.']],
 'what-is-av':[
  [1,'What does AV stand for?','Audiovisual','All venues','Active video','It covers the systems that help people hear, see, and join in.','what-is-av'],
  [1,'Every AV system has a source, a control, and what else?','A destination','A sponsor','A stage','A speaker, a screen, and a stream are all destinations.'],
  [2,'Which report helps a technician most?','“The clip moves, but there’s no sound”','“The AV is broken again, please hurry”','“Something is wrong with the video”','Say what works and what doesn’t.'],
  [1,'What does an audio mixer do?','Sets how loud each sound is','Chooses the picture on the screen','Turns the stage lights on and off','Every microphone and laptop goes through it on the way to the speakers.'],
  [2,'Two laptops share one big screen. What picks which one the audience sees?','A video switcher','An audio mixer','A lighting desk','The operator can change the picture without unplugging anything.'],
  [1,'What does a show caller do?','Tells the crew when to go','Announces the speakers on stage','Phones the venue before the event','One voice gives every cue, so the crew moves together.']],
 'av-glossary':[
  [2,'On a quote, what does FOH usually mean?','The control position in the audience area','The lobby and the ticket desk','The first row of seats','It can also mean the mix sent to the audience, so ask which one.'],
  [1,'What does “strike” mean at the end of a show?','Take everything down','Turn everything up','Run it all again','Check when the last case must leave the building.'],
  [2,'You hear “house left.” Whose left is it?','The audience’s, facing the stage','The presenter’s, facing the audience','The camera operator’s','House left is the same side as stage right.'],
  [1,'What is a “hot mic”?','A microphone that’s on','A microphone that needs new batteries','A microphone too close to a light','Mute it before the person leaves the stage.'],
  [2,'Which connector is on most microphone cables?','XLR','HDMI','BNC','It’s round, has three pins, and locks in place.']]
}
