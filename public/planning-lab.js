customElements.define('planning-lab',class extends HTMLElement{
 connectedCallback(){
 const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'})
 const sample='Fictional USD amounts before tax. Enter zero only for a confirmed zero cost. Blank amounts stay pending.'
 const timing=(window,needed)=>[window===needed?'No buffer':Math.abs(window-needed)+' min '+(needed>window?'short':'available after tasks'),needed+' minutes required within a '+window+' minute window.']
 const ready=['Untested','Passed','Needs action','Out of scope']
 const owners=['Open','Venue','Production team','Shared','Out of scope']
 const review=(fields,opts)=>[fields.map(k=>[k,opts]),values=>{
 const pending=fields.filter((_,i)=>[opts[0],'Needs action','Shared'].includes(values[i]))
 return [pending.length+' open · '+values.filter(x=>x==='Out of scope').length+' out of scope',pending.length?'Follow up on '+pending.join(', '):'Review exclusions and confirm the record with the room lead.']
 }]
 const labs={
 'event-av-cost':['Estimate a Conference Subtotal',sample+' Crew hours use a flat rate.',[['Main room ($)',3200],['Breakout rooms',2,1],['Per breakout ($)',550],['Crew members',4,1],['Hours each',8,0.01],['Hourly rate ($)',75],['Venue services ($)',600],['Travel ($)',300]],([main,n,room,crew,hours,rate,v,t])=>{
 const labor=crew*hours*rate
 return [money(main+n*room+labor+v+t)+' subtotal','Includes '+(crew*hours).toLocaleString('en-US',{maximumFractionDigits:2})+' crew hours at '+money(rate)+' per hour. Excludes tax and any costs outside these lines.']
 }],
 'compare-av-quotes':['Compare Equivalent Scope',sample+' Add only costs excluded from the base bids.',[['A · Base',4800],['B · Base',5400],['A · Rehearsal',350],['B · Rehearsal',0],['A · Operator',450],['B · Operator',0],['Venue cost per option',300]],([a,b,r,s,o,p,v])=>{
 const x=Math.round((a+r+o+v)*100),y=Math.round((b+s+p+v)*100)
 return [x===y?'Equal subtotals':(x<y?'A':'B')+' is '+money(Math.abs(x-y)/100)+' lower','A · '+money(x/100)+'\nB · '+money(y/100)+'\nCheck that staffing hours and deliverables match.']
 }],
 'breakout-rooms':['Can One Operator Cover Both Starts?','Use minutes. Include the time needed to leave the first room.',[['Gap between tasks',3,1],['Pack up',1,1],['Walk',2,1],['Next room setup',0,1]],([a,b,c,d])=>timing(a,b+c+d)],
 'venue-walkthrough':['Check the Access Window','Enter minutes for sequential work before rehearsal.',[['Access window',60,1],['Delivery',15,1],['Setup',35,1],['Testing',20,1]],([a,b,c,d])=>timing(a,b+c+d)],
 'av-rfp':['Draft a Room Requirement','Use role names and omit private details. Copy the draft before leaving the page.',[['Room','Ballroom A'],['Session and time','Panel at 11:15'],['Audience needs','Hear questions and see the guest'],['Test before doors','Remote guest repeats a question'],['Responsible role','Room lead']],([room,time,need,test,owner])=>[room+' · '+time,'Audience requirement — '+need+'\nAcceptance test — '+test+'\nOwner — '+owner+'\nPlease itemize staffing, equipment, and exclusions.']],
 'conference-av-equipment-checklist':['Check the Room before Doors','Mark only the tests completed for this setup.',...review(['Presenter microphones','Audience questions','Slides and playback','Remote return','Recording playback','Accessibility services'],ready)],
 'in-house-av':['Assign Venue Responsibilities','Use the current agreement. Shared items stay open until the split is documented. This worksheet does not establish permission.',...review(['Room sound','Power','Rigging','Network','Labor and liaison','Recording'],owners)]
 }
 const [title,hint,fields,calc]=labs[this.dataset.topic]
 this.innerHTML='<small>Planning workshop</small><h2>'+title+'</h2><p>'+hint+'</p><div class="labgrid">'+fields.map(([label,value,step])=>'<label>'+label+(Array.isArray(value)?'<select>'+value.map(x=>'<option>'+x+'</option>').join('')+'</select>':typeof value==='string'?'<input autocomplete="off" maxlength="120" placeholder="'+value+'">':'<input type="number" min="0" max="'+(step?10000:10000000)+'" step="'+(step||0.01)+'" value="'+value+'">')+'</label>').join('')+'</div><output aria-live="polite"></output><button type="button">Reset</button>'
 const controls=[...this.querySelectorAll('input, select')],out=this.querySelector('output')
 const update=()=>{
 const invalid=controls.findIndex(x=>!x.validity.valid&& (x.value!==''||x.validity.badInput))
 const empty=controls.findIndex(x=>x.type==='number'&&!x.value)
 const [title,body]=invalid>=0?['Check '+fields[invalid][0],'Use a value between 0 and '+controls[invalid].max+' in increments of '+controls[invalid].step+'.']:empty>=0?['Pending',fields[empty][0]+' is missing. No total calculated.']:calc(controls.map(x=>x.type==='number'?x.valueAsNumber:x.value.trim()||'To confirm'))
 const strong=document.createElement('strong');strong.textContent=title;out.replaceChildren(strong,body)
 }
 this.oninput=this.onchange=update
 this.querySelector('button').onclick=()=>{controls.forEach(x=>x.tagName==='SELECT'?x.selectedIndex=0:x.value=x.defaultValue);update()}
 update()
 }
})
