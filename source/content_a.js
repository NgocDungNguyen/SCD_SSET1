'use strict';
/* ============ content part A — helpers, templates, levels 1–3 ============ */
(function(){
const {mk,E}=D;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const A=D.A,S=D.S;
const J='JUNE · IT',L='LINH · MKT',JL='LINH × JUNE';
const AX=n=>(((window.__A||{})[n]||{}).assets||[]).map(a=>({f:a.f,x:a.x,y:a.y,w:a.bw,h:a.bh}));
const GOTH='"League Gothic","LG PDF",Impact,sans-serif';
const C={}; D.C=C;   // pptx slide number → def
const H={};          // helpers

/* ---------- basic helpers ---------- */
function sl(world,imgs,fn,extra){return Object.assign({world,imgs:imgs||[],build(root,ctx){const b=new D.B(root,this);fn(b,root,ctx||{});return b}},extra||{})}
function lock(b,k,u,t,sub,o){return D.lock(b,Object.assign({k,u,t,sub},o||{}))}
function kick(b,k,u,x,y,at=0,css=''){const lk=mk('div','lk',`left:${x}px;top:${y}px`);const kc=mk('div','kc',css,`<i></i>${esc(k)}${u?`<u>· ${esc(u)}</u>`:''}`);lk.appendChild(kc);b.root.appendChild(lk);b.anim(kc,'slideR',at,{x:40,d:700});return lk}
function bullets(b,items,x,y,w,{at=0,step=110,size=18,gap=12,lh=1.45}={}){
  let cy=y;
  items.forEach((t,i)=>{
    const h=Math.ceil(t.length*size*.52/(w-28))*size*lh+4;
    const e=mk('div','txt',`left:${x}px;top:${cy}px;width:${w}px;font-size:${size}px;line-height:${lh};padding-left:26px`,`<i style="position:absolute;left:2px;top:${size*.5}px;width:8px;height:8px;background:var(--ac);transform:rotate(45deg);box-shadow:0 0 10px var(--ac)"></i>${esc(t)}`);
    b.add(e,'rise',at+i*step,{y:16});cy+=h+gap});
  return cy;
}
function label(b,text,x,y,{at=0,w=0}={}){
  const t=mk('div','tag',`left:${x}px;top:${y}px;color:var(--ac2);display:flex;align-items:center;gap:12px;font-size:12px`,`${esc(text)}<i style="display:block;width:${w||56}px;height:2px;background:linear-gradient(90deg,var(--ac2),transparent)"></i>`);
  b.add(t,'rise',at,{y:12});return t}
function flowChips(b,items,x,y,w,{at=0,step=80,cls='',gx=8,gy=10,h=34,fs=13}={}){
  let cx=x,cy=y;
  items.forEach((t,i)=>{
    const cw=Math.round(t.length*(fs*.6)+34);
    if(cx+cw>x+w&&cx>x){cx=x;cy+=h+gy}
    const c=D.chip(b,t,cx,cy,{cls:Array.isArray(cls)?cls[i%cls.length]:cls,at:at+i*step,h,w:cw});c.style.fontSize=fs+'px';cx+=cw+gx});
  return cy+h;
}
function statCard(b,{x,y,w,h,big,sub,cls='',count=null,at=0,size=64}){
  const hot=cls.includes('hot')||cls.includes('gold');
  const c=mk('div','card '+cls,`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);b.add(c,'pop',at,{s:.9,y:24});
  const n=mk('div','num',`position:absolute;left:${x+22}px;top:${y+14}px;font-size:${size}px;${hot?(cls.includes('gold')?'color:#1a1206':''):'color:var(--ac)'}`,big);
  b.root.appendChild(n);b.q.push({el:n,preset:'rise',at:at+160,o:{y:22}});
  if(count)b.count(n,count.to,{from:count.from||0,at:at+250,dur:1500,pre:count.pre||'',suf:count.suf||'',comma:count.comma||0,dec:count.dec||0});
  if(sub){const l=mk('div','txt',`left:${x+24}px;top:${y+h-54}px;width:${w-44}px;font-weight:700;font-size:16px;line-height:1.25;${cls.includes('gold')?'color:#1a1206':''}`,esc(sub));b.add(l,'rise',at+300,{y:12})}
  return c;
}
const EDGE={it:'rgba(15,9,17,.97)',pu:'rgba(33,6,74,.97)',nu:'rgba(15,10,18,.97)'};
function heroPhoto(b,world,src,side,w,{at=100,zoom=1.2,kb=1.4}={}){
  const x=side==='R'?1440-w:0;
  const f=D.fr(b,src,x,0,w,810,{pre:side==='R'?'clipL':'clipR',at,r:0,kb,zoom,d:.4});
  const g=mk('div','a',`left:${x}px;top:0;width:${w}px;height:810px;pointer-events:none;background:linear-gradient(${side==='R'?'90deg':'270deg'},${EDGE[world]} 0,rgba(0,0,0,0) 36%)`);
  b.add(g,'fade',at+350);
  return f;
}
/* big watermark word */
function water(b,text,x,y,size,{rot=0,o=.05,at=0}={}){
  const w=mk('div','a',`left:${x}px;top:${y}px;font:400 ${size}px/1 ${GOTH};color:#fff;opacity:${o};white-space:nowrap;transform:rotate(${rot}deg);pointer-events:none;letter-spacing:.02em`,esc(text));
  b.root.insertBefore(w,b.root.firstChild);b.add(w,'fade',at,{d:1500});return w}

/* ---------- wall slide: lockup + justified collage ---------- */
function wall(n,{world='it',k,u,t,sub='',side='R',chips=[],tag='',caps=[],ly=0,rect=null,rots=null,cls='',contain=false,kb=1,skip=[]}){
  const SRC=A(n).filter((_,i)=>!skip.includes(i));
  return sl(world,SRC,b=>{
    const R=rect||(side==='R'?[500,72,876,666]:side==='L'?[64,72,876,666]:[64,214,1312,540]);
    const lx=side==='R'?64:side==='L'?980:64,ty=side==='T'?60:(ly||150);
    lock(b,k,u,t,sub,{x:lx,y:ty,cls});
    if(chips.length)D.chips(b,chips,lx,ty+(side==='T'?150:260),{at:700,cls:['fill','']});
    if(tag)D.tag(b,tag,lx,ty+(side==='T'?150:230),{at:700});
    D.wall(b,SRC,R,{caps,at:260,step:140,r:14,kb,rots,contain});
    D.sparks(b,5,n);
  });
}

/* ---------- hero: photo one side, text on the other ---------- */
function hero(n,{world='it',k,u,t,sub='',photo=0,side='R',pw=560,lines=[],chips=[],cls='big',ly=0,extra=null,zoom=1.2}){
  return sl(world,A(n),(b,root)=>{
    heroPhoto(b,world,A(n,photo),side,pw,{zoom});
    const lx=side==='R'?64:pw+60;
    lock(b,k,u,t,sub,{x:lx,y:ly||200,cls});
    let y=(ly||200)+(cls==='big'?250:200);
    lines.forEach((l,i)=>{const e=D.txt(b,l.html||esc(l.t),lx,y,l.w||700,{cls:l.m?'m':'',css:l.css||'',at:700+i*140});y+=l.h||40});
    if(chips.length)D.chips(b,chips,lx,y+10,{at:1000,cls:['fill','']});
    if(extra)extra(b,root,{lx,y});
    D.sparks(b,4,n);
  });
}

/* ---------- program map ---------- */
function programMap(world,{sec,who,title,sub,years,star=[],legend='★  covered in the next slides'}){
  return sl(world,[],b=>{
    lock(b,sec,who,title,sub||'',{x:64,y:58,bar:false,cls:''});
    const lg=mk('div','tag','right:64px;top:92px;color:var(--ac2);font-size:12px',esc(legend));b.add(lg,'fade',900);
    const cw=404,gap=20,x0=(1440-(cw*3+gap*2))/2;
    years.forEach((yr,yi)=>{
      const cx=x0+yi*(cw+gap);
      const hd=mk('div','a',`left:${cx}px;top:206px;width:${cw}px;height:30px;display:flex;align-items:center;gap:12px`,`<span style="font:400 30px ${GOTH};letter-spacing:.08em;color:var(--tx)">${esc(yr.name)}</span><i style="flex:1;height:2px;background:linear-gradient(90deg,var(--ac),transparent)"></i>`);
      b.add(hd,'slideR',300+yi*180,{x:50});
      let cy=244;
      yr.sems.forEach((s,si)=>{
        const ch=s.courses.length*42+(s.courses.length-1)*7+18;
        const blk=mk('div','card',`left:${cx}px;top:${cy}px;width:${cw}px;height:${ch}px;border-radius:14px`);
        b.add(blk,'pop',420+yi*180+si*140,{s:.92,y:18});
        const nb=mk('div','a',`left:${cx+12}px;top:${cy+8}px;width:44px;height:${ch-16}px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-right:1px solid rgba(255,255,255,.12)`,`<span style="font:800 8px 'JetBrains Mono',monospace;letter-spacing:.2em;color:var(--mut)">SEM</span><span style="font:400 38px/1 ${GOTH};color:var(--ac)">${s.n}</span>`);
        b.add(nb,'fade',520+yi*180+si*140);
        s.courses.forEach((c,ci)=>{
          const el=c==='Elective';const st=star.includes(c);
          const e=mk('div','',`position:absolute;left:${cx+66}px;top:${cy+9+ci*49}px;width:${cw-80}px;height:42px;border-radius:9px;display:flex;align-items:center;padding:0 12px;font:${st?800:600} 13px 'Be Vietnam Pro';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${el?'border:1.5px dashed rgba(255,255,255,.2);color:rgba(243,230,207,.38);background:transparent;font-style:italic;font-weight:500':st?'background:var(--ac2);color:#1a1206;box-shadow:0 0 22px -4px var(--ac2)':'background:rgba(255,255,255,.09);color:var(--tx);border:1px solid rgba(255,255,255,.1)'}`,`${st?'<span style="margin-right:8px">★</span>':''}${esc(c)}`);
          b.root.appendChild(e);b.q.push({el:e,preset:'slideR',at:560+yi*180+si*140+ci*70,o:{x:36,d:700}});
          if(st&&!D.reduced)b.loop(e,[{boxShadow:'0 0 10px -4px var(--ac2)'},{boxShadow:'0 0 28px 2px var(--ac2)'}],{duration:1400,direction:'alternate'});
        });
        cy+=ch+10;
      });
    });
  });
}

/* ---------- shot: screenshot in a window, click to zoom ---------- */
function shot(n,{world='pu',k,u,t,sub='',cap='',zoom=null,idx=0}){
  return sl(world,A(n),(b,root,ctx)=>{
    const lk=lock(b,k,u,t,sub,{x:64,y:58,cls:'sm'});lk.style.transition='opacity .4s';
    const d=D.dim(A(n,idx)),ar=d[0]/d[1];
    let h=540,w=h*ar;if(w>1240){w=1240;h=w/ar}
    const fx=(1440-w)/2+60,fy=210+(560-h-34)/2;
    const f=D.fr(b,A(n,idx),fx,fy,w,h+34,{pre:'clipU',at:350,r:12,win:true,wt:cap||'preview',contain:true,kb:0,zoom:1.08,d:.7});
    const bl=mk('div','tag','right:64px;top:96px;color:var(--ac2);font-size:12px',esc(zoom?'CLICK ▸ ZOOM IN':''));if(zoom)b.add(bl,'fade',1500);
    D.sparks(b,4,n);
    f.style.transition='transform 1s cubic-bezier(.16,1,.3,1)';
    f.style.transformOrigin='50% 50%';
    // zoom = enlarge the whole screenshot to the largest size that still fits the stage, centred (nothing cropped)
    const fh=h+34,zs=Math.min(zoom?(zoom[2]||1.8):1,(1440-48)/w,(810-40)/fh),zx=720-(fx+w/2),zy=405-(fy+fh/2);
    const apply=i=>{f.style.transform=i?`translate(${zx}px,${zy}px) scale(${zs.toFixed(3)})`:'none';f.style.zIndex=i?40:'';lk.style.opacity=i?0:1;bl.style.visibility=i?'hidden':''};
    b.step=i=>{if(zoom)apply(i)};
    if(zoom&&ctx.step)apply(ctx.step);
  },zoom?{steps:2}:{});
}

/* ---------- course slide: text left, screenshots right ---------- */
function course(n,{world='pu',k,u,t,sub='',sections,shots,txy=290,tw=620}){
  return sl(world,A(n),b=>{
    lock(b,k,u,t,sub,{x:64,y:62});
    let y=txy;
    sections.forEach((s,i)=>{
      label(b,s.h,64,y,{at:500+i*350});y+=28;
      if(s.items)y=bullets(b,s.items,64,y,tw,{at:640+i*350,size:s.size||18})+16;
      else if(s.p){const e=D.txt(b,esc(s.p),64,y,tw,{at:640+i*350});e.style.fontSize='20px';y+=Math.ceil(s.p.length*20*.5/tw)*29+18}
    });
    shots.forEach((s,i)=>{
      const f=D.fr(b,A(n,s.i),s.x,s.y,s.w,s.h,{pre:s.pre||'clipR',at:380+i*220,r:s.r||14,win:!!s.win,wt:s.wt||'',contain:!!s.contain,rot:s.rot||0,kb:s.kb==null?1:s.kb,cap:s.cap||''});
    });
    D.sparks(b,4,n);
  });
}

/* ================= LEVEL 1 — WHO ARE WE? ================= */
const WA='WHO ARE WE?';
/* 3 — work experience (gantt) */
C[3]=sl('it',[],b=>{
  lock(b,WA,J,'Work <em>experience</em>','Six roles, one timeline',{x:64,y:58,bar:false,cls:''});
  const rows=[
    ['Business Analyst','BSS Commerce','Full-time','Jan 2026 – Present',2026.0,2026.95,1],
    ['Project Coordinator Intern','FPT IS','Full-time','May – Nov 2025 · 6 months',2025.4,2025.9,0],
    ['IT & Robotics Mentor','Edison School','Part-time','Nov 2023 – Present · 3 years',2023.85,2026.95,1],
    ['IT Support / Accountant','Family business','Full-time','2020 – Present · 6 years',2020.0,2026.95,0],
    ['Game Master','Genesis Escape','Part-time','2024 · 3 months',2024.0,2024.25,1],
    ['Sales Associate Partner','Uniqlo Australia','Part-time','2022 – 2023 · 9 months',2022.5,2023.25,1]
  ];
  const gx0=1010,gw=330,y0=2020,y1=2027,sc=gw/(y1-y0);
  for(let y=y0;y<=2026;y++){
    const t=mk('div','gantt-axis',`left:${gx0+(y-y0)*sc-14}px;top:196px`,String(y));b.add(t,'fade',700);
    const l=mk('div','a',`left:${gx0+(y-y0)*sc}px;top:216px;width:1px;height:520px;background:rgba(255,255,255,.06)`);b.add(l,'fade',700);
  }
  rows.forEach(([role,co,type,when,s,e,pt],i)=>{
    const y=222+i*84,full=type==='Full-time';
    const col=full?'#ff5560':'#f2b441';
    const row=mk('div','row',`left:64px;top:${y}px;width:1312px;height:74px`);b.add(row,'slideR',320+i*110,{x:80});
    const dot=mk('div','dot',`left:88px;top:${y+29}px;width:16px;height:16px;background:${col};box-shadow:0 0 14px ${col}`);b.add(dot,'pop',480+i*110);
    const r=D.txt(b,`<b>${esc(role)}</b>`,122,y+21,330,{at:480+i*110,css:'font-size:21px;white-space:nowrap'});
    const c=D.txt(b,esc(co),462,y+24,200,{cls:'m',at:540+i*110,css:'font-size:18px;white-space:nowrap'});
    const ty=D.chip(b,type,660,y+19,{cls:full?'fill':'gold',h:34,at:600+i*110,w:96});ty.style.fontSize='12px';
    const wh=D.txt(b,esc(when),774,y+26,230,{cls:'m',at:640+i*110,css:'font-size:15px;white-space:nowrap'});
    const bx=gx0+(s-y0)*sc,bw=(e-s)*sc;
    const bar=mk('div','gb',`left:${bx}px;top:${y+28}px;width:${Math.max(bw,8)}px;height:18px;background:linear-gradient(90deg,${col},${col}aa);box-shadow:0 0 16px -2px ${col}`);
    b.add(bar,'growX',800+i*110,{d:1100});
    if(e>2026.9){const nw=mk('div','dot',`left:${bx+bw-6}px;top:${y+31}px;width:12px;height:12px;background:#fff;box-shadow:0 0 12px #fff`);b.add(nw,'pop',1500+i*110);b.loop(nw,[{opacity:1,transform:'scale(1)'},{opacity:.35,transform:'scale(.6)'}],{duration:900,direction:'alternate'})}
  });
  const lg=mk('div','tag','left:1010px;top:162px;color:var(--mut);font-size:10px','■ FULL-TIME   ■ PART-TIME   ○ NOW');b.add(lg,'fade',900);
});
/* 4 — video */
C[4]=S.video(4,{world:'it',cap:'2017 · ROBOTAGON HÀ NỘI'});
/* 5 — competing */
C[5]=wall(5,{world:'it',k:WA,u:J,t:'Competing since|<em>secondary school</em>',side:'R',cls:'sm',ly:270});
/* 6 — video */
C[6]=S.video(6,{world:'it',cap:'JUNE · A STORY WORTH WATCHING'});
/* 7 — side hustles collage */
C[7]=sl('it',A(7),b=>{
  const L=AX(7);
  L.forEach((a,i)=>{
    if(/s07_10\./.test(a.f))return; // old orange sticky note: replaced by the price card below
    const wr=D.cut(b,a.f,a.x,a.y,a.w,a.h,{pre:i===0?'fade':'bounce',at:i===0?0:260+i*130,float:i===0?0:6,o:i===0?{d:600}:{s:.4,d:1100}});
    wr.style.zIndex=i;
  });
  const pw=mk('div','a','left:850px;top:262px;width:560px;height:250px;z-index:20');
  const p=mk('div','pcard','left:0;top:0;transform:rotate(-2deg)',`<div class="k">I USED TO EARN</div><div class="v">$2,000–2,500<small>/month</small></div><div class="bar"></div>`);pw.appendChild(p);
  b.add(pw,'bounce',1500,{s:.2,d:1200});b.loop(p,[{transform:'rotate(-2deg) translateY(0)'},{transform:'rotate(-2deg) translateY(-8px)'}],{duration:2200,direction:'alternate'});
  const kk=kick(b,WA,J,1050,70,1200,'background:rgba(10,8,14,.88)');kk.style.zIndex=30;
});
/* 8 — Linh: my experience */
C[8]=sl('pu',A(8),b=>{
  lock(b,WA,L,'My <em>experience</em>','',{x:64,y:60,cls:'mid'});
  const st=[
    ['2019 – 2022','School years',['Attended many school extracurricular activities.','Performed at the In the Spotlight dance festival, 2021 and 2022.','Got my first job at 15 years old.'],0],
    ['2022 – 2025','Behind the stage',['Project management: planning and managing budgets and timelines for the “PASSION” showcase and the dance project “Em.”'],1],
    ['2025 – now','RMIT',['Currently in my first semester as a second-year student.','Attended many events at RMIT such as ExDay, high-school tours and Graduation.'],2]
  ];
  const cw=432,gap=24,x0=64;
  const ln=mk('div','a',`left:${x0+20}px;top:236px;width:${cw*2+gap*2}px;height:0;border-top:3px dashed var(--acL)`);b.add(ln,'growX',500,{d:1500});ln.style.transformOrigin='0 50%';
  st.forEach(([yr,name,items,pi],i)=>{
    const x=x0+i*(cw+gap);
    const nd=mk('div','a',`left:${x}px;top:216px;width:44px;height:44px;border-radius:12px;background:var(--ac);color:#17050b;display:grid;place-items:center;font:400 30px ${GOTH};box-shadow:0 0 0 5px rgba(255,255,255,.1),0 0 26px var(--ac)`,String(i+1));b.add(nd,'bounce',460+i*340);
    const y=mk('div','a',`left:${x+58}px;top:216px;height:44px;display:flex;align-items:center;gap:12px;white-space:nowrap`,`<span style="font:800 22px 'Be Vietnam Pro';color:var(--ac2)">${yr}</span><span style="font:800 11px 'JetBrains Mono',monospace;letter-spacing:.2em;color:var(--mut)">${name.toUpperCase()}</span>`);b.add(y,'slideR',520+i*340,{x:30});
    D.fr(b,A(8,pi),x,282,cw,200,{pre:['clipR','clipU','clipL'][i],at:640+i*340,r:16,kb:1});
    const card=mk('div','card',`left:${x}px;top:496px;width:${cw}px;height:262px`);b.add(card,'pop',760+i*340,{s:.94,y:30});
    bullets(b,items,x+22,516,cw-46,{at:900+i*340,size:17,gap:10});
  });
});
/* 9 / 10 — Linh: life in … */
C[9]=wall(9,{world:'pu',k:WA,u:L,t:'Life in|<em>Australia</em>',sub:'Former international student',side:'R',ly:250});
C[10]=wall(10,{world:'pu',k:WA,u:L,t:'Life in|<em>Vietnam</em>',sub:'Dance, stages and school life',side:'L',ly:250});

/* ================= LEVEL 2 — WHY RMIT? ================= */
const WR='WHY RMIT?';
/* 11 — Linh: why RMIT */
C[11]=sl('pu',A(11),(b,root0)=>{
  lock(b,WR,L,'Why <em>RMIT?</em>','Four reasons I chose it',{x:64,y:60,cls:'mid'});
  const cards=[['Convenience','An international environment right in Vietnam.',2,'01'],['Exchange','RMIT Melbourne or 200+ partners across 35+ countries.',3,'02'],['Program','Closely aligned with practical reality.',0,'03'],['Student life','A dynamic environment, lots of career opportunities.',1,'04']];
  const cw=300,gap=20,x0=(1440-(cw*4+gap*3))/2;
  cards.forEach(([h,p,pi,nn],i)=>{
    const x=x0+i*(cw+gap),y=250;
    const g=mk('div','a','inset:0');g.style.transformOrigin=`${x+cw/2}px 450px`;root0.appendChild(g);
    b.add(g,'tilt',400+i*160,{y:80,r:i%2?4:-4});
    const sav=b.root;b.root=g;
    g.appendChild(mk('div','card'+(i===1?' hot':''),`left:${x}px;top:${y}px;width:${cw}px;height:400px;border-radius:20px`));
    const fr=D.fr(b,A(11,pi),x+14,y+14,cw-28,190,{pre:'clipU',at:700+i*160,r:12,kb:1});
    g.appendChild(mk('div','a',`left:${x+22}px;top:${y+218}px;font:400 46px ${GOTH};color:${i===1?'#17050b':'var(--ac)'};opacity:.9`,nn));
    g.appendChild(mk('div','a',`left:${x+22}px;top:${y+268}px;font:800 24px 'Be Vietnam Pro';color:${i===1?'#fff':'var(--ac2)'}`,esc(h)));
    g.appendChild(mk('div','txt',`left:${x+22}px;top:${y+306}px;width:${cw-44}px;font-size:16px;line-height:1.4;${i===1?'color:#fff':''}`,esc(p)));
    b.root=sav;
  });
  const q=mk('div','a',`left:${x0}px;top:690px;width:1240px;font:500 italic 18px/1.55 Merriweather,Georgia,serif;color:var(--tx);padding-left:26px;border-left:4px solid var(--ac)`,'Student life at RMIT goes beyond academics — it is a journey of gaining practical experience, connecting with others, and discovering the best version of yourself.');b.add(q,'rise',1500,{y:22});
});
/* 12 — June: starting over */
C[12]=sl('it',A(12),b=>{
  heroPhoto(b,'it',A(12,0),'R',615,{zoom:1.15});
  lock(b,WR,J,'Starting over|at <em>RMIT Vietnam</em>','',{x:64,y:74,cls:'big'});
  const nm=D.txt(b,'<b>Nguyễn Ngọc Dũng</b>',64,372,700,{cls:'',at:900,css:'font-size:26px;color:var(--ac2)'});
  D.txt(b,'Từ bỏ hành trình du học<br>để làm lại tại RMIT Việt Nam',64,418,640,{cls:'m',at:1050,css:'font-size:21px;line-height:1.55'});
  [[A(12,1),64,520,-5],[A(12,2),340,508,3],[A(12,3),616,528,-3]].forEach(([src,x,y,rot],i)=>{
    const dd=D.dim(src),h=176,w=Math.min(250,Math.round(h*dd[0]/dd[1]));
    const hold=mk('div','a',`left:${x}px;top:${y}px;width:${w+16}px;height:${h+50}px`);
    const pol=mk('div','a',`inset:0;background:#f3e6cf;border-radius:6px;box-shadow:0 20px 40px -14px rgba(0,0,0,.8);padding:8px;transform:rotate(${rot}deg)`);
    const im=new Image();im.src=src;im.style.cssText=`width:${w}px;height:${h}px;object-fit:cover;display:block;border-radius:2px`;pol.appendChild(im);hold.appendChild(pol);
    b.add(hold,'tilt',1100+i*200,{y:90,r:rot*2});
    b.loop(hold,[{translate:'0 0'},{translate:`0 ${-6-i*2}px`}],{duration:3200+i*400,direction:'alternate'});
  });
  D.sparks(b,4,12);
});
/* 13 — June: why RMIT stat cards */
C[13]=sl('it',A(13),b=>{
  lock(b,WR,J,'Why <em>RMIT?</em>','Four things that sold me',{x:64,y:60,cls:'mid'});
  const w=480,h=240,gx=20;
  statCard(b,{x:64,y:236,w,h,big:'#119',cls:'hot',count:{to:119,pre:'#'},sub:'Joint 119th — RMIT University, QS World University Rankings 2027',at:400,size:92});
  const mkCard=(x,y,head,body,at,cls='')=>{
    const c=mk('div','card '+cls,`left:${x}px;top:${y}px;width:${w}px;height:${h}px`);b.add(c,'pop',at,{s:.9,y:24});
    D.txt(b,`<b>${head}</b>`,x+26,y+34,w-50,{at:at+200,css:'font-size:36px;line-height:1.1;color:var(--ac)'});
    D.txt(b,esc(body),x+26,y+148,w-52,{cls:'m',at:at+320,css:'font-size:16px;line-height:1.45'});
  };
  mkCard(64+w+gx,236,'Australian<br>curriculum','RMIT Vietnam teaches courses straight from RMIT Australia.',560);
  mkCard(64,236+h+gx,'Learn<br>by doing','Assignments and projects built around real-life applications.',720);
  mkCard(64+w+gx,236+h+gx,'Global<br>recognition','A degree recognised in Vietnam, Australia and internationally.',880);
  const rb=D.cut(b,A(13,0),1040,360,345,354,{pre:'bounce',at:1100,float:10,o:{s:.3,d:1300}});
  const g=D.glow(b,980,330,480,480,'rgba(255,85,96,.35)',900);
});
/* 14 — what do people think IT does? */
C[14]=sl('it',A(14),b=>{
  const L1=AX(14);
  D.cut(b,A(14,1),-90,245,848,565,{pre:'slideL',at:200,float:6,o:{x:140,d:1300}});
  D.cut(b,A(14,0),520,60,172,215,{pre:'bounce',at:900,float:14,o:{s:.3,d:1200}});
  lock(b,'STUDYING IT',J,'What do people|think <em>IT</em> does?','',{x:700,y:300,cls:'mid'});
  D.glow(b,60,300,700,600,'rgba(255,85,96,.25)',300);
});
/* 15 — loot cards (video) */
C[15]=S.loot();
/* 16 — Math, Physics, Chemistry? */
C[16]=sl('it',A(16),b=>{
  D.cut(b,A(16,0),60,190,430,470,{pre:'slideL',at:250,float:8,o:{x:140,d:1300}});
  kick(b,'STUDYING IT',J,560,170,100);
  const lines=[['Do you need to',0],['excel in <em style="font-style:normal;color:var(--ac)">Math</em>,',1],['<em style="font-style:normal;color:var(--ac2)">Physics</em> or',2],['<em style="font-style:normal;color:var(--ac)">Chemistry</em>',3],['to study IT?',4]];
  lines.forEach(([t,i])=>{
    const w=mk('div','a',`left:560px;top:${222+i*84}px;height:84px;overflow:hidden;white-space:nowrap`);
    const e=mk('div','',`font:800 66px/84px 'Be Vietnam Pro';letter-spacing:-.03em;color:var(--tx)`,t);w.appendChild(e);b.root.appendChild(w);b.anim(e,'mask',420+i*140,{d:1000,y:115});
  });
  const q=mk('div','a',`left:1140px;top:120px;font:400 150px/1 ${GOTH};color:var(--ac);opacity:.2;transform:rotate(12deg)`,'?');b.add(q,'bounce',1100);b.loop(q,[{transform:'rotate(12deg) translateY(0)'},{transform:'rotate(6deg) translateY(-16px)'}],{duration:2600,direction:'alternate'});
  D.glow(b,40,260,600,600,'rgba(255,85,96,.22)',300);
});
/* 17 — report cards */
C[17]=sl('it',A(17),b=>{
  lock(b,'STUDYING IT',J,'My high-school|<em>report cards</em>','',{x:64,y:60,cls:'mid',bar:false});
  const ws=[[A(17,0),300,-5,'GRADE 10'],[A(17,1),530,0,'GRADE 11'],[A(17,2),770,5,'GRADE 12']];
  ws.forEach(([src,x,rot,lab],i)=>{
    const dd=D.dim(src),h=460,w=Math.round(h*dd[0]/dd[1]);
    const xx=[400,720,1040][i]-w/2,y=250+(i===1?0:14);
    D.fr(b,src,xx,y,w,h,{pre:'tilt',at:420+i*260,r:10,rot,kb:0,o:{y:90,r:rot*2},d:1.2});
    const c=D.chip(b,lab,xx+w/2-50,y+h+22,{cls:i===2?'fill':'',h:36,w:100,at:900+i*260});c.style.fontSize='12px';
  });
});

/* ================= LEVEL 3 — RMIT LEARNING EXPERIENCES ================= */
const LE='LEARNING EXPERIENCES';
C[18]=programMap('it',{sec:LE,who:J,title:'Program <em>map</em>',sub:'Bachelor of Information Technology',star:['Web Programming Studio','Foundation of AI for STEM','Capstone 1','Capstone 2'],years:[
  {name:'YEAR 1',sems:[{n:1,courses:['Python Programming Bootcamp','Introduction to Cyber Security','Data Communication & Net-Centric Computing']},{n:2,courses:['Python Programming Studio','Essentials of IT & Ethics']},{n:3,courses:['Web Programming Studio','Java Programming']}]},
  {name:'YEAR 2',sems:[{n:4,courses:['Software Engineering Fundamentals for IT','Elective','Elective']},{n:5,courses:['Cloud Foundations','Elective','Elective']},{n:6,courses:['Foundation of AI for STEM','Systems Deployment & Operations','Elective']}]},
  {name:'YEAR 3',sems:[{n:7,courses:['Software Engineering Project Management','Elective','Elective']},{n:8,courses:['Capstone 1','Elective']},{n:9,courses:['Capstone 2']}]}
]});
/* 19 — 1 major or 2 minors */
C[19]=sl('it',[],(b,root,ctx)=>{
  lock(b,LE,J,'1 Major or <em>2 Minors?</em>','',{x:64,y:58,bar:false});
  let st=ctx.step||0;
  const g1=mk('div','a','inset:0;transition:opacity .6s,filter .6s'),g2=mk('div','a','inset:0;transition:opacity .6s,filter .6s'),gm=mk('div','a','inset:0');
  root.appendChild(g1);root.appendChild(g2);root.appendChild(gm);
  const sav=b.root;
  b.root=g1;
  label(b,'MAJORS',64,206,{at:400});
  ['Enterprise Systems Development','Digital Innovation','Cyber Security'].forEach((m,i)=>{
    const c=mk('div','card',`left:64px;top:${244+i*122}px;width:340px;height:104px;border-radius:16px;display:flex;align-items:center;padding:0 26px;font:800 23px/1.2 'Be Vietnam Pro';color:var(--tx)`,esc(m));
    b.add(c,'slideL',460+i*140,{x:90});});
  statCard(b,{x:440,y:244,w:230,h:210,big:'8',cls:'hot',size:110,sub:'courses = 1 Major',at:900,count:{to:8}});
  b.root=g2;
  label(b,'MINORS',720,206,{at:400});
  const mins=['Artificial Intelligence & Machine Learning','Data Science','Cloud Computing','Enterprise Systems Development','Cyber Assurance','Creative Computing','Entrepreneurship','Blockchain Enabled Business'];
  const mine=['Cyber Assurance','Enterprise Systems Development'];
  mins.forEach((m,i)=>{
    const col=i<4?0:1,row=i%4,my=mine.includes(m);
    const x=720+col*320,y=244+row*92;
    const c=mk('div','card'+(my?' gold':''),`left:${x}px;top:${y}px;width:304px;height:78px;border-radius:14px;display:flex;align-items:center;padding:0 20px;font:800 16px/1.25 'Be Vietnam Pro';${my?'':'color:var(--tx)'}`,`${my?'<span style="margin-right:10px">★</span>':''}${esc(m)}`);
    b.add(c,'pop',520+i*90,{s:.85,y:20});
    if(my){const t=mk('div','tag',`left:${x+120}px;top:${y-14}px;background:#17050b;color:var(--ac2);padding:3px 8px;border-radius:3px;font-size:9px`,'MY MINOR');b.add(t,'pop',1500+i*40)}
  });
  statCard(b,{x:440,y:480,w:230,h:210,big:'4+4',cls:'line',size:84,sub:'courses = 2 Minors',at:1000});
  b.root=sav;
  const hint=mk('div','tag','left:64px;top:742px;color:var(--mut);font-size:11px','CLICK ▸ COMPARE THE TWO BUILDS');b.add(hint,'fade',1700);
  const apply=i=>{
    g1.style.opacity=i===2?.18:1;g1.style.filter=i===2?'saturate(.2) blur(1px)':'none';
    g2.style.opacity=i===1?.18:1;g2.style.filter=i===1?'saturate(.2) blur(1px)':'none';
    hint.textContent=i===0?'CLICK ▸ COMPARE THE TWO BUILDS':i===1?'BUILD A · GO DEEP ON ONE MAJOR':'BUILD B · MIX TWO MINORS (MY PICK)';
  };
  b.step=i=>{st=i;apply(i)};apply(st);
},{steps:3});
/* 20 — Linh program map */
C[20]=programMap('pu',{sec:LE,who:L,title:'Program <em>map</em>',sub:'Digital Marketing at RMIT',star:['Marketing Principles','Digital Business Development'],years:[
  {name:'YEAR 1',sems:[{n:1,courses:['Business in Society','Integrated Perspectives on Business Problems','Marketing Principles']},{n:2,courses:['Business Decision Making','Digital Business Development','Elective']},{n:3,courses:['Consumer Psychology and Behaviour','Elective','Elective']}]},
  {name:'YEAR 2',sems:[{n:4,courses:['Digital Marketing Communication','Marketing Intelligence','Elective']},{n:5,courses:['Digital Content Creation','Global Branding','Elective']},{n:6,courses:['Social Media and Mobile Marketing','Elective','Elective']}]},
  {name:'YEAR 3',sems:[{n:7,courses:['Contemporary Issues in Digital Marketing','Elective','Elective']},{n:8,courses:['Flagship Internship (Business)']},{n:9,courses:['Digital Marketing Strategy and Planning','Elective']}]}
]});

C.H=H;C.helpers={sl,lock,kick,bullets,label,flowChips,statCard,heroPhoto,water,wall,hero,programMap,shot,course,AX,J,L,JL};
})();
