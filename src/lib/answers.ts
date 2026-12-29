// Short answers shown on each topic page. Links point to the guide that explains more.
export const answers:Record<string,[string,string][]>={
concerts:[
['Who Does What at a Concert?','The production manager runs the technical side, the stage manager runs the stage, and each engineer looks after one mix. <a href="/guides/concert-crew/">Meet the whole crew</a>.'],
['What Is an Artist Rider?','It’s a list of what an artist needs to play the show, from microphones to parking. <a href="/guides/artist-riders/">See how to read one</a>.'],
['Why Do Concert Speakers Hang in a Curve?','The top points at the back rows, and the bottom curves in toward the front, so everyone hears close to the same thing. <a href="/guides/concert-speakers/">Aim one yourself</a>.'],
['What Does an In-Ear Monitor Do?','It plays a performer their own mix through an earpiece, so they can hear themselves on a loud stage. <a href="/guides/stage-monitors/">Compare it with a floor speaker</a>.'],
['How Long Does a Festival Changeover Take?','Often about 15 minutes, and less on a small stage. Most of the work happens before the last band finishes. <a href="/guides/festival-changeovers/">See how crews do it</a>.'],
['What Is Busking in Lighting?','Running the lights live, by ear, instead of from a fixed list. <a href="/guides/concert-lighting/">See how operators prepare</a>.'],
['Do You Need a License for Lasers or Flames?','Usually, yes. In the United States, a company needs FDA approval for powerful show lasers, and flames and fireworks normally take a permit and a licensed operator. <a href="/guides/stage-effects/">See who approves what</a>.']],
'event-planning':[
['How Do You Plan a Hybrid Event?','Plan the return path first. The room must hear the remote guest, and the guest must hear every microphone in the room. <a href="/guides/hybrid-events/">See who hears whom</a>.'],
['What Should You Ask About Event Wi-Fi?','Ask how many devices the room can handle, how much of the connection is yours alone, and where the wired connections are. <a href="/guides/event-wifi/">Take the seven questions with you</a>.'],
['How Many Lights Does a Small Stage Need?','Six is a comfortable start: two in front of each half of the stage, and one behind each half. With only two, put both in front. <a href="/guides/small-stage-lighting/">See where each one goes</a>.'],
['How Much Power Does Event AV Need?','Add up the watts on every label and ask the venue which outlets share a circuit. <a href="/guides/event-power/">Try the circuit check</a>, then let a qualified person confirm the plan.'],
['When Should You Start Planning AV?','Start as soon as you have a draft agenda and a venue in mind. The agenda tells a provider how many rooms run at once, who speaks, and what has to appear on screen. <a href="/guides/conference-av/">Our conference guide</a> works through one event room by room.'],
['Why Do Two AV Quotes Differ So Much?','They often describe different jobs. One may include setup labor, overtime, and spare equipment that the other leaves out. Match the scope line by line before you compare totals. <a href="/guides/compare-av-quotes/">See how to compare two quotes</a>.'],
['Do You Have to Use the Venue’s AV Team?','It depends on your venue contract. Some venues allow outside providers but charge fees or keep certain work, such as rigging and power, for their own crew. Ask before you sign. <a href="/guides/in-house-av/">Compare in-house and outside AV</a>.'],
['What Should You Check on a Venue Visit?','Look at sightlines, ceiling height, power, loading access, and the time you’re allowed in the room. <a href="/guides/venue-walkthrough/">Take the walkthrough checklist with you</a>.']],
audio:[
['Which Microphone Should a Speaker Use?','A handheld gives strong, steady sound when it stays close to the mouth. A lavalier leaves both hands free but picks up more of the room. A headset stays in place when the speaker turns. <a href="/guides/microphone-choice/">Compare the three</a>.'],
['How Close Should You Hold a Microphone?','Two to six inches suits most handheld microphones. Point it at your mouth and keep your hand off the metal grille. <a href="/guides/how-to-use-a-microphone/">See how to use each kind</a>.'],
['What Causes Microphone Feedback?','A microphone picks up its own sound from a loudspeaker, and the loop builds into a squeal. Moving the microphone closer to the mouth and farther from the speaker usually helps first. <a href="/guides/feedback/">Work through the likely causes</a>.'],
['How Many Speakers Does a Room Need?','Count seats, not watts. Each speaker covers an angle, and people outside it hear less detail. Wide or deep rooms often need more than one position. <a href="/guides/pa-system/">Check a layout in 3D</a>.'],
['How Do You Mix Sound for a Speech?','Set the gain once, then use the fader. Keep only the person who is talking open, and mute the rest. <a href="/guides/how-to-mix-sound/">Follow the simple plan</a>.'],
['What Do You Check in a Sound Check?','First that each microphone reaches the right channel, then the levels, then how it all sounds from the back row. <a href="/guides/sound-check/">See the order</a>.'],
['Why Does a Wireless Microphone Cut Out?','Usually something blocks the path to the receiver, another signal is on the channel, or the battery is low. <a href="/guides/wireless-microphones/">Find out which one it is</a>.'],
['How Do You Connect a Laptop to a Mixer?','A stereo DI box or a USB audio interface is the usual route. A DI box converts the headphone output to a balanced signal that suits a long cable run. <a href="/guides/di-box/">Find out when you need a DI box</a>.']],
video:[
['What Upload Speed Does a Live Stream Need?','Aim for a tested upload speed of at least twice what the stream uses. <a href="/guides/live-streaming/">Check your numbers</a> before you pay for the venue’s internet.'],
['What Does a Video Switcher Do?','It takes in cameras and computers and sends one picture to the screen. <a href="/guides/video-switchers/">Try running one yourself</a>.'],
['Should You Use an LED Wall or a Projector?','LED walls stay bright in a room with the lights up. A projector needs a darker room and a clear path to the screen. <a href="/guides/led-vs-projection/">Compare both for your event</a>.'],
['How Big Should the Screen Be?','Work back from the last row. The farther people sit, the taller the image must be for them to read it, and the ceiling sets the limit. <a href="/guides/projection-screen-size/">See how big you can go</a>.'],
['How Far Should a Projector Be from the Screen?','Multiply the width of the picture by the projector’s throw ratio. A 10-foot picture at 1.5 needs 15 feet. <a href="/guides/projector-setup/">Line one up yourself</a>.'],
['What Pixel Pitch Do You Need?','Pixel pitch is the distance between the centers of neighboring pixels. The closer your front row sits, the smaller the pitch should be. <a href="/guides/led-pixel-pitch/">See how pitch and resolution relate</a>.'],
['Why Do Slides Show Black Bars?','The slides and the screen have different shapes. A 4:3 deck on a 16:9 screen leaves empty space on both sides unless you redesign it. <a href="/guides/slide-size/">Fix slide size before the event</a>.']],
fundamentals:[
['What Does AV Mean?','AV stands for audiovisual. At an event it covers the sound, screens, lighting, and cameras, and often the crew who run them. <a href="/guides/what-is-av/">Start with a simple presentation</a>.'],
['How Do You Connect a Laptop to a TV or Projector?','Use an HDMI cable, with an adapter if the laptop has only USB-C sockets. Then choose the right input on the screen. <a href="/guides/connect-laptop-to-projector/">Follow the steps for Windows and Mac</a>.'],
['What Is Signal Flow?','It’s the path a signal takes from its source to the audience, such as microphone, mixer, amplifier, and loudspeaker. If something fails, you follow the path and test each step. <a href="/guides/signal-flow/">Draw your own diagram</a>.'],
['When Do You Need SDI Instead of HDMI?','HDMI suits short runs between a laptop and a nearby display. SDI uses a locking connector and handles longer cable runs, so crews often use it for cameras. <a href="/guides/hdmi-vs-sdi/">Compare the two</a>.'],
['What Do All the AV Terms Mean?','Crews use a lot of shorthand on site. <a href="/guides/av-glossary/">The glossary explains common terms in plain language</a>.']],
lighting:[
['How Do You Light a Speaker?','Start with two front lights, each about 45 degrees up and to the side, then add light from behind to separate the speaker from the background. Check every spot where someone will stand. <a href="/guides/stage-lighting/">Plan a speaker or panel</a>.'],
['Why Do Faces Look Orange or Blue on Camera?','The camera’s white balance doesn’t match the light on stage. Set it under the light you’ll use for the event, and avoid mixing warm and cool light on faces. <a href="/guides/color-temperature/">See the effect of a mismatch</a>.'],
['What Does DMX Do?','DMX512 carries control levels from a lighting console to the fixtures. One DMX universe has 512 channels, and each fixture uses a block of them. <a href="/guides/dmx-lighting/">Learn how addressing works</a>.'],
['How Many Uplights Does a Room Need?','It depends on wall length, ceiling height, beam angle, and how much color you want. Measure the walls and test one light before you order a full set. <a href="/guides/uplighting/">Plan the spacing</a>.']],
production:[
['What Does a Show Caller Say?','“Standby,” then the cue, then “go.” The word “go” always comes last. <a href="/guides/show-calling/">Practice calling a cue</a>.'],
['How Do You Coil a Cable?','Make one loop over and the next loop under, and keep taking turns. The twists cancel out, so the cable lies flat. <a href="/guides/first-day-on-a-crew/#learn-to-coil-a-cable">See the four steps</a>.'],
['What Happens at Load-In?','The crew unloads the trucks, hangs what goes overhead, builds the stage, and runs the cables last. <a href="/guides/load-in-and-load-out/">Follow the whole day</a>.'],
['What Does an AV Technician Do?','Technicians set up equipment, test it, run it during the event, and pack it out. On larger events, separate people look after audio, video, and lighting. <a href="/guides/av-technician/">Follow a technician through the day</a>.'],
['What Goes in a Run of Show?','List each cue in order with its time, what happens, and who is responsible. Everyone on the crew should work from the same version. <a href="/guides/run-of-show/">Build one for your event</a>.'],
['What Is a Stage Plot?','It’s a simple overhead drawing of what goes on stage and where, along with the microphones, power, and monitors each person needs. <a href="/guides/stage-plot/">See how to draw one</a>.'],
['How Many Technicians Do Breakout Rooms Need?','Count the rooms that start or change over at the same moment, then see how far apart they are. One person can’t fix two rooms at once. <a href="/guides/breakout-rooms/">Work out the staffing</a>.']]
}
