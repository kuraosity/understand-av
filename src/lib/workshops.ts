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
  "Presenter monitor routing",
  "Connect",
  "signal-flow"
 ],
 "di-box": [
  "DI box selection",
  "Connect",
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
  "Check",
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
  "Projector throw distance",
  "Calculate",
  "projection-screen-size"
 ],
 "microphone-choice": [
  "Microphone selection",
  "Compare",
  "audio-mixers"
 ],
 "pa-system": [
  "Speaker coverage in 3D",
  "Calculate",
  "feedback"
 ],
 "projection-screen-size": [
  "Screen dimensions in 3D",
  "Calculate",
  "led-vs-projection"
 ],
 "run-of-show": [
  "Rehearse a cue",
  "Plan",
  "breakout-rooms"
 ],
 "signal-flow": [
  "Trace a signal",
  "Check",
  "hdmi-vs-sdi"
 ],
 "slide-size": [
  "Slide aspect ratio",
  "Compare",
  "projection-screen-size"
 ],
 "stage-lighting": [
  "Stage lighting coverage",
  "Calculate",
  "stage-plot"
 ],
 "stage-plot": [
  "Stage layout",
  "Plan",
  "stage-lighting"
 ],
 "uplighting": [
  "Uplight spacing",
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
 ]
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
 "compare-av-quotes": "Which quote costs less for the same scope?",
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
 "led-vs-projection": "Is the projector the right distance away?",
 "microphone-choice": "Which microphone suits a moving presenter?",
 "pa-system": "Is a seat inside the speaker’s angle?",
 "projection-screen-size": "Will the screen fit under the ceiling?",
 "run-of-show": "Do you call the cue or hold?",
 "signal-flow": "Why is the laptop missing from the recording?",
 "slide-size": "What gets cropped when you fill the screen?",
 "stage-lighting": "Which stage positions need another look?",
 "stage-plot": "Which side is stage left?",
 "uplighting": "How many uplights does the wall need?",
 "venue-walkthrough": "Is there enough time before rehearsal?",
 "what-is-av": "Where does each signal go in the room?",
}
