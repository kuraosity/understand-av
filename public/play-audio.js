// A small band and a talking host, made from oscillators and noise.
const STEP=60/96/4
const chords=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]],roots=[55,43.65,65.41,49]
const kick=[0,6,8,14],snare=[4,12],bassline=[0,3,6,8,11,14]
// How loud each part is at a moment, from 0 to 1. The meters use this, so they move with the sound off too.
const fall=(t,hits,len)=>{const s=(t/STEP)%16;let v=0;for(const h of hits){const d=((s-h+16)%16)*STEP;v=Math.max(v,Math.exp(-d/len))}return v}
export const envelope={
 drums:t=>Math.max(fall(t,kick,.11),fall(t,snare,.09)*.9,fall(t,[0,2,4,6,8,10,12,14],.03)*.45),
 bass:t=>fall(t,bassline,.2)*.95,
 keys:t=>.62+.3*fall(t,[0,8],.5),
 host:t=>{const p=t%5.2;if(p>4.1)return .04;return .35+.6*Math.abs(Math.sin(t*9.3)*Math.sin(t*3.1+1))}
}
let hiss
const noise=ctx=>{if(!hiss){hiss=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=ctx.createBufferSource();s.buffer=hiss;return s}
const hit=(ctx,node,out,t,level,len)=>{const g=ctx.createGain();g.gain.setValueAtTime(level,t);g.gain.exponentialRampToValueAtTime(.0005,t+len);node.connect(g).connect(out);node.start(t);node.stop(t+len+.02)}
export function band(ctx,outs){
 let step=0,next=ctx.currentTime+.08
 const start=next
 const id=setInterval(()=>{
  if(ctx.state!=='running')return
  if(next<ctx.currentTime)next=ctx.currentTime+.05
  while(next<ctx.currentTime+.18){
   const s=step%16,bar=Math.floor(step/16)%4,t=next
   if(kick.includes(s)){const o=ctx.createOscillator();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(44,t+.1);hit(ctx,o,outs.drums,t,.9,.24)}
   if(snare.includes(s)){const n=noise(ctx),f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=1400;const g=ctx.createGain();g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.0005,t+.16);n.connect(f).connect(g).connect(outs.drums);n.start(t,Math.random()*.5);n.stop(t+.2)}
   if(s%2===0){const n=noise(ctx),f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=7500;const g=ctx.createGain();g.gain.setValueAtTime(.13,t);g.gain.exponentialRampToValueAtTime(.0005,t+.05);n.connect(f).connect(g).connect(outs.drums);n.start(t,Math.random()*.5);n.stop(t+.07)}
   if(bassline.includes(s)){const o=ctx.createOscillator(),f=ctx.createBiquadFilter();o.type='sawtooth';o.frequency.value=roots[bar]*(s===11?1.5:1);f.type='lowpass';f.frequency.value=420;o.connect(f);const g=ctx.createGain();g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.0005,t+.3);f.connect(g).connect(outs.bass);o.start(t);o.stop(t+.32)}
   if(s===0||s===8)for(const n of chords[bar])for(const k of [1,2.003]){const o=ctx.createOscillator();o.type=k===1?'triangle':'sine';o.frequency.value=n*k;const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(k===1?.17:.07,t+.02);g.gain.exponentialRampToValueAtTime(.02,t+STEP*7.6);g.gain.linearRampToValueAtTime(0,t+STEP*8);o.connect(g).connect(outs.keys);o.start(t);o.stop(t+STEP*8+.02)}
   next+=STEP;step++
  }
 },45)
 return {time:()=>ctx.currentTime-start,stop(){clearInterval(id)}}
}
// Speech shapes without words: a buzz through three moving filters.
const vowels=[[730,1090,2440],[530,1840,2480],[390,1990,2550],[570,840,2410],[440,1020,2240],[660,1720,2410]]
export function talker(ctx,out,{auto=true}={}){
 const buzz=ctx.createOscillator(),gate=ctx.createGain(),mix=ctx.createGain()
 buzz.type='sawtooth';buzz.frequency.value=128;gate.gain.value=0;mix.gain.value=1.5
 const f=[0,1,2].map(i=>{const b=ctx.createBiquadFilter(),g=ctx.createGain();b.type='bandpass';b.Q.value=[7,10,12][i];g.gain.value=[1,.6,.28][i];buzz.connect(b).connect(g).connect(gate);return b})
 gate.connect(mix).connect(out);buzz.start()
 const word=(t=ctx.currentTime+.01,len=.2)=>{
  const v=vowels[Math.floor(Math.random()*vowels.length)],p=112+Math.random()*48
  f.forEach((b,i)=>b.frequency.setTargetAtTime(v[i],t,.03));buzz.frequency.setTargetAtTime(p,t,.05)
  gate.gain.cancelScheduledValues(t);gate.gain.setTargetAtTime(.85,t,.02);gate.gain.setTargetAtTime(0,t+len*.7,.035)
 }
 let next=ctx.currentTime+.1,left=9,id=0
 if(auto)id=setInterval(()=>{
  if(ctx.state!=='running')return
  if(next<ctx.currentTime)next=ctx.currentTime+.05
  while(next<ctx.currentTime+.15){const len=.13+Math.random()*.15;word(next,len);next+=len+.02;if(!--left){left=6+Math.floor(Math.random()*9);next+=.55+Math.random()*.5}}
 },50)
 return {word,stop(){clearInterval(id);buzz.stop()}}
}
