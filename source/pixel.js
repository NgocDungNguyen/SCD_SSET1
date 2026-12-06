'use strict';
/* ============ pixel chibi characters: June (IT, jetpack) & Ha Linh (Marketing, notebook + umbrella) ============
   All art is drawn in code. Sprites are built once at 1px per pixel, auto-outlined, cached, then scaled up
   with integer factors and smoothing off, so they stay crisp at any size. */
(function(){
const PX={};D.PX=PX;
const OL='#1b1426';
const PAL={
  j:{h:'#1f1b29',H:'#463d57',s:'#f2c49e',S:'#d99a76',g:'#15121c',e:'#1d1830',w:'#ffffff',b:'#f29a9a',m:'#a8505a',
     top:'#27314d',topHi:'#3d4b73',shirt:'#f4efe6',tie:'#e5323f',leg:'#1b2134',shoe:'#0f0d14'},
  l:{h:'#70392a',H:'#a8603f',s:'#f8d1b0',S:'#e2a684',g:'#15121c',e:'#2a1830',w:'#ffffff',b:'#ff9db8',m:'#b8505e',
     top:'#fbf6f0',topHi:'#dccfe0',shirt:'#fbf6f0',tie:'#ff7fd0',leg:'#f8d1b0',shoe:'#4a2338',skirt:'#7d3fa8',skirtHi:'#9a5cc4'}
};
/* 14x14 head maps, '.' = empty. e eye, w eye shine, g glasses, b blush, m mouth */
const HEAD={
 j:["....hhhhhh....","..hhhhHHhhhh..",".hhhHHhhhhhhh.","hhhhhhhhhhhhhh","hhhhhhhhhhshhh","hhhsshhhsssshh",
    "hsggggggggggss","ssgwegssgwegss","ssgLegssgLegss","ssggggssggggss","sbssssmmsssbs.",".SssssssssssS.","..SsssssssS...","......ss......"],
 l:["....hhhhhh....","..hhhhHHhhhh..",".hhhHHhhhhhhh.","hhhhhhhhhhhhhh","hhhhhhhhhhhhhh","hhhsshhhsshhhh",
    "hhssssssssssshh".slice(0,14),"hsewssssssewsh","hseesssssseesh","hsbsssmmsssbsh","hhSssssssssShh","hhh.SssssS.hhh","hhh...ss...hhh","hh....ss....hh"]
};
for(const k in HEAD)HEAD[k].forEach((r,i)=>{if(r.length!==14)console.warn('head row',k,i,r.length)});
const SW=44,SH=64,OX=22,OY=60; // sprite canvas & origin (feet bottom at OY)
const cache=new Map();
function outline(c){
  const g=c.getContext('2d'),im=g.getImageData(0,0,SW,SH),d=im.data,o=new Uint8ClampedArray(d);
  const ol=[0x1b,0x14,0x26];
  for(let y=0;y<SH;y++)for(let x=0;x<SW;x++){const i=(y*SW+x)*4;if(d[i+3])continue;
    const n=(x>0&&d[i-1])||(x<SW-1&&d[i+7])||(y>0&&d[i-SW*4+3])||(y<SH-1&&d[i+SW*4+3]);
    if(n){o[i]=ol[0];o[i+1]=ol[1];o[i+2]=ol[2];o[i+3]=255}}
  g.putImageData(new ImageData(o,SW,SH),0,0);
}
/* pose: stand | wave | fly | slide | float | crouch | jump ; f = frame (0/1) ; blink */
function build(who,pose,f=0,blink=false,pack=false){
  const key=who+pose+f+(blink?1:0)+(pack?'p':'');if(cache.has(key))return cache.get(key);
  const c=document.createElement('canvas');c.width=SW;c.height=SH;const g=c.getContext('2d');
  const p=PAL[who];
  const R=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(OX+x,OY+y,w,h)};
  const sit=pose==='slide',cr=pose==='crouch'?2:0;
  const lift=sit?3:cr; // upper body drops when sitting / crouching
  // ---- back items ----
  if(who==='j'&&pack){R(-9,-15+lift,2,9,'#7d879e');R(-9,-15+lift,1,9,'#a9b3c8');R(-9,-16+lift,2,2,'#e5323f');R(7,-15+lift,2,9,'#7d879e');R(8,-15+lift,1,9,'#a9b3c8');R(7,-16+lift,2,2,'#e5323f');R(-9,-7+lift,2,1,'#3b4152');R(7,-7+lift,2,1,'#3b4152')}
  if(who==='l'){R(-7,-18+lift,14,7,p.h)} // long hair behind shoulders
  // ---- legs ----
  if(sit){
    if(who==='l'){R(-4,-4,3,2,p.leg);R(1,-4,3,2,p.leg);R(-5,-2,4,2,p.shoe);R(1,-2,4,2,p.shoe)}
  }else if(pose==='fly'){
    R(-4,-5,3,3,p.leg);R(1,-5,3,4,p.leg);R(-5,-2,4,1,p.shoe);R(1,-1,4,1,p.shoe);
  }else{
    const lh=cr?2:4;R(-4,-1-lh,3,lh,p.leg);R(1,-1-lh,3,lh,p.leg);R(-5,-1,4,1,p.shoe);R(1,-1,4,1,p.shoe);
    if(who==='l'&&!cr){R(-4,-3,3,1,'#ffffff');R(1,-3,3,1,'#ffffff')}
  }
  // ---- torso ----
  const ty=-13+lift;
  if(who==='j'){R(-5,ty,10,8,p.top);R(-3,ty,1,4,p.topHi);R(2,ty,1,4,p.topHi);R(-2,ty,4,2,p.shirt);R(-1,ty+2,2,4,p.tie);R(-1,ty+1,2,1,p.tie)}
  else{R(-5,ty,10,5,p.top);R(-5,ty+3,10,1,p.topHi);R(-1,ty,2,1,p.tie);R(-5,ty+5,10,2,p.skirt);R(-6,ty+7,12,sit?1:2,p.skirt);R(-4,ty+5,1,2,p.skirtHi);R(2,ty+5,1,2,p.skirtHi)}
  // ---- arms ----
  const sl=p.top,hd=p.s,A=(x,y,w,h)=>R(x,y+lift,w,h,sl),Hd=(x,y)=>R(x,y+lift,2,2,hd);
  if(pose==='wave'){A(-7,-12,2,5);Hd(-7,-7);A(5,-15,2,3);A(6+f,-18,2,3);Hd(6+f*2,-20)}
  else if(pose==='fly'){A(-7,-12,2,4);Hd(-7,-8);A(5,-16,2,4);Hd(5+f,-18)}
  else if(pose==='slide'){A(-7,-12,2,4);A(5,-12,2,4);R(-4,-11+lift,8,6,'#ff7fc8');R(-3,-10+lift,6,1,'#ffffff');R(-3,-8+lift,4,1,'#ffd6ef');R(-4,-11+lift,1,6,'#d24f9c');Hd(-6,-8);Hd(4,-8)}
  else if(pose==='float'){A(-7,-12,2,5);R(-9,-9+lift,3,5,'#ff7fc8');R(-9,-9+lift,1,5,'#d24f9c');Hd(-7,-7);A(5,-15,2,3);A(5,-18,2,3);Hd(5,-20)}
  else if(pose==='jump'){A(-8,-16,2,4);Hd(-8,-18);A(6,-16,2,4);Hd(6,-18)}
  else{A(-7,-12,2,5);Hd(-7,-7);A(5,-12,2,5);Hd(5,-7)}
  // ---- head ----
  const hy=-27+lift;
  HEAD[who].forEach((row,r)=>{for(let x=0;x<14;x++){let ch=row[x];if(ch==='.')continue;
    if(blink&&r===7&&(ch==='e'||ch==='w'))ch='s';
    const col=ch==='h'?p.h:ch==='H'?p.H:ch==='s'?p.s:ch==='S'?p.S:ch==='g'?p.g:ch==='e'?p.e:ch==='w'?p.w:ch==='L'?'#dcecff':ch==='b'?p.b:ch==='m'?p.m:null;
    if(col){g.fillStyle=col;g.fillRect(OX-7+x,OY+hy+r,1,1)}}});
  if(who==='l'){R(4,-26+lift,3,2,'#ff7fd0');R(5,-27+lift,1,1,'#ffb3e6')} // hair clip
  if(who==='l'&&(pose==='slide'||pose==='float')){R(-9,-22+lift,2,8,p.h);R(-10,-18+lift,1,5,p.h)} // hair in the wind
  outline(c);cache.set(key,c);return c;
}
PX.build=build;
/* draw sprite with feet at (x,y), integer scale k */
PX.draw=(g,who,pose,x,y,k=2,f=0,blink=false,pack=false)=>{const c=build(who,pose,f,blink,pack);g.drawImage(c,Math.round(x-OX*k),Math.round(y-OY*k),SW*k,SH*k)};
/* jetpack flames (drawn live, under sprite) */
PX.flame=(g,x,y,k,t,power=1,lift=0)=>{
  if(power<=0)return;
  [[-8,-6],[8,-6]].forEach(([dx,dy],i)=>{
    const L=Math.max(1,Math.round((3+2*Math.sin(t*40+i*2)+Math.random()*2)*power));
    const X=x+dx*k,Y=y+(dy+lift)*k;
    g.fillStyle='#ff5a2a';g.fillRect(Math.round(X-k),Math.round(Y),3*k,(L+1)*k);
    g.fillStyle='#ffb02e';g.fillRect(Math.round(X-k/2),Math.round(Y),2*k,L*k);
    g.fillStyle='#fff6b0';g.fillRect(Math.round(X),Math.round(Y),k,Math.max(1,L-2)*k);
  });
};
/* umbrella: hand at (hx,hy), open 0..1 */
PX.umbrella=(g,hx,hy,k,open,sway=0)=>{
  if(open<=0)return;
  const cx=hx+k*(1+sway),top=hy-16*k;
  g.fillStyle='#3a2a3a';g.fillRect(Math.round(hx+k*.5),Math.round(top+6*k),k,Math.round(hy-top-6*k));
  const half=Math.max(2,Math.round(13*open)),rows=Math.max(2,Math.round(7*open));
  const cols=['#ff7fc8','#ffffff','#9a5cc4','#ffffff','#ff7fc8','#ffffff','#9a5cc4'];
  for(let r=0;r<rows;r++){const w=Math.round(half*Math.sqrt(1-Math.pow(1-(r+1)/rows,2)));
    for(let s=-w;s<w;s++){const seg=Math.floor((s+half)/(2*half/7));g.fillStyle=cols[Math.max(0,Math.min(6,seg))];g.fillRect(Math.round(cx+s*k),Math.round(top+(r+6-rows)*k),k,k)}}
  g.fillStyle=OL;g.fillRect(Math.round(cx-half*k),Math.round(top+6*k),2*half*k,k);
  g.fillStyle='#3a2a3a';g.fillRect(Math.round(cx-k/2),Math.round(top+(5-rows)*k),k,k*2);
};
/* static avatar canvas for HTML badges */
PX.avatar=(who,pose='stand',scale=2)=>{const c=document.createElement('canvas');c.width=26*scale;c.height=31*scale;c.className='pxa';const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(build(who,pose),OX-13,OY-30,26,31,0,0,26*scale,31*scale);return c};

/* animated HTML actor living on a slide: idle bob, blink, wave, jump on click */
PX.actor=(b,parent,who,{x,y,k=3,pose='stand',click=null,wave=false,bubble='',delay=0}={})=>{
  const w=SW*k,h=SH*k;
  const el=D.mk('div','pxactor',`left:${x-OX*k}px;top:${y-OY*k}px;width:${w}px;height:${h}px`);
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;el.appendChild(cv);const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  const bb=D.mk('div','pxbub'+(who==='j'?' j':' l'),`bottom:${34*k}px`,bubble);el.appendChild(bb);
  parent.appendChild(el);
  const st={pose,wave,jumpT:-9,blinkT:2+Math.random()*3,t:-delay/1000,last:''};
  const render=()=>{const T=st.t;let ps=st.pose,f=0,dy=0;
    if(st.wave)ps='wave',f=Math.floor(T*4)%2;
    const jt=T-st.jumpT;if(jt>=0&&jt<.55){ps='jump';dy=-Math.round(Math.sin(jt/.55*Math.PI)*10)}
    const bl=((T%st.blinkT)<.12);
    const key=ps+f+bl+dy;if(key===st.last)return;st.last=key;
    g.clearRect(0,0,w,h);PX.draw(g,who,ps,OX*k,OY*k+dy,k,f,bl)};
  b.raf((now,dt)=>{st.t+=dt;if(st.t<0)return;render()});
  render();
  if(click){el.classList.add('hot');el.addEventListener('pointerdown',e=>e.stopPropagation());el.addEventListener('click',e=>{e.stopPropagation();st.jumpT=st.t;st.last='';click(api)})}
  const api={el,st,say(t,ms=2600){bb.textContent=t;bb.classList.add('on');clearTimeout(api._t);if(ms)api._t=setTimeout(()=>bb.classList.remove('on'),ms)},hush(){bb.classList.remove('on')},jump(){st.jumpT=st.t;st.last=''},set(p){st.pose=p;st.last=''},waving(v){st.wave=v;st.last=''}};
  return api;
};

/* ============ the landing scene renderer (seekable: frame(t) draws time t in seconds) ============ */
const LOGO=[".....####...",".....#####..","..#########.","..##########","############","############","############","############","..##########","..#########.",".....#####..",".....####..."];
const FONT={R:["###.","#..#","###.","#.#.","#..#"],M:["#...#","##.##","#.#.#","#...#","#...#"],I:["###",".#.",".#.",".#.","###"],T:["###",".#.",".#.",".#.",".#."]};
PX.landing=function(cv){
  const W=360,H=203,g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  const mkc=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return[c,x]};
  const [cA,gA]=mkc(),[cB,gB]=mkc();
  const lerp=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t)),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eo=t=>1-Math.pow(1-t,3);
  const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  function sky(x,stops,band=6,y0=0,y1=H){const cs=stops.map(hex);for(let y=y0;y<y1;y+=band){const t=(y-y0)/(y1-y0)*(cs.length-1),i=Math.min(cs.length-2,Math.floor(t)),f=t-i;
    const c=cs[i].map((v,j)=>Math.round(lerp(v,cs[i+1][j],Math.round(f*4)/4)));x.fillStyle=`rgb(${c})`;x.fillRect(0,y,W,band)}}
  function cloud(x,cx,cy,s,col='#ffffff',sh='#cfe3f7'){cx=Math.round(cx);cy=Math.round(cy);const r=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(cx+Math.round(a*s),cy+Math.round(b*s),Math.max(1,Math.round(w*s)),Math.max(1,Math.round(h*s)))};
    r(0,0,32,6,sh);r(0,-1,32,6,col);r(4,-5,11,6,col);r(12,-9,12,9,col);r(22,-5,8,5,col);r(2,4,28,2,sh)}
  // rainbow pre-render
  const RR=150,BW=4,RC=['#ff4d5a','#ff9a3c','#ffd84a','#6fdc6f','#4cb8ff','#5a6bff','#a35cff'];
  const rb=document.createElement('canvas');rb.width=RR*2+2;rb.height=RR+1;{const x=rb.getContext('2d');for(let yy=0;yy<=RR;yy++)for(let xx=0;xx<=RR*2;xx++){const dx=xx-RR,dy=RR-yy,d=Math.sqrt(dx*dx+dy*dy);const band=Math.floor((RR-d)/BW);if(band>=0&&band<7&&dy>=0){x.fillStyle=RC[band];x.fillRect(xx,yy,1,1)}}}
  // ---------- panel A: June flying with a jetpack through clouds ----------
  function panelA(t){const x=gA;sky(x,['#1a3a8f','#3f7fd6','#8fd0ff','#d8f2ff'],5);
    // sun glow
    x.fillStyle='#fff4c4';x.fillRect(28,22,10,10);x.fillStyle='#ffe58a';x.fillRect(26,24,14,6);x.fillRect(30,20,6,14);
    const layer=(n,sp,y0,s,col,sh,seed)=>{for(let i=0;i<n;i++){const span=W+90;let cx=((i*137+seed)%span)-t*sp;cx=((cx%span)+span)%span-60;cloud(x,cx,y0+((i*53+seed)%60),s,col,sh)}};
    layer(5,26,30,1,'#dceeff','#b4d2f0',11);layer(4,60,70,1.6,'#f4fbff','#c4dcf4',47);
    // speed lines
    x.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<9;i++){const ly=(i*29+7)%H,lx=((W-((t*260+i*83)%(W+80))))|0;x.fillRect(lx,ly,18+(i%3)*10,1)}
    const k=3,px=96+16*Math.sin(t*1.5),py=128+9*Math.sin(t*2.3)-4*Math.sin(t*4.1);
    PX.flame(x,px,py,k,t,1);PX.draw(x,'j','fly',px,py,k,Math.floor(t*3)%2,(t%2.7)<.1,true);
    layer(3,150,150,2.2,'#ffffff','#d0e4f8',5); // foreground clouds pass in front
  }
  // ---------- panel B: Ha Linh sliding down a rainbow, notebook in hand ----------
  const P={x:268,y:112};
  const thetaAt=t=>t<4.6?lerp(118,4,eio(cl(t/4.6))):4;
  function panelB(t){const x=gB;sky(x,['#ffb6d9','#e9b8ff','#b9c8ff','#d8f0ff'],5);
    for(let i=0;i<4;i++)cloud(x,((i*97+30)-t*10)%(W+60)+0,26+i*38,1.2,'#fff6fb','#f2cfe6');
    const th=thetaAt(t)*Math.PI/180,cx=P.x-RR*Math.cos(th),cy=P.y+RR*Math.sin(th);
    x.drawImage(rb,Math.round(cx-RR),Math.round(cy-RR));
    // the arc rises out of a cloud at its far end
    cloud(x,cx-RR-6,cy-4,2,'#ffffff','#f0d4ea');
    // sparkle trail
    for(let i=0;i<10;i++){const a=th+(i+1)*.045,sx=cx+RR*Math.cos(a),sy=cy-RR*Math.sin(a)-4-((i*7)%5);x.fillStyle=['#fff','#ffe36e','#ff9be0'][i%3];if(((t*10+i)|0)%2)x.fillRect(Math.round(sx),Math.round(sy),2,2)}
    PX.draw(x,'l','slide',P.x,P.y+1,3,0,(t%3.1)<.1);
    cloud(x,((40-t*70)%(W+120)+W+120)%(W+120)-80,182,2.4,'#ffffff','#f3d7ea');
  }
  // ---------- unified scene: camera descends to the campus lawn ----------
  const camAt=t=>lerp(0,1,eio(cl((t-4.5)/3.6)));
  function world(t){const c=camAt(t);
    sky(g,['#3f7fd6','#8fd0ff','#cdeeff','#fff1d6'],5);
    // far clouds drift up as the camera descends
    for(let i=0;i<6;i++){const cy=40+i*52-c*190*(0.6+0.1*(i%3));if(cy<-20||cy>H+10)continue;cloud(g,((i*113+20)+t*6)%(W+60)-40,cy,1+(i%2)*.6,'#ffffff','#d2e6f8')}
    const gy=Math.round(lerp(H+60,170,c)); // ground line on screen
    // city skyline behind the lawn
    const sy=gy-2;g.fillStyle='#9fb6e0';for(let i=0;i<14;i++){const bw=16+(i*7)%14,bh=14+(i*29)%34,bx=i*27-6;g.fillRect(bx,sy-bh,bw,bh);g.fillStyle='#c8d8f2';for(let yy=sy-bh+4;yy<sy-3;yy+=6)for(let xx=bx+3;xx<bx+bw-3;xx+=5)g.fillRect(xx,yy,2,2);g.fillStyle='#9fb6e0'}
    // red campus block with a big gate
    g.fillStyle='#b8323c';g.fillRect(126,sy-44,108,44);g.fillStyle='#d9454f';g.fillRect(126,sy-44,108,3);
    g.fillStyle='#f6d6b8';for(let yy=sy-36;yy<sy-8;yy+=9)for(let xx=132;xx<228;xx+=10)g.fillRect(xx,yy,5,5);
    g.fillStyle='#5b1b25';g.fillRect(168,sy-20,24,20);g.fillStyle='#e8b04a';g.fillRect(166,sy-23,28,3);
    // rooftop sign: RMIT logo mark + name
    {const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
     const SX=151,SY=sy-64,SWd=58,SHt=16;
     px(SX+8,SY+SHt,2,20,'#3b2a33');px(SX+SWd-10,SY+SHt,2,20,'#3b2a33');
     px(SX-1,SY-1,SWd+2,SHt+2,'#1b1426');px(SX,SY,SWd,SHt,'#fffaf3');px(SX,SY+SHt-2,SWd,2,'#e6dccf');
     LOGO.forEach((r,y)=>{for(let x=0;x<12;x++)if(r[x]==='#')px(SX+3+x,SY+2+y,1,1,'#e31c2a')});
     let cx=SX+19;'RMIT'.split('').forEach(ch=>{const f=FONT[ch],w=f[0].length;f.forEach((r,y)=>{for(let x=0;x<w;x++)if(r[x]==='#')px(cx+x*2,SY+3+y*2,2,2,'#1b1426')});cx+=w*2+2})}
    // hills + trees
    g.fillStyle='#6cbf6a';for(let xx=0;xx<W;xx+=2){const hh=Math.round(6+4*Math.sin(xx*.05)+3*Math.sin(xx*.13));g.fillRect(xx,gy-hh,2,hh)}
    const tree=(tx)=>{g.fillStyle='#6b4a3a';g.fillRect(tx-1,gy-12,3,12);g.fillStyle='#3f9a52';g.fillRect(tx-7,gy-24,15,10);g.fillRect(tx-5,gy-28,11,4);g.fillStyle='#5cbf68';g.fillRect(tx-5,gy-24,6,3)};
    [22,64,300,342].forEach(tree);
    // lawn
    g.fillStyle='#57b15c';g.fillRect(0,gy,W,H-gy+80);g.fillStyle='#7fd06d';g.fillRect(0,gy,W,2);
    g.fillStyle='#49a050';for(let i=0;i<40;i++)g.fillRect((i*37)%W,gy+5+(i*13)%28,3,1);
    g.fillStyle='#e9d6a8';g.fillRect(150,gy+2,60,H);g.fillStyle='#d8c08e';for(let yy=gy+6;yy<H;yy+=7)g.fillRect(150,yy,60,1);
    // flowers
    for(let i=0;i<16;i++){g.fillStyle=['#ff7fc8','#ffd84a','#ffffff'][i%3];g.fillRect((i*53+11)%W,gy+8+(i*17)%22,2,2)}
    return gy;
  }
  let dust=[];
  function puff(x,y){for(let i=0;i<14;i++)dust.push({x,y,vx:(i%2?1:-1)*(10+((i*37)%30)),vy:-(4+(i*13)%12),life:0,max:.5+(i%4)*.1})}
  let landJ=false,landL=false,lastT=0;
  function chars(t,gy){
    // June: descends with the jetpack and lands at 7.6s
    const kJ=2,TJ=7.6,TL=8.8;
    let jx=118+6*Math.sin(t*1.7),jy,jpose='fly',jpow=1;
    if(t<TJ){const u=eio(cl((t-4)/(TJ-4)));jy=lerp(-10,gy,u);jpow=lerp(1,.45,u);if(t>TJ-.6)jpow=1.2}
    else{jx=118+6*Math.sin(TJ*1.7);jy=gy;jpow=0;jpose=t<TJ+.25?'crouch':t>9.3?'wave':'stand'}
    // Ha Linh: launches off the rainbow, umbrella opens, floats down and lands at 8.8s
    let lx,ly,lpose='float',open=1,sw=0;
    if(t<4.5){const u=cl((t-4)/.5);lx=lerp(272,262,u);ly=lerp(70,40,eo(u));open=0;lpose='slide'}
    else if(t<TL){const u=eio(cl((t-4.5)/(TL-4.5)));sw=Math.sin(t*1.9);lx=lerp(262,246,u)+9*sw;ly=lerp(40,gy,u);open=cl((t-4.5)/.35)}
    else{lx=246+9*Math.sin(TL*1.9);ly=gy;lpose=t<TL+.25?'crouch':t>9.3?'wave':'stand';open=Math.max(0,1-(t-TL-.25)/.3)}
    if(t>=TJ&&!landJ){landJ=true;puff(jx,gy);D.sfx&&D.sfx('bump')}
    if(t>=TL&&!landL){landL=true;puff(lx,gy);D.sfx&&D.sfx('bump',3)}
    if(t<TJ-.01){landJ=false}if(t<TL-.01){landL=false}
    // shadows
    const shadow=(x,y,s)=>{if(gy>H+10)return;const d=cl(1-(gy-y)/160);g.fillStyle=`rgba(30,70,40,${.35*d})`;const w=Math.round(14*kJ*(.5+.5*d));g.fillRect(Math.round(x-w/2),gy,w,2)};
    shadow(jx,jy);shadow(lx,ly);
    const wf=Math.floor(t*4)%2;
    if(jpose==='fly')PX.flame(g,jx,jy,kJ,t,jpow);
    PX.draw(g,'j',jpose,jx,jy,kJ,jpose==='wave'?wf:Math.floor(t*3)%2,(t%2.9)<.1,true);
    if(lpose==='float'&&open>0)PX.umbrella(g,lx+5*kJ,ly-20*kJ,kJ,open,0);
    if(lpose==='crouch'&&open>0)PX.umbrella(g,lx+5*kJ,ly-18*kJ,kJ,open,0);
    PX.draw(g,'l',lpose,lx,ly,kJ,lpose==='wave'?1-wf:0,(t%3.3)<.1);
    // poof when the umbrella folds away
    if(t>TL+.25&&t<TL+.75){const u=(t-TL-.25)/.5;g.fillStyle=`rgba(255,255,255,${1-u})`;for(let i=0;i<8;i++){const a=i*.785;g.fillRect(Math.round(lx+10+Math.cos(a)*u*18),Math.round(ly-52+Math.sin(a)*u*14),2,2)}}
    // dust
    const dt=Math.max(0,Math.min(.1,t-lastT));
    for(let i=dust.length-1;i>=0;i--){const p=dust[i];p.life+=dt;if(p.life>p.max){dust.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=30*dt;g.fillStyle=`rgba(255,250,235,${1-p.life/p.max})`;g.fillRect(Math.round(p.x),Math.round(p.y),2,2)}
    return{jx,jy,lx,ly};
  }
  // diagonal split geometry
  const A0={x:238,y:-2},A1={x:122,y:H+2};
  const nx=(A1.y-A0.y),ny=-(A1.x-A0.x),nl=Math.hypot(nx,ny);const N={x:nx/nl,y:ny/nl}; // points to the right/down side
  function frame(t){
    lastT=Math.min(lastT,t);
    let pos=null;
    const split=t<4.75;
    if(t>=4){const gy=world(t);pos=chars(t,gy)}
    if(split){
      const u=t<4?0:eio(cl((t-4)/.75)),off=u*260;
      panelA(t);panelB(Math.min(t,4.6));
      // left panel
      g.save();g.translate(-N.x*off,-N.y*off);g.beginPath();g.moveTo(-400,-400);g.lineTo(A0.x+(A0.x-A1.x)*2,-400);g.lineTo(A0.x,A0.y);g.lineTo(A1.x,A1.y);g.lineTo(A1.x-(A0.x-A1.x)*2,H+400);g.lineTo(-400,H+400);g.closePath();g.clip();g.drawImage(cA,0,0);g.restore();
      g.save();g.translate(N.x*off,N.y*off);g.beginPath();g.moveTo(A0.x+(A0.x-A1.x)*2,-400);g.lineTo(W+400,-400);g.lineTo(W+400,H+400);g.lineTo(A1.x-(A0.x-A1.x)*2,H+400);g.lineTo(A1.x,A1.y);g.lineTo(A0.x,A0.y);g.closePath();g.clip();g.drawImage(cB,0,0);g.restore();
      // glowing divider (one line, splitting into two edges)
      const edge=(sx)=>{g.save();g.translate(N.x*off*sx,N.y*off*sx);g.strokeStyle='#1b1426';g.lineWidth=5;g.beginPath();g.moveTo(A0.x,A0.y);g.lineTo(A1.x,A1.y);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=2;g.stroke();g.restore()};
      if(off<1)edge(0);else{edge(-1);edge(1)}
    }
    lastT=t;return pos;
  }
  return{frame,W,H,reset(){dust=[];landJ=landL=false;lastT=0}};
};
})();
