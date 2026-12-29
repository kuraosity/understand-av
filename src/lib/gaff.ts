// The page for Gaff Roll, the tape rolling game. The game itself is one file: public/gaff-roll/play/index.html.
export const gaff={
 title:'Gaff Roll',search:'Gaff Roll: Free 3D Tape Smashing Game',
 intro:'A roll of tape got loose at load-in. Smash through the gear and see how close you get to the stage.',
 desc:'Launch a runaway roll of gaff tape through four shows in this free 3D game, with an AV fact after every roll. Plays on phones, tablets, and computers.',
 alt:'Orange roll of gaff tape on an arena floor, under a lighting truss and in front of a glowing LED wall'
}
// Each show, what it is like, then some of the notes that turn up there and the guide that explains each one. Wording follows the game.
export const shows:[string,string,[string,string][]][]=[
 ['Convention Hotel','From the loading dock to the general session.',[['Before load-in, find the smallest door between the truck and the stage. Everything has to fit through it.','venue-walkthrough'],['A power strip adds outlets, not power. Everything plugged into it still shares one circuit.','event-power'],['Subwoofers play only the lowest notes. Music and video need them. Speech usually doesn’t.','pa-system']]],
 ['Summer Festival','From the field gate to the big stage at night. Bounce pads throw you into the air.',[['A stage plot is a drawing of where people and equipment belong onstage.','stage-plot'],['A stage box collects the microphone cables on stage and sends them to the mixer together.','signal-flow'],['An active DI needs power. It usually comes up the cable from the mixer as 48-volt phantom power.','di-box']]],
 ['TV Studio','From the backlot to a live awards show. Turns are tight, and cameras, chairs, and carts keep moving.',[['Never cut to a camera that is moving, unless you planned it.','video-switchers'],['A confidence monitor is a screen that faces the presenter.','confidence-monitor'],['A stream key is a private code that links your encoder to your streaming page.','live-streaming']]],
 ['Stadium Show','From the truck tunnel to center stage on the field. Boost strips speed you up.',[['A standby asks the operator to get ready. A go tells them to act.','run-of-show'],['A PTZ camera pans, tilts, and zooms by remote control.','imag'],['A light’s DMX address is the first channel it listens to.','dmx-lighting']]]
]
