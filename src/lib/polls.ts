// The polls. The page, the cards on guides, My Votes, and site search all read this list.
// To add a poll, put it at the end with the next id, from p11 to p99. Never reuse an id or change the order of the answers, because the votes are stored by letter: a for the first answer, b for the second, up to e.
// The rules in account/firestore.rules already allow p1 to p99 with up to five answers, so a new poll needs no change in Firebase.
export type Poll={id:string,at:string,q:string,answers:string[],href:string,guide:string,tone:string}
export const polls:Poll[]=[
 {id:'p1',at:'concert-spot',q:'Where’s the best spot at a concert?',answers:['Front row','Next to the sound booth','Up in the balcony','Side of the stage'],href:'/guides/concert-speakers/',guide:'Read how concert speakers work',tone:'beam'},
 {id:'p2',at:'show-effect',q:'Which show effect never gets old?',answers:['Confetti','Lasers','CO2 jets','Flames'],href:'/guides/stage-effects/',guide:'Read how stage effects stay safe',tone:'audio'},
 {id:'p3',at:'concert-crew',q:'Which concert would you most like to work on?',answers:['Club show','Arena tour','Festival','DJ set','Orchestra'],href:'/guides/types-of-concerts/',guide:'Read about the types of concerts',tone:'last-6'},
 {id:'p4',at:'speech-mic',q:'You’re giving a speech. Which mic do you want?',answers:['Handheld','Clip-on','Headset'],href:'/guides/microphone-choice/',guide:'Read how to choose a microphone',tone:'last-4'},
 {id:'p5',at:'job-for-a-day',q:'Which job would you try for a day?',answers:['Sound engineer','Lighting designer','Camera operator','Stage manager','Rigger'],href:'/careers/',guide:'Read about careers in AV',tone:'last'},
 {id:'p6',at:'led-or-projector',q:'LED wall or projector?',answers:['LED wall','Projector'],href:'/guides/led-vs-projection/',guide:'Read how they compare',tone:'beam'},
 {id:'p7',at:'party-color',q:'What color would you light a party?',answers:['Blue','Amber','Pink','Purple','Green'],href:'/guides/uplighting/',guide:'Read how to plan uplighting',tone:'audio'},
 {id:'p8',at:'crew-bag',q:'What goes in your crew bag first?',answers:['Work gloves','A flashlight','Snacks','Earplugs'],href:'/guides/first-day-on-a-crew/',guide:'Read what to bring on your first day',tone:'last-6'},
 {id:'p9',at:'which-stage',q:'Which stage would you rather stand on?',answers:['Up front, facing the crowd','In the round, with the crowd on every side'],href:'/guides/stages-in-the-round/',guide:'Read about stages in the round',tone:'last'},
 {id:'p10',at:'favorite-game',q:'Which of our games is your favorite?',answers:['AV Mini Golf','Gaff Roll','Rug Roll','Truck Pack','Room Flip'],href:'/games/',guide:'Play all five games',tone:'last-4'}]
export const pollFor=(href:string)=>polls.find(p=>p.href===href)
