'use strict';
/* ============ special slides: welcome, toc, dividers, about us, thanks, q&a, quotes, video ============ */
(function(){
const {mk,E,SP,clamp}=D;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const GOTH='"League Gothic","LG PDF",Impact,sans-serif';
const S={};D.S=S;

/* ================= WELCOME — 10s camera through the letters ================= */
S.welcome=()=>({world:'nu',lvName:'WELCOME',hud:false,music:'welcome',trIn:'flash',imgs:['img/d_image1.webp'],build(root){
  const b=new D.B(root,this);
  const wl=mk('div','wl');root.appendChild(wl);
  const bg=mk('div','wbg');wl.appendChild(bg);
  const cam=mk('div','wcam');wl.appendChild(cam);
  const FS1=430,FS2=380;
  const l1=mk('div','wt',`font-size:${FS1}px;left:0;width:1440px;text-align:center;top:30px`),l2=mk('div','wt',`font-size:${FS2}px;left:0;top:395px`);
  const sp1=[...'WELCOME'].map(c=>{const s=mk('span','','',c);l1.appendChild(s);return s});
  const sp2=[...'TO'].map(c=>{const s=mk('span','','',c);l2.appendChild(s);return s});
  cam.appendChild(l1);cam.appendChild(l2);
  const logo=mk('div','wlogo','',`<img src="img/d_image1.webp" alt="" style="filter:drop-shadow(0 0 40px rgba(227,28,42,.6))">`);cam.appendChild(logo);
  const sw=mk('div','sweep');cam.appendChild(sw);
  wl.appendChild(mk('div','wvig'));
  const flare=mk('div','wflare');wl.appendChild(flare);
  const cv=mk('canvas');cv.width=1440;cv.height=810;wl.appendChild(cv);const cx=cv.getContext('2d');
  // layout: line 1 centred by CSS; line 2 = "TO" + logo centred as one group (re-measured once fonts are in)
  const LG=340,GAP=-8,PADL=26,PADR=20; // logo png has transparent margins: centre the visible shapes
  const layout=()=>{const w2=l2.offsetWidth,x0=Math.round((1440-(w2+GAP+LG-PADR))/2);l2.style.left=x0+'px';logo.style.cssText=`left:${x0+w2+GAP}px;top:424px;width:${LG}px;height:${LG}px`};
  layout();try{document.fonts.ready.then(()=>{if(b.alive)layout()})}catch(e){}
  const all=[...sp1,...sp2];
  let geo=[];const measure=()=>{layout();geo=all.map((s,i)=>{const p=i<7?l1:l2;const fs=i<7?FS1:FS2;return{cx:p.offsetLeft+s.offsetLeft+s.offsetWidth/2,cy:p.offsetTop+fs*.5,fs}})};measure();
  const colors=['#e61d29','#8a2fd0','#f2b441','#e61d29','#8a2fd0','#f2b441','#e61d29','#8a2fd0','#f2b441'];
  const T=10000,t0=1150,gap=740;
  let kf=[];const ez='cubic-bezier(.72,0,.18,1)';
  const buildKF=()=>{measure();kf=[];
  const frame=(t,x,y,s,r=0,e=ez)=>kf.push({t,tf:`translate(${(720-x*s).toFixed(1)}px,${(405-y*s).toFixed(1)}px) scale(${s.toFixed(3)}) rotate(${r}deg)`,e});
  // establishing (far, slowly pushing in)
  frame(0,720,405,.5,-1.5,'linear');
  frame(t0-120,720,405,.62,0.5,ez);
  const tilts=[-2,1.5,-1,2,-1.5,1,-2,1.5,0];
  all.forEach((_,i)=>{
    const g=geo[i],s=(i<7?700:640)/(g.fs*.74);
    const a=t0+i*gap;
    frame(a+300,g.cx,g.cy,s,tilts[i],ez);
    frame(a+gap-40,g.cx,g.cy,s*1.045,tilts[i]*.6,'linear');
  });
  const last=geo[8];
  // dive into the O, white flare, pull back out to the full title card
  frame(aLast+gap+720,last.cx,last.cy,30,0,'cubic-bezier(.9,0,1,.5)');
  frame(aLast+gap+1000,last.cx,last.cy,60,0,'linear');
  frame(T,720,405,1,0,'cubic-bezier(.16,1,.3,1)');
  const keyframes=kf.map(k=>({offset:Math.min(1,k.t/T),transform:k.tf,easing:k.e}));
  // fix first/last offsets
  keyframes[0].offset=0;keyframes[keyframes.length-1].offset=1;return keyframes};
  const aLast=t0+8*gap;
  const R=D.reduced;
  if(R){cam.style.transform='none';all.forEach(s=>s.classList.add('on'))}
  // dust
  const dust=[...Array(70)].map(()=>({x:Math.random()*1440,y:Math.random()*810,z:.3+Math.random()*1.4,s:.6+Math.random()*1.8}));
  b.raf((now,dt)=>{cx.clearRect(0,0,1440,810);cx.fillStyle='#fff';for(const d of dust){d.x-=d.z*14*dt;if(d.x<-5){d.x=1445;d.y=Math.random()*810}cx.globalAlpha=.1+.28*d.z/1.7;cx.fillRect(d.x,d.y,d.s,d.s)}});
  // fade-in from black
  b.fx(base=>{
    if(R)return null;
    const out=[];
    out.push(cam.animate(buildKF(),{duration:T,delay:base+100,fill:'both'}));
    out.push(wl.animate([{opacity:0},{opacity:1}],{duration:900,delay:base,fill:'both',easing:'linear'}));
    // flare at the dive peak
    out.push(flare.animate([{opacity:0},{opacity:0,offset:.78},{opacity:1,offset:.86},{opacity:1,offset:.89},{opacity:0}],{duration:T-(aLast+gap+150)+100,delay:base+100+aLast+gap+150,fill:'both',easing:'ease-out'}));
    // logo + sweep after pull-back
    out.push(logo.animate([{clipPath:'inset(0 100% 0 0)',opacity:0},{clipPath:'inset(0 0% 0 0)',opacity:1}],{duration:1100,delay:base+100+T-1500,fill:'both',easing:E.io}));
    out.push(sw.animate([{transform:'translateX(-120%)'},{transform:'translateX(120%)'}],{duration:1700,delay:base+100+T-900,fill:'both',easing:E.io}));
    return out;
  });
  const hit=i=>{all[i].classList.add('on','hit');D.sfx('blip',i*2);
    bg.style.background=`radial-gradient(ellipse 60% 70% at 50% 50%,${colors[i]},transparent 70%)`;
    bg.animate([{opacity:.55},{opacity:0}],{duration:700,easing:'ease-out',fill:'both'});
    setTimeout(()=>all[i].classList.remove('hit'),600)};
  b.onplay=base=>{if(R)return;
    all.forEach((_,i)=>b.later(()=>hit(i),base+100+t0+i*gap+280));
    b.later(()=>D.sfx('zoom'),base+100+aLast+gap);
    b.later(()=>{D.sfx('power');all.forEach(s=>s.classList.add('on'));sp1.concat(sp2).forEach(s=>s.classList.remove('hit'))},base+100+T-1500);
  };
  b.onfinish=()=>all.forEach(s=>s.classList.add('on'));
  return b}});

/* ================= LANDING — split-sky intro of the two pixel players ================= */
S.landing=()=>({world:'nu',lvName:'PLAYERS INCOMING',hud:false,music:'arcade',trIn:'pixel',imgs:[],build(root){
  const b=new D.B(root,this);
  const wrap=mk('div','land');root.appendChild(wrap);
  const cv=mk('canvas','land-cv');cv.width=360;cv.height=203;wrap.appendChild(cv);
  const sc=D.PX.landing(cv);
  const lab=(cls,html)=>{const e=mk('div','land-lab '+cls,'',html);wrap.appendChild(e);return e};
  const lJ=lab('j','<b>P2</b> JUNE <i>IT</i>'),lL=lab('l','<b>P1</b> HA LINH <i>MARKETING</i>');
  const bJ=mk('div','pxbub j land-bub','','Hi, I’m June!'),bL=mk('div','pxbub l land-bub','','Hi, I’m Ha Linh!');wrap.appendChild(bJ);wrap.appendChild(bL);
  const title=mk('div','land-title','','<span>PLAYERS READY</span><small>▸ OUR JOURNEY TODAY</small>');wrap.appendChild(title);
  const hint=mk('div','land-hint','','PRESS → TO CONTINUE');wrap.appendChild(hint);
  const S4=4;let t0=null,done=false;
  const place=(el,x,y)=>{el.style.left=Math.round(x*S4)+'px';el.style.top=Math.round(y*S4)+'px'};
  const draw=t=>{const p=sc.frame(t);
    const on=(el,a,z)=>{const v=t>=a&&t<z;el.classList.toggle('on',v)};
    on(lJ,.35,3.9);on(lL,.6,3.9);
    if(p){place(bJ,p.jx,p.jy-62);place(bL,p.lx,p.ly-62)}
    on(bJ,9.4,99);on(bL,9.65,99);title.classList.toggle('on',t>=9.9);
  };
  draw(D.reduced?11:0);
  b.raf(now=>{if(t0===null||done)return;draw((now-t0)/1000)});
  b.onplay=base=>{
    if(D.reduced){draw(11);hint.classList.add('on');return}
    const AU=D.AU;let jet=null,slide=null,wind=null;
    const at=(ms,f)=>b.later(f,base+ms);
    at(0,()=>{sc.reset();t0=performance.now();AU.fx('jetstart');jet=AU.loop('jet');jet.set(.16,.6);slide=AU.loop('slide');slide.set(.09,.5)});
    at(3900,()=>{slide&&slide.stop(.25);AU.fx('boing');D.sfx('whoosh')});
    at(4500,()=>{AU.fx('pop');wind=AU.loop('wind');wind.set(.12,.8)});
    at(5000,()=>{jet&&jet.set(.09,1.5)});
    at(7000,()=>{jet&&jet.set(.2,.4)}); // retro-thrust before touchdown
    at(7600,()=>{jet&&jet.stop(.15);AU.fx('land')});
    at(8800,()=>{wind&&wind.stop(.5);AU.fx('softland')});
    at(9100,()=>AU.fx('pop'));
    at(9400,()=>D.sfx('chime'));
    at(9900,()=>D.sfx('power'));
    b.ondestroy=()=>{[jet,slide,wind].forEach(x=>x&&x.stop(.2))};
    at(11200,()=>hint.classList.add('on'));
  };
  b.onfinish=()=>{};
  return b}});

/* ================= TOC — world map ================= */
const NODES=[
 ['WHO ARE WE?','Meet the duo · IT × Marketing','#ff9af0',['p1','p2']],
 ['WHY RMIT?','Why we both chose RMIT Vietnam','#ff5560',['p1','p2']],
 ['RMIT LEARNING EXPERIENCES','Programs, majors & minors','#f2b441',['p1','p2']],
 ['REAL CLASS EXPERIENCES','What classes really feel like','#7fd4ff',['p1','p2']],
 ['LIFE AT RMIT','Clubs, camps, competitions, awards','#a6f08a',['p1','p2']],
 ['ADVICES','What we would tell our younger selves','#ff8a5c',['p1','p2']],
 ['Q&A','Your turn · ask us anything','#f1fb84',['p3']]
];
D.NODES=NODES;
S.toc=()=>({world:'nu',lvName:'LEVEL SELECT',hud:true,trIn:'crt',steps:8,imgs:['img/s02_0.webp','img/s02_1.webp'],build(root,ctx){
  const b=new D.B(root,this);
  const mp=mk('div','mp');root.appendChild(mp);
  b.root=mp; // lockup etc. go inside map layer
  D.lock(b,{k:'TABLE OF CONTENTS',u:'7 LEVELS',t:'Our Journey|<em>Today</em>',cls:'big',x:64,y:62});
  const xs=NODES.map((_,i)=>118+i*200.7),ys=[498,372,520,360,530,376,500];
  // path
  let d=`M ${xs[0]} ${ys[0]}`;
  for(let i=1;i<7;i++){const mx=(xs[i-1]+xs[i])/2;d+=` C ${mx} ${ys[i-1]}, ${mx} ${ys[i]}, ${xs[i]} ${ys[i]}`}
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','path');svg.setAttribute('viewBox','0 0 1440 810');
  svg.innerHTML=`<path d="${d}" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="10" stroke-linecap="round"/><path id="pp" d="${d}" fill="none" stroke="#f3e6cf" stroke-opacity=".7" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/><path id="pl" d="${d}" fill="none" stroke="url(#gr)" stroke-width="5" stroke-linecap="round"/><defs><linearGradient id="gr" x1="0" x2="1"><stop offset="0" stop-color="#ff9af0"/><stop offset=".5" stop-color="#f2b441"/><stop offset="1" stop-color="#f1fb84"/></linearGradient></defs>`;
  mp.appendChild(svg);
  const pl=svg.querySelector('#pl');const L=pl.getTotalLength();pl.style.strokeDasharray=L;
  b.fx(base=>pl.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:2600,delay:base+500,easing:E.io,fill:'both'}));
  NODES.forEach(([nm,ds,c,who],i)=>{
    const n=mk('div','mn',`left:${xs[i]}px;top:${ys[i]-34}px;--c:${c};--dl:${i*.35}s`);
    n.innerHTML=`<div class="bd">${i<6?String(i+1).padStart(2,'0'):'?'}</div><div class="nm">${esc(nm)}</div><div class="ds">${esc(ds)}</div><div class="who">${who.map(w=>`<i class="${w}">${w==='p1'?'P1 LINH':w==='p2'?'P2 JUNE':'EVERYONE'}</i>`).join('')}</div>`;
    mp.appendChild(n);
    b.anim(n,'pop',500+i*330,{s:.4,y:40});
    b.later(()=>D.sfx('blip',i*2),700+i*330+300);
  });
  // tokens
  const mkTok=(src,x,y,dl)=>{const t=mk('div','tok',`left:${x}px;top:${y}px`,`<img src="${src}" alt="">`);mp.appendChild(t);b.anim(t,'bounce',2600+dl,{d:900});b.loop(t,[{transform:'translateY(0)'},{transform:'translateY(-9px)'}],{duration:900+dl,direction:'alternate',easing:'ease-in-out'});return t};
  // ---- the two pixel players: drop in at START, hop node to node like platforms, leap off the right edge
  //      after Q&A and fall back onto node 01, ready for level 01 ----
  const K=3,FEET=i=>ys[i]-36,OFF=[-22,22];
  const pL=D.PX.actor(b,mp,'l',{x:xs[0]+OFF[0],y:FEET(0),k:K,click:a=>{D.sfx('coin');a.say('Let’s go!',1600)}});
  const pj=D.PX.actor(b,mp,'j',{x:xs[0]+OFF[1],y:FEET(0),k:K,click:a=>{D.sfx('coin');a.say('Ready!',1600)}});
  b.anim(pL.el,'drop',2500,{y:220,d:900});b.anim(pj.el,'drop',2680,{y:220,d:900});
  b.later(()=>{pL.waving(true);pj.waving(true)},3500);b.later(()=>{pL.waving(false);pj.waving(false)},5300);
  const bds=[...mp.querySelectorAll('.mn .bd')];
  // step-driven hopping: each → / click = one hop to the next node; after Q&A they leap off the right edge
  // and drop back onto 01; the next → then goes to About Us.
  const place=(a,x,y)=>{a.el.style.left=Math.round(x-22*K)+'px';a.el.style.top=Math.round(y-60*K)+'px'};
  const bump=i=>{const e=bds[i];if(e)e.animate([{transform:'translateY(0)'},{transform:'translateY(8px)'},{transform:'translateY(0)'}],{duration:240,easing:'ease-out'})};
  const P=[pL,pj].map((a,pi)=>({a,pi,pose:'',segs:null,t0:0,fired:new Set()}));
  const setPose=(Q,p)=>{if(Q.pose!==p){Q.pose=p;Q.a.set(p)}};
  const NX=(n,pi)=>xs[n]+OFF[pi];
  const plan=(from,to,pi)=>{ // segments for one step, times in ms from the key press
    const lag=pi*150;
    if(to===7)return[{t0:lag+90,d:700,x0:NX(6,pi),y0:FEET(6),x1:1440+90+pi*40,y1:FEET(6)+40,h:150,land:-1},
                     {t0:lag+900,d:680,x0:NX(0,pi),y0:-260,x1:NX(0,pi),y1:FEET(0),h:0,fall:true,land:0,final:true}];
    const nf=from===7?0:from,nt=to===7?0:to;
    return[{t0:lag+90,d:Math.abs(nt-nf)>1?760:520,x0:NX(nf,pi),y0:FEET(nf),x1:NX(nt,pi),y1:FEET(nt),h:Math.abs(nt-nf)>1?220:120,land:nt,final:to===0}];
  };
  let cur=Math.max(0,Math.min(7,(ctx&&ctx.step)||0));
  const settle=Q=>{const S=Q.segs;if(!S)return;const g=S[S.length-1];place(Q.a,g.x1,g.y1);Q.a.el.style.visibility='';setPose(Q,'stand');Q.segs=null};
  const go=(to)=>{if(D.reduced){cur=to;return}
    const from=cur;cur=to;const now=performance.now();
    P.forEach(Q=>{settle(Q);Q.a.waving(false);Q.a.hush();Q.segs=plan(from,to,Q.pi);Q.t0=now;Q.fired=new Set()});
    start.style.visibility=to===0?'':'hidden';
    hint.textContent=to>=7?'PRESS → TO START LEVEL 01':'PRESS → TO HOP';
  };
  b.step=(i)=>go(i);
  b.raf(now=>{P.forEach(Q=>{const S=Q.segs;if(!S)return;const t=now-Q.t0;let x,y,pose='stand';
    const g=S.find(s=>t>=s.t0&&t<s.t0+s.d);
    if(g){const u=(t-g.t0)/g.d;
      if(g.fall){x=g.x1;y=g.y0+(g.y1-g.y0)*u*u}else{x=g.x0+(g.x1-g.x0)*u;y=g.y0+(g.y1-g.y0)*u-g.h*4*u*(1-u)}
      pose='jump';if(!Q.fired.has('j'+g.t0)){Q.fired.add('j'+g.t0);if(!g.fall&&Q.pi===0)D.AU.fx('jump')}}
    else{const prev=[...S].reverse().find(s=>t>=s.t0+s.d);
      if(!prev){x=S[0].x0;y=S[0].y0;if(S[0].t0-t<90)pose='crouch'}
      else{x=prev.x1;y=prev.y1;
        if(!Q.fired.has('l'+prev.t0)){Q.fired.add('l'+prev.t0);if(prev.land>=0){bump(prev.land);if(Q.pi===0||prev.fall)D.AU.fx(prev.fall?'land':'stomp')}}
        const since=t-(prev.t0+prev.d);if(prev.land>=0&&since<110)pose='crouch';
        if(prev===S[S.length-1]&&since>=110){place(Q.a,x,y);Q.segs=null;setPose(Q,'stand');
          if(prev.final){Q.a.waving(true);b.later(()=>Q.a.waving(false),1800);if(Q.pi===0)Q.a.say(cur>=7?'Level 01!':'Start!',1800)}return}}}
    Q.a.el.style.visibility=(y>900||x>1560)?'hidden':'';
    place(Q.a,x,y);setPose(Q,pose)})});
  const start=mk('div','tag',`left:${xs[0]-28}px;top:${ys[0]-172}px;color:#fff;letter-spacing:.3em`,'START ▾');b.add(start,'fade',2800);
  const hint=mk('div','tag',`left:0;right:0;text-align:center;top:748px;color:rgba(243,230,207,.6);animation:blink 1.4s steps(2) infinite`,'PRESS → TO HOP');b.add(hint,'fade',3200);
  if(cur>=7){hint.textContent='PRESS → TO START LEVEL 01';start.style.visibility='hidden'}
  return b}});

