'use strict';
/* ============ content part B — levels 4–6 ============ */
(function(){
const {mk,E}=D;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const A=D.A,S=D.S,C=D.C;
const {sl,lock,kick,bullets,label,flowChips,statCard,heroPhoto,water,wall,hero,shot,course,AX,J,L,JL}=C.helpers;
const GOTH='"League Gothic","LG PDF",Impact,sans-serif';
const RC='REAL CLASSES',LR='LIFE AT RMIT',AD='ADVICES';

/* ================= LEVEL 4 — REAL CLASS EXPERIENCES ================= */
/* 21 — Linh: Digital Marketing at RMIT */
C[21]=sl('pu',A(21),b=>{
  D.fr(b,A(21,2),64,90,296,646,{pre:'clipU',at:250,r:18,rot:-1.5,kb:0});
  D.fr(b,A(21,0),388,126,470,240,{pre:'clipR',at:420,r:16,rot:1.2,kb:0});
  D.fr(b,A(21,1),388,392,470,275,{pre:'clipR',at:600,r:16,rot:-1,kb:0});
  lock(b,RC,L,'Digital Marketing|<em>at RMIT</em>','',{x:900,y:62});
  let y=262;
  const tiers=[['01 · CORE FOUNDATION',['Marketing Principles','Consumer Behaviour','Market Research & Business Analytics'],''],
    ['02 · SPECIALISATION',['Search Engine Marketing (SEO/SEM)','Content Creation & Digital Strategy','Data Analytics & Digital Performance Metrics','Work-Integrated Learning (WIL)'],'fill'],
    ['03 · KEY HIGHLIGHTS',['Global Trend Updates','Assessment via Practical Work','Networking & Internship Opportunities'],'gold']];
  tiers.forEach(([h,items,cls],i)=>{
    label(b,h,900,y,{at:700+i*450,w:60});y+=32;
    y=flowChips(b,items,900,y,476,{at:820+i*450,step:90,cls,fs:13})+26;
  });
  D.sparks(b,4,21);
});
/* 22 — Linh: Marketing Principles */
C[22]=sl('pu',A(22),b=>{
  lock(b,'MARKETING PRINCIPLES',L,'Marketing|<em>Principles</em>','',{x:64,y:62});
  let y=292;
  label(b,'CORE KNOWLEDGE',64,y,{at:500});y+=30;
  y=bullets(b,['Marketing environment analysis (PESTLE, SWOT).','Consumer behavior research.','4P strategies and development of an Integrated Marketing Plan.'],64,y,600,{at:640,size:18})+18;
  label(b,'HANDS-ON EXPERIENCE',64,y,{at:1000});y+=30;
  bullets(b,['Solve real-world market problems (e.g., exercises on price fluctuations, supply-demand analysis, and production costs).','Work in teams to develop a marketing plan for a specific product or brand.'],64,y,600,{at:1140,size:18});
  D.fr(b,A(22,0),730,96,646,228,{pre:'clipR',at:380,r:14,rot:1.4,kb:1});
  D.fr(b,A(22,1),730,352,646,224,{pre:'clipR',at:600,r:14,rot:-1.4,kb:1});
  flowChips(b,['PESTLE','SWOT','4P','Integrated Marketing Plan'],730,620,646,{at:1300,step:100,cls:['fill','','gold',''],fs:14,h:38});
  D.sparks(b,4,22);
});
/* 23 / 24 — Linh: assignment screenshots (click to zoom) */
C[23]=shot(23,{world:'pu',k:'MARKETING PRINCIPLES',u:L,t:'Create customer <em>persona</em>',cap:'Assignment · Customer persona',zoom:[24,26,1.95]});
C[24]=shot(24,{world:'pu',k:'MARKETING PRINCIPLES',u:L,t:'Recommendations <em>for brand</em>',cap:'Assignment · Marketing mix',zoom:[38,52,1.9]});
/* 25 — Linh: Digital Business Development */
C[25]=sl('pu',A(25),b=>{
  lock(b,'DIGITAL BUSINESS DEVELOPMENT',L,'Digital Business|<em>Development</em>','',{x:64,y:62});
  let y=292;
  label(b,'COURSE ESSENCE',64,y,{at:500});y+=30;
  const e=D.txt(b,'Integrating marketing thinking into the technology landscape & how businesses operate, grow, and optimize.',64,y,600,{at:640});e.style.fontSize='20px';e.style.lineHeight='1.5';y+=110;
  label(b,'CORE KNOWLEDGE',64,y,{at:900});y+=30;
  bullets(b,['Digital business models (Digital Business Models & E-commerce).','Analyzing the digital customer journey.','Leveraging technology and data (Data Analytics, MarTech, AI) to drive business growth.'],64,y,600,{at:1040,size:18});
  D.fr(b,A(25,0),730,100,344,224,{pre:'clipR',at:380,r:14,rot:-1.4,kb:1});
  D.fr(b,A(25,1),730,350,344,224,{pre:'clipR',at:600,r:14,rot:1.4,kb:1});
  D.fr(b,A(25,2),1110,88,266,576,{pre:'clipU',at:500,r:22,rot:1.2,kb:0.6,contain:true});
  flowChips(b,['E-COMMERCE','CUSTOMER JOURNEY','MARTECH','AI'],730,606,646,{at:1300,step:100,cls:['fill','','gold',''],fs:13,h:36});
  D.sparks(b,4,25);
});
C[26]=shot(26,{world:'pu',k:'DIGITAL BUSINESS DEVELOPMENT',u:L,t:'<em>Data</em> analytics',cap:'Google Analytics',zoom:[26,34,2.0]});
C[27]=shot(27,{world:'pu',k:'DIGITAL BUSINESS DEVELOPMENT',u:L,t:'Recommendations <em>for Spotify</em>',cap:'Assignment · Spotify',zoom:[50,38,1.75]});
/* 28 — June: Web programming */
function stack(b,head,items,x,y,cls,at){
  label(b,head,x,y,{at});
  items.forEach((t,i)=>{
    const c=mk('div','card'+(cls?' '+cls:''),`left:${x}px;top:${y+36+i*72}px;width:290px;height:60px;border-radius:14px;display:flex;align-items:center;gap:14px;padding:0 20px;font:800 22px 'Be Vietnam Pro';${cls==='gold'?'':'color:var(--tx)'}`,`<span style="font:800 10px 'JetBrains Mono',monospace;letter-spacing:.16em;opacity:.55">${String(i+1).padStart(2,'0')}</span>${esc(t)}`);
    b.add(c,'slideR',at+160+i*110,{x:60,d:800});
  });
}
C[28]=sl('it',A(28),b=>{
  lock(b,'WEB PROGRAMMING',J,'Bootcamp|<em>+ Studio</em>','All you need to know',{x:64,y:60,cls:'mid'});
  D.cut(b,A(28,0),-30,470,720,262,{pre:'slideL',at:600,float:8,o:{x:200,d:1300}});
  stack(b,'FRONT END',['HTML','CSS','JavaScript','Bootstrap'],740,200,'',420);
  stack(b,'BACK END & DEPLOY',['Node.js','Express','MongoDB','APIs','Web hosting'],1070,200,'hot',560);
  const ar=mk('div','tag','left:1036px;top:340px;font-size:26px;color:var(--ac2)','→');b.add(ar,'pop',1500);
  D.glow(b,500,380,700,500,'rgba(230,29,41,.3)',500);
});
C[29]=S.video(29,{world:'it',cap:'WEB PROGRAMMING · PROJECT DEMO'});
/* 30 — June: Foundations of AI */
C[30]=sl('it',A(30),b=>{
  D.cut(b,A(30,1),825,84,600,426,{pre:'slideR',at:300,float:10,o:{x:200,d:1300}});
  D.cut(b,A(30,0),788,412,705,256,{pre:'slideR',at:600,float:8,o:{x:200,d:1300}});
  lock(b,'FOUNDATIONS OF AI',J,'Foundations of|Artificial Intelligence|for <em>STEM</em>','Year 2 · Semester 6',{x:64,y:196});
  D.glow(b,700,150,700,600,'rgba(255,85,96,.22)',300);
});
C[31]=S.video(31,{world:'it',cap:'FOUNDATIONS OF AI · NOTEBOOK'});
C[32]=S.video(32,{world:'it',cap:'FOUNDATIONS OF AI · NOTEBOOK'});
C[33]=S.video(33,{world:'it',cap:'CAPSTONE'});
C[34]=S.video(34,{world:'it',cap:'CAPSTONE'});
C[35]=sl('it',A(35),b=>{
  heroPhoto(b,'it',A(35,0),'L',570,{zoom:1.15});
  lock(b,'CAPSTONE',J,'Our capstone|goes <em>international</em>','',{x:640,y:96});
  const c=mk('div','card','left:640px;top:350px;width:740px;height:330px;border-radius:20px');b.add(c,'pop',900,{s:.94,y:30});
  D.txt(b,'The International Conference on Education Cooperation in the Digital Era and the Education & EdTech Exhibition',672,384,676,{at:1100,css:'font-size:26px;line-height:1.4;font-weight:700'});
  const hr=mk('div','a','left:672px;top:520px;width:90px;height:3px;background:var(--ac);box-shadow:0 0 14px var(--glow)');b.add(hr,'growX',1300);hr.style.transformOrigin='0 50%';
  D.txt(b,'Hội nghị Quốc tế về Hợp tác Giáo dục trong Kỷ nguyên số và Triển lãm Giáo dục & Công nghệ Giáo dục',672,548,676,{cls:'m',at:1450,css:'font-size:20px;line-height:1.5'});
  D.sparks(b,4,35);
});

/* ================= LEVEL 5 — LIFE AT RMIT ================= */
/* 36 — Linh: Life at RMIT */
C[36]=sl('pu',A(36),b=>{
  D.fr(b,A(36,0),64,84,520,646,{pre:'clipR',at:250,r:18,kb:1,rot:-1});
  const x0=612,w=236,gap=14;
  ['PRE-CLASS','IN-CLASS','POST-CLASS'].forEach((nm,i)=>{
    D.fr(b,A(36,i+1),x0+i*(w+gap),84,w,236,{pre:['clipU','clipD','clipU'][i],at:500+i*200,r:14,kb:0,rot:i===1?1:-1});
    if(i<2){const ar=mk('div','tag',`left:${x0+(i+1)*(w+gap)-gap-6}px;top:190px;font-size:22px;color:var(--ac2);z-index:3`,'›');b.add(ar,'pop',1100+i*200)}
  });
  lock(b,LR,L,'Life at <em>RMIT</em>','',{x:612,y:350,cls:'mid',bar:false});
  const rows=[['Learning approach','Pre-class preparation followed by in-class activities.'],['Real-world application','Assignments involving case studies of actual markets.'],['Skill development','Emphasis on critical thinking and problem-solving rather than rote memorization, along with presentations in English.']];
  rows.forEach(([h,p],i)=>{
    const y=520+i*80;
    const n=mk('div','a',`left:612px;top:${y}px;width:42px;height:42px;border-radius:10px;background:var(--ac);color:#17050b;display:grid;place-items:center;font:400 28px ${GOTH}`,String(i+1));b.add(n,'pop',1200+i*200);
    D.txt(b,`<b>${esc(h)}</b>`,672,y-4,200,{at:1260+i*200,css:'font-size:17px;color:var(--ac2);line-height:1.3'});
    D.txt(b,esc(p),880,y-4,496,{at:1320+i*200,css:'font-size:16px;line-height:1.45'});
  });
});
/* 37 — Linh: Beyond the classroom */
C[37]=sl('pu',A(37),b=>{
  [[64,-2],[520,1.5],[976,-1.5]].forEach(([x,r],i)=>D.fr(b,A(37,i),x,96,400,228,{pre:['clipR','clipU','clipL'][i],at:260+i*220,r:16,rot:r,kb:1}));
  lock(b,LR,L,'Beyond the|<em>classroom</em>','',{x:64,y:372,cls:'mid'});
  const items=[['Student Ambassador Team','An opportunity to serve as a school representative and help organize major events.','SAT'],['Soft skill development','Public speaking, proactivity, and stepping out of your comfort zone.','SKILL'],['Community connection','Building a diverse, enthusiastic, and mutually supportive network of friends.','TEAM'],['Time management & wellbeing','Balancing school assignments and personal activities.','BALANCE']];
  items.forEach(([h,p,tg],i)=>{
    const x=560+(i%2)*420,y=372+((i/2)|0)*190;
    const c=mk('div','card'+(i===0?' hot':''),`left:${x}px;top:${y}px;width:400px;height:172px;border-radius:18px`);b.add(c,'pop',700+i*180,{s:.9,y:28});
    D.txt(b,tg,x+22,y+16,200,{css:`font:800 10px 'JetBrains Mono',monospace;letter-spacing:.22em;color:${i===0?'#fff':'var(--ac2)'};opacity:.85`,at:820+i*180});
    D.txt(b,`<b>${esc(h)}</b>`,x+22,y+40,356,{at:880+i*180,css:'font-size:19px;line-height:1.25'});
    D.txt(b,esc(p),x+22,y+78,356,{cls:'m',at:960+i*180,css:`font-size:15px;line-height:1.45;${i===0?'color:#ffe6fb':''}`});
  });
  D.sparks(b,3,37);
});
C[38]=wall(38,{world:'pu',k:LR,u:L,t:'Student|<em>life</em>',side:'R',ly:290,cls:''});
/* 39 — June: two clubs */
C[39]=sl('it',A(39),b=>{
  D.fr(b,A(39,0),730,66,646,340,{pre:'clipL',at:300,r:16,kb:1,rot:1});
  D.fr(b,A(39,1),730,426,646,326,{pre:'clipL',at:520,r:16,kb:1,rot:-1});
  lock(b,LR,J,'Two clubs|I <em>belong to</em>','',{x:64,y:62,cls:'mid'});
  [['IEC','Innovation & Entrepreneurship Club','HR Executive Assistant','#ff5560',310],['BUFI','Business & Finance Club','EA Member','#f2b441',536]].forEach(([ac,nm,role,col,y],i)=>{
    const c=mk('div','card',`left:64px;top:${y}px;width:620px;height:200px;border-radius:20px`);b.add(c,'pop',800+i*260,{s:.92,y:30});
    const big=mk('div','a',`left:92px;top:${y+22}px;font:400 104px/1 ${GOTH};color:${col};text-shadow:0 0 30px ${col}66;letter-spacing:.02em`,ac);b.add(big,'rise',950+i*260,{y:30});
    D.txt(b,`<b>${esc(nm)}</b>`,92,y+140,560,{at:1050+i*260,css:'font-size:21px'});
    const ch=D.chip(b,role,i?360:300,y+52,{cls:i?'gold':'fill',h:34,at:1150+i*260});ch.style.fontSize='12px';
  });
});
/* 40 — Linh? no — June: 3 years with SAT */
C[40]=sl('it',A(40),b=>{
  D.wall(b,A(40),[64,76,676,660],{caps:[],at:260,step:150,r:16,kb:1});
  lock(b,'STUDENT AMBASSADORS TEAM',J,'3 years with <em>SAT</em>','',{x:790,y:62});
  const rows=[['>10,000','guests engaged',{to:10000,pre:'>',comma:1}],['40–50','events a year',null],['MC / HOST','student sharing sessions',null]];
  rows.forEach(([big,txt,cnt],i)=>{
    const y=224+i*76;
    const r=mk('div','row',`left:790px;top:${y}px;width:586px;height:66px`);b.add(r,'slideR',700+i*160,{x:60});
    const n=mk('div','a',`left:812px;top:${y+4}px;height:58px;line-height:58px;font:400 52px ${GOTH};color:var(--ac);letter-spacing:.02em;white-space:nowrap`,big);b.root.appendChild(n);b.q.push({el:n,preset:'rise',at:800+i*160,o:{y:20}});
    if(cnt)b.count(n,cnt.to,{at:900+i*160,dur:1500,pre:cnt.pre,comma:cnt.comma});
    D.txt(b,esc(txt),1030,y+20,330,{cls:'m',at:860+i*160,css:'font-size:17px;white-space:nowrap'});
  });
  label(b,'ACHIEVEMENTS',790,466,{at:1300});
  [['Rookie of the Semester','2024A',''],['Member of the Semester','2024B',''],['Member of the Year','2024C','gold']].forEach(([t,y,cl],i)=>{
    const yy=498+i*64;
    const r=mk('div','card '+cl,`left:790px;top:${yy}px;width:586px;height:54px;border-radius:14px;display:flex;align-items:center;padding:0 20px;gap:12px;font:800 19px 'Be Vietnam Pro';${cl?'':'color:var(--tx)'}`,`<span style="color:${cl?'#1a1206':'var(--ac2)'}">★</span>${esc(t)}<span style="margin-left:auto;font:700 13px 'JetBrains Mono',monospace;letter-spacing:.14em;opacity:.7">${y}</span>`);
    b.add(r,'slideR',1400+i*190,{x:70});
  });
});
/* 41 — SSET Summer Camp */
C[41]=sl('it',A(41),b=>{
  heroPhoto(b,'it',A(41,0),'L',870,{zoom:1.12});
  lock(b,'VOLUNTEER',J,'SSET|Summer|<em>Camp 2025</em>','',{x:930,y:150,cls:'big'});
  const ch=D.chip(b,'IT/SE Student Ambassador',930,574,{cls:'fill',h:42,at:1100,w:262});ch.style.fontSize='14px';
  D.sparks(b,3,41);
});
C[42]=wall(42,{world:'it',k:'SSET SUMMER CAMP',u:J,t:'In the labs|<em>with campers</em>',side:'L',ly:270,cls:''});
C[43]=wall(43,{world:'it',k:'SSET SUMMER CAMP',u:J,t:'Camp|<em>moments</em>',side:'R',ly:290,cls:''});
C[44]=wall(44,{world:'it',k:'COMPETITIONS',u:J,t:'Hackathon|<em>2025</em>',side:'L',ly:290,cls:''});
C[45]=S.video3(45,{world:'it',cap:'HACKATHON · THE DEMO',boxes:[[64,250,430,352],[505,263,430,326],[946,250,430,352]],lock:{k:'COMPETITIONS',u:J,t:'The <em>demo</em>',x:64,y:60,cls:'sm'}});
C[46]=S.video(46,{world:'it',cap:'HACKATHON · VIETNAM CHAMPION'});
C[47]=sl('it',A(47),b=>{
  D.fr(b,A(47,0),64,64,800,426,{pre:'clipR',at:280,r:16,kb:1,rot:-1});
  D.fr(b,A(47,1),64,510,800,240,{pre:'clipR',at:520,r:16,kb:1,rot:.8});
  lock(b,'SCHOOL OF COMMUNICATION & DESIGN',J,'Perfect|Pitch <em>2025</em>','',{x:920,y:170,cls:'big'});
  D.txt(b,'Stepping outside IT to compete and learn from students in other schools.',920,440,440,{cls:'m',at:1000,css:'font-size:21px;line-height:1.55'});
  D.sparks(b,3,47);
});
C[48]=wall(48,{world:'it',k:'PERFECT PITCH 2025',u:J,t:'Brainstorm,|<em>pitch, learn</em>',side:'R',ly:290,cls:''});
C[49]=sl('it',A(49),b=>{
  D.fr(b,A(49,0),64,140,540,540,{pre:'tilt',at:300,r:14,rot:-3,kb:0,o:{y:90,r:-8}});
  D.fr(b,A(49,1),640,64,372,682,{pre:'clipU',at:560,r:16,rot:1.5,kb:1});
  lock(b,'TEAM EDITION',J,'Perfect|Pitch|<em>2026</em>','',{x:1050,y:200,cls:''});
  D.sparks(b,3,49);
});
C[50]=wall(50,{world:'it',k:'PERFECT PITCH 2026',u:J,t:'On|<em>stage</em>',side:'L',ly:310,cls:''});
C[51]=wall(51,{world:'it',k:'PERFECT PITCH 2026',u:J,t:'Finals and|<em>friends</em>',side:'R',ly:290,cls:''});
/* 52 — leadership awards (shared) */
C[52]=sl('nu',A(52),(b,root,ctx)=>{
  lock(b,'AWARDS',JL,'Student Leadership|<em>Recognition</em> Awards 2025','',{x:64,y:56,cls:'sm'});
  const w=1240,h=Math.round(w*762/1825),x=100,y=232;
  const f=D.fr(b,A(52,0),x,y,w,h,{pre:'clipU',at:380,r:14,kb:0,zoom:1.06,d:.6});
  const spots=[[.499,.748,'JUNE'],[.689,.73,'LINH']].map(([fx,fy,nm],i)=>{
    const d=176,cx=x+fx*w,cy=y+fy*h;
    const r=mk('div','a',`left:${cx-d/2}px;top:${cy-d/2}px;width:${d}px;height:${d}px;border-radius:50%;border:4px solid ${i?'#ff9af0':'#ff5560'};box-shadow:0 0 36px ${i?'#ff9af0':'#ff5560'},inset 0 0 30px ${i?'#ff9af099':'#ff556099'};opacity:0;transform:scale(1.8);transition:opacity .5s,transform .8s cubic-bezier(.34,1.56,.64,1);transition-delay:${i*.25}s;pointer-events:none`);
    const t=mk('div','tag',`left:${cx-60}px;top:${cy-d/2-30}px;width:120px;text-align:center;font-size:13px;background:${i?'#ff9af0':'#ff5560'};color:#17050b;padding:4px 0;border-radius:4px;opacity:0;transition:opacity .5s;transition-delay:${.4+i*.25}s`,nm);
    root.appendChild(r);root.appendChild(t);return[r,t]});
  const hint=mk('div','tag','right:64px;top:92px;color:var(--ac2);font-size:12px','CLICK ▸ THAT\'S US');b.add(hint,'fade',1500);
  const apply=i=>{spots.forEach(([r,t])=>{r.style.opacity=i?1:0;r.style.transform=i?'scale(1)':'scale(1.8)';t.style.opacity=i?1:0});hint.style.opacity=i?0:1};
  b.step=i=>apply(i);if(ctx.step)apply(ctx.step);
},{steps:2});
C[53]=wall(53,{world:'nu',k:'AWARDS',u:JL,t:'RMIT Choice|<em>Awards</em>',sub:'Top 5 · Selection list',side:'R',ly:270,cls:'',contain:true});
/* 54 — Top 1% */
C[54]=sl('it',A(54),b=>{
  D.fr(b,A(54,0),64,66,784,424,{pre:'clipR',at:260,r:16,kb:1,rot:-.8});
  D.fr(b,A(54,1),64,506,384,239,{pre:'clipU',at:480,r:14,kb:1,rot:.8});
  D.fr(b,A(54,2),464,506,384,239,{pre:'clipU',at:640,r:14,kb:1,rot:-.8});
  lock(b,'DEAN\'S LIST AWARD',J,'Top <em>1%</em>','',{x:910,y:170,cls:'big'});
  D.txt(b,'<b>GPA in the SSET program</b>',910,370,470,{at:1000,css:'font-size:28px;line-height:1.3'});
  D.txt(b,'School of Science, Engineering & Technology',910,420,470,{cls:'m',at:1150,css:'font-size:18px'});
  const ch=D.chip(b,'★ DEAN\'S LIST',910,500,{cls:'gold',h:38,at:1300,w:170});ch.style.fontSize='13px';
  D.sparks(b,5,54);
});
/* 55–60 — mentoring */
C[55]=sl('it',A(55),b=>{
  heroPhoto(b,'it',A(55,0),'R',645,{zoom:1.12});
  lock(b,'OUTSIDE RMIT',J,'IT & Mechanical|<em>Mentor</em>','',{x:64,y:188,cls:'big'});
  D.txt(b,'<b>VEX IQ Robotics Competition</b>',64,456,700,{at:1000,css:'font-size:26px;color:var(--ac2)'});
  D.txt(b,'Edison Schools An Khánh (primary & secondary)',64,498,700,{cls:'m',at:1150,css:'font-size:20px'});
  const ch=D.chip(b,'2023 – Present',64,560,{cls:'fill',h:40,at:1300,w:170});ch.style.fontSize='14px';
  D.sparks(b,3,55);
});
C[56]=wall(56,{world:'it',k:'VEX ROBOTICS',u:J,t:'On competition|<em>day</em>',side:'L',ly:290,cls:''});
C[57]=sl('it',A(57),b=>{
  heroPhoto(b,'it',A(57,0),'L',525,{zoom:1.1});
  lock(b,'VEX ROBOTICS',J,'4 teams <em>mentored</em>','Season 2023 – 2024',{x:592,y:62,cls:'mid'});
  const data=[['2×','teams · Top 3','★ Build Award','hot',2],['1×','team · Top 2','★ Innovative Award','',1],['1×','team · Top 10','★ Design Award','',1]];
  data.forEach(([big,sub,aw,cl,to],i)=>{
    const x=592+i*264,y=290;
    statCard(b,{x,y,w:244,h:250,big,cls:cl,size:112,count:{to,suf:'×'},sub,at:600+i*200});
    const ch=D.chip(b,aw,x,y+274,{cls:i?'':'gold',h:40,at:1200+i*180,w:244});ch.style.fontSize='13px';
  });
  D.sparks(b,3,57);
});
C[58]=wall(58,{world:'it',k:'VEX ROBOTICS 2025',u:J,t:'The team behind|<em>the trophies</em>',side:'R',ly:270,cls:'sm'});
C[59]=sl('it',A(59),b=>{
  D.fr(b,A(59,1),64,64,491,682,{pre:'clipU',at:260,r:16,kb:1,rot:-1});
  D.fr(b,A(59,0),591,64,776,440,{pre:'clipR',at:480,r:16,kb:1,rot:.8});
  lock(b,'★ EDISON SCHOOLS · 2024',J,'Mentor of the Year|<em>Award</em>','',{x:600,y:530,cls:'mid',bar:false});
  D.glow(b,700,500,800,500,'rgba(242,180,65,.28)',600);
  D.sparks(b,6,59);
});
C[60]=S.video(60,{world:'it',cap:'THE MOMENT'});
/* 61 — EdiTech AI mentor */
C[61]=sl('it',A(61),b=>{
  heroPhoto(b,'it',A(61,0),'R',660,{zoom:1.1});
  lock(b,'EDITECH COMPETITION',J,'AI Mentor|for <em>students</em>','2025 – 2026',{x:64,y:100,cls:'big'});
  statCard(b,{x:64,y:430,w:300,h:210,big:'1st',cls:'gold',size:120,sub:'prize',at:900});
  statCard(b,{x:390,y:430,w:300,h:210,big:'3rd',cls:'line',size:120,sub:'prize',at:1050});
  D.sparks(b,3,61);
});
/* 62 — early autism screening */
C[62]=sl('it',A(62),b=>{
  D.fr(b,A(62,0),64,66,830,454,{pre:'clipR',at:260,r:16,kb:1,rot:-.8});
  [1,2,3].forEach((k,i)=>D.fr(b,A(62,k),64+i*282,536,266,209,{pre:'clipU',at:500+i*170,r:12,kb:1,rot:i%2?.8:-.8}));
  lock(b,'STUDENT PROJECT',J,'Early autism|screening|<em>with AI</em>','',{x:950,y:170});
  D.txt(b,'Dự án phát triển hệ thống AI phát hiện sớm trẻ tự kỉ',950,470,420,{cls:'m',at:1000,css:'font-size:19px;line-height:1.55'});
  D.sparks(b,3,62);
});
C[63]=wall(63,{world:'it',k:'EDITECH 2024 – 2025',u:J,t:'Finals|<em>day</em>',side:'L',ly:310,cls:''});
/* 64 — VnContentGuard Pro */
C[64]=sl('it',A(64),b=>{
  lock(b,'STUDENT PROJECT',J,'VnContent<em>Guard Pro</em>','Dự án phát triển hệ thống AI lọc và cảnh báo content độc hại',{x:64,y:58,cls:'sm'});
  D.chips(b,['AI content filter','Harmful-content alerts','On Chrome Web Store'],64,242,{at:900,cls:['','','fill'],h:36,step:140});
  D.fr(b,A(64,0),64,318,818,440,{pre:'clipU',at:420,r:12,win:true,wt:'VnContentGuard Pro · Chrome Web Store',contain:false,kb:0,d:.7});
  D.fr(b,A(64,1),920,226,456,264,{pre:'clipL',at:640,r:14,kb:1,rot:1});
  D.fr(b,A(64,2),920,504,456,254,{pre:'clipL',at:820,r:14,kb:1,rot:-1});
});
C[65]=S.video(65,{world:'it',cap:'VNCONTENTGUARD PRO · REAL USERS'});
C[66]=wall(66,{world:'it',k:'EDITECH 2025 – 2026',u:J,t:'Showcase|<em>day</em>',sub:'VnContentGuard Pro',side:'L',skip:[0],ly:290,cls:''});
/* 67 / 68 — internships */
C[67]=sl('it',A(67),b=>{
  D.fr(b,A(67,0),660,64,364,682,{pre:'clipU',at:300,r:16,kb:1,rot:-1});
  D.fr(b,A(67,1),1040,64,336,682,{pre:'clipD',at:520,r:16,kb:1,rot:1});
  lock(b,'WORK EXPERIENCE',J,'Project|Coordinator|<em>Intern</em>','',{x:64,y:130,cls:'mid'});
  D.txt(b,'<b>FPT IS</b>',64,482,560,{at:1000,css:'font-size:32px;color:var(--ac2)'});
  D.txt(b,'May – Nov 2025  ·  6 months',64,530,560,{cls:'m',at:1150,css:'font-size:20px'});
  const ch=D.chip(b,'Full-time',64,584,{cls:'fill',h:38,at:1300,w:130});ch.style.fontSize='13px';
  D.sparks(b,3,67);
});
C[68]=sl('it',A(68),b=>{
  D.fr(b,A(68,0),640,100,740,606,{pre:'clipL',at:300,r:18,kb:1,rot:1});
  lock(b,'WORK EXPERIENCE',J,'Business|<em>Analyst</em>','',{x:64,y:170,cls:'big'});
  D.txt(b,'<b>BSS Commerce</b>',64,442,560,{at:1000,css:'font-size:32px;color:var(--ac2)'});
  D.txt(b,'Jan 2026 – Present  ·  Hà Nội',64,490,560,{cls:'m',at:1150,css:'font-size:20px'});
  const ch=D.chip(b,'Full-time',64,544,{cls:'fill',h:38,at:1300,w:130});ch.style.fontSize='13px';
  const nw=mk('div','tag','left:210px;top:552px;font-size:11px;color:#fff;animation:blink 1.1s steps(2) infinite','● CURRENT ROLE');b.add(nw,'fade',1500);
  D.sparks(b,3,68);
});

/* ================= LEVEL 6 — ADVICES ================= */
C[69]=shot(69,{world:'pu',k:AD,u:L,t:'Time <em>management</em>',cap:'My weekly calendar',zoom:[50,38,2.0]});
/* 70 — Solution? */
C[70]=sl('pu',A(70),b=>{
  lock(b,AD,L,'<em>Solution?</em>','',{x:64,y:58,cls:'mid',bar:false});
  const P=[[0,64,206,300,498,-3],[2,392,206,350,200,2],[3,392,424,350,214,-2],[1,770,206,310,498,3]];
  P.forEach(([i,x,y,w,h,rot],k)=>D.fr(b,A(70,i),x,y,w,h,{pre:'tilt',at:500+k*220,r:12,rot,kb:0,o:{y:90,r:rot*2}}));
  const q=mk('div','a',`left:1120px;top:200px;font:400 380px/1 ${GOTH};color:var(--ac);opacity:.16;transform:rotate(10deg)`,'?');b.add(q,'bounce',1200);
  b.loop(q,[{transform:'rotate(10deg) translateY(0)'},{transform:'rotate(4deg) translateY(-18px)'}],{duration:3000,direction:'alternate'});
});
/* 71 — letters (rejected → selected) */
C[71]=sl('pu',A(71),(b,root,ctx)=>{
  lock(b,AD,L,'Keep <em>going</em>','Rejected first. Selected next.',{x:64,y:50,cls:'sm',bar:false});
  const w=1000,h1=Math.round(w*488/1872),h2=Math.round(w*528/1880);
  const f1=D.fr(b,A(71,0),220,190,w,h1,{pre:'clipR',at:420,r:12,kb:0,zoom:1.05,d:.5});
  const f2=D.fr(b,A(71,1),220,190+h1+16,w,h2,{pre:'clipR',at:700,r:12,kb:0,zoom:1.05,d:.5});
  [f1,f2].forEach(f=>f.style.transition='transform .8s cubic-bezier(.16,1,.3,1),opacity .6s,filter .6s');
  const stamp=(txt,col,x,y,rot)=>{const s=mk('div','a',`left:${x}px;top:${y}px;padding:6px 18px;border:5px solid ${col};color:${col};font:400 56px/1 ${GOTH};letter-spacing:.08em;border-radius:8px;transform:rotate(${rot}deg) scale(2.2);opacity:0;transition:transform .5s cubic-bezier(.34,1.56,.64,1),opacity .3s;background:rgba(15,5,25,.55);box-shadow:0 0 30px ${col}88;z-index:6;pointer-events:none`,txt);root.appendChild(s);return s};
  const s1=stamp('NOT SELECTED','#ff5560',800,226,-7),s2=stamp('SELECTED ✓','#7dffb0',850,500,6);
  const hint=mk('div','tag','right:64px;top:96px;color:var(--ac2);font-size:12px','CLICK ▸ READ THE LETTERS');b.add(hint,'fade',1500);
  const apply=i=>{
    f1.style.opacity=i===2?.3:1;f1.style.filter=i===2?'saturate(.3)':'none';f1.style.transform=i===1?'scale(1.05)':'none';
    f2.style.opacity=i===1?.3:1;f2.style.filter=i===1?'saturate(.3)':'none';f2.style.transform=i===2?'scale(1.05)':'none';
    s1.style.opacity=i===1?1:0;s1.style.transform=`rotate(-7deg) scale(${i===1?1:2.2})`;
    s2.style.opacity=i===2?1:0;s2.style.transform=`rotate(6deg) scale(${i===2?1:2.2})`;
    hint.style.opacity=i?0:1};
  b.step=i=>{apply(i);if(i)D.sfx('bump')};if(ctx.step)apply(ctx.step);
},{steps:3});
C[72]=S.quotes1();
C[73]=S.quotes2();
})();
