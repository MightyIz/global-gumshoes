function ggSight2(kind){
  var old = document.getElementById("gg-sight"); if (old) old.remove();
  var thief = (S.sus && S.sus[S.thiefIdx]) ? S.sus[S.thiefIdx].slug : "the-velvet-shadow";
  var SH = (typeof GG_SHADOWS !== "undefined") ? GG_SHADOWS : {}; var sp = SH[thief] || SH["the-velvet-shadow"] || {};
  var stolen = (kind === "stolen"), close = (kind === "close");
  var PALS=[["#0c0b36","#34338f","#8a74c8","#f2b98c"],["#0a2a3c","#1f6a86","#4fb3b0","#f6d38a"],["#2a0b2e","#7a2a6a","#d9607a","#ffc27a"],["#101a3a","#2c3f8a","#6f86d6","#bcd0f2"]];
  var pal = PALS[(typeof hashStr==="function"?hashStr(country):country.length)%4];
  var city = CITIES[S.city].name, country = CITIES[S.city].country;
  var nm = (UI && UI.name) ? esc(UI.name) : "";
  var scape = (typeof GG_SCAPES !== "undefined" && GG_SCAPES[country]) ? GG_SCAPES[country] : null;
  function bpic(mood, w){ var a = window.BUDDY && BUDDY[mood]; return a ? '<img src="' + a + '" alt="Buddy the labradoodle" style="width:' + w + 'px;height:auto;image-rendering:pixelated;flex:none">' : '<span style="font-size:' + Math.round(w * .6) + 'px">🐶</span>'; }
  var town = "";
  if (scape){ town = '<g transform="translate(-50 352) scale(1.05)">' + scape.b + '</g>'; }
  else {
    var x = -10, s = 11; var r = function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; };
    while (x < 420){ var w = 28 + r() * 34, h = 70 + r() * 100; town += '<rect x="' + x.toFixed(1) + '" y="' + (352 - h).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="#5d5aa8"/>';
      for (var wy = 352 - h + 8; wy < 340; wy += 14) for (var wx = x + 5; wx < x + w - 6; wx += 10) if (r() > .6) town += '<rect x="' + wx.toFixed(1) + '" y="' + wy.toFixed(1) + '" width="4" height="6" fill="#ffe08a"/>';
      x += w + 2 + r() * 6; }
  }
  var stars = ""; for (var i = 0; i < 26; i++) stars += '<circle cx="' + ((i * 97 + 23) % 400) + '" cy="' + ((i * 53 + 11) % 150) + '" r="' + (i % 3 ? 1 : 1.6) + '" fill="#fff" opacity="' + (.45 + (i % 4) * .13).toFixed(2) + '"/>';
  var ov = document.createElement("div"); ov.id = "gg-sight";
  ov.innerHTML = '<div class="gs-scene"><div class="gs-sky" style="background:linear-gradient(' + pal[0] + ',' + pal[1] + ' 42%,' + pal[2] + ' 72%,' + pal[3] + ')"></div>' +
    '<svg class="gs-svg" viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + stars +
    '<circle cx="320" cy="62" r="24" fill="#f7f2e2"/><circle cx="311" cy="55" r="5" fill="#e3dcc4"/><circle cx="330" cy="70" r="3.5" fill="#e3dcc4"/>' +
    town + '<rect x="0" y="150" width="400" height="202" fill="#241a6a" opacity=".38"/>' +
    '<rect x="0" y="352" width="400" height="70" fill="#4a4390"/><rect x="0" y="350" width="400" height="4" fill="#8f86d6"/>' +
    '<rect x="0" y="392" width="400" height="3" fill="#6a62b4"/>' +
    '<rect x="300" y="196" width="5" height="156" fill="#14122e"/><circle cx="302" cy="194" r="9" fill="#fff0b8"/><path d="M302 200 L252 352 L352 352Z" fill="#fff0b8" opacity=".2"/></svg>' +
    '<div class="gs-spot"></div><img class="gs-spr" alt="" style="visibility:hidden;height:46%">' +
    '<div class="gs-cap' + (stolen ? '' : ' gs-trail') + '">' + (close ? '<div class="gs-big"><b style="font-size:.6em;display:block">Buddy says:</b>' + bpic("excited", 40) + ' You\'re getting too close!</div><div class="gs-in">in ' + esc(city) + '</div><small>The thief is running scared. The trail ends in the next city!</small>' : stolen ? '🌙 Something is wrong in ' + esc(city) + '…<small>A shadow slips away into the night!</small>' : '<div class="gs-big"><b style="font-size:.6em;display:block">Buddy says:</b>' + bpic("excited", 40) + ' You\'re on the right trail, Detective ' + nm + '!</div><div class="gs-in">in ' + esc(city) + '</div><small>A shadowy figure ducks out of sight.</small>') + '</div>' +
    '<div class="gs-flash"></div>' + (close ? '<div class="ga-siren"></div>' : '') +
    (stolen ? '<div class="gs-good" aria-live="polite"><div style="display:flex;align-items:center;gap:8px">' + bpic("excited", 64) + '<div><b>Buddy says:</b> <span class="gs-bt">Good work, Detective ' + nm + '! You\'re on the right track. Stay on the case.</span></div></div></div>' : '') +
    '<button class="gs-btn" type="button">Keep investigating</button><button class="gs-skip" type="button">Skip</button></div>';
  document.body.appendChild(ov);
  if (!stolen && typeof ggmRightTrail === "function") ggmRightTrail();
  var sc = ov.querySelector(".gs-scene"), img = ov.querySelector(".gs-spr"), spot = ov.querySelector(".gs-spot"), btn = ov.querySelector(".gs-btn"), skip = ov.querySelector(".gs-skip"), flash = ov.querySelector(".gs-flash"), gd = ov.querySelector(".gs-good");
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var done = false, last = "", raf, spoke = false; var t0 = performance.now(), dur = close ? 5200 : 6200;
  function speak(){ if (spoke || !gd) return; spoke = true; try { var bt = gd.querySelector(".gs-bt"); if (window.ggTalk2 && !still) ggTalk2(bt, "buddy", function(){}); } catch (e) {} }
  function finish(){ if (done) return; done = true; cancelAnimationFrame(raf); img.style.visibility = "hidden"; spot.style.opacity = 0; btn.classList.add("on"); skip.style.display = "none"; if (gd){ gd.classList.add("on"); speak(); } }
  function setFrame(k){ if (k !== last){ last = k; img.src = sp[k] || sp.walk || ""; } }
  function frame(now){
    var el = now - t0, t = Math.min(el / dur, 1), w = sc.clientWidth, H = sc.clientHeight, ih = H * .46, iw = ih * 80 / 112;
    var bob = Math.abs(Math.sin(el / 115)) * 4, x, sc2 = 1, up = 0, op = 1, k;
    if (t < .5){ var p = t / .5; x = -iw + (w * .5 + iw * .5 - 0) * p; k = close ? ((Math.floor(el / 140) % 2) ? "run" : "walk") : ((Math.floor(el / 240) % 2) ? "sneak" : "walk"); }
    else if (t < .64){ x = w * .5 - iw * .5; k = "sneak"; bob = 0; }
    else { var q = (t - .64) / .36; x = (w - iw) / 2 + q * w * .14; sc2 = 1 - .62 * q; up = q * ih * .3; op = 1 - .25 * q; k = (Math.floor(el / 170) % 2) ? "brun" : "bwalk"; if (q < .05) bob = 0; }
    setFrame(k); img.style.visibility = "visible";
    img.style.transformOrigin = "50% 100%"; img.style.opacity = op;
    img.style.transform = "translate(" + x.toFixed(1) + "px," + (-(bob + up)).toFixed(1) + "px) scale(" + sc2.toFixed(3) + ")";
    var cx = x + iw / 2; spot.style.transform = "translate(" + (cx - w * .24).toFixed(1) + "px,0)"; spot.style.opacity = (t < .94 ? .95 : (1 - t) / .06 * .95).toFixed(2);
    flash.style.opacity = (t > .5 && t < .54) ? .22 : 0;
    if (t < 1) raf = requestAnimationFrame(frame); else finish();
  }
  if (still){ setFrame("walk"); img.style.visibility = "visible"; img.style.transform = "translate(" + ((sc.clientWidth - sc.clientHeight * .46 * 80 / 112) / 2) + "px,0)"; spot.style.transform = "translate(" + (sc.clientWidth * .26) + "px,0)"; btn.classList.add("on"); skip.style.display = "none"; if (gd) gd.classList.add("on"); }
  else raf = requestAnimationFrame(frame);
  skip.onclick = finish;
  btn.onclick = function(){ ov.remove(); };
}