/* ================= DIVIDER — arcade cabinet camera ================= */
function dvContent(cfg){
  const e=mk('div','dv','',`--c:${cfg.c};--c2:${cfg.c2}`);
  e.style.cssText=`--c:${cfg.c};--c2:${cfg.c2}`;
  e.innerHTML=`<div class="bgc"></div><div class="grid"></div><div class="big">${cfg.num}</div><div class="st">STAGE ${cfg.num} / 07</div><div class="pl">${cfg.who.map(w=>`<i style="background:${w==='p1'?'#ff9af0':w==='p2'?'#ff5560':'#f2b441'}">${w==='p1'?'P1 · HA LINH':w==='p2'?'P2 · JUNE':'EVERYONE'}</i>`).join('')}</div><h2 style="font-size:${cfg.sz}px">${esc(cfg.name).replace(/\|/g,'<br>')}</h2><div class="ds">${esc(cfg.desc)}</div><div class="tg">${cfg.tags.map(t=>`<i>${esc(t)}</i>`).join('')}</div><div class="ps">PRESS → TO START</div><div class="crt"></div>`;
  return e;
}
function cabinet(x,y,c,{dim=false,content=null,mq='DUO QUEST'}={}){
  const cb=mk('div','cab',`left:${x}px;top:${y}px;--c:${c};${dim?'filter:brightness(.45) saturate(.8)':''}`);
  cb.innerHTML=`<div class="gl"></div><div class="body"></div><div class="side" style="left:26px"></div><div class="side" style="right:26px"></div><div class="mq">${mq}</div><div class="bz"></div><div class="scr"><div class="in"></div></div><div class="deck"><div class="js"></div><div class="bt" style="left:140px;--c:#ff5560"></div><div class="bt" style="left:184px;--c:#f2b441"></div><div class="bt" style="left:228px;--c:#7fd4ff"></div></div><div class="coin"><b></b><span>INSERT COIN</span></div>`;
  if(content)cb.querySelector('.in').appendChild(content);
  return cb;
}
const CAMS=[
 {n:'dolly',a:()=>({...D.camTo(720,405,2000,1125),r:-3})},
 {n:'panR',a:()=>({...D.camTo(-260,260,560,560),r:0})},
 {n:'tilt',a:()=>({...D.camTo(560,520,330,200),r:2})},
 {n:'crane',a:()=>({...D.camTo(540,40,360,200),r:0})},
 {n:'dutch',a:()=>({...D.camTo(1000,260,540,540),r:9})},
 {n:'rise',a:()=>({...D.camTo(520,560,400,250),r:-6})}
];
S.divider=cfg=>({world:'nu',lvName:cfg.name.replace('|',' '),hud:true,trIn:cfg.trIn||'crt',trOut:'pixel',isDiv:true,imgs:[],build(root){
  const b=new D.B(root,this);
  const ar=mk('div','ar');root.appendChild(ar);
  const wd=mk('div','wd');ar.appendChild(wd);
  wd.appendChild(mk('div','room'));wd.appendChild(mk('div','floor'));
  [[-380,560,'#7fd4ff',900],[900,540,'#ff5560',900]].forEach(([x,y,c,w])=>wd.appendChild(mk('div','neon',`left:${x}px;top:${y}px;width:${w}px;background:${c};--c:${c}`)));
  wd.appendChild(mk('div','neon',`left:-200px;top:795px;width:2000px;--c:${cfg.c};background:${cfg.c}`));
  const side=[[-250,170,'#7fd4ff'],[1290,170,'#ff9af0'],[130,230,'#f2b441'],[950,230,'#a6f08a']];
  side.forEach(([x,y,c])=>wd.appendChild(cabinet(x,y,c,{dim:true,mq:['PIXEL','ARCADE','RETRO','BONUS'][(x|0)&3]})));
  const main=cabinet(520,130,cfg.c,{content:dvContent(cfg)});wd.appendChild(main);
  const cam=CAMS[cfg.cam%CAMS.length];
  const end=D.camTo(560,220,320,180),mid={...D.camTo(520,100,400,690),r:0},st=cam.a();
  const k=[{o:0,c:st,e:'cubic-bezier(.45,0,.2,1)'},{o:.45,c:mid,e:'linear'},{o:.55,c:{...mid,s:mid.s*1.03},e:'cubic-bezier(.8,0,.9,.4)'},{o:1,c:end}];
  const T=3700;
  wd.style.transform=D.camTf(end);
  if(!D.reduced){
    b.fx(base=>wd.animate(k.map(x=>({offset:x.o,transform:D.camTf(x.c),easing:x.e||'linear'})),{duration:T,delay:base+150,fill:'both'}));
    b.onplay=base=>{b.later(()=>D.AU.fx('coinin'),base+120);b.later(()=>D.AU.fx('coindrop'),base+420);b.later(()=>D.sfx('power'),base+1250);b.later(()=>D.sfx('zoom'),base+150+T*.52)};
  }
  // CRT power-on flicker of the screen once zoomed in
  const dv=main.querySelector('.dv');
  b.fx(base=>D.reduced?null:dv.animate([{filter:'brightness(.2)'},{filter:'brightness(1.6)',offset:.3},{filter:'brightness(.7)',offset:.5},{filter:'brightness(1)'}],{duration:900,delay:base+150,fill:'both'}));
  return b}});

