// Builds the Word downloads into public/. Run: node art/downloads/words.cjs
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ShadingType,BorderStyle,AlignmentType,Footer,PageNumber,PageBreak,VerticalAlign,LevelFormat,HeadingLevel,TableLayoutType,HeightRule}=require('docx')
const fs=require('fs'),path=require('path'),OUT=path.join(__dirname,'..','..','public')
const S='1255A8',D='0D4488',P='B9DCF8',F='EFF7FF',K='1B2430',G='4F5D6D',L='D8E3EE',W='FFFFFF',FULL=10224
const t=(text,o={})=>new TextRun({text,font:'Arial',size:21,color:K,...o})
// Square brackets mark what to fill in. They print in blue so a missed one is easy to see.
const mix=(s,o={})=>s.split(/(\[[^\]]+\])/).filter(Boolean).map(x=>/^\[/.test(x)?t(x,{...o,color:S,shading:{type:ShadingType.CLEAR,fill:F,color:'auto'}}):t(x,o))
const para=(s,o={},r={})=>new Paragraph({spacing:{after:120,line:288},...o,children:mix(s,r)})
const h1=s=>new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun({text:s})]})
const h2=s=>new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun({text:s})]})
const li=s=>new Paragraph({numbering:{reference:'dots',level:0},spacing:{after:70,line:276},children:mix(s)})
const none={style:BorderStyle.NONE,size:0,color:W},thin={style:BorderStyle.SINGLE,size:4,color:L}
const cell=(s,w,o={})=>new TableCell({width:{size:w,type:WidthType.DXA},verticalAlign:VerticalAlign.CENTER,margins:{top:o.pad??80,bottom:o.pad??80,left:120,right:120},borders:{top:thin,bottom:thin,left:thin,right:thin},shading:o.fill?{type:ShadingType.CLEAR,fill:o.fill,color:'auto'}:undefined,columnSpan:o.span,children:(Array.isArray(s)?s:[s]).map(x=>typeof x==='string'?new Paragraph({alignment:o.align,spacing:{after:0,line:256},children:mix(x,{size:19,bold:o.bold,color:o.color||K})}):x)})
const grid=(widths,head,rows,o={})=>new Table({width:{size:FULL,type:WidthType.DXA},columnWidths:widths,layout:TableLayoutType.FIXED,rows:[...(head?[new TableRow({tableHeader:true,cantSplit:true,children:head.map((x,i)=>cell(x,widths[i],{fill:D,bold:true,color:W}))})]:[]),...rows.map(r=>new TableRow({cantSplit:true,height:{value:o.h||400,rule:HeightRule.ATLEAST},children:r.map((x,i)=>cell(x,widths[i],{fill:o.first&&!i?F:undefined,bold:o.first&&!i}))}))]})
const gap=(n=160)=>new Paragraph({spacing:{before:0,after:n,line:120},children:[]})
const band=(title,sub)=>new Table({width:{size:FULL,type:WidthType.DXA},columnWidths:[FULL],layout:TableLayoutType.FIXED,rows:[new TableRow({children:[new TableCell({width:{size:FULL,type:WidthType.DXA},margins:{top:300,bottom:300,left:360,right:360},borders:{top:none,bottom:none,left:none,right:none},shading:{type:ShadingType.CLEAR,fill:S,color:'auto'},children:[new Paragraph({heading:HeadingLevel.TITLE,children:[new TextRun({text:title})]}),new Paragraph({spacing:{after:0},children:[t(sub,{color:W,size:22})]})]})]})]})
const tip=s=>new Table({width:{size:FULL,type:WidthType.DXA},columnWidths:[FULL],layout:TableLayoutType.FIXED,rows:[new TableRow({cantSplit:true,children:[new TableCell({width:{size:FULL,type:WidthType.DXA},margins:{top:140,bottom:140,left:240,right:240},borders:{top:none,bottom:none,right:none,left:{style:BorderStyle.SINGLE,size:36,color:S}},shading:{type:ShadingType.CLEAR,fill:F,color:'auto'},children:[new Paragraph({spacing:{after:0,line:276},children:mix(s,{size:20})})]})]})]})
const doc=(title,children)=>new Document({creator:'Understand AV',lastModifiedBy:'Understand AV',title,description:title,
 styles:{paragraphStyles:[{id:'Foot',name:'Foot',run:{font:'Arial',size:16,color:G}}],default:{document:{run:{font:'Arial',size:21,color:K}},title:{run:{font:'Arial',size:44,bold:true,color:W},paragraph:{spacing:{before:0,after:80},keepNext:true}},heading1:{run:{font:'Arial',size:30,bold:true,color:S},paragraph:{spacing:{before:340,after:130},keepNext:true}},heading2:{run:{font:'Arial',size:23,bold:true,color:K},paragraph:{spacing:{before:220,after:90},keepNext:true}}}},
 numbering:{config:[{reference:'dots',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:420,hanging:260}},run:{color:S}}}]}]},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:900,bottom:900,left:1008,right:1008,footer:460}}},footers:{default:new Footer({children:[new Paragraph({style:'Foot',spacing:{before:0,after:0},border:{top:{style:BorderStyle.SINGLE,size:4,color:L,space:8}},children:[t('understandav.com   ·   A sample for education only   ·   Page ',{size:16,color:G}),new TextRun({children:[PageNumber.CURRENT],font:'Arial',size:16,color:G}),t(' of ',{size:16,color:G}),new TextRun({children:[PageNumber.TOTAL_PAGES],font:'Arial',size:16,color:G})]})]})},children}]})
const save=(f,d)=>Packer.toBuffer(d).then(b=>{fs.writeFileSync(path.join(OUT,f),b);console.log(f)})
const flip=()=>new Paragraph({spacing:{after:0},children:[new PageBreak()]})

