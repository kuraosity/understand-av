// The games in Take a Break and on the Games page. To add one, add a line here, its cover (/<slug>-cover.webp), and a short silent clip (/<slug>-clip.mp4).
// tone picks its colors in src/styles/arcade.css.
export type Game={key:string,slug:string,name:string,line:string,facts:string[]}
export const games:Game[]=[
 {key:'golf',slug:'mini-golf',name:'Mini Golf',line:'Putt across a garden, a snowy mountain, a desert, and a chain of islands.',facts:['72 holes','4 courses']},
 {key:'gaff',slug:'gaff-roll',name:'Gaff Roll',line:'Launch a runaway roll of tape and smash through load-in.',facts:['4 shows','Big jumps']},
 {key:'rug',slug:'rug-roll',name:'Rug Roll',line:'Roll up a tiny town before your rivals do.',facts:['5 ways to play','Quick rounds']},
 {key:'truck',slug:'truck-pack',name:'Truck Pack',line:'Pack it, drive it, and sling it on stage.',facts:['12 levels','3 trucks']},
 {key:'flip',slug:'room-flip',name:'Room Flip',line:'Flip every room before your rivals do.',facts:['60 levels','6 venues']}
]