/* ================= ABOUT US — character select ================= */
function fitW(el,target,lo=.8,hi=1.2){const fs=parseFloat(el.style.fontSize);const sp=el.firstElementChild||el;const w=sp.getBoundingClientRect().width/D.scale;if(w<2)return;el.style.fontSize=Math.max(fs*lo,Math.min(fs*hi,fs*target/w))+'px'}
function boxText(cls,t,x0,y0,x1,y1,sz,css=''){const h=y1-y0;return mk('div',cls,`position:absolute;left:${x0}px;top:${y0}px;width:${x1-x0}px;height:${h}px;line-height:${h}px;font-size:${sz}px;text-align:center;white-space:nowrap;${css}`,'<span style="display:inline-block">'+esc(t)+'</span>')}
S.about=()=>({world:'pu',lvName:'WHO ARE WE?',hud:false,steps:3,imgs:['img/s02_0.webp','img/s02_1.webp'],build(root,ctx){
  const b=new D.B(root,this);
  let st=ctx.step||0;
  const au=mk('div','au s'+st);root.appendChild(au);
  const add=(el,parent)=>(parent||au).appendChild(el);
  add(mk('div','abg'));add(mk('div','spot h'));add(mk('div','spot m'));add(mk('div','dim h'));add(mk('div','dim m'));add(mk('div','beam h'));add(mk('div','beam m'));
  const him=mk('div','grp him'),her=mk('div','grp her');add(him);add(her);him.style.zIndex=3;her.style.zIndex=2; // June's list sits above the edge of Ha Linh's photo
  const nmCss=`font-family:${GOTH};font-weight:400;letter-spacing:0`;
  /* ----- HIM ----- */
  const rail=mk('div','a','left:893px;top:352px;width:2px;height:446px;background:linear-gradient(180deg,rgba(255,85,96,0),rgba(255,85,96,.9) 12%,rgba(242,180,65,.7) 88%,rgba(242,180,65,0))');
  const panel=mk('div','a','left:540px;top:340px;width:370px;height:470px;background:linear-gradient(90deg,rgba(8,0,20,0),rgba(8,0,20,.34) 40%,rgba(8,0,20,.34));-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%);mask-image:linear-gradient(180deg,transparent,#000 14%)');
  him.appendChild(panel);him.appendChild(rail);b.anim(rail,'growY',900,{d:1400});b.anim(panel,'fade',700);rail.style.transformOrigin='50% 0';
  const nm=boxText('nm','JUNE NGUYEN',902,432,1424,625,153.9,nmCss);him.appendChild(nm);
  const nmO=boxText('nm o','JUNE NGUYEN',902,432,1424,625,153.9,`${nmCss};color:transparent;-webkit-text-stroke:1.6px rgba(240,223,200,.9)`);
  const jc=D.cut(b,'img/s02_0.webp',897.8,68.5,539.1,739,{pre:'slideR',at:200,o:{x:160,d:1300}});
  jc.firstChild.classList.add('rim');b.loop(jc.firstChild,[{transform:'translateY(0)'},{transform:'translateY(-7px)'}],{duration:3800,direction:'alternate'});
  him.appendChild(jc);him.appendChild(nmO);
  const q=mk('div','a','left:1000px;top:612px;width:366px;height:26px;line-height:26px;text-align:center;font:400 20.5px Merriweather,Georgia,serif;color:#f0dfc8;white-space:nowrap','<span style="display:inline-block">“Be the Change - Make the Change”</span>');him.appendChild(q);
  const list=[[361,'Alumni','Le Quy Don – Dong Da High School'],[426,'Minors','Enterprise Systems Development · Cyber Assurance'],[491,'Member','Student Ambassadors Team'],[556,'HR Executive Assistant','Innovation & Entrepreneurship Club'],[621,'EA Member','Business & Finance Club'],[685,'Student Representative','SC'],[750,'IT/SE Student Ambassador','SSET School']];
  list.forEach(([y,t,s],i)=>{
    const e1=mk('div','li-t',`top:${y}px;height:26px;line-height:26px`,esc(t)),e2=mk('div','li-s',`top:${y+23}px;height:22px;line-height:22px`,esc(s));
    const dot=mk('div','a',`left:889px;top:${y+8}px;width:10px;height:10px;border-radius:50%;background:${i%2?'#f2b441':'#ff5560'};box-shadow:0 0 12px ${i%2?'#f2b441':'#ff5560'}`);
    him.appendChild(e1);him.appendChild(e2);him.appendChild(dot);
    b.anim(e1,'slideR',700+i*95,{x:70});b.anim(e2,'slideR',770+i*95,{x:70});b.anim(dot,'pop',700+i*95);
  });
  b.anim(nm,'clipR',420,{r:0,d:1200});b.anim(nmO,'clipR',420,{r:0,d:1200});b.anim(q,'rise',1000,{y:16});
  /* ----- HER — two-layer name like June ----- */
  const lnm=boxText('nm','HA LINH',35,432,600,625,153.9,nmCss);her.appendChild(lnm);
  const hc=D.cut(b,'img/s02_1.webp',83.7,147.5,550.7,768.3,{pre:'slideL',at:120,o:{x:160,d:1300}});
  hc.firstChild.classList.add('rim');b.loop(hc.firstChild,[{transform:'translateY(0)'},{transform:'translateY(-6px)'}],{duration:4300,direction:'alternate'});
  her.appendChild(hc);
  const lnmO=boxText('nm o name-front','HA LINH',35,432,600,625,153.9,`${nmCss};color:transparent;-webkit-text-stroke:2px #572e65;filter:drop-shadow(0 0 1px #f0dfc8)`);her.appendChild(lnmO);
  b.anim(lnm,'clipL',420,{r:0,d:1200});b.anim(lnmO,'clipL',420,{r:0,d:1200});
  const bio=[['Member of Student Ambassador Team (SAT)',81,113,538,139,20,'#f1fb84',700],['Alumnus of Phan Dinh Phung High School',125,147,495,171,18.8,'#fffbf7',400],['Former Head of the Professional Committee at PDP Dance Club',23,173,596,197,18.8,'#fffbf7',400],['Former international student in Australia',129,199,490,223,18.8,'#fffbf7',400],['Second year student at RMIT Hanoi major Digital Marketing',45,226,575,250,18.8,'#fffbf7',400]];
  const bioEls=bio.map(([t,x0,y0,x1,y1,sz,c,wt],i)=>{const e=boxText('',t,x0,y0,x1,y1,sz,`font-weight:${wt};color:${c}`);her.appendChild(e);b.anim(e,'rise',500+i*110,{y:18});return[e,x1-x0]});
  const title=boxText('t-title','ABOUT US',542,26,916,110,65.7,'font-weight:800;position:absolute;left:542px;width:374px;z-index:10;text-shadow:0 6px 30px rgba(0,0,0,.35)');add(title);
  const prompt=mk('div','prompt','','<span class="p0">▶ CHOOSE YOUR SIDE</span><span class="p1">▶ P1 · HA LINH · MARKETING</span><span class="p2">▶ P2 · JUNE · IT</span>');add(prompt);
  b.anim(title,'drop',60,{y:60});b.anim(prompt,'flicker',1300);
  const mkSel=(cls,x,y)=>{const w=mk('div','selw',`left:${x}px;top:${y}px`);w.appendChild(mk('div','sel '+cls,'','<i class="st"></i>SELECTED'));add(w)};
  const CXH=318,CXM=1185; // Ha Linh: centre of her name text; June: centre of his portrait
  mkSel('h',CXH,64);mkSel('m',CXM,64);
  const badge=(cls,who,txt,cx)=>{const e=mk('div','player-id '+cls);e.appendChild(D.PX.avatar(who,'stand',2));e.appendChild(document.createTextNode(txt));add(e);e.style.left=Math.round(cx-e.offsetWidth/2)+'px';e.style.right='auto';b.anim(e,'fade',900);return e};
  badge('h','l','PLAYER 01 · HA LINH',CXH);badge('j','j','PLAYER 02 · JUNE',CXM);
  add(mk('div','scan'));add(mk('div','glitch'));
  const cv=mk('canvas','');cv.width=1440;cv.height=810;add(cv);const cx=cv.getContext('2d');
  const fits=()=>{fitW(title,362,.7,1.15);bioEls.forEach(([e,w])=>fitW(e,w,.8,1.15));fitW(nm,522,.85,1.2);fitW(lnm,480,.85,1.2);fitW(q,366,.9,1.1);nmO.style.fontSize=nm.style.fontSize;lnmO.style.fontSize=lnm.style.fontSize};
  try{fits()}catch(e){console.error(e)}
  const parts=[];
  function burst(x,y,cols){for(let i=0;i<90;i++){const a=Math.random()*6.283,v=120+Math.random()*620;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,life:0,max:.7+Math.random()*.9,s:1.5+Math.random()*3.5,c:cols[(Math.random()*cols.length)|0]})}}
  b.raf((now,dt)=>{cx.clearRect(0,0,1440,810);if(!parts.length)return;cx.globalCompositeOperation='lighter';
    for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life+=dt;if(p.life>p.max){parts.splice(i,1);continue}p.vx*=.985;p.vy=p.vy*.985+260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const k=1-p.life/p.max;cx.globalAlpha=k;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s*(.5+k),0,6.283);cx.fill()}
    cx.globalAlpha=1;cx.globalCompositeOperation='source-over'});
  const gl=au.querySelector('.glitch'),pr=au.querySelector('.prompt');
  b.step=(i,dir)=>{
    const prevS=st;st=i;au.className='au s'+i;
    pr.getAnimations().forEach(a=>a.cancel());pr.animate([{opacity:0},{opacity:1,offset:.15},{opacity:.2,offset:.3},{opacity:1,offset:.45},{opacity:.5,offset:.6},{opacity:1}],{duration:700});
    gl.animate([{opacity:0},{opacity:.9,offset:.2},{opacity:.1,offset:.4},{opacity:.7,offset:.6},{opacity:0}],{duration:520});
    const lit=i===1?her:i===2?him:null,unl=i===1?him:i===2?her:null;
    if(lit){lit.animate([{filter:'brightness(.2) saturate(.1)'},{filter:'brightness(2.4) saturate(1.5)',offset:.22},{filter:'brightness(.5)',offset:.4},{filter:'brightness(1.8) saturate(1.3)',offset:.58},{filter:'brightness(1) saturate(1)'}],{duration:800,easing:'ease-out'});
      if(i===1)burst(430,470,['#ff9af0','#ffd0f8','#fff','#c06bff']);else burst(1170,440,['#ff7a5a','#ffc27a','#fff','#ff3b24'])}
    if(unl&&!D.reduced)unl.animate([{transform:'translateX(0)'},{transform:'translateX(-9px) skewX(2deg)',offset:.2},{transform:'translateX(7px)',offset:.45},{transform:'translateX(-3px)',offset:.7},{transform:'none'}],{duration:420});
    if(i===0&&prevS>0){burst(300,470,['#fff','#ffd0f8']);burst(1170,440,['#fff','#ffc27a'])}
  };
  b.onplay=()=>{D.sfx('select');if(st===0)b.later(()=>{burst(300,470,['#fff','#ff9af0']);burst(1170,440,['#fff','#ff7a5a'])},1600)};
  return b}});

