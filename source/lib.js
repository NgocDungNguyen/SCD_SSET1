'use strict';
/* ============ components, layout helpers, sfx ============ */
(function(){
const {mk,E,SP,clamp}=D;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const A=window.__A||{};
D.A=(n,k)=>{const l=(A[n]&&A[n].assets)||[];return k==null?l.map(x=>x.f):(l[k]&&l[k].f)};
D.dim=f=>{for(const n in A){for(const x of A[n].assets)if(x.f===f)return[x.w,x.h]}return[4,3]};
const DIMS={};for(const n in A)for(const x of A[n].assets)DIMS[x.f]=[x.w,x.h];
D.ar=f=>{const d=DIMS[f];return d?d[0]/d[1]:4/3};

/* ---------- sfx (tiny WebAudio synth) ---------- */
let ac=null,sndOn=true;
const ctx=()=>{if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}return ac};
function tone(f,t0,dur,type='square',vol=.05,f2){const c=ctx();if(!c)return;const t=c.currentTime+t0;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.05)}
function noise(t0,dur,vol=.05,f0=600,f1=3200){const c=ctx();if(!c)return;const t=c.currentTime+t0;const n=c.sampleRate*dur|0,buf=c.createBuffer(1,n,c.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=buf;const bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.2;bp.frequency.setValueAtTime(f0,t);bp.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.3);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(bp);bp.connect(g);g.connect(c.destination);s.start(t)}
D.sfx=(n,p=0)=>{
  if(!sndOn||document.body.classList.contains('vid-mode'))return;const c=ctx();if(!c)return;
  try{switch(n){
    case'whoosh':noise(0,.55,.07,300,2600);break;
    case'crt':tone(90,0,.35,'sawtooth',.05,40);noise(0,.4,.05,2000,200);break;
    case'coin':tone(988,0,.08,'square',.05);tone(1319,.08,.32,'square',.05);break;
    case'select':tone(660,0,.07,'square',.04);tone(880,.06,.08,'square',.04);break;
    case'blip':tone(300*Math.pow(1.122,p),0,.1,'square',.05);break;
    case'tick':tone(1200,0,.03,'square',.025);break;
    case'power':[262,330,392,523,659,784].forEach((f,i)=>tone(f,i*.07,.16,'square',.04));break;
    case'clear':[392,392,392,523,659,523,659,784].forEach((f,i)=>tone(f,i*.11,.2,'square',.045));break;
    case'zoom':tone(120,0,1.1,'sawtooth',.04,900);noise(0,1.1,.04,200,4000);break;
    case'chime':tone(1047,0,.5,'sine',.06);tone(1568,.1,.6,'sine',.04);break;
    case'bump':tone(180,0,.1,'square',.07,90);break;
  }}catch(e){}
};
D.sfxInit=()=>{const c=ctx();if(c&&c.state==='suspended')c.resume()};
D.sfxToggle=()=>{sndOn=!sndOn;D.toast(sndOn?'♪ SOUND ON':'♪ SOUND OFF');if(sndOn)D.sfx('select');D.AU&&D.AU.refresh()};
D.ac=ctx;D.sndOn=()=>sndOn;

/* ---------- lockup ---------- */
D.lock=function(b,{k='',u='',t='',sub='',cls='',x=64,y=66,at=0,bar=true}={}){
  const lk=mk('div','lk '+cls,`left:${x}px;top:${y}px`);
  const kc=mk('div','kc','',`<i></i>${esc(k)}${u?`<u>· ${esc(u)}</u>`:''}`);
  lk.appendChild(kc);
  const h=mk('h1');
  t.split('|').forEach(line=>{const ln=mk('span','ln');const i=mk('i','','',line.replace(/&(?!amp;)/g,'&amp;').replace(/<(?!\/?em>)/g,'&lt;'));ln.appendChild(i);h.appendChild(ln)});
  lk.appendChild(h);
  let sb=null,br=null;
  if(sub){sb=mk('div','sub','',esc(sub));lk.appendChild(sb)}
  if(bar){br=mk('div','bar');lk.appendChild(br)}
  b.root.appendChild(lk);
  b.anim(kc,'slideR',at,{x:40,d:700});
  [...h.querySelectorAll('.ln>i')].forEach((i,n)=>b.anim(i,'mask',at+120+n*110,{d:1000,y:115,r:3}));
  if(sb)b.anim(sb,'rise',at+420,{y:16,d:800});
  if(br){br.style.transformOrigin='0 50%';b.anim(br,'growX',at+520,{d:900})}
  return lk;
};

