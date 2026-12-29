// The outside pages each guide links to, listed at its end. The guide's main source comes first, by the name it has in the guide list.
// Every other outside link needs a short name here: who made it, then what it covers. The build stops if one is missing.
const names:Record<string,string>={
'support.pulse-eight.com/support/solutions/articles/30000053208-edid-what-it-is-and-how-to-manage-it':'Pulse-Eight, EDID and how to manage it',
'www.shure.com/en-US/insights/what-is-phantom-power-why-do-i-need-it':'Shure, phantom power explained',
'www.cerrowire.com/wp-content/uploads/2018/09/Cerrowire_Voltage-Drop_210521.pdf':'Cerrowire, voltage drop chart',
'www.trystar.com/article/temporary-power-for-events-entertainment-three-3-keys-to-know':'Trystar, temporary power for events',
'vimeo.com/blog/post/upload-speed-for-streaming':'Vimeo, upload speed for streaming',
'newsandviews.dataton.com/choosing-the-right-contrast-ratio-for-your-installation':'Dataton, choosing a contrast ratio',
'www.hse.gov.uk/PUBNS/etis3.pdf':'Health and Safety Executive (UK), smoke and vapor effects',
'www.shure.com/en-US/insights/diy-wireless-part-4-antennas':'Shure, wireless antennas',
'www.hse.gov.uk/event-safety/outdoor-equipment.htm':'Health and Safety Executive (UK), outdoor speaker and light towers',
'vimeo.com/blog/post/how-to-plan-virtual-event':'Vimeo, planning a virtual event',
'actorsequity.org/resources/producers/safe-and-sanitary/smoke-and-haze':'Actors’ Equity Association, smoke and haze',
'support.enttec.com/dmx/dmx-basics/can-i-use-a-microphone-cable-for-dmx':'ENTTEC, microphone cable and DMX',
'www.neutrik.com/product/nl4mpxx':'Neutrik, speakON connector details',
'www.mpi.org/media/blog/articles/article/how-to-write-an-audio-visual-rfp':'Meeting Professionals International, writing an AV request',
'www.crewpointgroup.com/audio-visual-technicians':'Crew Point, technician role descriptions',
'nad.org/wp-content/uploads/2024/12/Conferences-Conventions-and-Workshops.pdf':'National Association of the Deaf, conferences and workshops',
'www.access-board.gov/research/communication/assistive-listening-systems/comparisons-als':'U.S. Access Board, listening systems compared',
'www.avixa.org/explore/articles/statement-of-work':'AVIXA, statement of work guide',
'www.who.int/publications/i/item/9789240043114':'World Health Organization, safe listening at venues and events',
'www.ada.gov/law-and-regs/design-standards/2010-stds':'ADA.gov, 2010 design standards',
'content-files.shure.com/publications/educationalPublications/en/audio-systems-guide-for-meetings-and-conferences.pdf':'Shure, audio guide for meetings and conferences',
'www.encoreglobal.com/event-planning-resources/industry-insights/ask-an-event-expert-best-practices-for-supporting-your-presenters':'Encore, supporting your presenters',
'support.microsoft.com/en-gb/powerpoint/training/start-the-presentation-and-see-your-notes-in-presenter-view':'Microsoft, Presenter View',
'www.radialeng.com/wp-content/uploads/2018/03/jdi-stereo-manual.pdf':'Radial Engineering, JDI Stereo manual',
'www.radialeng.com/di-questions':'Radial Engineering, common DI questions',
'support.enttec.com/dmx/dmx-basics/dmx-termination-when-the-120-ohm-resistor-matters':'ENTTEC, DMX terminators',
'marincenter.marincounty.gov/facilities-rental/facilities-rental-policies/stagehand-rates':'Marin Center, stagehand rates',
'www.sweetwater.com/insync/proper-cable-wrapping':'Sweetwater, how to wrap a cable',
'www.belden.com/blog/key-to-video-cable-performance':'Belden, video cable performance',
'www.blackmagicdesign.com/products/microconverters/techspecs':'Blackmagic Design, converter specifications',
'www.prosoundweb.com/microphone-approaches-for-a-wide-range-of-meeting-facilities-applications/2':'ProSoundWeb, microphones for meeting rooms',
'av.fpm.wisc.edu/welcome-to-the-classroom-av-system-tutorial/microphone-placement':'University of Wisconsin, microphone placement',
's3.us-east-2.amazonaws.com/plimgrepo/pl-site/production-guidelines/omni-new-haven-hotel-at-yale/PinnacleLive-Production-Guidelines-Omni-New-Haven-Hotel-at-Yale-010124.pdf':'Pinnacle Live, Omni New Haven production guidelines',
'europe.4wall.com/help/help-led-wall-viewing-distance-n-102':'4Wall, LED wall viewing distance',
'www.planar.com/media/439462/understanding-viewing-distance.pdf':'Planar, understanding viewing distance',
'www.shure.com/en-US/docs/guide/SVX':'Shure, SVX wireless guide',
'www.fcc.gov/topic/wireless-microphone':'FCC, wireless microphone rules',
'www.dell.com/support/kbdoc/en-us/000141328/displayport-over-usb-type-c':'Dell, DisplayPort over USB-C',
'support.apple.com/en-us/102501':'Apple, external displays',
'support.qsc.com/en_US/sound-advice/sound-advice-%7C-using-delay-loudspeakers-in-a-venue':'QSC, using delay loudspeakers',
'www.soundonsound.com/techniques/line-arrays-explained':'Sound On Sound, line arrays explained',
'www.avixa.org/standards/discas-calculators/discas':'AVIXA, display size calculator',
'www.uaf.edu/theatrefilm/stage-managers-handbook.php':'University of Alaska Fairbanks, stage manager’s handbook',
'blog.etcconnect.com/stage-lighting-design-part-5':'ETC, stage lighting design',
'www.4wall.com/help/will-haze-set-off-fire-alarms-or-smoke-detectors--n-185':'4Wall, haze and smoke detectors',
'eventmanagement.georgetown.edu/useful-tools/event-planning-101/planner-checklist':'Georgetown University, planner checklist',
'www.fcc.gov/wireless/bureau-divisions/broadband-division/wireless-microphones':'FCC, wireless microphones'
}
const plain=(u:string)=>u.replaceAll('&amp;','&').replace(/^https?:\/\//,'').split('#')[0].replace(/\/$/,'')
export const sourcesOf=(main:{url:string,source:string},html:string)=>{
 const seen=new Set([plain(main.url)]),list=[{name:main.source,url:main.url}]
 for(const [,raw] of html.matchAll(/<a [^>]*href="(https?:\/\/[^"]+)"/g)){
  const key=plain(raw)
  if(key.startsWith('understandav.com')||seen.has(key))continue
  if(!names[key])throw Error('Name this source in src/lib/sources.ts: '+key)
  seen.add(key);list.push({name:names[key],url:raw.replaceAll('&amp;','&')})
 }
 return list
}