/* ================= THANK YOU — game clear ================= */
S.thanks=()=>({world:'nu',lvName:'GAME CLEAR',hud:true,lv:7,trIn:'flash',imgs:['img/s02_0.webp','img/s02_1.webp'],build(root){
  const b=new D.B(root,this);
  root.appendChild(mk('div','a','inset:0;background:radial-gradient(800px 700px at 12% 70%,rgba(192,107,255,.45),transparent 70%),radial-gradient(800px 700px at 88% 70%,rgba(255,70,50,.45),transparent 70%),radial-gradient(900px 500px at 50% 0%,rgba(242,180,65,.18),transparent 70%),#0b0911'));
  D.grid(b);
  const lc=D.cut(b,'img/s02_1.webp',-90,150,560,780,{pre:'slideL',at:350,o:{x:200,d:1300}});lc.firstChild.style.filter='drop-shadow(0 0 28px rgba(255,120,235,.55))';
  b.loop(lc.firstChild,[{transform:'translateY(0)'},{transform:'translateY(-8px)'}],{duration:3600,direction:'alternate'});
  const jc=D.cut(b,'img/s02_0.webp',985,60,540,740,{pre:'slideR',at:450,o:{x:200,d:1300}});jc.firstChild.style.filter='drop-shadow(0 0 28px rgba(255,80,60,.55))';
  b.loop(jc.firstChild,[{transform:'translateY(0)'},{transform:'translateY(-8px)'}],{duration:4000,direction:'alternate'});
  const gc=mk('div','tag','left:0;right:0;text-align:center;top:112px;color:#f2b441;font-size:15px;letter-spacing:.5em','★ GAME CLEAR ★');b.add(gc,'flicker',250);
  const l1=mk('div','a',`left:0;right:0;top:150px;text-align:center;font:400 250px/1 ${GOTH};color:#f3e6cf;white-space:nowrap;letter-spacing:.01em;text-shadow:0 0 60px rgba(242,180,65,.25)`,'<span style="display:inline-block">THANK YOU</span>');
  const l2=mk('div','a',`left:0;right:0;top:392px;text-align:center;font:400 128px/1 ${GOTH};color:transparent;-webkit-text-stroke:2.5px #f2b441;white-space:nowrap;letter-spacing:.06em;filter:drop-shadow(0 0 22px rgba(242,180,65,.5))`,'<span style="display:inline-block">FOR LISTENING</span>');
  root.appendChild(l1);root.appendChild(l2);b.anim(l1.firstChild,'mask',500,{d:1200,y:120});b.anim(l2.firstChild,'blur',1100,{d:1200});
  // stats strip
  const sc=mk('div','a','left:420px;width:600px;top:556px;display:flex;justify-content:center;gap:12px;font:800 12px "JetBrains Mono",monospace;letter-spacing:.2em');
  sc.innerHTML=`<i style="font-style:normal;background:#ff9af0;color:#17050b;padding:7px 12px;border-radius:3px">P1 · HA LINH · MKT</i><i style="font-style:normal;background:#ff5560;color:#17050b;padding:7px 12px;border-radius:3px">P2 · JUNE · IT</i>`;b.add(sc,'rise',1700,{y:20});
  const lv=mk('div','a',`left:380px;width:680px;top:606px;text-align:center;font:800 28px "Be Vietnam Pro";color:#f3e6cf;letter-spacing:.04em`);
  lv.innerHTML=`LEVELS CLEARED <span class="n" style="color:#f2b441">0</span> / 7`;b.root.appendChild(lv);b.count(lv.querySelector('.n'),7,{at:1900,dur:1400});b.q.push({el:lv,preset:'rise',at:1800,o:{y:20}});
  const hint=mk('div','tag','left:0;right:0;text-align:center;top:690px;color:rgba(243,230,207,.65);animation:blink 1.4s steps(2) infinite','CONTINUE? ▸ Q&A BONUS ROUND');b.add(hint,'fade',2600);
  // confetti
  const cv=mk('canvas','conf');cv.width=1440;cv.height=810;root.appendChild(cv);const cx=cv.getContext('2d');
  const P=[];const cols=['#ff9af0','#ff5560','#f2b441','#7fd4ff','#a6f08a','#fff'];
  const burst=(n,x)=>{for(let i=0;i<n;i++)P.push({x:x??Math.random()*1440,y:-20-Math.random()*200,vx:(Math.random()-.5)*160,vy:80+Math.random()*220,r:Math.random()*6,vr:(Math.random()-.5)*10,w:6+Math.random()*8,h:10+Math.random()*10,c:cols[(Math.random()*6)|0]})};
  b.raf((now,dt)=>{cx.clearRect(0,0,1440,810);for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.vx*=.995;if(p.y>830){P.splice(i,1);continue}cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore()}});
  const tl=D.PX.actor(b,root,'l',{x:672,y:800,k:3,wave:true,click:a=>{D.sfx('coin');a.say('Thank you!',1800)}}),tj=D.PX.actor(b,root,'j',{x:768,y:800,k:3,wave:true,click:a=>{D.sfx('coin');a.say('Thanks!',1800)}});
  b.anim(tl.el,'rise',2300,{y:40});b.anim(tj.el,'rise',2400,{y:40});
  const hop=(a,dl)=>{const f=()=>{a.jump();b.later(f,1400)};b.later(f,dl)};
  b.onplay=base=>{b.later(()=>{D.sfx('clear');burst(160)},base+500);b.later(()=>burst(80),base+2600);hop(tl,base+3000);hop(tj,base+3700)};
  b.root.addEventListener('pointerdown',()=>{},{passive:true});
  return b}});

