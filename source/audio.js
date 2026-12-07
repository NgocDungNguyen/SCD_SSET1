'use strict';
/* ============ audio: synthesized music beds, looping SFX and the Q&A track ============
   Everything except the Q&A lofi track is generated live with WebAudio (no audio files).
   Music is tied to slides through def.music: 'welcome' | 'arcade' | 'qa' | undefined (silence). */
(function(){
const AU={};D.AU=AU;
const C=()=>D.ac&&D.ac();
let bus=null;
function out(){const c=C();if(!c)return null;if(!bus){bus=c.createGain();bus.gain.value=1;bus.connect(c.destination)}return bus}
const on=()=>!D.sndOn||D.sndOn();
let noiseBuf=null;
function nbuf(c){if(!noiseBuf){const n=c.sampleRate*2;noiseBuf=c.createBuffer(1,n,c.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}return noiseBuf}
const mtof=m=>440*Math.pow(2,(m-69)/12);
/* ---- one note into a destination ---- */
function note(dst,t,f,dur,{type='square',vol=.05,a=.006,r=null,f2=null,det=0,lp=null}={}){
  const c=C();const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(det)o.detune.value=det;
  if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.setTargetAtTime(0,t+Math.max(a,dur-(r||dur*.4)),(r||dur*.4)/3);
  let n=o;if(lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;o.connect(fl);n=fl}
  n.connect(g);g.connect(dst);o.start(t);o.stop(t+dur+.6);
}
function hit(dst,t,{vol=.05,dur=.05,f=8000,type='highpass'}={}){const c=C();const s=c.createBufferSource();s.buffer=nbuf(c);const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=c.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(dst);s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}
function kick(dst,t,vol=.22){const c=C();const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.16);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(g);g.connect(dst);o.start(t);o.stop(t+.35)}

/* ---- songs: step(i, t, dst, spb) schedules 16th-note step i at time t ---- */
const SONGS={
  /* Welcome: warm cinematic pad + glassy arpeggio, A minor → F → C → G, 96 bpm */
  welcome:{bpm:96,vol:1.25,step(i,t,d,s16){
    const bar=Math.floor(i/16)%4,st=i%16,ch=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]][bar];
    if(st===0){ch.forEach((m,j)=>{note(d,t,mtof(m),s16*16,{type:'sawtooth',vol:.016,a:.5,r:.9,det:j*7-7,lp:900});note(d,t,mtof(m),s16*16,{type:'sawtooth',vol:.012,a:.6,r:.9,det:9-j*5,lp:700})});note(d,t,mtof(ch[0]-24),s16*16,{type:'sine',vol:.09,a:.08,r:.6})}
    if(st%2===0){const arp=[0,1,2,1,2,0,1,2][(st/2)|0];note(d,t,mtof(ch[arp]+24),s16*1.6,{type:'triangle',vol:.03,a:.004,r:.25})}
    if(st===0||st===10)kick(d,t,.09);
    if(st===4||st===12)hit(d,t,{vol:.018,dur:.12,f:3000,type:'bandpass'});
  }},
  /* Arcade: upbeat chiptune loop, 140 bpm, + faint arcade-hall ambience */
  arcade:{bpm:140,vol:.8,step(i,t,d,s16){
    const bar=Math.floor(i/16)%8,st=i%16;
    const root=[45,45,41,41,48,48,43,44][bar];
    const lead=[[69,null,72,null,76,null,74,72,null,69,null,72,74,null,76,null],[79,null,76,null,74,null,72,null,74,null,null,72,69,null,null,null],
      [65,null,69,null,72,null,74,72,null,69,null,72,77,null,76,null],[74,null,72,null,69,null,72,null,null,null,null,null,null,null,null,null],
      [72,null,76,null,79,null,81,79,null,76,null,79,84,null,83,null],[81,null,79,null,76,null,74,null,76,null,null,74,72,null,null,null],
      [67,null,71,null,74,null,79,null,77,null,76,null,74,null,71,null],[76,null,77,null,79,null,80,null,83,null,null,null,null,null,null,null]][bar];
    if(lead[st])note(d,t,mtof(lead[st]),s16*1.8,{type:'square',vol:.028,a:.003,r:.07});
    if(lead[st]&&st%4===0)note(d,t+s16*.5,mtof(lead[st]+12),s16*.7,{type:'square',vol:.008,a:.003,r:.04});
    if(st%2===0)note(d,t,mtof(root-12+(st%4===2?12:0)),s16*1.6,{type:'triangle',vol:.07,a:.003,r:.06});
    if(st%4===0)kick(d,t,.13);
    if(st===4||st===12)hit(d,t,{vol:.05,dur:.09,f:1800,type:'bandpass'});
    if(st%2===1)hit(d,t,{vol:.012,dur:.03,f:9000});
    if(st===0&&bar%2===0){const f=mtof(84+((i*7)%12));note(d,t+s16*(3+(i%5)),f,.07,{type:'square',vol:.006});note(d,t+s16*(9+(i%3)),f*1.5,.06,{type:'square',vol:.005})} // other machines in the hall
  }}
};
let song=null;
function startSong(name){
  const c=C(),o=out();if(!c||!o||!SONGS[name])return;
  const S=SONGS[name],g=c.createGain();g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(S.vol,c.currentTime+1.2);g.connect(o);
  const s16=60/S.bpm/4;let i=0,next=c.currentTime+.08;
  const tick=()=>{if(!song||song.g!==g)return;while(next<c.currentTime+.25){try{S.step(i,next,g,s16)}catch(e){}i++;next+=s16}};
  song={name,g,iv:setInterval(tick,40)};tick();
}
function stopSong(fade=.8){if(!song)return;const c=C(),s=song;song=null;clearInterval(s.iv);try{s.g.gain.cancelScheduledValues(c.currentTime);s.g.gain.setValueAtTime(s.g.gain.value,c.currentTime);s.g.gain.linearRampToValueAtTime(0,c.currentTime+fade)}catch(e){}setTimeout(()=>{try{s.g.disconnect()}catch(e){}},fade*1000+400)}

