// The page for Patch Bay, the mini golf game. The game itself is one file: public/patch-bay/play/index.html.
export const golf={
 title:'Patch Bay Mini Golf',search:'Patch Bay: Free AV Mini Golf Game',
 intro:'Eighteen holes of free 3D mini golf on a course built from AV gear.',
 desc:'Play 18 holes of free 3D mini golf built from AV gear, with an AV idea at every hole. Works on phones, tablets, and computers, with no sign-up.',
 alt:'Mini golf hole on a lawn with a laptop, a video switcher, a loudspeaker, and a flag by the cup'
}
// Area, time of day, then each hole with its idea and the guide that explains it. Order and wording follow the game.
export const areas:[string,string,[string,string,string?][]][]=[
 ['Clubhouse Lawn','Early morning. Learn to putt.',[['Signal Path','A switcher only sends out the input you select.','signal-flow'],['Conference Room','Mute microphones nobody is using.','feedback'],['Cable Crossing','SDI plugs lock in place. Most HDMI plugs don’t.','hdmi-vs-sdi']]],
 ['Whispering Pines','Morning mist. All about sound.',[['Mic Check','A cardioid mic hears best from the front and least from behind.','microphone-choice'],['Echo Grove','Hard surfaces reflect sound. Soft, thick ones absorb it.'],['Feedback Loop','Turn a loop down, or move the mic away from the speaker.','feedback']]],
 ['The Bay','Midday sun. All about picture.',[['Aspect Ratio Islands','Match your slides to the shape of the screen.','slide-size'],['Projector Falls','Moving a projector back makes the picture bigger and dimmer.','projection-screen-size'],['Pixel Bridge','Close viewers need pixels packed closer together.','led-pixel-pitch']]],
 ['Blossom Valley','Warm afternoon. Control and networks.',[['Touch Panel','One button can run many steps, so label it by what it does.'],['Packet Switch','Two devices with the same network address will clash.'],['Rack Room','Racks need airflow. Heat shortens the life of equipment.']]],
 ['Signal Hill','Golden hour. Cameras and broadcast.',[['Camera Tracking','At a big event, cameras and screens help the back row see the speaker.','imag'],['Satellite Dish','Long signal paths add delay, so leave a pause for remote speakers.','hybrid-events'],['Live Stream','Your upload speed needs room to spare above the stream’s bitrate.','live-streaming']]],
 ['The Showground','Dusk into night. Live shows.',[['Lighting Rig','A light only responds on the DMX address it is set to.','dmx-lighting'],['Load In','Know what each circuit can handle before you plug everything in.','event-power'],['Concert Stage','A channel fader controls that channel, so check it first.','audio-mixers']]]
]