/* ---------- photo frame ---------- */
D.fr=function(b,src,x,y,w,h,{pre='clipR',at=0,r=14,cap='',rot=0,kb=1,contain=false,win=false,wt='',d=1,brk=false,o={},zoom=1.34}={}){
  const f=mk('div','fr'+(contain?' contain':'')+(win?' win':''),`left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;--d:${d}`);
  const wr=mk('div','',`position:absolute;inset:0;border-radius:inherit;transform:rotate(${rot}deg)`);
  const tt=mk('div','tt');
  if(win)tt.appendChild(mk('div','bt','','<i></i><i></i><i></i><span>'+esc(wt)+'</span>'));
  const im=mk('div','im');const kbd=mk('div','kb');
  const img=new Image();img.src=src;img.alt='';img.draggable=false;kbd.appendChild(img);im.appendChild(kbd);
  const sh=mk('div','sh');im.appendChild(sh);tt.appendChild(im);
  if(cap)tt.appendChild(mk('div','cap','',esc(cap)));
  if(brk)tt.appendChild(mk('div','brk','','<i></i><i></i><i></i><i></i>'));
  wr.appendChild(tt);f.appendChild(wr);b.root.appendChild(f);
  b.q.push({el:f,preset:'fade',at,o:{d:450}});
  b.q.push({el:f,preset:pre,at,o:Object.assign({r,d:pre.startsWith('clip')?1050:undefined},o)});
  if(!D.reduced){
    b.fx(base=>img.animate([{transform:`scale(${zoom})`},{transform:'scale(1)'}],{duration:1800,delay:base+at,easing:E.out,fill:'both'}));
    b.fx(base=>sh.animate([{transform:'translateX(-130%)'},{transform:'translateX(130%)'}],{duration:1500,delay:base+at+850,easing:E.io,fill:'both'}));
    if(kb){const dir=Math.random()<.5?-1:1;b.loop(kbd,[{transform:'scale(1) translate(0,0)'},{transform:`scale(${1+.05*kb+.02}) translate(${dir*-1.4*kb}%,${-.9*kb}%)`}],{duration:12000+Math.random()*5000,direction:'alternate'})}
  }
  f.img=img;return f;
};
/* cut-out sticker */
D.cut=function(b,src,x,y,w,h,{pre='tilt',at=0,float=0,o={},css='',cls=''}={}){
  const wr=mk('div','a '+cls,`left:${x}px;top:${y}px;width:${w}px;height:${h}px;${css}`);
  const im=new Image();im.src=src;im.alt='';im.draggable=false;im.className='cut';wr.appendChild(im);b.add(wr,pre,at,o);
  if(float&&!D.reduced)b.loop(im,[{transform:'translateY(0) rotate(0)'},{transform:`translateY(${-float}px) rotate(${float/9}deg)`}],{duration:4200+Math.random()*1500,direction:'alternate'});
  return wr;
};

/* ---------- justified collage ---------- */
D.justify=function(ars,rw,rh,gap){
  const n=ars.length;let best=null;
  for(let R=1;R<=Math.min(n,4);R++){
    const tot=ars.reduce((a,c)=>a+c,0);const rows=[];let cur=[],sum=0,done=0;
    for(let i=0;i<n;i++){cur.push(i);sum+=ars[i];const left=n-i-1,rowsLeft=R-rows.length-1;
      if(rows.length<R-1&&(sum>=tot/R*(rows.length+1)-done||left<=rowsLeft)){rows.push(cur);done+=sum;cur=[];sum=0}}
    if(cur.length)rows.push(cur);
    if(rows.length!==R)continue;
    let H=0;const hs=rows.map(r=>{const s=r.reduce((a,i)=>a+ars[i],0);const h=(rw-gap*(r.length-1))/s;H+=h;return h});
    H+=gap*(R-1);const sc=(rh-gap*(R-1))/(H-gap*(R-1));const score=Math.abs(Math.log(sc));
    if(!best||score<best.score)best={score,rows,hs,sc};
  }
  const cells=[];let y=0;
  best.rows.forEach((r,ri)=>{const s=r.reduce((a,i)=>a+ars[i],0);const h=best.hs[ri]*best.sc;let x=0;
    r.forEach(i=>{const w=(rw-gap*(r.length-1))*ars[i]/s;cells[i]={x,y,w,h};x+=w+gap});y+=h+gap});
  return cells;
};
const PRE4=['clipR','clipU','clipL','clipD'];
D.wall=function(b,srcs,rect,{gap=12,at=300,step=130,r=12,caps=[],pre=PRE4,kb=1,rots=null,contain=false}={}){
  const [rx,ry,rw,rh]=rect;
  const cells=D.justify(srcs.map(D.ar),rw,rh,gap);
  return cells.map((c,i)=>D.fr(b,srcs[i],rx+c.x,ry+c.y,c.w,c.h,{pre:pre[i%pre.length],at:at+i*step,r,cap:caps[i]||'',kb,rot:rots?rots[i%rots.length]:0,contain}));
};