/* ================= Q&A — bonus round ================= */
S.qa=()=>({world:'nu',lvName:'BONUS ROUND',hud:true,music:'qa',lv:7,trIn:'coin',imgs:[],build(root){
  const b=new D.B(root,this);
  root.appendChild(mk('div','a','inset:0;background:radial-gradient(900px 600px at 50% 40%,rgba(242,180,65,.2),transparent 70%),radial-gradient(700px 600px at 0% 100%,rgba(192,107,255,.32),transparent 70%),radial-gradient(700px 600px at 100% 100%,rgba(255,70,50,.32),transparent 70%),#0b0911'));
  D.grid(b);
  const g=mk('div','a',`left:0;right:0;top:20px;text-align:center;font:400 560px/1.3 ${GOTH};white-space:nowrap;filter:drop-shadow(0 18px 0 rgba(120,50,0,.55)) drop-shadow(0 0 50px rgba(242,180,65,.4))`,'<span style="display:inline-block;padding:0 14px;background:linear-gradient(180deg,#fff3c2,#f2b441 55%,#e6791a);-webkit-background-clip:text;background-clip:text;color:transparent">Q&amp;A</span>');
  root.appendChild(g);b.anim(g.firstChild,'bounce',300,{s:.4,d:1400});
  const sub=mk('div','a','left:0;right:0;top:640px;text-align:center;font:800 30px "Be Vietnam Pro";letter-spacing:.34em;color:#f3e6cf','ASK US ANYTHING');b.add(sub,'rise',1100,{y:24});
  const sub2=mk('div','tag','left:0;right:0;text-align:center;top:690px;font-size:13px;color:rgba(243,230,207,.7)','MARKETING × IT · RMIT LIFE · CAREER · CLUBS');b.add(sub2,'fade',1500);
  const hint=mk('div','tag','left:0;right:0;text-align:center;top:736px;color:#f2b441;letter-spacing:.4em;animation:blink 1.2s steps(2) infinite','INSERT QUESTION ▸');b.add(hint,'fade',2000);
  // ? blocks
  const blocks=[[110,230,.0],[1244,210,.4],[200,520,.8],[1150,500,.2],[60,400,1.1],[1300,360,.6]];
  blocks.forEach(([x,y,dl],i)=>{
    const q=mk('div','qb',`left:${x}px;top:${y}px;transform-origin:50% 100%`,'?');root.appendChild(q);
    b.anim(q,'drop',700+dl*600,{y:260,d:900});
    q.addEventListener('click',e=>{e.stopPropagation();D.sfx('coin');q.animate([{transform:'translateY(0)'},{transform:'translateY(-26px)'},{transform:'translateY(0)'}],{duration:320,easing:'ease-out'});coin(x+43,y)});
    b.loop(q,[{transform:'translateY(0)'},{transform:'translateY(-10px)'}],{duration:1800+i*200,direction:'alternate',easing:'ease-in-out'});
  });
  const cv=mk('canvas','conf');cv.width=1440;cv.height=810;root.appendChild(cv);const cx=cv.getContext('2d');const P=[];
  function coin(x,y){for(let i=0;i<14;i++)P.push({x,y,vx:(Math.random()-.5)*300,vy:-260-Math.random()*260,life:0,max:.9+Math.random()*.5,c:i%3?'#ffd35a':'#fff'})}
  b.raf((now,dt)=>{cx.clearRect(0,0,1440,810);for(let i=P.length-1;i>=0;i--){const p=P[i];p.life+=dt;if(p.life>p.max){P.splice(i,1);continue}p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;cx.globalAlpha=1-p.life/p.max;cx.fillStyle=p.c;cx.fillRect(p.x-4,p.y-4,8,8)}cx.globalAlpha=1});
  const who={l:'HA LINH · MARKETING',j:'JUNE · IT'};
  const pick=(id,a,line)=>{D.sfx('coin');coin(id==='l'?330:1140,640);hint.style.animation='none';hint.textContent='▸ QUESTION FOR '+who[id];a.say(line,2400);(id==='l'?qj:ql).hush()};
  const ql=D.PX.actor(b,root,'l',{x:330,y:792,k:4,click:a=>pick('l',a,'Ask me about Marketing!')});
  const qj=D.PX.actor(b,root,'j',{x:1140,y:792,k:4,click:a=>pick('j',a,'Ask me about IT!')});
  b.anim(ql.el,'rise',1300,{y:60});b.anim(qj.el,'rise',1450,{y:60});
  const nudge=()=>{ql.say('Ask me about Marketing!',2300);b.later(()=>qj.say('Ask me about IT!',2300),2900);b.later(nudge,9000)};
  b.onplay=base=>{b.later(()=>D.sfx('chime'),base+700);b.later(()=>{ql.waving(true);qj.waving(true)},base+1900);b.later(()=>{ql.waving(false);qj.waving(false)},base+3600);b.later(nudge,base+2400)};
  return b}});