const rfp=doc('AV Request for Proposal',[
 band('AV Request for Proposal','Event name  ·  Dates  ·  Venue, city'),gap(),
 tip('Fill in the blue brackets, delete what you don’t need, and send every bidder the same version. Attach your latest schedule and floor plan.'),
 h1('The Short Version'),
 grid([2700,7524],null,[['Organization','[Name and what you do, in one line]'],['Questions go to','[Name, email, phone] by [date, time, time zone]'],['Proposals due','[Date, time, time zone] sent to [address]'],['Decision by','[Date]'],['People expected','[Count] in [number] rooms'],['Price range','[Optional]']],{first:true}),
 h1('What’s Happening'),
 para('We expect [count] people for [type of event]. The program includes [talks, panels, demos, remote guests]. It will be a success if [the one or two things that matter most].'),
 para('Please send a base price for [required scope] and separate prices for [each option]. If you’d solve it differently, show us that as an option too.'),
 h1('Schedule and Access'),
 grid([3400,2500,4324],['What','When','Notes'],[['Crew can enter','[Date, time]','[Dock, elevator, badges]'],['Room ready for rehearsal','[Date, time]','[Who is rehearsing]'],['Doors open','[Date, time]','[Room]'],['Program starts and ends','[Start] to [finish]','[Breaks and room changes]'],['Everything out','[Date, time]','[Where cases can wait]']]),
 flip(),
 h1('Who Does What'),para('Put one name in each row. “Shared” usually means nobody.'),
 grid([4424,1900,1900,2000],['Item','Us','Venue','AV provider'],[['Power order','','',''],['Internet for show use','','',''],['Hanging and rigging approval','','',''],['Final slides and videos','','',''],['Recording files after the show','','',''],['Captions and hearing assistance','','',''],['[Another item]','','','']]),
 h1('How We’ll Choose'),
 grid([5624,1800,2800],['What matters','Weight','Notes'],[['[What matters most to you]','[%]',''],['[Next]','[%]',''],['[Next]','[%]',''],['[Next]','[%]','']]),
 flip(),
 h1('How to Send Your Price'),para('Use this table so we can compare every proposal line by line. If something isn’t included, write “not included.”'),
 grid([3900,1500,1600,3224],['Item','Quantity','Price','What it covers'],[['Main room equipment','','',''],['Breakout room equipment','','',''],['Labor: setup and teardown','[hours]','',''],['Labor: rehearsal and show','[hours]','',''],['Transport','','',''],['Recording and delivery','','',''],['Venue charges you pass on','','',''],['Taxes and fees','','',''],['Options, priced separately','','','']]),
 h2('Please also include'),
 li('Names and roles for the people in each room, with their start and finish times'),li('Anything left out, and what it would cost to add'),li('What an extra hour costs, and when it starts'),li('Change and cancellation terms, and how long your price is good for'),li('Two references from events of a similar size'),
 flip(),
 h1('Room Page'),tip('Copy this page for each room, or for each different setup. Use local times.'),gap(120),
 grid([2700,7524],null,[['Room and date','[Room name], [date]'],['Seats and layout','[Count] in [theater, classroom, rounds]'],['Session times','First check [time]. Session [start] to [finish]. Reset by [time].'],['At the same time','[Other sessions running in parallel]']],{first:true}),
 h2('Voices and sound'),para('[Number] people speak at the same time, using [lapel, handheld, or lectern] mics. Audience questions use [method]. We’ll also play sound from [laptop, video, music].'),
 h2('Screens and slides'),para('The farthest seat is [distance] from the screen, and the smallest text is [example]. Presenters need [notes, timer, or slides] in front of them.'),
 h2('Lights and stage'),para('Light [positions] for the room and for cameras. The stage holds [lectern, chairs, demo table].'),
 h2('Remote guests, recording, and access'),para('[Guest] joins by [platform] at [time]. Record [approved sessions only] and send [format] to [person] by [date]. Provide [captions, interpreters, hearing assistance].'),
 h2('Before doors open'),para('[Name] checks picture, sound, captions, and the backup with [operator] by [time]. Open problems go to [name].')])

const call=doc('Crew Call Sheet',[
 band('Crew Call Sheet','One page. Everyone gets the same version.'),gap(),
 grid([1900,3212,1900,3212],null,[['Event','[Event name]','Date','[Day and date]'],['Venue','[Name and address]','Version','[Number, date, time]'],['Parking and dock','[Where, and how to check in]','Weather plan','[If any part is outdoors]'],['Nearest hospital','[Name and address]','Emergency contact','[Name, phone]']]),
 h1('The Day'),
 grid([1700,4024,4500],['Time','What happens','Who’s needed'],[['[7:00]','Crew call and safety talk','[Everyone]'],['[7:15]','Load in','[Names]'],['[9:30]','Sound and picture check','[Names]'],['[10:30]','Rehearsal','[Names, presenters]'],['[12:00]','Meal','[Everyone, in two groups]'],['[12:45]','Doors','[Names]'],['[1:00]','Show','[Names]'],['[4:30]','Teardown','[Everyone]'],['[6:00]','Truck leaves','[Names]']],{h:380}),
 h1('The Crew'),
 grid([2400,2500,1400,2124,1800],['Role','Name','Call time','Phone','Headset'],[['Show caller','','','',''],['Stage lead','','','',''],['Sound','','','',''],['Video','','','',''],['Lighting','','','',''],['Venue contact','','','',''],['Client contact','','','','']],{h:380}),
 gap(120),tip('Wear [dress code]. Bring [tools, flashlight, water]. If you’re running late, call [name, phone] before your call time.')])
save('av-rfp.docx',rfp).then(()=>save('av-call-sheet.docx',call))