/* ===== arrest20.js (v1.139): new arrest flow ===== */
(function(){
  var css = document.createElement("style");
  css.textContent = [
    "#gg-arrest{position:fixed;inset:0;z-index:100000;background:rgba(24,14,9,.9);display:flex;align-items:center;justify-content:center;padding:14px}",
    "#gg-arrest .ga-scene{position:relative;width:100%;max-width:480px;aspect-ratio:4/4.2;border-radius:14px;overflow:hidden;border:4px solid var(--k,#1a1208);box-shadow:6px 6px 0 var(--k,#1a1208);background:#9ad}",
    "#gg-arrest .ga-bg{position:absolute;inset:0;width:100%;height:100%}",
    "#gg-arrest .ga-act{position:absolute;inset:0;pointer-events:none}",
    "#gg-arrest .ga-grp{position:absolute;bottom:7%;display:flex;align-items:flex-end;gap:2%;height:40%}",
    "#gg-arrest .ga-grp>*{height:100%;width:auto;flex:none}",
    "#gg-arrest .ga-grp img{image-rendering:pixelated}",
    "#gg-arrest .ga-cop{animation:ga-bob .42s infinite alternate ease-in-out}",
    "#gg-arrest .ga-mob{position:absolute;left:2%;right:2%;bottom:30%;height:30%;display:flex;justify-content:space-around;align-items:flex-end;opacity:0;animation:ga-fade .6s 1.2s forwards}",
    "#gg-arrest .ga-mob .ga-cop{height:100%;width:auto;flex:none;animation-duration:.5s}",
    "#gg-arrest .ga-mob .ga-cop:nth-child(2n){animation-delay:.2s}",
    "#gg-arrest .ga-trkw{position:absolute;right:0;bottom:24%;width:62%;opacity:0;animation:ga-fade .6s 1s forwards}",
    "#gg-arrest .ga-chief{position:absolute;left:1%;bottom:7%;height:46%;width:auto;opacity:0;animation:ga-fade .5s 4.6s forwards}",
    "#gg-arrest .ga-chief-b{left:20%;top:30%;animation-delay:4.8s}",
    "#gg-arrest .ga-still .ga-cop{animation:ga-shrug 1.1s infinite alternate ease-in-out}",
    "@keyframes ga-bob{from{transform:translateY(0)}to{transform:translateY(-3%)}}",
    "@keyframes ga-shrug{from{transform:rotate(-2deg)}to{transform:rotate(2deg) translateY(-2%)}}",
    "@keyframes ga-cross{from{transform:translateX(-130%)}to{transform:translateX(0)}}",
    "@keyframes ga-board{from{transform:translateX(0);opacity:1}to{transform:translateX(70%);opacity:0}}",
    "@keyframes ga-away{from{transform:translateX(0) scale(1);opacity:1}to{transform:translateX(150%) scale(.55);opacity:0}}",
    "@keyframes ga-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
    "@keyframes ga-flash{0%,49%{opacity:1}50%,100%{opacity:.15}}",
    "#gg-arrest .ga-car{position:absolute;right:1%;bottom:5%;width:42%}",
    "#gg-arrest .ga-r{animation:ga-flash .5s infinite}#gg-arrest .ga-b{animation:ga-flash .5s infinite reverse}",
    "#gg-arrest .ga-cap{position:absolute;left:0;right:0;top:0;padding:12px 14px;background:rgba(20,16,40,.82);color:#fff;font-weight:800;font-size:clamp(15px,4.6vw,21px);line-height:1.25;text-align:center;opacity:0;animation:ga-fade .5s forwards}",
    "#gg-arrest .ga-cap small{display:block;font-weight:600;font-size:.72em;margin-top:5px;opacity:.95}",
    "#gg-arrest .ga-bub{position:absolute;background:#fff;color:#111;border:3px solid #111;border-radius:12px;padding:5px 9px;font-weight:800;font-size:clamp(11px,3.2vw,14px);opacity:0;animation:ga-fade .4s forwards;max-width:46%}",
    "#gg-arrest .ga-wrap{width:100%;max-width:480px}",
    "#gg-arrest .ga-buddy{color:#1a1208;display:flex;gap:8px;align-items:center;background:#fff8e1;border:3px solid #1a1208;border-radius:12px;padding:8px 10px;margin-top:8px;font-size:clamp(12px,3.5vw,15px);opacity:0;animation:ga-fade .5s forwards}",
    "#gg-arrest .ga-btn{position:absolute;right:10px;top:10px;opacity:0;animation:ga-fade .4s forwards}",
    "#gg-arrest .ga-go{display:block;width:100%;margin-top:8px;opacity:0;animation:ga-fade .4s forwards}",
    ".ga-siren{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 10% 10%,rgba(255,40,40,.5),transparent 45%),radial-gradient(circle at 90% 10%,rgba(60,90,255,.5),transparent 45%);animation:ga-flash .6s infinite;z-index:2}"
  ].join("\n");
  document.head.appendChild(css);

  function hb(m, w){ var a = window.BUDDY && BUDDY[m]; return a ? '<img src="' + a + '" alt="" style="width:' + w + 'px;height:auto;image-rendering:pixelated;flex:none">' : '<span style="font-size:' + Math.round(w * .6) + 'px">🐶</span>'; }
  function say2(t, m, ms){ try { if (window.ggBuddyToast) return window.ggBuddyToast(t, m || "happy", ms || 7000); } catch (e) {} try { say(t, m || "happy"); } catch (e) {} }
  function pk(a){ return a[Math.floor(Math.random() * a.length)]; }

  function cop(k){
    var P = window.POLICE;
    if (P && P.length) return '<img class="ga-cop" src="' + P[((k == null ? Math.floor(Math.random() * P.length) : k) % P.length + P.length) % P.length].src + '" alt="Police officer">';
    return '<svg class="ga-cop" viewBox="0 0 60 120" aria-hidden="true"><rect x="20" y="80" width="8" height="34" fill="#1d2a5c"/><rect x="32" y="80" width="8" height="34" fill="#1d2a5c"/><rect x="15" y="44" width="30" height="40" rx="6" fill="#2c4a9a"/><circle cx="30" cy="30" r="13" fill="#f0c8a0"/><path d="M15 27 Q30 4 45 27Z" fill="#1d2a5c"/></svg>';
  }
  /* two officers in front, the other four form a crowd behind them */
  function crew(){
    var n = (window.POLICE && window.POLICE.length) || 6, o = [], i; for (i = 0; i < n; i++) o.push(i);
    for (i = o.length - 1; i > 0; i--){ var r = Math.floor(Math.random() * (i + 1)), t = o[i]; o[i] = o[r]; o[r] = t; }
    var mob = (window.ggTruck) ? '<div class="ga-trkw">' + ggTruck({n: 4, order: o.slice(2)}) + '</div>' : (function(){ var m = ''; o.slice(2).forEach(function(k){ m += cop(k); }); return '<div class="ga-mob">' + m + '</div>'; })();
    return {a: cop(o[0]), b: cop(o[1]), mob: mob};
  }
  function car(){
    return '<svg class="ga-car" viewBox="0 0 200 90" aria-hidden="true"><rect x="8" y="40" width="184" height="32" rx="9" fill="#f4f4f4" stroke="#111" stroke-width="3"/><path d="M42 40 L62 14 H132 L158 40Z" fill="#f4f4f4" stroke="#111" stroke-width="3"/><path d="M52 38 L68 19 H96 V38Z M102 38 V19 H128 L148 38Z" fill="#8fd0ff" stroke="#111" stroke-width="2"/><rect x="8" y="52" width="184" height="9" fill="#2c4a9a"/><text x="100" y="60" font-size="8" font-weight="900" fill="#fff" text-anchor="middle" font-family="Arial">POLICE</text>' +
      '<rect x="78" y="6" width="18" height="9" rx="3" class="ga-r" fill="#ff2a2a"/><rect x="100" y="6" width="18" height="9" rx="3" class="ga-b" fill="#2a5aff"/><circle cx="48" cy="74" r="13" fill="#222" stroke="#111" stroke-width="3"/><circle cx="48" cy="74" r="5" fill="#bbb"/><circle cx="154" cy="74" r="13" fill="#222" stroke="#111" stroke-width="3"/><circle cx="154" cy="74" r="5" fill="#bbb"/></svg>';
  }
  function backdrop(){
    var c = CITIES[S.city], scape = (typeof GG_SCAPES !== "undefined") ? GG_SCAPES[c.country] : null;
    var town = scape ? '<g transform="translate(-50 352) scale(1.05)">' + scape.b + '</g>' : '<rect x="20" y="230" width="90" height="122" fill="#7a86c8"/><rect x="130" y="200" width="70" height="152" fill="#6a76b8"/><rect x="230" y="250" width="120" height="102" fill="#8a96d8"/>';
    return '<svg class="ga-bg" viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="gaSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa8f0"/><stop offset=".7" stop-color="#bfe3ff"/><stop offset="1" stop-color="#fff2c8"/></linearGradient></defs>' +
      '<rect width="400" height="420" fill="url(#gaSky)"/><circle cx="330" cy="60" r="26" fill="#ffe27a"/><ellipse cx="90" cy="70" rx="40" ry="12" fill="#fff" opacity=".85"/><ellipse cx="250" cy="110" rx="34" ry="10" fill="#fff" opacity=".8"/>' + town +
      '<rect x="0" y="352" width="400" height="70" fill="#8d8a98"/><rect x="0" y="350" width="400" height="5" fill="#cfcad8"/><rect x="0" y="392" width="400" height="3" fill="#fff" opacity=".5"/></svg>';
  }
  function shadowSrc(k){ var th = S.sus[S.thiefIdx].slug, SH = (typeof GG_SHADOWS !== "undefined") ? GG_SHADOWS : {}, sp = SH[th] || SH["the-velvet-shadow"] || {}; return sp[k] || sp.brun || sp.walk || ""; }

  var funnyWrong = [
    function(n, h){ return "You arrested a very confused <b>" + n + "</b>! They only came to town for " + h + "."; },
    function(n){ return "The police grabbed <b>" + n + "</b>, who asked, “Is this about my parking ticket?” Nope. Wrong suspect!"; },
    function(n){ return "<b>" + n + "</b> is in handcuffs and VERY upset. They didn't steal a thing! The officers bought them a snack to say sorry."; },
    function(n, h){ return "Oops! <b>" + n + "</b> was just out enjoying " + h + ". The police said sorry, twice."; },
    function(n, h, it){ return "<b>" + n + "</b> shouted, “That's not stolen, it's MY " + it + "!” The officers checked. It was."; },
    function(n){ return "<b>" + n + "</b> asked the police for a lawyer, a snack and a nap. Only the snack was approved."; }
  ];
  var coldLines = [
    "I haven't seen anyone suspicious here. Try another spot in town!",
    "Nope, just tourists and pigeons over here. Try somewhere else!",
    "Nobody like that here. But I heard some odd noises from another part of town..."
  ];

  function hideIdx(){ S.hideAt = S.hideAt || {}; if (S.hideAt[S.city] == null) S.hideAt[S.city] = Math.floor(Math.random() * 3); return S.hideAt[S.city]; }
  function isFinal(){ return !!S && !S.over && S.step === S.route.length - 1 && S.city === S.route[S.route.length - 1]; }

  // ---- scene builder ----
  function scene(kind){
    var old = document.getElementById("gg-arrest"); if (old) old.remove();
    var t = S.sus[S.thiefIdx], wi = S.warrantFor, w = (wi != null) ? S.sus[wi] : null, nm = (UI && UI.name) ? esc(UI.name) : "";
    if (window.ggCS && !arguments[1] && (kind === "perp" || kind === "wrong") && w){ return ggCS.freeze(w, function(){ scene(kind, 1); }, kind === "perp"); }
    var cr = crew(), act = "", cap = "", buddy = "", btnLabel = "", onDone;
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (kind === "perp"){
      act = cr.mob + '<div class="ga-grp" style="left:3%;width:48%;animation:ga-cross 3.4s ease-out forwards,ga-board 1.4s 4.3s ease-in forwards">' + cr.a + art(t, "", "c") + '</div>' + car() + (window.GG_CHIEF_FULL ? '<img class="ga-chief" alt="Chief Pennywhistle" src="' + window.GG_CHIEF_FULL + '"><div class="ga-bub ga-chief-b">Nice work, Detective!</div>' : '');
      cap = "🚨 BUSTED! 🚨<small>" + esc(t.name) + " is going to jail!</small>";
      buddy = hb("excited", 48) + "<div><b>Buddy:</b> Great detective work, " + nm + "! That warrant was perfect.</div>";
      btnLabel = "Case closed! 🎉";
      var wonOnce = false;
      onDone = function(){ if (window.ggCS && !wonOnce){ wonOnce = true; return ggCS.win(t, onDone); } S.over = {won: true}; try { ggmWin(); } catch (e) {} render(); try { var m = window.__ggMotive && window.__ggMotive(t); var wm = "Excellent work, Detective! " + t.name + " is behind bars." + (m ? " Why they did it: " + m : ""); setTimeout(function(){ if (window.ggChiefCall) ggChiefCall(wm); else say2(wm, "happy", 9000); }, 700); } catch (e) {} };
    } else if (kind === "nowarrant"){
      act = cr.mob + '<div class="ga-grp ga-still" style="left:8%;width:40%">' + cr.a + cr.b + '</div>' +
        '<div class="ga-grp" style="left:46%;width:30%;height:40%;animation:ga-away 3.6s 1.2s ease-in forwards"><img src="' + shadowSrc("brun") + '" alt=""></div>' +
        '<div class="ga-bub" style="left:6%;top:30%;animation-delay:.6s">We need a warrant!</div><div class="ga-bub" style="left:50%;top:34%;animation-delay:1.6s">Catch ya later! 👋</div>';
      cap = "😬 No warrant, no arrest!<small>The police had to let the thief walk away.</small>";
      buddy = hb("thinking", 48) + "<div><b>Buddy:</b> Ruff! We needed a warrant from the Crime Computer first. Let's find them again!</div>";
      btnLabel = "Keep chasing";
      onDone = function(){ escape(null); };
    } else {
      var hb1 = w ? w.hobby : "sightseeing";
      act = cr.mob + '<div class="ga-grp" style="left:6%;width:48%">' + cr.a + art(w, "", "c") + '</div>' +
        '<div class="ga-grp" style="left:70%;width:22%;height:30%;animation:ga-away 3.2s 1.4s ease-in forwards"><img src="' + shadowSrc("brun") + '" alt=""></div>' +
        '<div class="ga-bub" style="left:34%;top:26%;animation-delay:.5s">Who, me?? ❓</div>';
      cap = pk(funnyWrong)(esc(w ? w.name : "someone"), esc(hb1), esc(w ? String(w.item).replace(/^(a|an|the)\s+/i, "") : "stuff")) + "<small>…and the real thief just strolled off. 🚶</small>";
      buddy = hb("thinking", 48) + "<div><b>Buddy:</b> Oops, wrong suspect, partner! Check the clues in the Crime Computer again.</div>";
      btnLabel = "Keep chasing";
      var wrongI = wi;
      var apOnce = false;
      onDone = function(){ if (window.ggCS && !apOnce){ apOnce = true; return ggCS.apology(w, onDone); } escape(wrongI); };
    }
    var ov = document.createElement("div"); ov.id = "gg-arrest";
    ov.innerHTML = '<div class="ga-wrap"><div class="ga-scene">' + backdrop() + '<div class="ga-act">' + act + '</div><div class="ga-siren" style="' + (kind === "perp" ? "" : "display:none") + '"></div><div class="ga-cap" style="animation-delay:' + (kind === "perp" ? "3.2s" : ".3s") + '">' + cap + '</div></div><div class="ga-buddy" style="animation-delay:' + (kind === "perp" ? "3.8s" : "2.6s") + '">' + buddy + '</div><button class="btn ga-go" type="button" style="animation-delay:' + (kind === "perp" ? "4.4s" : "3s") + '">' + btnLabel + '</button></div>';
    document.body.appendChild(ov);
    if (kind === "perp"){ try { ggmRightTrail(); } catch (e) {} } else { try { ggmWrong(); } catch (e) {} }
    ov.querySelector(".ga-go").onclick = function(){ ov.remove(); onDone(); };
  }

  function foundThief(){
    if (S.warrantFor == null) return scene("nowarrant");
    if (S.warrantFor === S.thiefIdx) return scene("perp");
    return scene("wrong");
  }

  function escape(wrongIdx){
    if (!S || S.over) return;
    S.escapes = (S.escapes || 0) + 1;
    if (wrongIdx != null){ S.wrongW = S.wrongW || []; S.wrongW.push(wrongIdx); S.sus[wrongIdx].out = true; }
    S.warrantFor = null; S.warrants = 1;
    S.hours = Math.max(0, S.hours - 6);
    var left = (S.pool || []).filter(function(x){ return S.route.indexOf(x) < 0; });
    if (S.escapes >= 2 || S.hours <= 0 || !left.length){ S.over = {won: false}; try { ggmLose(); } catch (e) {} render(); return; }
    var n = Math.min(left.length, 1 + Math.floor(Math.random() * 3));
    shuffle(left).slice(0, n).forEach(function(x){ S.route.push(x); });
    Object.keys(S.clues || {}).forEach(function(k){ if (k.indexOf(S.step + "-") === 0) delete S.clues[k]; });
    note(["🏃 The thief slipped away! You lost 6 hours, but you picked up the trail again. This is your LAST chance: get a new warrant and catch them!"]);
    go("city");
    var em = "The thief got away! You lost 6 hours, but the trail is warm again. Visit places here to find where they went. This is your LAST chance, and you'll need a brand new warrant. I believe in you!";
    if (window.ggChiefCall) ggChiefCall(em); else say2(em, "thinking", 9000);
  }

  // ---- hook everything ----
  var _start = start;
  start = function(id){
    var t = TOUR_BY_ID[id] || TOUR_BY_ID.rookie, w = t.warrants;
    t.warrants = 1;
    try { _start.apply(this, arguments); } finally { t.warrants = w; }
    if (S){ S._wmax = w; S.warrants = 1; S.escapes = 0; S.hideAt = {}; }
  };

  sightingScene = function(kind){
    if (!S || S.over || S.step === S.route.length - 1) return;
    ggSight2(kind === "stolen" ? "stolen" : (S.step === S.route.length - 2 ? "close" : "arrived"));
  };

  var _dv = doVisit;
  doVisit = function(j){
    if (!S || S.over) return;
    if (!isFinal()) return _dv.apply(this, arguments);
    S.sighted = S.sighted || {}; S.sighted[S.step] = true;
    var key = clueKey(j), H = hideIdx();
    if (S.clues[key]) return j === H ? foundThief() : _dv.apply(this, arguments);
    if (S.hours < 2){ alert("Not enough hours left to visit this place."); return; }
    S.hours -= 2;
    var p = CITIES[S.city].places[j];
    if (j === H){
      S.clues[key] = {witness: WITNESSES[j], lines: [{kind: "here", text: "The thief is hiding right here!"}]};
      note(["🚨 You found the thief hiding at " + p.name + "!"]);
      checkLoss(); if (S.over){ render(); return; }
      return foundThief();
    }
    var tx = pk(coldLines);
    S.clues[key] = {witness: WITNESSES[j], lines: [{kind: "none", text: tx}]};
    note([placeEmoji(p) + " " + p.name + ": " + tx]);
    checkLoss(); if (S.over){ render(); return; }
    var r = _dv.apply(this, arguments);
    say2(pk(["Sniff sniff... cold trail. The thief is at one of the OTHER spots!", "Ruff! Not here. Keep looking around town!", "My nose says close, but not here, partner!"]), "thinking", 5000);
    return r;
  };

  var _df = doFly;
  doFly = function(i, cost){
    var r = _df.apply(this, arguments);
    try { if (isFinal()) setTimeout(function(){ say2(S.warrantFor == null ? "The thief is hiding at ONE of the 3 spots here! But you have NO warrant yet. Use the Crime Computer first!" : "The thief is hiding at ONE of the 3 spots here. Your warrant is ready. Find them!", S.warrantFor == null ? "thinking" : "excited", 9000); }, 900); } catch (e) {}
    return r;
  };

  arrest = function(){ try { say("There's no arrest button anymore, partner! Find the thief's hideout in the last city with your warrant ready.", "thinking"); } catch (e) {} };

  window.ccWarrant = function(i){
    if (!S || S.over || S.warrantFor != null) return;
    if (!confirm("Request a warrant for " + S.sus[i].name + "? You get ONE warrant per try. Show it when you find the thief in the last city. If it's the wrong suspect, the thief gets away!")) return;
    S.warrantFor = i; render();
    if (window.ggChiefCall) ggChiefCall("Your warrant for " + S.sus[i].name + " is approved! Now find the thief in the final city. Remember: show it when you find them, and choose the right hideout!"); else say2("Warrant ready for " + S.sus[i].name + "! Now find the thief in the last city.", "excited", 6000);
  };
  var _ss = suspectsScreen;
  suspectsScreen = function(){
    var h = _ss.apply(this, arguments);
    try {
      h = h.replace(/<button class="btn small" onclick="arrest\(\d+\)">🚨 Arrest<\/button>/g, '<span class="muted">📜 Warrant ready</span>');
      h = h.replace("Catch the thief in the last city and arrest them.", "Find the thief hiding in the last city and show the warrant!");
    } catch (e) {}
    return h;
  };
  window.ggArrestTest = {scene: scene, escape: escape, foundThief: foundThief, hideIdx: hideIdx};
})();