/* ---------- stat / chip / ring / sparks ---------- */
D.stat=function(b,{x,y,w,h,num=0,pre='',suf='',dec=0,comma=0,label='',sub='',at=0,cls='',size=96,from=0,numCss=''}){
  const c=mk('div','card '+cls,`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);
  b.add(c,'pop',at,{s:.9,y:24});
  const n=mk('div','num',`position:absolute;left:${x+26}px;top:${y+18}px;font-size:${size}px;color:${cls.includes('hot')||cls.includes('gold')?'inherit':'var(--ac)'};${numCss}`);
  b.root.appendChild(n);b.count(n,num,{from,at:at+250,dur:1500,dec,comma,pre,suf});b.q.push({el:n,preset:'rise',at:at+180,o:{y:26}});
  if(label){const l=mk('div','txt',`left:${x+28}px;top:${y+h-74}px;width:${w-50}px;font-weight:800;font-size:21px;line-height:1.2;${cls.includes('gold')?'color:#1a1206':''}`,esc(label));b.add(l,'rise',at+380,{y:16})}
  if(sub){const l=mk('div','txt m',`left:${x+28}px;top:${y+h-42}px;width:${w-50}px;font-size:14px;line-height:1.3;${cls.includes('gold')?'color:#4a3510':''}`,esc(sub));b.add(l,'rise',at+450,{y:14})}
  return c;
};
D.chip=function(b,text,x,y,{cls='',h=34,at=0,w=0}={}){
  const wd=w||Math.round(text.length*8.4+36);
  const c=mk('div','chip '+cls,`left:${x}px;top:${y}px;height:${h}px;width:${wd}px`,esc(text));b.add(c,'pop',at,{s:.7});return c;
};
D.chips=function(b,list,x,y,{gap=10,at=0,step=70,cls='',h=34}={}){let cx=x;return list.map((t,i)=>{const w=Math.round(t.length*8.4+36);const c=D.chip(b,t,cx,y,{cls:Array.isArray(cls)?cls[i%cls.length]:cls,at:at+i*step,h,w});cx+=w+gap;return c})};
D.ring=function(b,x,y,size,pct,{at=0,sw=14,col='var(--ac)',dur=1800}={}){
  const r=(size-sw)/2,C=2*Math.PI*r;
  const w=mk('div','ring',`left:${x}px;top:${y}px;width:${size}px;height:${size}px`,`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="${sw}"/><circle class="rg" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 ${size/2} ${size/2})" style="filter:drop-shadow(0 0 10px var(--glow))"/></svg>`);
  b.root.appendChild(w);const c=w.querySelector('.rg');
  b.fx(base=>c.animate([{strokeDashoffset:C},{strokeDashoffset:C*(1-pct)}],{duration:dur,delay:base+at,easing:E.io,fill:'both'}));
  return w;
};
D.tag=function(b,text,x,y,{at=0,css=''}={}){const t=mk('div','tag',`left:${x}px;top:${y}px;${css}`,esc(text));b.add(t,'rise',at,{y:12});return t};
D.txt=function(b,html,x,y,w,{cls='',css='',at=0,pre='rise',o={y:20}}={}){const t=mk('div','txt '+cls,`left:${x}px;top:${y}px;width:${w}px;${css}`,html);b.add(t,pre,at,o);return t};
D.sparks=function(b,n=9,seed=1){
  const rnd=(i)=>{const v=Math.sin(i*91.7+seed*13.3)*43758.5453;return v-Math.floor(v)};
  for(let i=0;i<n;i++){
    const star=i%3!==2,sz=star?22+rnd(i)*40:60+rnd(i+9)*90;
    const x=rnd(i+3)*1400,y=rnd(i+5)*770;
    const e=mk('div','sp',`left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;opacity:${star?.55:.28}`,`<img src="img/${star?'d_image26':'d_image25'}.webp" alt="">`);
    b.root.appendChild(e);
    if(!D.reduced){b.loop(e,[{transform:'translateY(0) rotate(0deg)'},{transform:`translateY(${-18-rnd(i)*26}px) rotate(${star?90:20}deg)`}],{duration:5000+rnd(i+2)*5000,direction:'alternate'})}
  }
};
D.grid=function(b){const g=mk('div','pgrid');b.root.insertBefore(g,b.root.firstChild);return g};
D.glow=function(b,x,y,w,h,col='var(--glow)',at=0){const g=mk('div','a',`left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:50%;background:radial-gradient(closest-side,${col},transparent);pointer-events:none`);b.root.insertBefore(g,b.root.firstChild);b.add(g,'fade',at,{d:1400});return g};

/* ---------- camera ---------- */
D.camTo=function(rx,ry,rw,rh,pad=0){const s=Math.min(1440/(rw+pad*2),810/(rh+pad*2));return{s,x:720-(rx+rw/2)*s,y:405-(ry+rh/2)*s}};
D.camTf=c=>`translate(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px) scale(${c.s.toFixed(4)})${c.r?` rotate(${c.r}deg)`:''}`;
})();