/* ================= quotes ================= */
function quoteCard(b,x,y,w,h,num,numCol,html,at,glow){
  const card=mk('div','card',`left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:26px`);
  card.innerHTML=`<div style="position:absolute;inset:0;background:radial-gradient(520px 360px at 85% 8%,${glow},rgba(0,0,0,0) 70%)"></div><div class="qm" style="position:absolute;right:34px;top:-30px;font:400 300px/300px Merriweather,serif;color:${numCol};opacity:.13">”</div>`;
  b.add(card,'pop',at,{s:.93,y:30});
  b.loop(card.querySelector('.qm'),[{transform:'translateY(0)'},{transform:'translateY(14px)'}],{duration:4200,direction:'alternate',easing:'ease-in-out'});
  const n=mk('div','a',`left:${x+48}px;top:${y+40}px;height:72px;line-height:72px;font:400 50px ${GOTH};letter-spacing:.06em;color:${numCol}`,'QUOTE '+num);b.add(n,'rise',at+260,{y:22});
  const bar=mk('div','a',`left:${x+50}px;top:${y+128}px;width:64px;height:4px;border-radius:2px;background:${numCol};transform-origin:0 50%;box-shadow:0 0 16px ${numCol}`);b.add(bar,'growX',at+520,{d:800});
  const t=mk('div','a',`left:${x+48}px;top:${y+150}px;width:${w-90}px;height:${h-190}px;display:flex;align-items:center;font-size:62px;line-height:72px;font-weight:800;color:#f3e6cf;letter-spacing:-.01em`);
  t.innerHTML='<div>'+html+'</div>';b.add(t,'rise',at+420,{y:34,d:1000});
  return card;
}
S.quotes1=()=>({world:'it',imgs:[],build(root){
  const b=new D.B(root,this);D.glow(b,700,-100,800,800);
  D.lock(b,{k:'ADVICES',u:'JUNE · IT',t:'Words I <em>live by</em>',sub:'Three lines I keep coming back to',x:64,y:66});
  quoteCard(b,64,244,640,520,'01','#ff5560','It is what<br>it is',420,'rgba(230,29,41,.40)');
  quoteCard(b,736,244,640,520,'02','#f2b441','Be the change <span style="color:#ff5560">-</span><br>Make the change',640,'rgba(242,180,65,.30)');
  return b}});
