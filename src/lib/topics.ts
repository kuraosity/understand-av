// Stable public routes. Add a category here once, then use its key in guide frontmatter.
// "path" is the reading order inside the topic. Topics run in this order in every menu, beginner first.
// "search" is the title people see in Google. "icon" is drawn at 24 by 24.
export const topics = [
  {key:'fundamentals',label:'Fundamentals',search:'AV Basics for Beginners',meta:'New to AV? Start here. Learn what audiovisual means, how a signal gets from laptop to screen, when to use HDMI or SDI, and the words crews use.',intro:'New to AV? A familiar laptop presentation is a good place to begin.',pillar:'what-is-av',
   path:['what-is-av','signal-flow','no-signal','av-cables','hdmi-vs-sdi','av-glossary'],icon:'M4 5h16v11H4zM2 20h20'},
  {key:'audio',label:'Audio',search:'Live Event Audio Guides: Mics, Mixers, Speakers',meta:'Learn live event audio: how a PA system works, which microphone to use, what a mixer and a DI box do, and how to stop a mic from squealing.',intro:'A microphone is only the first stop on the way to the back row.',pillar:'pa-system',
   path:['pa-system','microphone-choice','how-to-use-a-microphone','feedback','audio-mixers','di-box'],icon:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4'},
  {key:'video',label:'Video',search:'Event Video Guides: LED Walls, Screens, Streaming',meta:'Compare LED walls and projectors, pick a screen size, match slides to the display, run a video switcher, and plan a live stream.',intro:'From laptop to screen, see what happens to the picture along the way.',pillar:'led-vs-projection',
   path:['led-vs-projection','projection-screen-size','slide-size','led-pixel-pitch','confidence-monitor','imag','video-switchers','live-streaming'],icon:'M3 7h12v10H3zM15 11l6-3v8l-6-3'},
  {key:'lighting',label:'Lighting',search:'Stage and Event Lighting Guides',meta:'Light a stage for the room and the camera. Simple guides to front, side, and back light, color temperature, uplighting, and DMX control.',intro:'A room can look great in person and completely different on camera. Here’s how to light for both.',pillar:'stage-lighting',
   path:['stage-lighting','color-temperature','uplighting','dmx-lighting'],icon:'M8 3h8v6H8zM8 9l-4 12M16 9l4 12M12 13v8'},
  {key:'production',label:'Production',search:'Live Event Crew Guides: Roles, Cues, Stage Plots',meta:'See how a live event crew works together: what an AV technician does, how to draw a stage plot, write a run of show, and call cues on headset.',intro:'Behind every smooth changeover is a crew that knows who moves what and when.',pillar:'av-technician',
   path:['av-technician','stage-plot','run-of-show','show-calling','breakout-rooms'],icon:'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3M20 19c0 2-3 2-6 2'},
  {key:'event-planning',label:'Event Planning',search:'Event AV Planning Guides and Checklists',meta:'Plan the AV for an event, step by step: the conference plan, venue walkthrough, power, hybrid guests, captions, checklists, and paperwork.',intro:'Start with the agenda and work out what each room needs.',pillar:'conference-av',
   path:['conference-av','venue-walkthrough','event-power','hybrid-events','captions','conference-av-equipment-checklist','av-rfp','event-av-cost','compare-av-quotes','in-house-av'],icon:'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4'}
]
