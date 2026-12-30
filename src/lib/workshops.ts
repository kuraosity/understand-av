// Each row provides a label, visitor task and suggested next workshop.
export const workshops:Record<string,[string,string,string]>={
 "audio-mixers": [
  "Mixer channels and routing",
  "Connect",
  "di-box"
 ],
 "av-glossary": [
  "Search AV terms",
  "Explore",
  "what-is-av"
 ],
 "av-rfp": [
  "Say what you mean",
  "Play",
  "compare-av-quotes"
 ],
 "av-technician": [
  "Crew handoff",
  "Plan",
  "slide-size"
 ],
 "breakout-rooms": [
  "Cover every room",
  "Play",
  "conference-av"
 ],
 "color-temperature": [
  "White balance",
  "Compare",
  "hdmi-vs-sdi"
 ],
 "compare-av-quotes": [
  "Read the small print",
  "Play",
  "event-av-cost"
 ],
 "conference-av-equipment-checklist": [
  "Ready, or not yet",
  "Play",
  "av-rfp"
 ],
 "conference-av": [
  "Count the mics",
  "Play",
  "venue-walkthrough"
 ],
 "confidence-monitor": [
  "Hide the notes",
  "Connect",
  "signal-flow"
 ],
 "di-box": [
  "DI box selection",
  "Practice",
  "audio-mixers"
 ],
 "dmx-lighting": [
  "DMX address calculator",
  "Calculate",
  "uplighting"
 ],
 "event-av-cost": [
  "AV budget calculator",
  "Calculate",
  "compare-av-quotes"
 ],
 "feedback": [
  "Audio feedback check",
  "Practice",
  "microphone-choice"
 ],
 "hdmi-vs-sdi": [
  "HDMI and SDI compatibility",
  "Check",
  "signal-flow"
 ],
 "imag": [
  "Camera delay",
  "Calculate",
  "confidence-monitor"
 ],
 "in-house-av": [
  "Venue responsibilities",
  "Plan",
  "av-rfp"
 ],
 "led-pixel-pitch": [
  "LED wall resolution",
  "Calculate",
  "slide-size"
 ],
 "led-vs-projection": [
  "Get out of the light",
  "Play",
  "projection-screen-size"
 ],
 "how-to-use-a-microphone": [
  "Microphone technique",
  "Practice",
  "microphone-choice"
 ],
 "microphone-choice": [
  "Microphone selection",
  "Practice",
  "audio-mixers"
 ],
 "pa-system": [
  "Cover every seat",
  "Calculate",
  "feedback"
 ],
 "projection-screen-size": [
  "How big can you go?",
  "Play",
  "led-vs-projection"
 ],
 "run-of-show": [
  "Rehearse a cue",
  "Practice",
  "breakout-rooms"
 ],
 "no-signal": [
  "Wake up the screen",
  "Play",
  "av-cables"
 ],
 "av-cables": [
  "Grab the right cable",
  "Play",
  "hdmi-vs-sdi"
 ],
 "signal-flow": [
  "Trace a signal",
  "Practice",
  "no-signal"
 ],
 "slide-size": [
  "Fit the slides",
  "Compare",
  "projection-screen-size"
 ],
 "stage-lighting": [
  "Light the host",
  "Calculate",
  "stage-plot"
 ],
 "stage-plot": [
  "Find stage left",
  "Plan",
  "stage-lighting"
 ],
 "uplighting": [
  "Paint the wall",
  "Calculate",
  "dmx-lighting"
 ],
 "venue-walkthrough": [
  "Walk the venue",
  "Play",
  "conference-av-equipment-checklist"
 ],
 "what-is-av": [
  "Follow a presentation",
  "Explore",
  "signal-flow"
 ],
 "live-streaming": ["Make it fit", "Play", "live-stream-sound"],
 "cameras-for-live-events": ["Frame the shot", "Play", "video-switchers"],
 "live-stream-sound": ["Send it home", "Play", "remote-speakers"],
 "remote-speakers": ["Fix the guest’s picture", "Play", "hybrid-events"],
 "record-an-event": ["Pack the backup", "Play", "live-streaming"],
 "wedding-sound": ["Sound for the big day", "Play", "feedback"],
 "video-call-room": ["Set up the call", "Play", "remote-speakers"],
 "outdoor-events": ["Beat the weather", "Play", "event-power"],
 "stages-truss-drape": ["Build the stage", "Play", "stage-plot"],
 "concert-crew": ["Who do you call?", "Play", "artist-riders"],
 "types-of-concerts": ["Size up the show", "Play", "concert-speakers"],
 "artist-riders": ["Check the rider", "Play", "stage-plot"],
 "concert-speakers": ["Aim the speakers", "Play", "pa-system"],
 "stage-monitors": ["Build the mix", "Play", "feedback"],
 "concert-lighting": ["Light the song", "Play", "lighting-cues"],
 "stage-effects": ["Go or hold?", "Play", "show-calling"],
 "festival-changeovers": ["Beat the changeover", "Play", "load-in-and-load-out"],
 "projection-mapping": ["Fit the picture", "Play", "projector-setup"],
 "media-servers": ["Blend the screens", "Play", "slide-size"],
 "teleprompters": ["Follow the speaker", "Play", "presenting-on-stage"],
 "live-interpretation": ["Send the right language", "Play", "captions"],
 "stages-in-the-round": ["Clear the view", "Play", "stages-truss-drape"],
 "big-show-power": ["Balance the legs", "Play", "event-power"],
 "wireless-frequency-plan": ["Find the clear channels", "Play", "wireless-microphones"],
 "rigging-plan": ["Check the plan", "Play", "stage-plot"],
 "av-networks": ["Fix the network", "Play", "signal-flow"],
 "av-troubleshooting": ["Find the bad part", "Play", "signal-flow"],
 "lighting-for-cameras": ["Please the room and the camera", "Play", "color-temperature"],
 "black-backdrop": ["Save the floating head", "Play", "lighting-for-cameras"],
 "camera-focus-and-exposure": ["Get the clear shot", "Play", "cameras-for-live-events"],
 "projecting-from-a-balcony": ["Clear the crowd", "Play", "projector-setup"],
 "air-walls": ["Clear the track", "Play", "venue-walkthrough"],
 "who-runs-the-show": ["Find the right person", "Play", "crew-headsets"],
 "crew-headsets": ["Pick the right channels", "Play", "show-calling"],
 "cue-to-cue": ["Spend twenty minutes well", "Play", "ways-to-call-a-show"],
 "ways-to-call-a-show": ["Find who has the timing", "Play", "lighting-cues"],
 "event-floor-plan": ["Find it on the plan", "Play", "room-layouts"],
 "room-layouts": ["Set the room", "Play", "support-presenters"],
 "support-presenters": ["Look after a speaker", "Play", "tech-table"],
 "crew-schedule": ["Build the schedule", "Play", "first-day-on-a-crew"],
 "tech-table": ["See who runs what", "Play", "crew-headsets"],
 "trade-show-av": ["Plan the booth", "Play", "booth-sound"],
 "booth-sound": ["Keep the neighbors happy", "Play", "booth-power"],
 "booth-power": ["Choose what it needs", "Play", "trade-show-move-in"],
 "trade-show-move-in": ["Build the booth in order", "Play", "show-floor-stage"],
 "show-floor-stage": ["Speakers or headphones?", "Play", "digital-signs"],
 "digital-signs": ["Fix the sign", "Play", "trade-show-av"],
 "panel-microphones": ["Mic the panel", "Play", "how-to-mix-sound"],
    "edid-explained": ["Make them match", "Play", "no-signal"],
    "gain-structure": ["Set the levels", "Play", "how-to-mix-sound"],
 "gear-testing": ["Pass or pull?", "Play", "av-cables"],
 "lighting-cues": ["Run four cues", "Practice", "show-calling"],
 "gobos-and-haze": ["Pattern on the wall", "Play", "how-to-focus-stage-lights"],
 "hybrid-events": ["Who hears whom", "Connect", "live-streaming"],
 "event-power": ["Circuit load check", "Calculate", "venue-walkthrough"],
 "video-switchers": ["Run the big screen", "Play", "show-calling"],
 "show-calling": ["Call a cue", "Explore", "video-switchers"],
 "captions": ["Catch the wrong word", "Play", "live-captions-setup"],
 "accessible-events": ["Open the doors", "Play", "captions"],
 "live-captions-setup": ["Find where it stopped", "Play", "captioners-and-interpreters"],
 "choose-captions": ["Build your questions", "Plan", "live-captions-setup"],
 "captioners-and-interpreters": ["Set the stage", "Play", "live-interpretation"],
 "how-to-mix-sound": ["Mix the panel", "Practice", "audio-mixers"],
 "wireless-microphones": ["Find a clear channel", "Play", "microphone-choice"],
 "first-day-on-a-crew": ["Coil the cable", "Practice", "load-in-and-load-out"],
 "load-in-and-load-out": ["Build the show", "Play", "run-of-show"],
 "event-wifi": ["Who gets the cable", "Play", "live-streaming"],
 "presenting-on-stage": ["Get the bear stage-ready", "Play", "confidence-monitor"],
 "types-of-stage-lights": ["Pick the light", "Play", "how-to-focus-stage-lights"],
 "how-to-focus-stage-lights": ["Focus the spotlight", "Practice", "small-stage-lighting"],
 "small-stage-lighting": ["Hang six lights", "Play", "follow-spot"],
 "connect-laptop-to-projector": ["Get the slides up", "Practice", "no-signal"],
 "projector-setup": ["Line up the projector", "Practice", "led-vs-projection"],
 "sound-check": ["Check the lines", "Play", "how-to-mix-sound"],
 "follow-spot": ["Run the follow spot", "Play", "show-calling"]
}
export const tools = Object.fromEntries(Object.entries(workshops).map(([slug,[label]])=>[slug,label]))
// One plain question per workshop for the tools directory.
export const questions:Record<string,string>={
 "audio-mixers": "Which sends change when you move a fader?",
 "av-glossary": "What does that abbreviation mean?",
 "av-rfp": "Which line could a company plan from?",
 "av-technician": "What does the next crew shift need to know?",
 "breakout-rooms": "Can two technicians cover them all?",
 "color-temperature": "Will the picture look too warm or too cool?",
 "compare-av-quotes": "What did the other quote leave out?",
 "conference-av-equipment-checklist": "Can you check it off the list?",
 "conference-av": "How many microphones does this stage need?",
 "confidence-monitor": "Will private notes stay off the main screen?",
 "di-box": "What should you check before plugging in a guitar?",
 "dmx-lighting": "Will your fixtures fit in one universe?",
 "event-av-cost": "What would the AV for a conference add up to?",
 "feedback": "Which speaker is causing the ringing?",
 "hdmi-vs-sdi": "Will this laptop signal reach the switcher?",
 "imag": "How far does the screen lag the stage?",
 "in-house-av": "What does the venue handle, and what is yours?",
 "led-pixel-pitch": "How many pixels is the wall, and do slides fit?",
 "led-vs-projection": "Can you get the camera out of the light?",
 "how-to-use-a-microphone": "Can you help the back row hear the bear?",
 "microphone-choice": "Which microphone suits a moving presenter?",
 "pa-system": "Is a seat inside the speaker’s angle?",
 "projection-screen-size": "How big a screen fits under the ceiling?",
 "run-of-show": "Do you call the cue or hold?",
 "no-signal": "Can you find what keeps the screen dark?",
 "av-cables": "Which plug fits this job?",
 "signal-flow": "Why is the laptop missing from the recording?",
 "slide-size": "What gets cropped when you fill the screen?",
 "stage-lighting": "Can the audience see the lectern?",
 "stage-plot": "Which side is stage left?",
 "uplighting": "How many uplights does the wall need?",
 "venue-walkthrough": "Can you spot five problems in this ballroom?",
 "what-is-av": "Where does each signal go in the room?",
 "live-streaming": "Can you fit the whole show down one line?",
 "cameras-for-live-events": "Can you get the shot the director wants?",
 "live-stream-sound": "What does the viewer at home need to hear?",
 "remote-speakers": "How do you help a guest who looks like a shadow?",
 "record-an-event": "Which three spares would you pack?",
 "wedding-sound": "Where do the microphones and speakers go?",
 "video-call-room": "Can the people at home see and hear everyone?",
 "outdoor-events": "What needs your help when the weather turns?",
 "stages-truss-drape": "Which piece goes where, and who puts it up?",
 "concert-crew": "Which part of the crew fixes this?",
 "types-of-concerts": "What does each show need so everyone can hear and see?",
 "artist-riders": "Which three lines need a phone call?",
 "concert-speakers": "Can you reach every row?",
 "stage-monitors": "Can you give each performer what they need?",
 "concert-lighting": "Can you save the biggest look for last?",
 "stage-effects": "Is it clear to fire?",
 "festival-changeovers": "Can you be ready in ten minutes?",
 "projection-mapping": "Can you make it fit?",
 "media-servers": "Can you hide the seam?",
 "teleprompters": "Can you keep up with the speaker?",
 "live-interpretation": "Does everyone hear the right language?",
 "stages-in-the-round": "Can every side see?",
 "big-show-power": "Can you balance the load?",
 "wireless-frequency-plan": "Where does the next mic fit?",
 "rigging-plan": "Can you spot what’s missing?",
 "av-networks": "Why can’t they talk?",
 "av-troubleshooting": "Can you find it in four tests?",
 "lighting-for-cameras": "Can you light the bear for the room and the camera?",
 "black-backdrop": "Where did the rest of the bear go?",
 "camera-focus-and-exposure": "Can you get the bear sharp and bright?",
 "projecting-from-a-balcony": "Can you fill the screen without hitting a head?",
 "air-walls": "The wall is about to close. What’s in the way?",
 "who-runs-the-show": "Who do you ask?",
 "crew-headsets": "Who needs to hear this?",
 "cue-to-cue": "What would you rehearse?",
 "ways-to-call-a-show": "What do you follow?",
 "event-floor-plan": "Where is it on the plan?",
 "room-layouts": "How would you set the room?",
 "support-presenters": "What would you do?",
 "crew-schedule": "Can you be ready by doors?",
 "tech-table": "Who runs this?",
 "trade-show-av": "What does the booth need?",
 "booth-sound": "Can your guests hear? Can the neighbors?",
 "booth-power": "What does it need?",
 "trade-show-move-in": "What goes in first?",
 "show-floor-stage": "How will they hear it?",
 "digital-signs": "Can you read it as you walk by?",
 "panel-microphones": "Five people, five mics. Who gets which?",
    "edid-explained": "The cables are fine. So why is it black?",
    "gain-structure": "Clean, or full of hiss?",
 "gear-testing": "Is it ready for a show?",
 "lighting-cues": "Can you light the stage and time the fades?",
 "gobos-and-haze": "Can you get the pattern the right way up?",
 "hybrid-events": "Can the room and the remote guest hear each other?",
 "event-power": "Will this equipment overload the circuit?",
 "video-switchers": "What should the crowd see next?",
 "show-calling": "Can you call the cue at the right moment?",
 "captions": "Can you spot the word the captions got wrong?",
 "accessible-events": "What would make it hard for someone?",
 "live-captions-setup": "Where did the words stop?",
 "choose-captions": "What should you ask before you choose?",
 "captioners-and-interpreters": "Where does everyone go?",
 "how-to-mix-sound": "Can you keep a panel clear?",
 "wireless-microphones": "Where is there room for one more mic?",
 "first-day-on-a-crew": "Will your cable lie flat?",
 "load-in-and-load-out": "What goes into the room next?",
 "event-wifi": "Which devices need their own cable?",
 "presenting-on-stage": "What should he fix before he walks on?",
 "types-of-stage-lights": "Which light is made for this job?",
 "how-to-focus-stage-lights": "Can you keep the light off the screen?",
 "small-stage-lighting": "Where would you hang six lights?",
 "connect-laptop-to-projector": "Can you get the slides on the big screen?",
 "projector-setup": "Can you make the picture straight and sharp?",
 "sound-check": "Which microphone needs fixing?",
 "follow-spot": "Can you keep him in the light?",
}
