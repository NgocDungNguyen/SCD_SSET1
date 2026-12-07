'use strict';
/* ============ deck assembly: 83 slides, 7 levels ============ */
(function(){
const C=D.C,S=D.S;
const div=(cfg,hud)=>{const d=S.divider(cfg);d.lvName=hud;return d};
const DIV=[
  {num:'01',name:'WHO ARE|WE?',desc:'',tags:['ABOUT US','EXPERIENCE','BEFORE RMIT'],c:'#ff9af0',c2:'#a56bff',who:['p1','p2'],sz:150,cam:0,trIn:'iris',hud:'WHO ARE WE?'},
  {num:'02',name:'WHY|RMIT?',desc:'Two different roads that both led to RMIT Vietnam.',tags:['WHY RMIT','STUDYING IT','EXPECTATION VS REALITY'],c:'#ff5560',c2:'#f2b441',who:['p1','p2'],sz:170,cam:1,trIn:'diag',hud:'WHY RMIT?'},
  {num:'03',name:'RMIT LEARNING|EXPERIENCES',desc:'What a degree looks like: IT and Digital Marketing.',tags:['PROGRAM MAPS','MAJORS & MINORS'],c:'#f2b441',c2:'#ff8a5c',who:['p1','p2'],sz:120,cam:2,trIn:'blinds',hud:'LEARNING EXPERIENCES'},
  {num:'04',name:'REAL CLASS|EXPERIENCES',desc:'Inside the classroom: assignments, projects, capstone.',tags:['MARKETING','IT','CAPSTONE'],c:'#7fd4ff',c2:'#7a6bff',who:['p1','p2'],sz:130,cam:3,trIn:'zoom',hud:'REAL CLASSES'},
  {num:'05',name:'LIFE AT|RMIT',desc:'Clubs, camps, competitions, awards and work.',tags:['CLUBS','SSET CAMP','HACKATHON','MENTORING','INTERNSHIPS'],c:'#a6f08a',c2:'#2fc7a2',who:['p1','p2'],sz:150,cam:4,trIn:'rgb',hud:'LIFE AT RMIT'},
  {num:'06',name:'ADVICES',desc:'What we would tell our younger selves.',tags:['TIME MANAGEMENT','KEEP TRYING','KNOW WHO YOU ARE'],c:'#ff8a5c',c2:'#ff4a8a',who:['p1','p2'],sz:210,cam:5,trIn:'bleed',hud:'ADVICES'}
].map(c=>div(c,c.hud));
const R=(a,b)=>{const o=[];for(let i=a;i<=b;i++)o.push(i);return o};
const secs=[
  {lv:1,name:'WHO ARE WE?',pre:[DIV[0]],ids:R(2,10)},
  {lv:2,name:'WHY RMIT?',pre:[DIV[1]],ids:R(11,17)},
  {lv:3,name:'LEARNING EXPERIENCES',pre:[DIV[2]],ids:R(18,20)},
  {lv:4,name:'REAL CLASSES',pre:[DIV[3]],ids:R(21,35)},
  {lv:5,name:'LIFE AT RMIT',pre:[DIV[4]],ids:R(36,68)},
  {lv:6,name:'ADVICES',pre:[DIV[5]],ids:R(69,73)}
];
const list=[Object.assign(S.welcome(),{lv:0}),Object.assign(S.landing(),{lv:0,thumbOwn:'th/intro.jpg'}),Object.assign(S.toc(),{lv:0})];
secs.forEach(s=>{
  s.pre.forEach(d=>{d.lv=s.lv;d.lvName=s.name;list.push(d)});
  s.ids.forEach(n=>{
    const d=n===2?S.about():C[n];
    if(!d){console.warn('missing slide',n);return}
    d.n=n;d.lv=s.lv;d.lvName=s.name;list.push(d)});
});
list.push(S.thanks(),S.qa());
/* thumbnails keep their original file numbers; the landing intro has its own */
let tn=0;list.forEach(d=>{d.thumb=d.thumbOwn||('th/'+String(++tn).padStart(2,'0')+'.jpg')});
/* pixel cameos: on each person's own slide, their chibi runs in and does something on topic ([act, line]) */
const CAMEO={3:['laptop','Clocking in!'],5:['trophy','Game on since day one!'],7:['money','Ka-ching!'],8:['notebook','Taking notes!'],9:['suitcase','G’day, mate!'],10:['wave','Home sweet home!'],
 11:['think','Why RMIT?'],12:['suitcase','Fresh start!'],13:['think','Why RMIT?'],14:['think','No, I can’t fix your printer!'],15:['think','Expectation vs reality…'],16:['idea','Aha!'],17:['book','Throwback!'],
 18:['book','Planning my path'],19:['think','Two minors for me!'],20:['book','My roadmap!'],21:['phone','Likes incoming!'],22:['notebook','4Ps, check!'],23:['notebook','Meet my persona!'],24:['idea','Big idea!'],
 25:['laptop','Building online'],26:['chart','Numbers go up!'],27:['music','Now playing…'],28:['laptop','git push!'],29:['laptop','Compiling…'],30:['ai','Training the model…'],31:['laptop','Debugging…'],32:['laptop','It works!'],
 33:['laptop','Ship it!'],34:['laptop','One more commit'],35:['globe','Going global!'],36:['cheer','So much to do!'],37:['flag','Let’s go!'],38:['phone','Say cheese!'],39:['flag','Join us!'],40:['flag','Welcome, freshers!'],
 41:['flag','Camp time!'],42:['laptop','Lab time!'],43:['cheer','Best summer!'],44:['laptop','Hack hack hack!'],45:['laptop','Demo time!'],46:['cheer','We did it!'],47:['mic','Pitch time!'],48:['idea','Idea!'],49:['mic','Round two!'],
 50:['mic','Hello, judges!'],51:['cheer','Squad!'],52:['trophy','Thank you!'],54:['trophy','Top 1%!'],55:['robot','Mentor mode'],56:['robot','Go, go, go!'],57:['robot','4 teams!'],58:['trophy','Team effort!'],59:['trophy','Mentor of the Year!'],
 60:['cheer','Proud mentor!'],61:['ai','AI time!'],62:['ai','AI for good'],63:['cheer','Finals day!'],64:['shield','Content: safe!'],65:['shield','Scanning…'],66:['cheer','Showcase!'],67:['laptop','On schedule!'],68:['chart','Requirements, check!'],
 69:['clock','Tick tock!'],70:['idea','Solution!'],71:['cheer','Keep going!'],72:['idea','Be the change!'],73:['wave','One last thing…'],4:['wave','Hi!'],6:['laptop','Hello, world!']};
list.forEach(d=>{const c=d.n&&CAMEO[d.n];if(c&&(d.world==='it'||d.world==='pu'))d.cameo={who:d.world==='it'?'j':'l',act:c[0],line:c[1]}});
D.deck=list;D.setSlides(list);
console.log('slides',list.length);
})();