/* ---- Q&A track (the supplied lofi mp3), 50% volume ---- */
let qa=null,qaFade=null;
function qaPlay(){if(!qa){qa=new Audio('audio/qa-lofi.mp3');qa.loop=true;qa.preload='auto'}
  clearInterval(qaFade);qa.volume=0;const p=qa.play();if(p&&p.catch)p.catch(()=>{});
  qaFade=setInterval(()=>{qa.volume=Math.min(.5,qa.volume+.025);if(qa.volume>=.5)clearInterval(qaFade)},60)}
function qaStop(){if(!qa||qa.paused)return;clearInterval(qaFade);qaFade=setInterval(()=>{qa.volume=Math.max(0,qa.volume-.04);if(qa.volume<=0){clearInterval(qaFade);qa.pause()}},50)}

let want=null;
AU.music=name=>{want=name||null;if(!on()){stopSong(.2);if(qa)qa.pause();return}
  if(want==='qa'){stopSong();qaPlay();return}
  qaStop();
  if(song&&song.name===want)return;
  stopSong();if(want)startSong(want);
};
AU.refresh=()=>AU.music(want); // after the S toggle

/* ---- looping effects with a live level: jet, wind, slide ---- */
AU.loop=kind=>{
  const c=C(),o=out();if(!c||!o||!on())return{set(){},stop(){}};
  const g=c.createGain();g.gain.value=0;g.connect(o);const nodes=[];
  const src=()=>{const s=c.createBufferSource();s.buffer=nbuf(c);s.loop=true;s.start();nodes.push(s);return s};
  if(kind==='jet'){ // roaring thrust: low-passed noise + rumble + flutter
    const s=src(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;lp.Q.value=.7;s.connect(lp);lp.connect(g);
    const r=c.createOscillator();r.type='sawtooth';r.frequency.value=48;const rl=c.createBiquadFilter();rl.type='lowpass';rl.frequency.value=160;const rg=c.createGain();rg.gain.value=.5;r.connect(rl);rl.connect(rg);rg.connect(g);r.start();nodes.push(r);
    const lfo=c.createOscillator();lfo.frequency.value=13;const lg=c.createGain();lg.gain.value=260;lfo.connect(lg);lg.connect(lp.frequency);lfo.start();nodes.push(lfo);
  }else if(kind==='wind'){ // airy wind under the umbrella: band-passed noise sweeping slowly
    const s=src(),bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=700;bp.Q.value=1.6;s.connect(bp);bp.connect(g);
    const lfo=c.createOscillator();lfo.frequency.value=.35;const lg=c.createGain();lg.gain.value=420;lfo.connect(lg);lg.connect(bp.frequency);lfo.start();nodes.push(lfo);
    const s2=src(),hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=3500;const g2=c.createGain();g2.gain.value=.25;s2.connect(hp);hp.connect(g2);g2.connect(g);
  }else if(kind==='slide'){ // rainbow slide: soft swoosh + gliding shimmer + sparkle twinkles
    const s=src(),bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2400;bp.Q.value=2.5;const sg=c.createGain();sg.gain.value=.6;s.connect(bp);bp.connect(sg);sg.connect(g);
    const o1=c.createOscillator();o1.type='sine';o1.frequency.setValueAtTime(1320,c.currentTime);o1.frequency.linearRampToValueAtTime(520,c.currentTime+4.2);
    const tr=c.createOscillator();tr.frequency.value=9;const tg=c.createGain();tg.gain.value=30;tr.connect(tg);tg.connect(o1.frequency);
    const og=c.createGain();og.gain.value=.22;o1.connect(og);og.connect(g);o1.start();tr.start();nodes.push(o1,tr);
    const tw=setInterval(()=>{if(!on())return;const t=c.currentTime;[0,.06,.12].forEach((d,j)=>note(g,t+d,mtof(88+((Math.random()*8)|0)+j*4),.12,{type:'triangle',vol:.35,a:.002,r:.08}))},260);nodes.push({stop(){clearInterval(tw)}});
  }
  return{
    set(v,ramp=.25){try{g.gain.cancelScheduledValues(c.currentTime);g.gain.setValueAtTime(g.gain.value,c.currentTime);g.gain.linearRampToValueAtTime(v,c.currentTime+ramp)}catch(e){}},
    stop(fade=.35){this.set(0,fade);setTimeout(()=>{nodes.forEach(n=>{try{n.stop()}catch(e){}});try{g.disconnect()}catch(e){}},fade*1000+120)}
  };
};

/* ---- one-shot effects ---- */
AU.fx=(n)=>{
  const c=C(),o=out();if(!c||!o||!on())return;const t=c.currentTime+.01;
  const clink=(at,f,v)=>{[1,2.76,5.4,8.9].forEach((m,j)=>note(o,at,f*m,.18-j*.03,{type:'sine',vol:v/(j+1),a:.001,r:.12}))};
  switch(n){
    case'coinin':{ // coin slides into the slot: scrape + two metallic clicks
      const s=c.createBufferSource();s.buffer=nbuf(c);const hp=c.createBiquadFilter();hp.type='bandpass';hp.frequency.setValueAtTime(5200,t);hp.frequency.linearRampToValueAtTime(2600,t+.18);hp.Q.value=3;
      const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.22);s.connect(hp);hp.connect(g);g.connect(o);s.start(t);s.stop(t+.3);
      clink(t+.02,1850,.07);clink(t+.2,1500,.06);break}
    case'coindrop':{ // coin falls through the mechanism: bouncing clinks then a thunk in the box
      let at=t,gap=.16,v=.06;for(let k=0;k<6;k++){clink(at,1300+((k*173)%400),v);at+=gap;gap*=.68;v*=.78}
      const k2=c.createOscillator(),g2=c.createGain();k2.frequency.setValueAtTime(220,at);k2.frequency.exponentialRampToValueAtTime(70,at+.12);g2.gain.setValueAtTime(.12,at);g2.gain.exponentialRampToValueAtTime(.0001,at+.18);k2.connect(g2);g2.connect(o);k2.start(at);k2.stop(at+.2);
      note(o,at+.12,988,.08,{type:'square',vol:.035});note(o,at+.2,1319,.3,{type:'square',vol:.035});break}
    case'jetstart':{note(o,t,90,.6,{type:'sawtooth',vol:.05,f2:320,lp:900});hit(o,t,{vol:.08,dur:.5,f:1200,type:'lowpass'});break}
    case'land':{const k=c.createOscillator(),g=c.createGain();k.frequency.setValueAtTime(140,t);k.frequency.exponentialRampToValueAtTime(45,t+.18);g.gain.setValueAtTime(.26,t);g.gain.exponentialRampToValueAtTime(.0001,t+.3);k.connect(g);g.connect(o);k.start(t);k.stop(t+.35);hit(o,t,{vol:.12,dur:.35,f:700,type:'lowpass'});break}
    case'softland':{note(o,t,180,.18,{type:'sine',vol:.12,f2:80});hit(o,t,{vol:.06,dur:.25,f:900,type:'lowpass'});break}
    case'pop':{hit(o,t,{vol:.12,dur:.16,f:900,type:'bandpass'});note(o,t+.02,520,.12,{type:'triangle',vol:.05,f2:880});break}
    case'jump':{note(o,t,262,.16,{type:'square',vol:.045,f2:700,a:.003,r:.06});break}
    case'stomp':{note(o,t,160,.08,{type:'square',vol:.04,f2:70,a:.002,r:.04});hit(o,t,{vol:.05,dur:.06,f:1200,type:'lowpass'});break}
    case'boing':{note(o,t,330,.35,{type:'triangle',vol:.07,f2:880});break}
  }
};
})();
