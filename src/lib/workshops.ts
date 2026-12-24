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
