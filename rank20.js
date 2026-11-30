/* rank20.js (v1.142): promotion story scenes when a win reaches a new rank (3/8/15/30 solved cases) */
(function(){
  var BEATS={
    3:{t:"Detective",e:"🥈",s:"Chief Pennywhistle pins a silver badge on your coat. “Three cases, three captures. You are no rookie anymore!”",c:"Buddy sniffs a note under the door: “You catch my little thieves. Let's see you catch ME. Signed, a Shadow.” Who could it be?"},
    8:{t:"Senior Detective",e:"🥇",s:"The whole Crime Center claps as you get your gold badge. Even the coffee machine beeps in respect.",c:"A map arrives with red circles around every city you've visited. Someone has been following YOUR trail. Buddy growls softly…"},
    15:{t:"Chief",e:"🎩",s:"Chief Pennywhistle hands you a hat just like his own. It is a little big, so Buddy sits on it. “Perfect fit,” says Chief Pennywhistle.",c:"Chief Pennywhistle whispers a secret: every thief you've caught works for one mysterious boss, the Velvet Shadow."},
    30:{t:"Master Gumshoe",e:"🔎",s:"A golden magnifying glass! You are now the greatest gumshoe on Earth. Pigeons everywhere salute you.",c:"Far away, the Velvet Shadow tips a velvet hat. “Well played, Master Gumshoe. Until next time…”"}
  };
  var css=document.createElement("style");
  css.textContent="#gg-rank{position:fixed;inset:0;z-index:100001;background:rgba(24,14,9,.92);display:flex;align-items:center;justify-content:center;padding:14px}#gg-rank .gr-card{width:100%;max-width:440px;background:#fff8e1;color:#1a1208;border:4px solid #1a1208;border-radius:16px;box-shadow:6px 6px 0 #1a1208;padding:18px;text-align:center;animation:gr-pop .5s ease-out}#gg-rank .gr-badge{font-size:84px;line-height:1;animation:gr-spin 1.2s ease-out}#gg-rank h2{margin:6px 0;font-size:24px}#gg-rank p{margin:8px 0;font-size:15px;line-height:1.35}#gg-rank .gr-c{background:#241a4a;color:#ffe9a8;border-radius:10px;padding:10px;font-weight:700}@keyframes gr-pop{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}@keyframes gr-spin{from{transform:rotate(-200deg) scale(.2)}to{transform:none}}";
  document.head.appendChild(css);
  function solved(){try{var c=JSON.parse(localStorage.getItem("gg-career")||"null");return c&&c.solved||0;}catch(e){return 0;}}
  function show(n,noCS){
    var b=BEATS[n]; if(!b||document.getElementById("gg-rank"))return;
    if(window.ggCS&&!noCS&&!document.getElementById("gg-call")){ ggCS.rank(b,function(){show(n,1);}); return; }
    if(document.getElementById("gg-call")){ setTimeout(function(){show(n);},800); return; }
    var nm=(typeof UI!=="undefined"&&UI.name)?esc(UI.name):"Detective";
    var ov=document.createElement("div"); ov.id="gg-rank";
    ov.innerHTML='<div class="gr-card">'+(window.GG_CHIEF_FULL?'<img src="'+window.GG_CHIEF_FULL+'" alt="Chief Pennywhistle" style="display:block;margin:0 auto -6px;height:130px;width:auto">':'')+'<div class="gr-badge">'+b.e+'</div><b>PROMOTION!</b><h2>'+nm+' is now a '+b.t+'!</h2><p>'+b.s+'</p><p class="gr-c">'+b.c+'</p><button class="btn" type="button" style="width:100%">Onward, detective!</button></div>';
    document.body.appendChild(ov);
    try{ggmWin();}catch(e){}
    try{localStorage.setItem("gg-rankcall",String(n));}catch(e){}
    ov.querySelector("button").onclick=function(){ov.remove();};
  }
  var _end=end;
  end=function(){
    var h=_end.apply(this,arguments);
    try{
      if(S&&S.over&&S.over.won&&!S._rankChk){
        S._rankChk=true;
        setTimeout(function(){var n=solved(); if(BEATS[n])show(n);},900);
      }
    }catch(e){}
    return h;
  };
  window.ggRankTest=show;
})();
