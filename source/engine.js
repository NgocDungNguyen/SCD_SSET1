'use strict';
/* ============ Duo Sharing — cinematic deck engine ============ */
(function(){
const W=1440,H=810;
const $=(s,r=document)=>r.querySelector(s);
const mk=(tag,cls,css,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(css)e.style.cssText=css;if(html!=null)e.innerHTML=html;return e};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const D=window.D={W,H,mk,$,clamp};
const REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
D.reduced=REDUCED;

/* ---------- easing ---------- */
const E=D.E={out:'cubic-bezier(.16,1,.3,1)',io:'cubic-bezier(.76,0,.24,1)',sm:'cubic-bezier(.4,0,.2,1)',back:'cubic-bezier(.34,1.56,.64,1)',lin:'linear',in:'cubic-bezier(.7,0,.84,0)'};
const HAS_LINEAR=(()=>{try{return CSS.supports('animation-timing-function','linear(0,1)')}catch(e){return false}})();
D.spring=function(zeta=.55,w0=10,n=56){ // remotion-style spring → CSS linear()
  const T=Math.min(2.4,6/(zeta*w0));const p=[];
  for(let i=0;i<=n;i++){const t=T*i/n;let y;
    if(zeta<1){const wd=w0*Math.sqrt(1-zeta*zeta);y=1-Math.exp(-zeta*w0*t)*(Math.cos(wd*t)+zeta*w0/wd*Math.sin(wd*t))}
    else y=1-Math.exp(-w0*t)*(1+w0*t);p.push(+y.toFixed(4))}
  p[n]=1;return{ease:HAS_LINEAR?'linear('+p.join(',')+')':E.back,dur:T*1000}
};
const SP={pop:D.spring(.5,11),soft:D.spring(.7,9),bounce:D.spring(.38,12),snap:D.spring(.62,14)};
D.SP=SP;

/* ---------- entrance presets ---------- */
const PR={
  rise:o=>[[{opacity:0,transform:`translateY(${o.y??36}px)`},{opacity:1,transform:'none'}],o.d??900,E.out],
  fade:o=>[[{opacity:0},{opacity:1}],o.d??700,E.sm],
  mask:o=>[[{transform:`translateY(${o.y??112}%) rotate(${o.r??2}deg)`},{transform:'none'}],o.d??1050,E.out],
  blur:o=>[[{opacity:0,filter:'blur(22px)',transform:'scale(1.06)'},{opacity:1,filter:'blur(0)',transform:'none'}],o.d??1000,E.out],
  slideR:o=>[[{opacity:0,transform:`translateX(${o.x??90}px)`,filter:'blur(8px)'},{opacity:1,transform:'none',filter:'blur(0)'}],o.d??900,E.out],
  slideL:o=>[[{opacity:0,transform:`translateX(${-(o.x??90)}px)`,filter:'blur(8px)'},{opacity:1,transform:'none',filter:'blur(0)'}],o.d??900,E.out],
  pop:o=>[[{opacity:0,transform:`scale(${o.s??.55}) translateY(${o.y??14}px)`},{opacity:1,transform:'none'}],o.d??SP.pop.dur,SP.pop.ease],
  bounce:o=>[[{opacity:0,transform:`scale(${o.s??.3})`},{opacity:1,transform:'none'}],o.d??SP.bounce.dur,SP.bounce.ease],
  drop:o=>[[{opacity:0,transform:`translateY(${-(o.y??70)}px) scale(.96)`},{opacity:1,transform:'none'}],o.d??SP.soft.dur,SP.soft.ease],
  tilt:o=>[[{opacity:0,transform:`translateY(${o.y??70}px) rotate(${o.r??-7}deg) scale(.92)`},{opacity:1,transform:'none'}],o.d??1000,E.out],
  growX:o=>[[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],o.d??900,E.out],
  growY:o=>[[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],o.d??900,E.out],
  clipR:o=>[[{clipPath:`inset(0 100% 0 0 round ${o.r??12}px)`},{clipPath:`inset(0 0 0 0 round ${o.r??12}px)`}],o.d??1100,E.io],
  clipL:o=>[[{clipPath:`inset(0 0 0 100% round ${o.r??12}px)`},{clipPath:`inset(0 0 0 0 round ${o.r??12}px)`}],o.d??1100,E.io],
  clipU:o=>[[{clipPath:`inset(100% 0 0 0 round ${o.r??12}px)`},{clipPath:`inset(0 0 0 0 round ${o.r??12}px)`}],o.d??1100,E.io],
  clipD:o=>[[{clipPath:`inset(0 0 100% 0 round ${o.r??12}px)`},{clipPath:`inset(0 0 0 0 round ${o.r??12}px)`}],o.d??1100,E.io],
  iris:o=>[[{clipPath:`circle(0% at 50% 50%)`},{clipPath:`circle(78% at 50% 50%)`}],o.d??1200,E.io],
  wipeUp:o=>[[{clipPath:'inset(0 0 100% 0)',opacity:.3},{clipPath:'inset(0 0 0 0)',opacity:1}],o.d??1000,E.out],
  flicker:o=>[[{opacity:0},{opacity:1,offset:.1},{opacity:.2,offset:.2},{opacity:1,offset:.3},{opacity:.4,offset:.4},{opacity:1}],o.d??600,'steps(1,end)'],
  none:o=>[[{opacity:1},{opacity:1}],1,E.lin]
};
D.PR=PR;
D.run=function(el,name,delay=0,o={}){
  const [k,d,e]=PR[name](o||{});
  if(REDUCED)return el.animate([{opacity:0},{opacity:1}],{duration:1,delay:Math.min(delay,60),fill:'both'});
  return el.animate(k,{duration:d,delay,easing:e,fill:'both'});
};

/* ---------- counters / raf ---------- */
D.fmt=(v,o)=>{const d=o.dec||0;let s=v.toFixed(d);if(o.comma)s=s.replace(/\B(?=(\d{3})+(?!\d))/g,',');return(o.pre||'')+s+(o.suf||'')};

/* ---------- slide builder ---------- */
class B{
  constructor(root,def){this.root=root;this.def=def;this.q=[];this.an=[];this.cnt=[];this.fxs=[];this.rafs=new Set();this.loops=[];this.timers=[];this.alive=true;this.played=false}
  add(el,preset,at=0,o){if(el.parentNode!==this.root&&!el.parentNode)this.root.appendChild(el);this.q.push({el,preset,at,o:o||{}});return el}
  put(parent,el){parent.appendChild(el);return el}
  fx(fn){this.fxs.push(fn)}
  anim(el,preset,at=0,o){this.q.push({el,preset,at,o:o||{},pre:true});return el}
  count(el,to,{from=0,at=0,dur=1600,dec=0,comma=0,pre='',suf=''}={}){this.cnt.push({el,from,to,at,dur,fmt:{dec,comma,pre,suf}});el.textContent=D.fmt(from,{dec,comma,pre,suf});return el}
  raf(fn){this.rafs.add(fn);return fn}
  loop(el,kf,opt){const a=el.animate(kf,Object.assign({iterations:Infinity,easing:'ease-in-out'},opt));this.loops.push(a);return a}
  later(fn,ms){const t=setTimeout(()=>{if(this.alive)fn()},ms);this.timers.push(t)}
  play(base=0){
    this.played=true;
    for(const it of this.q){const a=D.run(it.el,it.preset,base+it.at,it.o);this.an.push(a)}
    for(const f of this.fxs){const r=f(base);(Array.isArray(r)?r:[r]).forEach(x=>x&&this.an.push(x))}
    for(const c of this.cnt){const t0=performance.now()+base+c.at;
      const step=now=>{if(!this.alive)return;const p=clamp((now-t0)/c.dur);const e=1-Math.pow(1-p,4);c.el.textContent=D.fmt(c.from+(c.to-c.from)*e,c.fmt);if(p<1&&!c.done)requestAnimationFrame(step);else c.el.textContent=D.fmt(c.to,c.fmt)};
      c.step=step;requestAnimationFrame(step)}
    if(this.onplay)this.onplay(base);
  }
  finish(){for(const a of this.an){try{a.finish()}catch(e){}}for(const c of this.cnt){c.done=true;c.el.textContent=D.fmt(c.to,c.fmt)}if(this.onfinish)this.onfinish()}
  destroy(){this.alive=false;this.timers.forEach(clearTimeout);this.loops.forEach(a=>{try{a.cancel()}catch(e){}});this.an.forEach(a=>{try{a.cancel()}catch(e){}});this.rafs.clear();if(this.ondestroy)this.ondestroy()}
}
D.B=B;

/* ---------- text helpers ---------- */
// fit element width to target by adjusting letter-spacing (n chars)
D.fitLS=function(el,target,min=-2,max=40){
  el.style.letterSpacing='0px';const w=el.getBoundingClientRect().width/D.scale;const n=[...el.textContent].length;
  if(n<2)return;const ls=(target-w)/(n-1);el.style.letterSpacing=clamp(ls,min,max)+'px';
};

/* ---------- state ---------- */
const stage=$('#stage'),SLW=$('#slides'),bgEl=$('#bg'),hud=$('#hud'),hLv=$('#hLv'),hName=$('#hName'),hSeg=$('#hseg'),hP=$('#hP'),hCnt=$('#hCnt'),ui=$('#ui'),toast=$('#toast'),blackEl=$('#black');
let scale=1;D.scale=1;
let cur=-1,inst=null,tr=null,started=false,stepI=0,busy=false;
let slides=[];
const N=()=>slides.length;

function fit(){
  const vw=innerWidth,vh=innerHeight;scale=Math.min(vw/W,vh/H);D.scale=scale;
  stage.style.transform=`translate(${(vw-W*scale)/2}px,${(vh-H*scale)/2}px) scale(${scale})`;
}
addEventListener('resize',fit);fit();

/* ---------- background world ---------- */
const b1=$('#b1'),b2=$('#b2');
function hash(n){let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function setBg(def,i){
  const r1=hash(i+1),r2=hash(i+99),r3=hash(i+7);
  b1.style.transform=`translate(${420+r1*520}px,${-760+r2*420}px) scale(${.85+r3*.5})`;
  b2.style.transform=`translate(${-820+r2*520}px,${120+r1*420}px) scale(${.8+r3*.55})`;
  hud.classList.toggle('off',def.hud===false);
  document.body.dataset.world=def.world||'it';
}

/* ---------- HUD (level strip, top) ---------- */
const GL='█▓▒░<>/\\|{}[]#@%&*+=~';
let scr=null;
function scrambleTo(el,text){
  cancelAnimationFrame(scr);if(REDUCED){el.textContent=text;return}
  const t0=performance.now(),dur=560,len=Math.max(text.length,1);
  const f=now=>{const p=clamp((now-t0)/dur);let s='';
    for(let i=0;i<text.length;i++){const lock=i/len<p*1.25;s+=text[i]===' '||lock?text[i]:GL[(Math.random()*GL.length)|0]}
    el.textContent=s;if(p<1)scr=requestAnimationFrame(f);else el.textContent=text};
  scr=requestAnimationFrame(f);
}
let lastLv='',lvRange={};
const NLV=7;
for(let i=0;i<NLV;i++){const s=document.createElement('s');s.innerHTML='<b></b>';hSeg.appendChild(s)}
function calcLv(){lvRange={};slides.forEach((d,i)=>{if(d.lv){const r=lvRange[d.lv]||(lvRange[d.lv]=[i,i]);r[1]=i}})}

const PL={pu:['P1','HA LINH'],it:['P2','JUNE'],nu:['P1+P2','LINH × JUNE']};
function setHud(def,i){
  const lv=def.lv||0;
  const key=lv+'|'+(def.lvName||'');
  if(key!==lastLv){lastLv=key;hLv.textContent=lv?'LV '+String(lv).padStart(2,'0'):'LV 00';scrambleTo(hName,def.lvName||'WELCOME')}
  const segs=hSeg.children;
  for(let k=1;k<=NLV;k++){
    const r=lvRange[k];let p=0;
    if(r){p=lv>k?1:lv===k?clamp((i-r[0]+1)/(r[1]-r[0]+1)):0}else p=lv>k?1:0;
    segs[k-1].firstChild.style.transform=`scaleX(${p})`;segs[k-1].classList.toggle('on',lv===k)}
  const w=def.world==='pu'?'pu':def.world==='it'?'it':'nu';
  const pl=PL[w];hP.innerHTML=`<b>${pl[0]}</b> ${pl[1]}`;hP.dataset.w=w;
  hCnt.innerHTML=`<b>${String(i+1).padStart(2,'0')}</b>/${N()}`;
}

/* ---------- toast ---------- */
let tt=0;D.toast=function(msg){toast.textContent=msg;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),1600)};

/* ---------- preload ---------- */
const pre=new Map();
function preload(i){const d=slides[i];if(!d||!d.imgs)return;for(const s of d.imgs){if(pre.has(s))continue;const im=new Image();im.decoding='async';im.src=s;pre.set(s,im);if(im.decode)im.decode().catch(()=>{})}}
D.preload=preload;

/* ---------- transitions ---------- */
const pix=$('#pix');for(let i=0;i<24*14;i++)pix.appendChild(document.createElement('i'));
const fxBarT=$('#barT'),fxBarB=$('#barB'),flash=$('#flash'),ring=$('#ring'),edge=$('#edge'),slit=$('#slit');
function bars(d,peak=1){if(REDUCED)return[];
  const k=[{transform:'scaleY(0)'},{transform:`scaleY(${peak})`,offset:.34},{transform:`scaleY(${peak})`,offset:.62},{transform:'scaleY(0)'}];
  const o={duration:d,easing:E.io,fill:'both'};return[fxBarT.animate(k,o),fxBarB.animate(k,o)]}
function a(el,k,o){return el.animate(k,Object.assign({fill:'both'},o))}
function fadeOut(A,d,delay=.12,len=.5){return A?a(A,[{opacity:1},{opacity:0}],{duration:d*len,delay:d*delay,easing:E.sm}):null}
function barsPolygon(p,n=9,stag=.55){ // p in 0..1 → polygon string of vertical bars
  const w=100/n;let pts=[];
  for(let i=0;i<n;i++){const pi=clamp((p-i/(n-1)*stag)/(1-stag));const x0=i*w,x1=x0+w*pi;
    pts.push(`${x0}% 0%`,`${x1}% 0%`,`${x1}% 100%`,`${x0}% 100%`);
    if(i<n-1)pts.push(`${x0}% 100%`)}
  return `polygon(${pts.join(',')})`;
}
const TR={
  push(A,Bl,o){const d=950,dir=o.dir||1;
    const out=[];A&&out.push(a(A,[{transform:'translateX(0)',filter:'blur(0)',opacity:1},{transform:`translateX(${-dir*60}%)`,filter:'blur(16px)',opacity:0}],{duration:d,easing:E.io}));
    out.push(a(Bl,[{transform:`translateX(${dir*100}%)`,filter:'blur(16px)'},{transform:'none',filter:'blur(0)'}],{duration:d,easing:E.io}));
    edge.style.left=dir>0?'100%':'0%';
    out.push(a(edge,[{left:dir>0?'102%':'-2%',opacity:0},{opacity:.9,offset:.35},{left:dir>0?'-2%':'102%',opacity:0}],{duration:d,easing:E.io}));
    return{out,d,base:d*.52}},
  slit(A,Bl,o){const d=1150;const out=[];
    if(A){A.style.zIndex=3;Bl.style.zIndex=2;
      out.push(a(A,[{clipPath:'inset(0 0 0 0)',filter:'brightness(1)'},{clipPath:'inset(49.6% 0 49.6% 0)',filter:'brightness(1.5)',offset:.58},{clipPath:'inset(49.6% 0 49.6% 0)',filter:'brightness(1.5)'}],{duration:d,easing:E.io}));}
    out.push(a(Bl,[{transform:'scale(1.06)',opacity:.6},{transform:'none',opacity:1}],{duration:d,easing:E.out}));
    out.push(a(slit,[{opacity:0,transform:'scaleX(.05)'},{opacity:1,transform:'scaleX(1)',offset:.55},{opacity:1,transform:'scaleX(1)',offset:.72},{opacity:0,transform:'scaleX(1)'}],{duration:d,easing:E.io}));
    return{out,d,base:d*.5}},
  iris(A,Bl,o){const d=1150;const out=[];const cx=o.cx??50,cy=o.cy??50;
    out.push(a(Bl,[{clipPath:`circle(0% at ${cx}% ${cy}%)`},{clipPath:`circle(80% at ${cx}% ${cy}%)`}],{duration:d,easing:E.io}));
    A&&out.push(a(A,[{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.12)'}],{duration:d*.55,delay:d*.18,easing:E.sm}));
    const px=cx/100*W,py=cy/100*H,R=Math.hypot(Math.max(px,W-px),Math.max(py,H-py))*1.02;
    ring.style.left=px+'px';ring.style.top=py+'px';
    out.push(a(ring,[{width:'0px',height:'0px',marginLeft:'0px',marginTop:'0px',opacity:1},{width:2*R+'px',height:2*R+'px',marginLeft:-R+'px',marginTop:-R+'px',opacity:.9,offset:.9},{width:2*R+'px',height:2*R+'px',marginLeft:-R+'px',marginTop:-R+'px',opacity:0}],{duration:d,easing:E.io}));
    return{out,d,base:d*.42}},
  blinds(A,Bl,o){const d=1150;const out=[];const kf=[];const n=24;
    for(let i=0;i<=n;i++){const t=i/n;const p=E.io&&(t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2);kf.push({clipPath:barsPolygon(p),offset:t})}
    out.push(a(Bl,kf,{duration:d,easing:'linear'}));
    A&&out.push(a(A,[{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(10px)'}],{duration:d*.6,delay:d*.1,easing:E.sm}));
    return{out,d,base:d*.45}},
  zoom(A,Bl,o){const d=1050,dir=o.dir||1;const out=[];
    A&&out.push(a(A,[{transform:'scale(1)',filter:'blur(0)',opacity:1},{transform:dir>0?'scale(2.2)':'scale(.55)',filter:'blur(18px)',opacity:0}],{duration:d,easing:E.io}));
    out.push(a(Bl,[{transform:dir>0?'scale(.55)':'scale(2.2)',filter:'blur(18px)',opacity:0},{transform:'none',filter:'blur(0)',opacity:1}],{duration:d,easing:E.io}));
    out.push(...bars(d,1));return{out,d,base:d*.5}},
  diag(A,Bl,o){const d=1000;const out=[];
    out.push(a(Bl,[{clipPath:'polygon(0% 0%,0% 0%,-30% 100%,0% 100%)'},{clipPath:'polygon(0% 0%,130% 0%,100% 100%,0% 100%)'}],{duration:d,easing:E.io}));
    A&&out.push(a(A,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX(-4%)'}],{duration:d*.6,delay:d*.15,easing:E.sm}));
    edge.style.left='0';out.push(a(edge,[{left:'-6%',opacity:0},{opacity:1,offset:.25},{left:'112%',opacity:0}],{duration:d,easing:E.io}));
    return{out,d,base:d*.45}},
  rgb(A,Bl,o){const d=950;const out=[];
    out.push(a(Bl,[{opacity:0,transform:'scale(1.04)'},{opacity:0,offset:.45},{opacity:1,transform:'none'}],{duration:d,easing:E.out}));
    A&&out.push(a(A,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.97)'}],{duration:d*.5,easing:E.sm}));
    SLW.style.filter='url(#rgbsplit)';
    const R=$('#rgbR'),Bf=$('#rgbB');const t0=performance.now();
    const f=now=>{const p=(now-t0)/d;if(p>=1){R.setAttribute('dx',0);Bf.setAttribute('dx',0);return}
      const k=Math.sin(p*Math.PI);R.setAttribute('dx',(-26*k).toFixed(1));Bf.setAttribute('dx',(26*k).toFixed(1));requestAnimationFrame(f)};
    requestAnimationFrame(f);
    return{out,d,base:d*.5,clean(){SLW.style.filter=''}}},
  flash(A,Bl,o){const d=1150;const out=[];
    out.push(a(Bl,[{opacity:0,transform:'scale(1.08)'},{opacity:0,offset:.42},{opacity:1,transform:'none'}],{duration:d,easing:E.out}));
    A&&out.push(a(A,[{opacity:1,transform:'none',filter:'brightness(1)'},{opacity:.0,transform:'scale(1.05)',filter:'brightness(1.8)'}],{duration:d*.5,easing:E.sm}));
    out.push(a(flash,[{opacity:0,transform:'scale(1.1)'},{opacity:1,offset:.4,transform:'scale(1)'},{opacity:0,transform:'scale(.96)'}],{duration:d,easing:E.sm}));
    out.push(...bars(d,.7));return{out,d,base:d*.5}},
  pixel(A,Bl,o){const d=1100;const out=[];
    const cells=[...pix.children];const n=cells.length;
    cells.forEach((c,i)=>{const r=Math.random()*.42,col=i%24,row=(i/24)|0;const ds=(col/24*.15+r);
      out.push(a(c,[{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.5},{opacity:0}],{duration:d*.52,delay:d*.04+ds*d*.9,easing:'steps(2,end)'}))});
    A&&out.push(a(A,[{opacity:1},{opacity:1,offset:.5},{opacity:0,offset:.51},{opacity:0}],{duration:d,easing:'linear'}));
    out.push(a(Bl,[{opacity:0},{opacity:0,offset:.5},{opacity:1,offset:.52},{opacity:1}],{duration:d,easing:'linear'}));
    return{out,d:d*1.3,base:d*.52}},
  crt(A,Bl,o){const d=1100;const out=[];
    if(A){A.style.zIndex=3;Bl.style.zIndex=2;
      out.push(a(A,[{transform:'scale(1,1)',filter:'brightness(1)',opacity:1},{transform:'scale(1,.012)',filter:'brightness(3)',opacity:1,offset:.46},{transform:'scale(.01,.012)',filter:'brightness(4)',opacity:0,offset:.62},{opacity:0,transform:'scale(.01,.012)'}],{duration:d,easing:'cubic-bezier(.7,0,.3,1)'}))}
    out.push(a(Bl,[{opacity:0,transform:'scale(1.03)'},{opacity:0,offset:.5},{opacity:1,transform:'none'}],{duration:d,easing:E.out}));
    out.push(a(slit,[{opacity:0,transform:'scaleX(1)'},{opacity:1,offset:.46,transform:'scaleX(1)'},{opacity:0,transform:'scaleX(.02)',offset:.66},{opacity:0}],{duration:d,easing:'linear'}));
    return{out,d,base:d*.52}},
  coin(A,Bl,o){const d=1000,dir=o.dir||1;const out=[];
    SLW.style.perspective='1500px';
    if(A)out.push(a(A,[{transform:'rotateY(0)',opacity:1},{transform:`rotateY(${-90*dir}deg) scale(.9)`,opacity:1,offset:.5},{transform:`rotateY(${-90*dir}deg) scale(.9)`,opacity:0}],{duration:d,easing:E.io}));
    out.push(a(Bl,[{transform:`rotateY(${90*dir}deg) scale(.9)`,opacity:0},{transform:`rotateY(${90*dir}deg) scale(.9)`,opacity:0,offset:.5},{transform:`rotateY(${90*dir}deg) scale(.9)`,opacity:1,offset:.51},{transform:'none',opacity:1}],{duration:d,easing:E.io}));
    out.push(...bars(d,.4));
    return{out,d,base:d*.5}},
  bleed(A,Bl,o){const d=1400;const out=[];
    const band=mk('div','', 'position:absolute;top:-10%;bottom:-10%;left:0;width:300%;z-index:73;pointer-events:none;background:linear-gradient(90deg,transparent 0%,rgba(122,26,130,.95) 22%,#e61d29 40%,#f2b441 50%,#e61d29 60%,rgba(122,26,130,.95) 78%,transparent 100%);transform:skewX(-14deg)');
    $('#fx').appendChild(band);
    out.push(a(band,[{transform:'translateX(-100%) skewX(-14deg)'},{transform:'translateX(-33%) skewX(-14deg)'}],{duration:d,easing:E.io}));
    out.push(a(Bl,[{opacity:0},{opacity:0,offset:.47},{opacity:1,offset:.53},{opacity:1}],{duration:d,easing:'linear'}));
    A&&out.push(a(A,[{opacity:1},{opacity:1,offset:.47},{opacity:0,offset:.53},{opacity:0}],{duration:d,easing:'linear'}));
    out.push(...bars(d,.5));
    return{out,d,base:d*.52,clean(){band.remove()}}}
};
const ORDER=['push','slit','iris','blinds','zoom','diag','rgb','flash','coin','pixel'];
function pickKind(from,to,jump){
  const A=slides[from],B=slides[to];
  if(from<0)return'flash';
  if(B&&B.trIn&&!(to<from))return B.trIn;
  if(A&&A.trOut&&!(to<from))return A.trOut;
  if(jump)return'flash';
  if(A&&B&&A.world!==B.world&&A.world!=='nu'&&B.world!=='nu')return'bleed';
  if(to<from)return['push','zoom','slit','diag'][to%4];
  return ORDER[(to*7+3)%ORDER.length];
}

/* ---------- navigation ---------- */
function mountSlide(i,stepStart){
  const def=slides[i];const el=mk('div','slide '+(def.world||'it'));el.dataset.n=def.n;SLW.appendChild(el);
  const b=def.build(el,{step:stepStart||0});
  if(def.cameo&&D.PX&&D.PX.cameo){try{D.PX.cameo(b,el,def.cameo)}catch(e){console.error(e)}}
  return{def,el,b,i};
}
function destroyInst(x){if(!x)return;try{x.b.destroy()}catch(e){console.error(e)}x.el.remove()}
function cleanFx(){
  [ring,edge,slit,flash,...pix.children].forEach(e=>{e.getAnimations().forEach(a=>a.cancel())});SLW.style.perspective='';
  [fxBarT,fxBarB].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));
  SLW.style.filter='';$('#rgbR')&&$('#rgbR').setAttribute('dx',0);$('#rgbB')&&$('#rgbB').setAttribute('dx',0);
}
function skipTr(){if(!tr)return;const t=tr;tr=null;t.fin()}

function goTo(i,{jump=false,fromBack=false}={}){
  i=clamp(i,0,N()-1);if(i===cur&&inst)return;
  skipTr();
  const old=inst,prevIdx=cur;
  const back=prevIdx>=0&&i<prevIdx&&!jump;
  const nx=mountSlide(i,back?(slides[i].steps?slides[i].steps-1:0):0);
  stepI=back&&slides[i].steps?slides[i].steps-1:0;
  const kind=pickKind(prevIdx,i,jump);
  const dir=back?-1:1;
  cur=i;inst=nx;
  setBg(slides[i],i);setHud(slides[i],i);
  try{D.AU&&D.AU.music(slides[i].music)}catch(e){}
  preload(i+1);preload(i+2);preload(i-1);
  // transition
  D.sfx&&D.sfx(kind==='pixel'||kind==='crt'?'crt':kind==='coin'?'coin':'whoosh');
  const o=TR[kind](old?old.el:null,nx.el,{dir});
  const finish=()=>{
    if(o.clean)o.clean();
    old&&destroyInst(old);
    nx.el.style.cssText='';nx.el.getAnimations().forEach(x=>{try{x.cancel()}catch(e){}});
    cleanFx();
    $('#fx').querySelectorAll('div[style*="skewX"]').forEach(e=>e.remove());
    tr=null;busy=false;
  };
  busy=true;
  const base=REDUCED?0:o.base;
  nx.b.play(base);
  const t={fin(){try{o.out.forEach(x=>x&&x.finish&&x.finish())}catch(e){}try{nx.b.finish()}catch(e){}finish()}};
  tr=t;
  Promise.all(o.out.filter(Boolean).map(x=>x.finished.catch(()=>{}))).then(()=>{if(tr===t){finish()}});
}
D.goTo=goTo;D.finish=()=>{skipTr()};

function next(){
  if(!started)return;
  if(tr){skipTr();}
  const d=slides[cur];
  if(d&&d.steps&&stepI<d.steps-1){stepI++;inst.b.step&&inst.b.step(stepI,1);D.sfx&&D.sfx('select');return}
  if(cur<N()-1)goTo(cur+1);else D.toast('END · thank you')
}
function prev(){
  if(!started)return;
  if(tr){skipTr();}
  const d=slides[cur];
  if(d&&d.steps&&stepI>0){stepI--;inst.b.step&&inst.b.step(stepI,-1);return}
  if(cur>0)goTo(cur-1);
}
D.next=next;D.prev=prev;

/* ---------- fullscreen ---------- */
function isFS(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
async function fullscreen(){
  const de=document.documentElement;
  try{
    if(isFS()){await (document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
    const rq=de.requestFullscreen||de.webkitRequestFullscreen;
    if(!rq)throw 0;
    await rq.call(de);
  }catch(e){D.toast('Fullscreen blocked here · open in its own tab or press F11')}
}
D.fullscreen=fullscreen;

/* ---------- overview ---------- */
const ov=$('#ov');let ovOn=false;
function buildOv(){
  const g=$('#ov .g');g.innerHTML='';
  slides.forEach((d,i)=>{const t=mk('div','t'+(i===cur?' cur':''),'');t.innerHTML=`<img loading="lazy" src="${d.thumb||'th/'+String(i+1).padStart(2,'0')+'.jpg'}" alt=""><span>${String(i+1).padStart(2,'0')}</span>`;
    t.onclick=()=>{toggleOv(false);goTo(i,{jump:true})};g.appendChild(t)});
}
function toggleOv(on){
  ovOn=on??!ovOn;if(ovOn){buildOv();ov.classList.add('on');const c=$('#ov .t.cur');c&&c.scrollIntoView({block:'center'})}else ov.classList.remove('on');
}

/* ---------- number jump ---------- */
let numBuf='',numT=0;
function numKey(d){numBuf+=d;D.toast('GO TO '+numBuf+' ▍');clearTimeout(numT);numT=setTimeout(()=>commitNum(),1600)}
function commitNum(){clearTimeout(numT);const v=parseInt(numBuf,10);numBuf='';if(v>=1&&v<=N()){goTo(v-1,{jump:true})}}

/* ---------- input ---------- */
let blk=false;
function onKey(e){
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  const k=e.key;
  if(!started){if(k==='Enter'||k===' '||k==='ArrowRight'||k==='PageDown'){e.preventDefault();D.start()}return}
  if(ovOn){if(k==='Escape'||k==='g'||k==='G'){toggleOv(false);e.preventDefault()}return}
  switch(k){
    case'ArrowRight':case'ArrowDown':case'PageDown':case' ':case'Spacebar':case'MediaTrackNext':case'n':case'N':
      e.preventDefault();numBuf?commitNum():next();break;
    case'Enter':e.preventDefault();numBuf?commitNum():next();break;
    case'ArrowLeft':case'ArrowUp':case'PageUp':case'Backspace':case'MediaTrackPrevious':case'p':case'P':
      e.preventDefault();numBuf?(numBuf=numBuf.slice(0,-1),D.toast('GO TO '+numBuf+' ▍')):prev();break;
    case'Home':e.preventDefault();goTo(0,{jump:true});break;
    case'End':e.preventDefault();goTo(N()-1,{jump:true});break;
    case'f':case'F':e.preventDefault();fullscreen();break;
    case'g':case'G':e.preventDefault();toggleOv(true);break;
    case'b':case'B':case'.':case'Escape':
      if(k==='Escape'&&!blk)break;
      e.preventDefault();blk=!blk;blackEl.classList.toggle('on',blk);D.vidCtl&&D.vidCtl('blk',blk);break;
    case'h':case'H':document.body.classList.toggle('ui');break;
    case's':case'S':D.sfxToggle&&D.sfxToggle();break;
    case'k':case'K':e.preventDefault();D.vidCtl&&D.vidCtl('pause');break;
    case'm':case'M':e.preventDefault();D.vidCtl&&D.vidCtl('mute');break;
    default:if(/^[0-9]$/.test(k))numKey(k);
  }
}
addEventListener('keydown',onKey);
let idleT=0;
function wake(){document.body.classList.remove('idle');document.body.classList.add('ui');clearTimeout(idleT);idleT=setTimeout(()=>{document.body.classList.add('idle');document.body.classList.remove('ui')},2600)}
addEventListener('mousemove',wake);
stage.addEventListener('click',e=>{if(!started||ovOn)return;if(blk){blk=false;blackEl.classList.remove('on');return}next()});
addEventListener('contextmenu',e=>{if(!started)return;e.preventDefault();prev()});
let tx=0,ty=0;
addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{if(!started)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){dx<0?next():prev()}},{passive:true});
$('#ui').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();({fs:fullscreen,ov:()=>toggleOv(true),pv:prev,nx:next})[b.dataset.a]()});
document.addEventListener('fullscreenchange',fit);

/* ---------- mouse parallax (tilt for frames) ---------- */
let pmx=0,pmy=0,tmx=0,tmy=0;
addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();tmx=clamp(((e.clientX-r.left)/r.width-.5)*2,-1,1);tmy=clamp(((e.clientY-r.top)/r.height-.5)*2,-1,1)},{passive:true});
/* ---------- ambient fx (embers + grain) ---------- */
const emb=$('#embers'),ec=emb.getContext('2d');emb.width=720;emb.height=405;
const spr=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');const r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32);return c})();
const P=[];for(let i=0;i<70;i++)P.push({x:Math.random()*720,y:Math.random()*405,s:.5+Math.random()*2.2,v:4+Math.random()*16,ph:Math.random()*6.28,w:.3+Math.random()*1.2,hue:Math.random()<.7?0:1});
const gr=$('#grain'),gc=gr.getContext('2d');gr.width=360;gr.height=203;
const gi=gc.createImageData(360,203);
let tick=0,lastT=0,gT=0;
function loop(now){
  requestAnimationFrame(loop);
  if(document.hidden)return;
  const dt=Math.min(.05,(now-lastT)/1000||.016);lastT=now;tick+=dt;
  if(document.body.dataset.world==='it'&&!REDUCED){
    ec.clearRect(0,0,720,405);ec.globalCompositeOperation='lighter';
    for(const p of P){p.y-=p.v*dt;p.x+=Math.sin(tick*p.w+p.ph)*8*dt;if(p.y<-10){p.y=415;p.x=Math.random()*720}
      const a=(.22+.4*Math.sin(tick*1.5*p.w+p.ph)**2)*(p.y<90?p.y/90:1);ec.globalAlpha=Math.max(0,a);
      ec.fillStyle=p.hue?'#f2b441':'#ff4a5a';ec.drawImage(spr,p.x-p.s*1.6,p.y-p.s*1.6,p.s*3.2,p.s*3.2)}
    ec.globalAlpha=1;ec.globalCompositeOperation='source-over';
  }
  gT+=dt;if(gT>.07&&!REDUCED){gT=0;const d=gi.data;for(let i=0;i<d.length;i+=4){const v=(Math.random()*255)|0;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}gc.putImageData(gi,0,0)}
  if(!REDUCED&&inst){pmx+=(tmx-pmx)*.08;pmy+=(tmy-pmy)*.08;if(Math.abs(pmx-tmx)+Math.abs(pmy-tmy)>.002||inst.el._px!==1){inst.el.style.setProperty('--mx',pmx.toFixed(3));inst.el.style.setProperty('--my',pmy.toFixed(3));inst.el._px=1}}
  // per-slide raf hooks
  if(inst&&inst.b&&inst.b.rafs)for(const f of inst.b.rafs)f(now,dt);
}
requestAnimationFrame(loop);

/* ---------- boot ---------- */
D.setSlides=s=>{slides=s;calcLv()};
D.start=function(){
  if(started)return;started=true;
  D.sfxInit&&D.sfxInit();
  const sp=$('#splash');sp.classList.add('out');setTimeout(()=>sp.remove(),1000);
  stage.classList.add('on');ui.style.display='flex';wake();
  fullscreen();
  try{window.focus()}catch(e){}
  const q=parseInt((location.hash||'').replace('#',''),10);
  goTo(q>=1&&q<=N()?q-1:0,{jump:true});
};
D.cur=()=>cur;D.inst=()=>inst;D.stepI=()=>stepI;D.isStarted=()=>started;
addEventListener('hashchange',()=>{const q=parseInt((location.hash||'').replace('#',''),10);if(started&&q>=1&&q<=N())goTo(q-1,{jump:true})});
$('#splash .go').addEventListener('click',e=>{e.stopPropagation();D.start()});
})();
