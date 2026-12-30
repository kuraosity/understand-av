// Stable public routes. Add a category here once, then use its key in guide frontmatter.
// "path" is the reading order inside the topic. Topics run in this order in every menu, beginner first.
// "search" is the title people see in Google. "icon" is drawn at 24 by 24.
export const topics = [
  {key:'fundamentals',label:'Fundamentals',search:'AV Basics for Beginners',meta:'New to AV? Start here. Learn what audiovisual means, how a signal gets from laptop to screen, when to use HDMI or SDI, and the words crews use.',intro:'New to AV? A familiar laptop presentation is a good place to begin.',pillar:'what-is-av',
   path:['what-is-av','signal-flow','connect-laptop-to-projector','no-signal','av-cables','hdmi-vs-sdi','edid-explained','video-call-room','av-troubleshooting','av-networks','av-glossary'],icon:'M4 5h16v11H4zM2 20h20'},
  {key:'audio',label:'Audio',search:'Live Event Audio Guides: Mics, Mixers, Speakers',meta:'Learn live event audio: how a PA works, which microphone to use, how to mix a small event, and how to stop squeals and wireless dropouts.',intro:'A microphone is only the first stop on the way to the back row.',pillar:'pa-system',
   path:['pa-system','microphone-choice','how-to-use-a-microphone','feedback','how-to-mix-sound','panel-microphones','sound-check','wireless-microphones','audio-mixers','di-box','live-stream-sound','wedding-sound','gain-structure','wireless-frequency-plan'],icon:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4'},
  {key:'video',label:'Video',search:'Event Video Guides: LED Walls, Screens, Streaming',meta:'Compare LED walls and projectors, pick a screen size, match slides to the display, run a video switcher, and plan a live stream.',intro:'From laptop to screen, see what happens to the picture along the way.',pillar:'led-vs-projection',
   path:['led-vs-projection','projection-screen-size','projector-setup','projecting-from-a-balcony','slide-size','led-pixel-pitch','confidence-monitor','imag','cameras-for-live-events','camera-focus-and-exposure','video-switchers','live-streaming','record-an-event','teleprompters','media-servers','projection-mapping'],icon:'M3 7h12v10H3zM15 11l6-3v8l-6-3'},
  {key:'lighting',label:'Lighting',search:'Stage and Event Lighting Guides',meta:'Light a stage for the room and the camera. Simple guides to front and back light, kinds of lights, focusing, follow spots, and DMX control.',intro:'A room can look great in person and completely different on camera. Here’s how to light for both.',pillar:'stage-lighting',
   path:['stage-lighting','black-backdrop','types-of-stage-lights','how-to-focus-stage-lights','color-temperature','lighting-for-cameras','uplighting','small-stage-lighting','follow-spot','dmx-lighting','lighting-cues','gobos-and-haze'],icon:'M8 3h8v6H8zM8 9l-4 12M16 9l4 12M12 13v8'},
  {key:'production',label:'Production',search:'Live Event Crew Guides: Roles, Cues, Stage Plots',meta:'See how a live event crew works: your first day, load-in to load-out, how to read a stage plot, write a run of show, and call cues on headset.',intro:'Behind every smooth changeover is a crew that knows who moves what and when.',pillar:'av-technician',
   path:['av-technician','crew-schedule','who-runs-the-show','tech-table','crew-headsets','first-day-on-a-crew','load-in-and-load-out','stages-truss-drape','stage-plot','run-of-show','cue-to-cue','show-calling','ways-to-call-a-show','breakout-rooms','outdoor-events','gear-testing','rigging-plan','big-show-power','stages-in-the-round'],icon:'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3M20 19c0 2-3 2-6 2'},
  {key:'concerts',label:'Concerts',search:'Concert Sound, Lighting, and Crew Guides',meta:'See how concerts work, from clubs to festivals: who does what, speakers and monitors, artist riders, quick changeovers, lighting a song, and safe effects.',intro:'A concert goes up in a day and comes down the same night. Here’s how each part works.',pillar:'concert-crew',
   path:['concert-crew','types-of-concerts','artist-riders','concert-speakers','stage-monitors','concert-lighting','stage-effects','festival-changeovers'],icon:'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0a3 3 0 0 1 6 0z'},
  {key:'event-planning',label:'Event Planning',search:'Event AV Planning Guides and Checklists',meta:'Plan the AV for an event, step by step: the conference plan, venue walkthrough, power, Wi-Fi, speakers, hybrid guests, captions, and paperwork.',intro:'Start with the agenda and work out what each room needs.',pillar:'conference-av',
   path:['conference-av','trade-show-av','booth-sound','booth-power','trade-show-move-in','show-floor-stage','digital-signs','venue-walkthrough','event-floor-plan','room-layouts','air-walls','event-power','event-wifi','presenting-on-stage','support-presenters','remote-speakers','hybrid-events','accessible-events','captions','live-captions-setup','choose-captions','captioners-and-interpreters','live-interpretation','conference-av-equipment-checklist','av-rfp','event-av-cost','compare-av-quotes','in-house-av'],icon:'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4'}
]

// The buttons on a topic page. Every guide but the first one sits in exactly one group.
export const groups:Record<string,[string,string[]][]>={
 fundamentals:[['Connect a Laptop',['connect-laptop-to-projector','no-signal','edid-explained','video-call-room']],
  ['Cables and Signals',['signal-flow','av-cables','hdmi-vs-sdi','av-networks']],
  ['Fixes and Terms',['av-troubleshooting','av-glossary']]],
 audio:[['Microphones',['microphone-choice','how-to-use-a-microphone','panel-microphones','wireless-microphones','wireless-frequency-plan']],
  ['Mixing',['how-to-mix-sound','audio-mixers','di-box','gain-structure']],
  ['At the Event',['feedback','sound-check','live-stream-sound','wedding-sound']]],
 video:[['Screens and Projectors',['projecting-from-a-balcony','projection-screen-size','projector-setup','slide-size','led-pixel-pitch','media-servers','projection-mapping']],
  ['Cameras and Streaming',['camera-focus-and-exposure','imag','cameras-for-live-events','video-switchers','live-streaming','record-an-event']],
  ['For the Speaker',['confidence-monitor','teleprompters']]],
 lighting:[['Choose Your Lights',['black-backdrop','types-of-stage-lights','uplighting','small-stage-lighting','follow-spot','gobos-and-haze']],
  ['Set Them Up',['lighting-for-cameras','how-to-focus-stage-lights','color-temperature','dmx-lighting','lighting-cues']]],
 production:[['Join the Crew',['crew-schedule','crew-headsets','who-runs-the-show','first-day-on-a-crew','load-in-and-load-out','gear-testing']],
  ['Run the Show',['tech-table','ways-to-call-a-show','cue-to-cue','run-of-show','show-calling','breakout-rooms']],
  ['Build the Stage',['stages-truss-drape','stage-plot','outdoor-events','rigging-plan','big-show-power','stages-in-the-round']]],
 concerts:[['Plan the Show',['types-of-concerts','artist-riders','festival-changeovers']],
  ['Sound',['concert-speakers','stage-monitors']],
  ['Lights and Effects',['concert-lighting','stage-effects']]],
 'event-planning':[['The Venue',['room-layouts','event-floor-plan','air-walls','venue-walkthrough','event-power','event-wifi','conference-av-equipment-checklist']],
  ['Trade Shows',['digital-signs','show-floor-stage','trade-show-move-in','booth-power','booth-sound','trade-show-av',]],
  ['Speakers and Guests',['support-presenters','presenting-on-stage','remote-speakers','hybrid-events','live-interpretation']],
  ['Access and Captions',['accessible-events','captions','live-captions-setup','choose-captions','captioners-and-interpreters']],
  ['Quotes and Budget',['av-rfp','event-av-cost','compare-av-quotes','in-house-av']]]
}
export const groupOf=(topic:string,slug:string)=>{const i=groups[topic].findIndex(([,list])=>list.includes(slug));if(i<0)throw new Error(slug+' has no group on the '+topic+' page');return 'g'+i}
