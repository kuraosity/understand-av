// Tools for streaming, hybrid events, power, switching, show calling, and captions.
customElements.define('event-lab',class extends HTMLElement{
 connectedCallback(){
  const topic=this.dataset.topic,n=(v,d=1)=>Number(v.toFixed(d)).toLocaleString('en-US')
  const num=(label,v,max,step=1,min=0)=>'<label>'+label+'<input type="number" required min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>'
  const pick=(label,list)=>'<label>'+label+'<select>'+list.map(x=>'<option>'+x+'</option>').join('')+'</select></label>'
  const tick=(label,on)=>'<label class="ev-tick"><input type="checkbox"'+(on?' checked':'')+'>'+label+'</label>'
  const bar=(label,value,share,cls='')=>'<div class="ev-bar '+cls+'"><b>'+label+'<span>'+value+'</span></b><i style="--w:'+Math.max(0,Math.min(100,share))+'%"></i></div>'
  const labs={
   'live-streaming':['Is the Upload Speed Enough?','Enter the slowest speed test you ran at the venue. Look up the bitrate your platform recommends.',
    num('Tested upload speed (Mbps)',20,10000,.1,.1)+num('Stream bitrate (Mbps)',6,500,.1,.1)+num('Streams at once',1,20,1,1)+num('Other uploads on the line (Mbps)',2,1000,.1),
    ([up,rate,count,other],draw)=>{
     const need=rate*count+other,top=Math.max(up,need*2)
     draw(bar('Your upload speed',n(up)+' Mbps',up/top*100)+bar('Streams and other uploads',n(need)+' Mbps',need/top*100,up<need?'bad':'part')+bar('With room to spare',n(need*2)+' Mbps',need*2/top*100,'soft'))
     return up<need?['Not enough upload speed','You need '+n(need)+' Mbps and have '+n(up)+'. Lower the bitrate, clear other uploads, or ask for a faster line.']
      :up<need*2?['It fits, but it’s tight','You’re using '+n(need/up*100,0)+'% of the line. A short dip could freeze the stream. Aim for '+n(need*2)+' Mbps.']
      :['Enough, with room to spare','You’re using '+n(need/up*100,0)+'% of the line. Test again at the same time of day as the event.']
    }],
   'hybrid-events':['Who Can Hear Whom?','Something is wrong with this setup. Turn the four audio paths on or off until everyone hears the right thing.',
    '<div class="ev-ticks">'+tick('Room microphones to the call',true)+tick('Call sound to the room speakers',false)+tick('Room and call to the recording',true)+tick('Remote guest’s own voice back to the call',true)+'</div>',
    ([out,back,rec,echo],draw)=>{
     const row=(who,ok,text)=>'<li class="'+(ok?'ok':'bad')+'"><b>'+who+'</b><span>'+(ok?'✓ ':'✕ ')+text+'</span></li>'
     draw('<ul class="ev-list">'+row('Room',back,back?'Hears the remote guest':'Can’t hear the remote guest')+row('Remote guest',out,out?'Hears the room':'Hears silence')+row('Remote guest',!echo,echo?'Hears their own echo':'No echo')+row('Recording',rec,rec?(back||out?'Has both sides':'Has the room and the call'):'Misses the session')+'</ul>')
     const wrong=[!out,!back,!rec,echo].filter(Boolean).length
     return wrong?[wrong+(wrong===1?' path to fix':' paths to fix'),echo?'Turn off the remote guest’s own voice. That mix is called a mix-minus.':!back?'Send the call to the room speakers so the audience hears the guest.':!out?'Send the room microphones to the call.':'Send both sides to the recorder.']:['Everyone hears the right thing','The remote guest gets everything except their own voice. Now test it with a headset from outside the building.']
    }],
   'event-power':['Will This Overload the Circuit?','For planning talks only. Watts are examples, so use the number on each label. A qualified person decides what gets connected.',
    pick('Circuit',['20 A at 120 V','15 A at 120 V'])+num('Powered speakers (400 W)',2,40)+num('LED stage lights (150 W)',4,60)+num('Projectors (600 W)',0,20)+num('Laptops (90 W)',2,60)+num('Coffee urns (1,500 W)',0,6),
    ([size,a,b,c,d,e],draw)=>{
     const amps=parseInt(size),full=amps*120,limit=full*.8,w=a*400+b*150+c*600+d*90+e*1500,top=Math.max(full,w)
     draw(bar('Your equipment',n(w,0)+' W · '+n(w/120)+' A',w/top*100,w>full?'bad':w>limit?'bad':'')+bar('Planning limit (80%)',n(limit,0)+' W · '+n(limit/120)+' A',limit/top*100,'part')+bar('Breaker rating',n(full,0)+' W · '+amps+' A',full/top*100,'soft'))
     return w>full?['Too much for one circuit','This is '+n(w-full,0)+' W over the breaker rating. Ask the venue for at least '+Math.ceil(w/limit)+' separate circuits.']
      :w>limit?['Over the planning limit','It may run for a while, then trip. Move something to another circuit.']
      :['Fits on paper','There’s '+n(limit-w,0)+' W left before the planning limit. Ask the venue what else shares this circuit.']
    }],
   captions:['How Many Receivers Does the Room Need?','Enter the number of seats. This uses the minimum in the 2010 ADA Standards for assembly areas in the United States.',
    num('Seats in the room',300,20000,1,1)+'<div class="ev-ticks">'+tick('An induction loop covers every seat',false)+'</div>',
    ([seats,loop],draw)=>{
     const up=(x,by)=>Math.ceil(Math.max(0,x)/by)
     const total=seats<=50?2:seats<=500?2+up(seats-50,25):seats<=1000?20+up(seats-500,33):seats<=2000?35+up(seats-1000,50):55+up(seats-2000,100)
     const aid=loop?0:Math.max(2,Math.ceil(total/4)),show=Math.min(total,120)
     draw('<div class="ev-dots" aria-hidden="true">'+Array.from({length:show},(_,i)=>'<i'+(i<aid?' class="on"':'')+'></i>').join('')+(total>show?'<span>and '+n(total-show,0)+' more</span>':'')+'</div>'+(loop?'':'<p class="ev-key"><i class="on"></i>Works with hearing aids<i></i>Other receivers</p>'))
     return [n(total,0)+' receivers',loop?'With a loop at every seat, the hearing-aid minimum doesn’t apply. Confirm the count with your venue.':'At least '+n(aid,0)+' must work with hearing aids. Confirm the count with your venue, and ask guests what they need.']
    }]
  }
  if(topic==='show-calling')return this.caller()
  if(topic==='video-switchers')return this.switcher()
  const [title,hint,fields,calc]=labs[topic]
  this.innerHTML='<small>Planning tool</small><h2>'+title+'</h2><p>'+hint+'</p><div class="labgrid">'+fields+'</div><div class="ev-draw"></div><output aria-live="polite"></output><button type="button">Reset</button>'
  const inputs=[...this.querySelectorAll('input,select')],out=this.querySelector('output'),box=this.querySelector('.ev-draw')
  const say=(a,b)=>{const s=document.createElement('strong');s.textContent=a;out.replaceChildren(s,b)}
  const refresh=()=>{
   const bad=inputs.find(x=>!x.validity.valid)
   box.hidden=!!bad
   if(bad)return say('Check '+bad.labels[0].firstChild.textContent,'Use a number from '+n(+bad.min)+' to '+n(+bad.max)+'.')
   say(...calc(inputs.map(x=>x.type==='checkbox'?x.checked:x.type==='number'?x.valueAsNumber:x.value),h=>{box.innerHTML=h}))
  }
  this.oninput=this.onchange=refresh
  this.querySelector('button').onclick=()=>{inputs.forEach(x=>{if(x.type==='checkbox')x.checked=x.defaultChecked;else if(x.tagName==='SELECT')x.selectedIndex=0;else x.value=x.defaultValue});refresh()}
  refresh()
 }
 // One cue, called line by line. No clock, so there is time to think.
 caller(){
  const lines=['Good morning, and welcome.','Last year, our volunteers planted four hundred trees.','One of them is a school teacher named Rosa.','She let us follow her for a day.','Here’s her story.','(The film should be playing.)'],due=4
  this.innerHTML='<small>Practice tool</small><h2>Call the Cue at the Right Moment</h2><p>Video 3 is a short film. The script says to play it after “Here’s her story.” Move through the speech and make both calls.</p><ol class="ev-script" aria-label="Speech"></ol><div class="ev-calls"><button type="button" class="ev-next">Next line</button><button type="button" class="ev-stand">“Standby video 3”</button><button type="button" class="ev-go">“Video 3, go”</button></div><output aria-live="polite"></output><button type="button" class="ev-reset">Start again</button>'
  const q=s=>this.querySelector(s),list=q('ol'),out=q('output'),next=q('.ev-next'),stand=q('.ev-stand'),go=q('.ev-go')
  let at,ready,done
  const say=(a,b)=>{const s=document.createElement('strong');s.textContent=a;out.replaceChildren(s,b)}
  const paint=()=>{
   list.replaceChildren(...lines.slice(0,at+1).map((t,i)=>{const li=document.createElement('li');li.textContent=t;if(i===at)li.className='now';for(const [k,name] of [[ready,'Standby'],[done,'Go']])if(k===i){const b=document.createElement('b');b.textContent=name;li.append(b)}return li}))
   next.disabled=done!==null||at===lines.length-1;stand.disabled=done!==null||ready!==null;go.disabled=done!==null
  }
  const start=()=>{at=0;ready=done=null;paint();say('The speaker has started','Give the operator a standby before the cue line.')}
  next.onclick=()=>{
   at++
   if(at>due){done=-1;paint();return say('The cue was missed','The speaker is waiting and the screen is blank. '+(ready===null?'Call the standby a line or two early next time.':'Say go right after the cue line.'))}
   paint()
   say(at===due?'That’s the cue line':ready===null?'Keep listening':'Video is standing by',at===due?(ready===null?'The operator isn’t ready yet.':'What do you say?'):ready===null?'The film is coming up. Has the operator been warned?':'Everyone stays quiet until the cue.')
  }
  stand.onclick=()=>{ready=at;paint();say('“Video standing by”',at<2?'That works, though it’s a long wait. One or two lines before the cue is enough.':at===due?'You’re late. Call it now, but expect a short gap.':'Good timing. Now wait for the cue line.')}
  go.onclick=()=>{
   done=at;paint()
   say(at<due?'Too early':ready===null?'The operator wasn’t ready':ready===due?'It worked, with a gap':'Clean cue',at<due?'The film started over the speaker. Wait for “Here’s her story.”':ready===null?'Without a standby, the film started late. Warn the operator first.':ready===due?'The standby came on the same line as the go. Call it a line or two earlier.':'Standby, a quiet wait, then go. The film starts as the speaker finishes.')
  }
  q('.ev-reset').onclick=()=>{start();next.focus()}
  start()
 }
 // Two rows of buttons, two pictures, and a 3D room that shows the result.
 switcher(){
  const names=['Camera 1','Camera 2','Slides','Video']
  const row=(id,label)=>'<div class="sw-row" role="group" aria-label="'+label+'"><b>'+label+'</b>'+names.map(x=>'<button type="button" aria-pressed="false">'+x+'</button>').join('')+'</div>'
  this.innerHTML='<small>3D practice tool</small><h2>Cut a Live Show</h2><p>Pick the next picture on preview, check it, then press Cut or Auto.</p><button type="button" aria-expanded="false">View in 3D</button><div class="sw-panel" hidden></div><div class="sw-task"><span>1 of 4</span><p></p></div><div class="sw-screens"><figure><canvas width="480" height="270" role="img"></canvas><figcaption>Preview</figcaption></figure><figure class="live"><canvas width="480" height="270" role="img"></canvas><figcaption>Program</figcaption></figure></div><div class="sw-desk">'+row('p','Preview')+'<div class="sw-take"><button type="button" class="sw-cut">Cut</button><button type="button" class="sw-auto">Auto</button></div></div><output aria-live="polite"></output><button type="button" class="sw-reset">Start the show again</button>'
  const q=s=>this.querySelector(s),[pre,pgm]=this.querySelectorAll('canvas'),keys=[...this.querySelectorAll('.sw-row button')],out=q('output'),task=q('.sw-task'),open=q('[aria-expanded]'),panel=q('.sw-panel')
  const tasks=[['The speaker walks to the lectern. Show the whole stage.',0],['She starts to talk. Show her lectern up close.',1],['“As you can see on this chart…” Show the slides.',2],['“Let’s watch a short film.” Play the video.',3]]
  let live=3,next=0,step=0,mix=1,from=3,view=null,frame=0,slips=0
  const say=(a,b)=>{const s=document.createElement('strong');s.textContent=a;out.replaceChildren(s,b)}
  // Simple pictures for the four sources.
  const art=(g,k,holding)=>{
   const w=480,h=270,r=(c,...b)=>{g.fillStyle=c;g.fillRect(...b)}
   if(holding){r('#1255a8',0,0,w,h);g.fillStyle='#fff';g.font='700 34px Inter,Arial';g.textAlign='center';g.fillText('Starting Soon',w/2,h/2+10);g.textAlign='left';return}
   const lectern=(x,y,s)=>{r('#1255a8',x-26*s,y,52*s,70*s);r('#8fd0ff',x-14*s,y+20*s,28*s,28*s);r('#1b2430',x-33*s,y-9*s,66*s,10*s);g.strokeStyle='#1b2430';g.lineWidth=2.5*s;g.beginPath();g.moveTo(x-6*s,y-9*s);g.quadraticCurveTo(x-8*s,y-34*s,x+4*s,y-38*s);g.stroke();g.fillStyle='#1b2430';g.beginPath();g.arc(x+5*s,y-38*s,4*s,0,7);g.fill()}
   if(k===0){r('#d8e3ee',0,0,w,h);r('#eff7ff',0,205,w,65);r('#1b2430',150,38,220,126);r('#1255a8',156,44,208,114);r('#8fd0ff',176,74,110,10);r('#ffffff',176,94,150,8);r('#7c8ea1',0,200,w,6);lectern(88,132,1)
    for(let i=0;i<9;i++)r('#1255a8',14+i*52,244,36,26)}
   else if(k===1){r('#d8e3ee',0,0,w,h);r('#1255a8',310,0,170,150);r('#8fd0ff',334,50,120,10);r('#ffffff',334,72,100,8);lectern(205,120,2.1)}
   else if(k===2){r('#ffffff',0,0,w,h);r('#1255a8',0,0,w,8);g.fillStyle='#1b2430';g.font='700 28px Inter,Arial';g.fillText('Trees Planted',34,58);[52,78,96,146].forEach((v,i)=>{r(i===3?'#1255a8':'#8fd0ff',44+i*106,236-v,66,v)});r('#7c8ea1',34,236,412,2)}
   else{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#8fd0ff');a.addColorStop(1,'#eff7ff');g.fillStyle=a;g.fillRect(0,0,w,h);r('#1255a8',0,214,w,56);for(const [x,s] of [[90,1],[190,1.35],[310,1.1],[404,.85]]){r('#1b2430',x-4*s,214-46*s,8*s,46*s);g.fillStyle='#1255a8';g.beginPath();g.arc(x,214-66*s,31*s,0,7);g.fill()}}
  }
  const paint=()=>{
   const g=pre.getContext('2d'),p=pgm.getContext('2d')
   art(g,next);p.globalAlpha=1;art(p,from,from===3&&!step&&live===3);p.globalAlpha=mix;if(mix<1||live!==from)art(p,live);p.globalAlpha=1
   view?.show()
  }
  const mark=()=>{
   keys.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===next));b.classList.toggle('on-air',i===live&&(step>0||live!==3))})
   pre.setAttribute('aria-label','Preview shows '+names[next]);pgm.setAttribute('aria-label','Program shows '+(step||live!==3?names[live]:'a holding slide'))
   const t=tasks[step]
   task.querySelector('span').textContent=t?step+1+' of 4':'Done';task.querySelector('p').textContent=t?t[0]:slips?'Show finished. Try it again without a wrong picture.':'Show finished with no wrong pictures.'
  }
  const take=fade=>{
   if(!fade&&frame){cancelAnimationFrame(frame);frame=0}
   if(frame)return
   const sent=next,good=tasks[step]?.[1]===sent
   if(live===sent&&(step||live!==3))return say('That picture is already live','Choose a different one on preview first.')
   from=live;live=sent;next=from===3&&!step?1:from
   if(!step&&from===3)this.opening=true
   const done=()=>{from=live;mix=1;frame=0;paint()}
   const t=tasks[step],was=step
   if(t&&good)step++
   else if(t)slips++
   if(fade&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    const t0=performance.now(),old=was===0
    const run=now=>{mix=Math.min(1,(now-t0)/700);const p=pgm.getContext('2d');p.globalAlpha=1;art(p,from,old&&from===3);p.globalAlpha=mix;art(p,live);p.globalAlpha=1;view?.show();if(mix<1)frame=requestAnimationFrame(run);else done()}
    mix=0;paint();frame=requestAnimationFrame(run)
   }else done()
   mark();paint()
   if(!t)say(names[live]+' is live','Keep practicing, or start the show again.')
   else if(good)say(step>3?'That’s the whole show':names[live]+' is live',step>3?'You used preview to check each picture before the audience saw it.':fade?'The fade took a moment. Cuts are quicker for a live talk.':'Good cut. Get the next picture ready on preview.')
   else say('Wrong picture on the screen','The audience can see '+names[live]+'. Pick the right one on preview and cut to it.')
  }
  keys.forEach((b,i)=>b.onclick=()=>{next=i;mark();paint();say(names[i]+' is on preview','Only you can see it. Press Cut or Auto to send it to the screen.')})
  q('.sw-cut').onclick=()=>take(false);q('.sw-auto').onclick=()=>take(true)
  const start=()=>{cancelAnimationFrame(frame);frame=0;live=from=3;next=0;step=0;slips=0;mix=1;mark();paint();say('Camera 1 is on preview','A holding slide is on the big screen. Press Cut to start the show.')}
  q('.sw-reset').onclick=start
  open.onclick=async()=>{
   if(!view){
    open.disabled=true;open.textContent='Loading 3D…'
    try{view=(await import('/switch-3d.js')).mount(panel,pre,pgm)}
    catch{panel.replaceChildren('3D isn’t available in this browser. The switcher below still works.');panel.hidden=false;open.textContent='Retry 3D';return}
    finally{open.disabled=false}
   }
   panel.hidden=!panel.hidden
   this.classList.toggle('room-active',!panel.hidden)
   open.setAttribute('aria-expanded',String(!panel.hidden));open.textContent=panel.hidden?'View in 3D':'Close 3D'
   view.show()
  }
  const check=()=>{if(!window.UAV_PREVIEW_INDEX&&location.hash==='#workshop'&&open.getAttribute('aria-expanded')==='false')open.click()}
  document.addEventListener('DOMContentLoaded',check,{once:true});window.addEventListener('hashchange',check)
  start()
 }
})
