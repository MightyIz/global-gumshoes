/* call20.js (v1.147): Chief Pennywhistle phone calls during the game */
(function(){
  var css=document.createElement("style");
  css.textContent="#gg-call{position:fixed;inset:0;z-index:100002;background:rgba(24,14,9,.9);display:flex;align-items:center;justify-content:center;padding:14px}#gg-call .gc-card{width:100%;max-width:440px;background:#f6d98b;border:4px solid #1a1208;border-radius:16px;box-shadow:6px 6px 0 #1a1208;padding:14px;animation:gr-pop .4s ease-out}#gg-call .gc-msg{background:#fff;color:#1a1208;border:3px solid #1a1208;border-radius:12px;padding:12px;margin:10px 0;font-size:16px;line-height:1.4;font-weight:700}#gg-call .gc-ans{width:100%;background:#2e9e4f;color:#fff;margin-top:8px;font-size:22px}@keyframes gr-pop{from{transform:scale(.8);opacity:0}to{transform:none;opacity:1}}";
  document.head.appendChild(css);
  function ring(){
    try{ if(typeof ggmReady!=="function"||!ggmReady())return; var t=GGM.ctx.currentTime+.05;
      for(var r=0;r<3;r++)[0,.5].forEach(function(o){ ggmBlip(t+r*1.4+o,880,880,.35,.12,"square"); ggmBlip(t+r*1.4+o,1100,1100,.35,.08,"square"); }); }catch(e){}
  }
  function busy(){ return !!document.querySelector("#gg-fly,#gg-sight,#gg-arrest,#gg-call,#gg-walk"); }
  function later(fn,n){ n=n||0; if(!busy()||n>20) { if(!busy()) fn(); return; } setTimeout(function(){later(fn,n+1);},600); }
  function call(msg,onClose){
    var ov=document.createElement("div"); ov.id="gg-call";
    ov.innerHTML='<div class="gc-card"><h1 class="cp-h1" style="margin:2px 0 8px">📞 Incoming Call!</h1><div class="cp-call" style="margin:0"><div class="cp-face">'+ggChiefSVG(100)+'</div><div><small>HEADQUARTERS</small><b>Chief Pennywhistle</b><div class="cp-st gc-st">● Ringing…</div></div></div><div class="gc-body"></div><button class="btn gc-ans" type="button">📱 Answer</button></div>';
    document.body.appendChild(ov); ring();
    var rt=setInterval(ring,4600);
    ov.querySelector(".gc-ans").onclick=function(){
      clearInterval(rt);
      ov.querySelector(".cp-h1").style.animation="none"; ov.querySelector(".gc-st").textContent="● Connected";
      ov.querySelector(".gc-body").innerHTML='<div class="gc-msg">'+msg+'</div>';
      var b=ov.querySelector(".gc-ans"); b.style.background=""; b.textContent="Got it, Chief!";
      b.onclick=function(){ ov.remove(); if(onClose)onClose(); };
    };
  }
  window.ggChiefCall=function(msg,onClose){ later(function(){ call(msg,onClose); }); };
  function flag(k){ S._calls=S._calls||{}; if(S._calls[k]) return false; S._calls[k]=1; return true; }
  var _df=doFly;
  doFly=function(){
    var r=_df.apply(this,arguments);
    try{
      if(S&&!S.over){
        if(S.step===S.route.length-2&&S.city===S.route[S.step]&&S.warrantFor==null&&flag("close")) setTimeout(function(){ ggChiefCall("Detective "+esc(UI.name)+", we're closing in! The thief has only one more stop. Open the Crime Computer, narrow down the suspects, and request your warrant. We can't make an arrest without one!"); },2500);
        else if(S.step<S.route.length-1&&(S._silly||0)<2&&Math.random()<.18){ S._silly=(S._silly||0)+1; setTimeout(function(){ ggChiefCall(SILLY[Math.floor(Math.random()*SILLY.length)]); },2500); }
        else if(S.hours<=20&&flag("low")) setTimeout(function(){ ggChiefCall("Only "+S.hours+" hours left, Detective! Don't waste time on cities with no clues. Follow the trail and stay sharp!"); },2500);
      }
    }catch(e){}
    return r;
  };

  var SILLY=[
    "Detective, quick question: has anyone seen my whistle? ...Oh. It's around my neck. Carry on!",
    "I just spilled coffee on the world map. Don't worry, Europe is fine. Mostly.",
    "Buddy is in my office and just ate my spare hat. He looks very proud. Good luck out there!",
    "Calling to say hi! Also, the pigeons at headquarters have formed a union. Please send snacks.",
    "Fun fact from HQ: a group of detectives is called a 'clue-ster'. I made that up. Don't tell anyone.",
    "Remember to drink water, Detective. Hydrated gumshoes are happy gumshoes!",
    "Our printer jammed again. It is the only criminal I have never caught.",
    "(Buddy barks in the background) He says hello! And that he would like a snack. Right now."
  ];
  var FOLLOW={
    "3":"Detective, about that note signed 'a Shadow'... our lab dusted it for prints. It smells like velvet. Keep your eyes open out there.",
    "8":"Those red circles on the map? The handwriting matches the note from before. Someone is watching your trail. Stay sharp, Senior Detective.",
    "15":"Now that you're a Chief, I can tell you more. The Velvet Shadow leaves a moon card at every crime. We believe they plan the heists. Find the pattern!",
    "30":"The Velvet Shadow sent me a thank-you card. A THANK-YOU card! I don't know whether to laugh or worry. Anyway, new case coming up!"
  };
  var _bc=beginCase;
  beginCase=function(){
    var r=_bc.apply(this,arguments);
    try{ var n=localStorage.getItem("gg-rankcall"); if(n&&FOLLOW[n]){ localStorage.removeItem("gg-rankcall"); setTimeout(function(){ ggChiefCall(FOLLOW[n]); },1800); } }catch(e){}
    return r;
  };
  var _dv2=doVisit;
  doVisit=function(){
    var r=_dv2.apply(this,arguments);
    try{
      if(S&&!S.over&&S.step<S.route.length-1&&S.city!==S.route[S.step]){
        S._off=(S._off||0)+1;
        if(S._off>=2&&flag("lost")) setTimeout(function(){ ggChiefCall("Detective, you seem a little lost! Nobody here has seen the thief. Check your notes: the last destination clue should point to the right country. Remember, the trail might have led to somewhere in "+esc(CITIES[S.route[S.step]].country)+"."); },1500);
      }
    }catch(e){}
    return r;
  };
  window.ggCallTest={silly:function(){ggChiefCall(SILLY[0]);},follow:FOLLOW};
  var _end=end;
  end=function(){
    var h=_end.apply(this,arguments);
    try{ if(S&&S.over&&!S.over.won&&!S._lossCall){ S._lossCall=1; setTimeout(function(){ ggChiefCall("Don't be discouraged, Detective "+esc(UI.name)+". Even the best gumshoes lose a trail now and then. Take a breath and ask for a new case. I know you'll get the next one!"); },900); } }catch(e){}
    return h;
  };
})();