S.quotes2=()=>({world:'it',imgs:[],build(root){
  const b=new D.B(root,this);
  D.lock(b,{k:'ADVICES',u:'JUNE · IT',t:'The last one',x:64,y:66});
  const orb=mk('div','a','left:820px;top:130px;width:600px;height:600px');
  orb.innerHTML='<div style="position:absolute;inset:0;border-radius:50%;border:2px solid rgba(242,180,65,.28)"></div><div style="position:absolute;inset:64px;border-radius:50%;border:2px dashed rgba(255,85,96,.28)"></div><div style="position:absolute;inset:150px;border-radius:50%;background:radial-gradient(circle,rgba(242,180,65,.42),rgba(230,29,41,.22) 55%,rgba(230,29,41,0) 72%)"></div>';
  b.add(orb,'blur',200,{d:1800});b.loop(orb,[{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:50000,easing:'linear'});
  const qm=mk('div','a','left:1000px;top:90px;width:300px;height:420px;opacity:.14');const qq=mk('div','a','left:0;top:0;font:400 520px/520px Merriweather,serif;color:#f2b441','”');qm.appendChild(qq);b.root.appendChild(qm);
  b.anim(qq,'blur',500,{d:1600});b.loop(qq,[{transform:'translateY(0)'},{transform:'translateY(18px)'}],{duration:5000,direction:'alternate'});
  const n=mk('div','a',`left:68px;top:250px;font:400 50px ${GOTH};letter-spacing:.06em;color:#f2b441`,'QUOTE 03');b.add(n,'rise',200,{y:22});
  const mkL=(t,top,c,at)=>{const w=mk('div','a',`left:64px;top:${top}px;height:190px;overflow:hidden;white-space:nowrap`);const i=mk('div','',`font:800 190px/190px "Be Vietnam Pro";letter-spacing:-.03em;color:${c}`,t);w.appendChild(i);b.root.appendChild(w);b.anim(i,'mask',at,{d:1100,y:115});return w};
  mkL('Know who',318,'#f3e6cf',420);mkL('you are',506,'#f2b441',620);
  const bar=mk('div','a','left:72px;top:728px;width:180px;height:5px;border-radius:3px;background:linear-gradient(90deg,#e61d29,#f2b441);transform-origin:0 50%;box-shadow:0 0 22px rgba(242,180,65,.6)');b.add(bar,'growX',1300,{d:1100});
  return b}});

/* ================= videos ================= */
const VID=window.__VID||{};
function vidSetup(vd,v){vd.playsInline=true;vd.setAttribute('playsinline','');vd.preload='auto';vd.src=v.src;if(v.poster)vd.poster=v.poster;vd.volume=v.vol==null?1:clamp(v.vol)}
const startVid=(b,vd,delay=0)=>setTimeout(()=>{if(!b.alive)return;const pr=vd.play();if(pr&&pr.catch)pr.catch(()=>{vd.muted=true;D.toast('Sound blocked · press M to unmute');const p2=vd.play();if(p2&&p2.catch)p2.catch(()=>{})})},delay);
function vidCtl(vids,hasAudio){D.vidCur=vids;D.vidCtl=(a,x)=>{
  if(a==='pause'){const pa=vids.every(q=>q.paused);vids.forEach(q=>{if(pa)q.play().catch(()=>{});else q.pause()});D.toast(pa?'▶ PLAY':'❚❚ PAUSED')}
  else if(a==='mute'){if(!hasAudio){D.toast('NO AUDIO ON THIS SLIDE');return}const m=!vids.find(q=>q.dataset.au).muted;vids.forEach(q=>{if(q.dataset.au)q.muted=m});D.toast(m?'MUTED':'SOUND ON')}
  else if(a==='blk'){vids.forEach(q=>{if(x){q.dataset.wp=q.paused?'':'1';q.pause()}else if(q.dataset.wp)q.play().catch(()=>{})})}}}
function vidEnd(b,vids){b.ondestroy=()=>{vids.forEach(vd=>{try{vd.pause();vd.removeAttribute('src');vd.load()}catch(e){}});if(D.vidCur===vids){D.vidCur=null;D.vidCtl=null;document.body.classList.remove('vid-mode')}}}
/* single full-bleed clip */
S.video=(key,{world='it',cap='',lv}={})=>{const v=(VID[key]||[])[0];return{world,imgs:v?[v.poster]:[],hasVideo:true,hud:false,build(root){
  const b=new D.B(root,this);
  const wrap=mk('div','vwrap','left:0;top:0;width:1440px;height:810px');
  const vd=document.createElement('video');vidSetup(vd,v);if(v.audio)vd.dataset.au='1';wrap.appendChild(vd);root.appendChild(wrap);
  b.anim(wrap,'blur',0,{d:700});
  const np=mk('div','np','',`<i></i>NOW PLAYING${cap?' · '+esc(cap):''}`);root.appendChild(np);
  b.fx(base=>np.animate([{opacity:0,transform:'translateX(-30px)'},{opacity:1,transform:'none',offset:.1},{opacity:1,offset:.85},{opacity:0}],{duration:4200,delay:base+400,fill:'both',easing:'ease-out'}));
  b.onplay=base=>{document.body.classList.add('vid-mode');vidCtl([vd],!!v.audio);startVid(b,vd,Math.max(0,Math.min(base||0,350)))};
  vidEnd(b,[vd]);return b}}};
/* three clips with neon frames */
S.video3=(key,{world='it',cap='',boxes=null,lock=null}={})=>{const vs=VID[key]||[];return{world,imgs:vs.map(v=>v.poster),hasVideo:true,hud:true,build(root){
  const b=new D.B(root,this);D.glow(b,200,100,1000,700);
  if(lock)D.lock(b,lock);
  const vids=[];
  vs.forEach((m,i)=>{const [x,y,w,h]=boxes?boxes[i]:m.box;
    const wrap=mk('div','vwrap',`left:${x}px;top:${y}px;width:${w}px;height:${h}px;box-shadow:0 24px 60px -20px rgba(0,0,0,.8),0 0 0 2px var(--acL)`);
    const vd=document.createElement('video');vidSetup(vd,{src:m.src,poster:m.poster,vol:0});vd.muted=true;vd.loop=true;wrap.appendChild(vd);root.appendChild(wrap);vids.push(vd);
    b.add(wrap,['clipL','clipD','clipU'][i%3],220+i*320,{d:1100,r:0})});
  const np=mk('div','np','',`<i></i>${esc(cap||'NOW PLAYING')}`);root.appendChild(np);
  b.fx(base=>np.animate([{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.85},{opacity:0}],{duration:4200,delay:base+600,fill:'both'}));
  b.onplay=base=>{document.body.classList.add('vid-mode');vidCtl(vids,false);vids.forEach((vd,i)=>startVid(b,vd,Math.max(0,(base||0))+500+i*350))};
  vidEnd(b,vids);return b}}};
/* expectation vs reality — loot cards */
S.loot=()=>{const vs=VID[15]||[];return{world:'it',imgs:vs.map(v=>v.poster).concat(D.A(15)),hasVideo:true,hud:true,build(root){
  const b=new D.B(root,this);D.glow(b,700,-100,900,800);
  D.lock(b,{k:'STUDYING IT',u:'JUNE · IT',t:'Expectation <em>vs</em> reality',sub:'Hover a card · the 3rd one has sound',cls:'sm',x:64,y:60});
  const labels=['What society thinks I do','What my parents think I do','What friends think I do','What girls think I do','What I think I do','What I really do'];
  const pos=[[73,141],[513,141],[953,141],[73,463],[513,463],[953,463]];
  // pos rows: original positions shifted down to make room for the title
  const P=[[64,196],[516,196],[968,196],[64,498],[516,498],[968,498]];
  const W=408,Hh=230;const vids=[];
  const srcs=[...vs.map(v=>({v})),{img:D.A(15,0)},{img:D.A(15,1)}];
  // order: society, parents, friends(video3 w/ audio at idx2), girls(video 4), I think(img0), really(img1)
  const order=[{v:vs[0]},{v:vs[1]},{img:D.A(15,0)},{v:vs[2]},{v:vs[3]},{img:D.A(15,1)}];
  // original: row1=[v1,v2,img0] row2=[v3,v4,img1]
  order.forEach((it,i)=>{
    const [x,y]=P[i];
    const c=mk('div','lc',`left:${x}px;top:${y}px;width:${W}px;height:${Hh}px`);
    if(it.v){const vd=document.createElement('video');vidSetup(vd,{src:it.v.src,poster:it.v.poster,vol:it.v.vol});vd.muted=true;vd.loop=true;if(it.v.audio)vd.dataset.au='1';c.appendChild(vd);vids.push(vd);
      c.addEventListener('pointerenter',()=>{if(vd.dataset.au){vd.muted=false;c.classList.add('on')}});c.addEventListener('pointerleave',()=>{vd.muted=true;c.classList.remove('on')});
      if(it.v.audio)c.appendChild(mk('div','snd','','♪ SOUND'))}
    else{const im=new Image();im.src=it.img;im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';c.appendChild(im)}
    c.appendChild(mk('div','nb','',String(i+1).padStart(2,'0')));
    c.appendChild(mk('div','lb','',esc(labels[i])));
    root.appendChild(c);
    b.add(c,'tilt',300+i*160,{y:90,r:i%2?5:-5});
  });
  b.onplay=base=>{document.body.classList.add('vid-mode');vidCtl(vids,true);vids.forEach((vd,i)=>startVid(b,vd,Math.max(0,base||0)+600+i*250));D.sfx('select')};
  b.onplay0=null;
  vidEnd(b,vids);
  // HUD stays visible on this slide: undo vid-mode HUD hiding
  const sty=document.createElement('style');sty.textContent='body.vid-mode #hud{opacity:1!important}body.vid-mode #vig{opacity:1!important}';root.appendChild(sty);
  return b}}};
})();
