'use strict';
/* ============ deck assembly: 83 slides, 7 levels ============ */
(function(){
const C=D.C,S=D.S;
const div=(cfg,hud)=>{const d=S.divider(cfg);d.lvName=hud;return d};
const DIV=[
  {num:'01',name:'WHO ARE|WE?',desc:'Two students, two majors, one stage.',tags:['ABOUT US','EXPERIENCE','BEFORE RMIT'],c:'#ff9af0',c2:'#a56bff',who:['p1','p2'],sz:150,cam:0,trIn:'iris',hud:'WHO ARE WE?'},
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
D.deck=list;D.setSlides(list);
console.log('slides',list.length);
})();
