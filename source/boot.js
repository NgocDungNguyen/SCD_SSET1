/* boot: wait for fonts, then arm the splash */
(function(){
  const need=['800 20px "Be Vietnam Pro"','400 20px "Be Vietnam Pro"','400 40px "League Gothic"','700 14px "JetBrains Mono"','400 20px Merriweather','400 40px "LG PDF"'];
  const done=()=>{document.body.classList.add('ready');window.__ready=true};
  Promise.race([Promise.all(need.map(f=>document.fonts.load(f,'Aàạ·★ 0123')).concat([document.fonts.ready])),new Promise(r=>setTimeout(r,2500))]).then(done);
  try{window.focus()}catch(e){}
})();
