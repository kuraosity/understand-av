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
  "AV request for proposal",
  "Plan",
  "compare-av-quotes"
 ],
 "av-technician": [
  "Crew handoff",
  "Plan",
  "slide-size"
 ],
 "breakout-rooms": [
  "Breakout timing",
  "Plan",
  "conference-av"
 ],
 "color-temperature": [
  "White balance",
  "Compare",
  "hdmi-vs-sdi"
 ],
 "compare-av-quotes": [
  "Compare AV quotes",
  "Compare",
  "event-av-cost"
 ],
 "conference-av-equipment-checklist": [
  "Equipment checklist",
  "Plan",
  "av-rfp"
 ],
 "conference-av": [
  "Conference planning checklist",
  "Plan",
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
  "Load-in timing",
  "Plan",
  "conference-av-equipment-checklist"
 ],
 "what-is-av": [
  "Follow a presentation",
  "Explore",
  "signal-flow"
 ],
 "live-streaming": ["Upload speed check", "Calculate", "hybrid-events"],
 "hybrid-events": ["Who hears whom", "Connect", "live-streaming"],
 "event-power": ["Circuit load check", "Calculate", "venue-walkthrough"],
 "video-switchers": ["Run the big screen", "Play", "show-calling"],
 "show-calling": ["Call a cue", "Explore", "video-switchers"],
 "captions": ["Receiver count", "Calculate", "conference-av-equipment-checklist"],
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
 "av-rfp": "What should you ask a provider to include?",
 "av-technician": "What does the next crew shift need to know?",
 "breakout-rooms": "Can one operator cover two rooms?",
 "color-temperature": "Will the picture look too warm or too cool?",
 "compare-av-quotes": "Do these two quotes cover the same work?",
 "conference-av-equipment-checklist": "Which tests are still open before doors?",
 "conference-av": "Who owns each decision for the room?",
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
 "venue-walkthrough": "Is there enough time before rehearsal?",
 "what-is-av": "Where does each signal go in the room?",
 "live-streaming": "Is the upload speed enough for the stream?",
 "hybrid-events": "Can the room and the remote guest hear each other?",
 "event-power": "Will this equipment overload the circuit?",
 "video-switchers": "What should the crowd see next?",
 "show-calling": "Can you call the cue at the right moment?",
 "captions": "How many listening receivers does the room need?",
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
