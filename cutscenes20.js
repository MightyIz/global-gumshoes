/* cutscenes20.js (v1.208): nine short cut scenes: Freeze!, Mugshot + Wall of Fame, Cell, Close-call chase, Getaway, Buddy's trail, Wrong-arrest apology, Rank ceremony, Rainy stakeout */
(function(){
  if (window.ggCS) return;
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var css = document.createElement("style");
  css.textContent = [
    "#gg-cs{position:fixed;inset:0;z-index:100000;background:rgba(18,12,8,.94);display:flex;align-items:center;justify-content:center;padding:10px;overflow:auto}",
    "#gg-cs .cs-wrap{width:100%;max-width:440px}",
    "#gg-cs .cs-scene{position:relative;width:100%;aspect-ratio:4/4.2;border-radius:14px;overflow:hidden;border:4px solid #1a1208;box-shadow:6px 6px 0 #1a1208;user-select:none;-webkit-user-select:none;background:#3a9be0}",
    "#gg-cs .cs-bg,#gg-cs .cs-fg{position:absolute;inset:0;width:100%;height:100%;display:block}",
    "#gg-cs .cs-fg{z-index:6;pointer-events:none}",
    "#gg-cs .cs-act{position:absolute;inset:0;z-index:3}",
    "#gg-cs .cs-a{position:absolute;image-rendering:pixelated;transform-origin:50% 100%}",
    "#gg-cs .cs-t{position:absolute;left:0;right:0;top:9px;z-index:8;text-align:center;font-family:var(--hd);color:#fff;font-size:clamp(20px,6vw,30px);line-height:1.1;letter-spacing:1px;text-shadow:0 3px 0 #1a1208,2px 2px 0 #1a1208,-2px 2px 0 #1a1208;padding:0 10px;pointer-events:none}",
    "#gg-cs .cs-t small{display:block;font-size:.55em;color:#ffe9a8;margin-top:2px}",
    "#gg-cs .cs-b{position:absolute;z-index:7;background:#fff;color:#1a1208;border:3px solid #1a1208;border-radius:12px;padding:4px 9px;font-weight:900;font-size:clamp(13px,3.8vw,17px);line-height:1.15;opacity:0;box-shadow:2px 2px 0 #1a1208;max-width:60%;text-align:center}",
    "#gg-cs .cs-flash{position:absolute;inset:0;z-index:9;background:#fff;opacity:0;pointer-events:none}",
    "#gg-cs .cs-sir{position:absolute;inset:0;z-index:5;pointer-events:none;opacity:0;background:linear-gradient(90deg,rgba(255,40,40,.5),rgba(40,80,255,.5));animation:cs-sir .5s infinite alternate}",
    "@keyframes cs-sir{from{opacity:.05}to{opacity:.4}}",
    "#gg-cs .cs-say{margin-top:10px;background:#fff8e1;color:#1a1208;border:3px solid #1a1208;border-radius:14px;box-shadow:3px 3px 0 #1a1208;padding:8px 10px;font-weight:800;font-size:clamp(13px,3.8vw,17px);line-height:1.25;display:flex;gap:8px;align-items:center;min-height:62px}",
    "#gg-cs .cs-say img{flex:none;image-rendering:pixelated;width:50px;height:auto}",
    "#gg-cs .cs-btn{display:block;width:100%;margin-top:10px;padding:12px;border:4px solid #1a1208;border-radius:14px;background:#ffd23a;color:#1a1208;font:900 18px/1 var(--hd),system-ui;box-shadow:3px 3px 0 #1a1208;opacity:0;pointer-events:none;transition:opacity .4s}",
    "#gg-cs .cs-btn.on{opacity:1;pointer-events:auto}",
    "#gg-cs .cs-skip{display:block;margin:8px auto 0;background:none;border:0;color:#ffe9a8;font:800 14px system-ui;text-decoration:underline;padding:6px}",
    "#gg-cs .cs-rain{position:absolute;inset:-20% 0 0 0;z-index:4;pointer-events:none;background:repeating-linear-gradient(104deg,rgba(200,220,255,.5) 0 2px,transparent 2px 14px);animation:cs-rain .45s linear infinite;opacity:.7}",
    "@keyframes cs-rain{to{transform:translate(-14px,60px)}}",
    "@keyframes cs-conf{to{transform:translateY(520px) rotate(540deg)}}",
    "#gg-wall .wf-g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:8px 0}",
    "#gg-wall .wf-p{background:#fff;border:3px solid #111;border-radius:6px;padding:4px 4px 6px;text-align:center;font-size:11px;font-weight:800;line-height:1.15;transform:rotate(var(--r))}",
    "#gg-wall .wf-p img{width:100%;display:block;image-rendering:pixelated;background:#cfe3f7;border:2px solid #111}",
    "#gg-wall .wf-p.no img{filter:brightness(0);opacity:.25}"
  ].join("");
  document.head.appendChild(css);

  /* ---------- helpers ---------- */
  var H = function(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); };
  function nm(){ try { return (UI && UI.name) ? H(UI.name) : ""; } catch (e) { return ""; } }
  function bpic(m, w){ var a = window.BUDDY && BUDDY[m]; return a ? '<img src="' + a + '" alt="Buddy" style="width:' + (w || 50) + 'px">' : "🐶"; }
  function chiefPic(w){ return window.GG_CHIEF_FULL ? '<img src="' + window.GG_CHIEF_FULL + '" alt="Chief Pennywhistle" style="width:' + (w || 56) + 'px">' : "🕵️"; }
  function cops(n){ var P = (typeof POLICE !== "undefined" ? POLICE : window.POLICE) || [], o = [], s = Math.floor(Math.random() * 6); for (var i = 0; i < n; i++) o.push(P[(s + i) % P.length].src); return o; }
  function sus(t, pose){ var im = (typeof SUS_IMG !== "undefined") && SUS_IMG[t.slug]; return im ? (im[pose] || im.i) : ""; }
  function shadow(k){ var sp = (typeof GG_SHADOWS !== "undefined" && (GG_SHADOWS[S.shadow] || GG_SHADOWS["the-velvet-shadow"])) || {}; return sp[k] || sp.walk || ""; }
  function icon(v){ try { return MG_ICON[v] || ""; } catch (e) { return ""; } }
  function hue(v){ try { return mgColor(v); } catch (e) { return "#c33"; } }
  function J(k){ try { return JSON.parse(localStorage.getItem(k) || "null") || {}; } catch (e) { return {}; } }

  var SK = {day: ["#3a9be0", "#8fd0f7", "#fff1c7"], dusk: ["#f08a5d", "#f7bf7a", "#fff0c2"], night: ["#0f1030", "#25285f", "#4a4a8c"], rain: ["#2c3550", "#4c5878", "#7a86a3"]};
  function town(skyKind){
    var c = (S && CITIES[S.city]) ? CITIES[S.city] : null, sc = c && window.GG_SCAPES && GG_SCAPES[c.country], g = "";
    if (sc) return '<g transform="translate(-50 318) scale(1.05)">' + sc.b + '</g>';
    var x = -10, s = 11, r = function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }, col = skyKind === "night" || skyKind === "rain" ? "#2a2f55" : "#6f86b8";
    while (x < 420){ var w = 28 + r() * 34, h = 60 + r() * 90; g += '<rect x="' + x.toFixed(1) + '" y="' + (318 - h).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + col + '"/>'; x += w + 3; }
    return g;
  }
  function bgOutdoor(kind){
    var k = SK[kind] || SK.day, dark = kind === "night" || kind === "rain";
    return '<defs><linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + k[0] + '"/><stop offset=".55" stop-color="' + k[1] + '"/><stop offset="1" stop-color="' + k[2] + '"/></linearGradient></defs>' +
      '<rect width="400" height="420" fill="url(#cs-sky)"/>' + (dark ? '<circle cx="330" cy="70" r="22" fill="#f5f1e6" opacity=".8"/>' : '<circle cx="330" cy="70" r="26" fill="#fff6c8"/>') + town(kind) +
      '<rect x="0" y="318" width="400" height="102" fill="' + (dark ? "#26263f" : "#9aa0b4") + '"/><rect x="0" y="318" width="400" height="6" fill="' + (dark ? "#3d3d63" : "#c9cddb") + '"/>' +
      '<rect x="0" y="352" width="400" height="68" fill="' + (dark ? "#1c1c33" : "#7e849a") + '"/>' + (dark ? "" : '<g fill="#dfe3ee">' + [20, 120, 220, 320].map(function(x){ return '<rect x="' + x + '" y="384" width="50" height="5"/>'; }).join("") + '</g>');
  }
  function bgRoom(kind){
    var wall = {cell: "#3d4560", book: "#d8d2bd", office: "#f1d9a6", steps: "#c9b48a"}[kind] || "#d8d2bd", fl = {cell: "#2b3047", book: "#8c8672", office: "#a8743c"}[kind] || "#8c8672";
    var d = '<rect width="400" height="420" fill="' + wall + '"/>';
    if (kind === "book"){ d += '<g stroke="#8a826a" stroke-width="2">'; for (var y = 60; y < 330; y += 36) d += '<line x1="0" y1="' + y + '" x2="400" y2="' + y + '"/>'; d += '</g><g fill="#8a826a" font-size="11" font-weight="800">' + [6, 5, 4, 3, 2].map(function(n, i){ return '<text x="6" y="' + (58 + i * 72) + '">' + n + ' ft</text>'; }).join("") + '</g><rect x="0" y="0" width="400" height="30" fill="#b9b39b"/>'; }
    if (kind === "office"){ d += '<rect x="30" y="60" width="90" height="120" fill="#3a6ab8" stroke="#1a1208" stroke-width="4"/><circle cx="75" cy="120" r="26" fill="#ffd23a" stroke="#1a1208" stroke-width="3"/><rect x="290" y="70" width="80" height="100" fill="#fff" stroke="#1a1208" stroke-width="4"/><path d="M300 90h60M300 110h60M300 130h40" stroke="#999" stroke-width="5"/>'; }
    return d + '<rect x="0" y="318" width="400" height="102" fill="' + fl + '"/><rect x="0" y="316" width="400" height="5" fill="rgba(0,0,0,.25)"/>';
  }

  /* ---------- scene engine ---------- */
  function stage(o){
    var old = document.getElementById("gg-cs"); if (old) old.remove();
    var ov = document.createElement("div"); ov.id = "gg-cs"; ov.setAttribute("role", "dialog");
    ov.innerHTML = '<div class="cs-wrap"><div class="cs-scene"><svg class="cs-bg" viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + (o.room ? bgRoom(o.room) : bgOutdoor(o.sky || "day")) + (o.bgx || "") + '</svg>' +
      (o.rain ? '<div class="cs-rain"></div>' : "") + (o.siren ? '<div class="cs-sir"></div>' : "") + '<div class="cs-act"></div>' +
      '<svg class="cs-fg" viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + (o.fgx || "") + '</svg>' +
      '<div class="cs-t">' + o.title + '</div><div class="cs-flash"></div></div>' +
      '<div class="cs-say">' + (o.say || "") + '</div><button class="cs-btn" type="button">' + (o.btn || "Continue") + '</button><button class="cs-skip" type="button">Skip</button></div>';
    document.body.appendChild(ov);
    var sc = ov.querySelector(".cs-scene"), act = ov.querySelector(".cs-act"), tm = [], closed = false;
    var E = {ov: ov, sc: sc, act: act, btn: ov.querySelector(".cs-btn"), say: ov.querySelector(".cs-say"), flash: ov.querySelector(".cs-flash")};
    E.T = function(ms, fn){ tm.push(setTimeout(function(){ if (!closed) fn(); }, still ? Math.min(ms, 60) : ms)); };
    E.add = function(src, css, cls){ var el = document.createElement(src.length < 12 && !/^data:|^http/.test(src) ? "div" : "img"); if (el.tagName === "IMG") el.src = src; else { el.textContent = src; el.style.fontSize = "40px"; el.style.lineHeight = "1"; } el.className = "cs-a " + (cls || ""); el.style.cssText += ";" + css; act.appendChild(el); return el; };
    E.html = function(h, css){ var el = document.createElement("div"); el.className = "cs-a"; el.style.cssText = css || ""; el.innerHTML = h; act.appendChild(el); return el; };
    E.A = function(el, kf, opt){ opt = opt || {}; if (still){ opt.duration = 1; opt.delay = 0; opt.iterations = 1; } try { return el.animate(kf, Object.assign({fill: "forwards", easing: "ease-out"}, opt)); } catch (e) { return null; } };
    E.bub = function(txt, css, at){ var b = document.createElement("div"); b.className = "cs-b"; b.style.cssText = css; b.innerHTML = txt; sc.appendChild(b); E.T(at, function(){ b.style.opacity = 1; E.A(b, [{transform: "scale(.6)"}, {transform: "scale(1.08)"}, {transform: "scale(1)"}], {duration: 260}); }); return b; };
    E.siren = function(){ var s = document.createElement("div"); s.className = "cs-sir"; s.style.opacity = ".2"; sc.insertBefore(s, act); };
    E.shot = function(){ E.A(E.flash, [{opacity: .95}, {opacity: 0}], {duration: 420}); };
    E.close = function(){ closed = true; tm.forEach(clearTimeout); ov.remove(); };
    E.end = function(done, delay){ var fin = false; function go(){ if (fin) return; fin = true; E.close(); if (done) done(); }
      E.T(delay, function(){ E.btn.classList.add("on"); }); E.btn.onclick = go; ov.querySelector(".cs-skip").onclick = go; };
    return E;
  }
  function vsil(v){   /* dark vehicle silhouette, shape only (colour stays a clue) */
    var s = String(v || ""), f = "#12101f", wheel = function(x){ return '<circle cx="' + x + '" cy="52" r="9" fill="' + f + '"/><circle cx="' + x + '" cy="52" r="3.5" fill="#6d6a86"/>'; };
    var g;
    if (/bike|scooter|motorcycle/.test(s)){ var m = /motorcycle/.test(s); g = '<path d="M28 52 L52 28 L70 28 L92 52 M52 28 L48 18 L58 18 M70 28 L82 20 L90 20" stroke="' + f + '" stroke-width="' + (m ? 7 : 4) + '" fill="none" stroke-linecap="round"/><circle cx="52" cy="10" r="7" fill="' + f + '"/><path d="M48 16 L58 16 L62 36 L50 36Z" fill="' + f + '"/>' + wheel(28) + wheel(92); }
    else if (/skateboard/.test(s)) g = '<rect x="22" y="52" width="76" height="6" rx="3" fill="' + f + '"/><circle cx="34" cy="62" r="5" fill="' + f + '"/><circle cx="86" cy="62" r="5" fill="' + f + '"/><circle cx="60" cy="8" r="7" fill="' + f + '"/><path d="M52 14 L68 14 L72 52 L48 52Z" fill="' + f + '"/>';
    else if (/limo/.test(s)) g = '<path d="M4 50 L8 34 L30 30 L50 18 L96 18 L120 30 L136 34 L138 50Z" fill="' + f + '"/>' + wheel(30) + wheel(112);
    else if (/truck/.test(s)) g = '<rect x="4" y="12" width="82" height="38" fill="' + f + '"/><path d="M90 50 V28 L104 28 L118 38 L132 40 V50Z" fill="' + f + '"/>' + wheel(26) + wheel(108);
    else if (/van/.test(s)) g = '<path d="M6 50 V16 Q6 10 14 10 H88 L116 32 L130 36 V50Z" fill="' + f + '"/>' + wheel(30) + wheel(104);
    else if (/jeep/.test(s)) g = '<path d="M8 50 V30 H28 V16 H92 V30 H128 V50Z" fill="' + f + '"/><path d="M26 16 V4 M26 4 H92 M92 4 V16" stroke="' + f + '" stroke-width="3" fill="none"/>' + wheel(34) + wheel(104);
    else g = '<path d="M6 50 L12 32 L38 28 L56 12 L92 12 L110 28 L130 32 L134 50Z" fill="' + f + '"/>' + (/taxi/.test(s) ? '<rect x="62" y="4" width="22" height="8" rx="2" fill="#ffd23a"/>' : "") + wheel(34) + wheel(104);
    return '<svg viewBox="0 0 140 72" style="width:100%;height:auto;display:block;overflow:visible">' + g + '</svg>';
  }
  function firstName(t){ return H(String(t.name || "").split(" ")[0]); }

  /* ---------- 1. Freeze! ---------- */
  function freeze(t, next, right){
    var E = stage({sky: "dusk", siren: true, title: "🚨 FREEZE! 🚨<small>Is this the thief…?</small>", btn: right ? "Cuff them! 🚓" : "Uh oh… 😬", say: bpic("excited") + '<div><b>Buddy:</b> Police! Hands up! Detective ' + nm() + ' has a warrant for ' + H(t.name) + '!</div>'});
    var c = cops(3), s = E.add(sus(t, "i"), "left:40%;height:50%;bottom:14%");
    E.A(s, [{transform: "translateY(0)"}, {transform: "translateY(-6px)"}, {transform: "translateY(0)"}], {duration: 700, iterations: 3});
    var l = E.add(c[0], "left:-30%;height:34%;bottom:12%"), r = E.add(c[1], "left:110%;height:34%;bottom:12%;transform:scaleX(-1)"), m = E.add(c[2], "left:-30%;height:30%;bottom:25%");
    E.A(l, [{left: "-30%"}, {left: "14%"}], {duration: 900, delay: 300}); E.A(r, [{left: "110%"}, {left: "74%"}], {duration: 900, delay: 500}); E.A(m, [{left: "-30%"}, {left: "4%"}], {duration: 900, delay: 700});
    E.bub("FREEZE!", "left:6%;top:24%", 1700);
    E.T(2300, function(){ s.src = sus(t, "u"); E.A(s, [{transform: "translateY(0)"}, {transform: "translateY(-14px) rotate(-3deg)"}, {transform: "translateY(0)"}], {duration: 360}); });
    E.bub(right ? "Okay, okay! 🙌" : "Who, me?? 🙌", "left:46%;top:20%", 2500);
    E.end(next, 3700);
  }

  /* ---------- Wall of Fame ---------- */
  function wallSave(t){
    var w = J("gg-wall"), first = !w[t.slug], c = (S && CITIES[S.city]) ? CITIES[S.city] : {name: "", country: ""};
    var n = Object.keys(w).length + (first ? 1 : 0);
    w[t.slug] = {name: t.name, n: first ? n : w[t.slug].n, times: ((w[t.slug] || {}).times || 0) + 1, city: c.name, date: new Date().toISOString().slice(0, 10)};
    try { localStorage.setItem("gg-wall", JSON.stringify(w)); } catch (e) {}
    return {first: first, n: w[t.slug].n, count: n};
  }
  function wallHTML(){
    var w = J("gg-wall"), all = Object.keys(typeof SUS_IMG !== "undefined" ? SUS_IMG : {}), got = Object.keys(w).length;
    var h = '<div id="gg-wall"><p style="margin:0 0 4px"><b>🖼️ Wall of Fame</b> · ' + got + ' of ' + all.length + ' thieves caught</p><div style="font-size:14px">Every thief you catch gets a mugshot on the wall.</div><div class="wf-g">';
    var order = Object.keys(w).sort(function(a, b){ return w[a].n - w[b].n; }), i = 0;
    order.forEach(function(k){ var im = SUS_IMG[k]; if (!im) return; h += '<div class="wf-p" style="--r:' + ((i++ % 3) - 1) * 2 + 'deg"><img src="' + (im.m || im.h) + '" alt=""><span>#' + String(w[k].n).padStart(3, "0") + '<br>' + H(w[k].name) + '</span></div>'; });
    for (var j = got; j < Math.min(all.length, got + 6); j++) h += '<div class="wf-p no" style="--r:' + ((j % 3) - 1) * 2 + 'deg"><img src="' + (SUS_IMG[all[j]] ? (SUS_IMG[all[j]].m || "") : "") + '" alt=""><span>???<br>Not caught yet</span></div>';
    return h + '</div></div>';
  }

  /* ---------- 2. Mugshot  3. Cell ---------- */
  function mugshot(t, next){
    var wf = wallSave(t), num = String(wf.n).padStart(3, "0");
    var E = stage({room: "book", title: "📸 Booking Time!<small>Say cheese, " + firstName(t) + "!</small>", btn: "To the cell 🔒", say: bpic("happy") + '<div><b>Buddy:</b> ' + H(t.name) + ' is Thief #' + num + ' on your Wall of Fame! ' + (wf.first ? "A brand new mugshot!" : "Caught again!") + '</div>'});
    var s = E.add(sus(t, "m"), "left:20%;width:60%;bottom:4%;transform:translateY(60px);opacity:0");
    E.A(s, [{transform: "translateY(60px)", opacity: 0}, {transform: "translateY(0)", opacity: 1}], {duration: 700});
    E.html('<div style="position:absolute;left:36%;top:90%;width:28%;text-align:center;font:900 clamp(10px,3vw,14px)/1 monospace;color:#111">' + num + '</div>', "left:20%;width:60%;bottom:4%;height:60%;pointer-events:none");
    E.html('<span style="font-size:42px">📷</span>', "left:2%;bottom:30%");
    E.bub("Say cheese! 😬", "left:42%;top:18%", 1100);
    E.T(1900, E.shot); E.T(2500, E.shot);
    var pin = E.html('<div style="background:#fff;border:3px solid #111;padding:3px 3px 8px;width:70px;transform:rotate(6deg);box-shadow:2px 2px 0 #111;font:900 10px/1 system-ui;text-align:center;color:#111"><img src="' + (SUS_IMG[t.slug].m || "") + '" style="width:100%;display:block"><span>📌 #' + num + '</span></div>', "right:3%;bottom:62%;opacity:0");
    E.T(2700, function(){ E.A(pin, [{opacity: 0, transform: "scale(2.2)"}, {opacity: 1, transform: "scale(1)"}], {duration: 450}); });
    E.end(next, 3500);
  }
  function cell(t, next){
    var mot = ""; try { mot = window.__ggMotive ? String(window.__ggMotive(t) || "") : ""; } catch (e) {}
    var E = stage({room: "cell", title: "🔒 Behind Bars!<small>" + H(t.name) + " is in jail</small>", btn: "Case closed! 🎉", say: chiefPic(46) + '<div><b>Chief Pennywhistle:</b> ' + (mot ? 'Why did ' + firstName(t) + ' do it? ' + H(mot) : 'Great work, Detective ' + nm() + '! ' + firstName(t) + ' will think about it in there.') + '</div>'});
    var s = E.add(sus(t, "k"), "left:28%;height:62%;bottom:6%;opacity:0");
    E.A(s, [{opacity: 0}, {opacity: 1}], {duration: 600});
    var ch = E.add(window.GG_CHIEF_FULL || "🕵️", "right:-2%;height:50%;bottom:4%;z-index:7");
    if (window.GG_CHIEF_FULL) E.A(ch, [{transform: "translateX(60px)"}, {transform: "translateX(0)"}], {duration: 700, delay: 300});
    E.bub(firstName(t) + ": Hmph! 😤", "left:6%;top:22%", 1400);
    E.end(next, 3000);
  }
  function win(t, next){ try { mugshot(t, function(){ cell(t, next); }); } catch (e) { next(); } }

  /* ---------- 4. Close-call chase ---------- */
  function chase(next){
    var city = (S && CITIES[S.city]) ? H(CITIES[S.city].name) : "";
    var E = stage({sky: "dusk", siren: true, title: "🔥 Too close!<small>The thief is running in " + city + "</small>", btn: "Keep investigating", say: bpic("excited") + '<div><b>Buddy:</b> Ruff ruff! I almost had them! The trail ends in the next city, Detective ' + nm() + '!</div>'});
    var th = E.add(shadow("run"), "left:-40%;height:44%;bottom:12%");
    var bd = E.add(window.BUDDY ? BUDDY.excited : "🐶", "left:-70%;height:22%;bottom:12%");
    E.A(th, [{left: "-40%"}, {left: "120%"}], {duration: 2300, delay: 300, easing: "linear"});
    E.A(bd, [{left: "-70%", transform: "translateY(0)"}, {left: "112%", transform: "translateY(-8px)"}], {duration: 2500, delay: 650, easing: "linear"});
    var fr = 0, iv = setInterval(function(){ if (!document.body.contains(E.ov)) return clearInterval(iv); fr = 1 - fr; th.src = shadow(fr ? "walk" : "run"); }, 110);
    E.bub("Stop right there!", "left:8%;top:22%", 900); E.bub("Woof!", "left:44%;top:30%", 1800);
    E.end(next, 3300);
  }

  /* ---------- 5 + 6. Getaway then Buddy's trail ---------- */
  function getaway(t, next){
    var city = (S && CITIES[S.city]) ? H(CITIES[S.city].name) : "";
    var E = stage({sky: "dusk", title: "💨 Gone!<small>The thief speeds away from " + city + "</small>", btn: "Follow Buddy 👃", say: bpic("thinking") + '<div><b>Buddy:</b> Did you see that ride?! Ask the witnesses what the thief drives, Detective ' + nm() + '.</div>'});
    var v = E.html(vsil(t.vehicle), "left:-45%;width:38%;bottom:11%");
    E.A(v, [{left: "-45%"}, {left: "54%"}, {left: "130%"}], {duration: 3000, delay: 200, easing: "ease-in", offset: [0, .45, 1]});
    var ic = E.add(icon(t.item) || "🎒", "left:48%;bottom:60%;font-size:30px;opacity:0");
    E.T(1500, function(){ ic.style.opacity = 1; E.A(ic, [{bottom: "60%"}, {bottom: "13%"}], {duration: 600, easing: "ease-in"}); });
    E.bub("Vroom! 💨", "left:30%;top:24%", 900);
    /* phase 2: Buddy follows the scent to the dropped item */
    E.T(3500, function(){
      var tr = E.html('<svg viewBox="0 0 400 40" style="width:100%;height:100%"><path d="M-10 20 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#7dffb0" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/></svg>', "left:0;width:100%;height:10%;bottom:9%");
      var bd = E.add(window.BUDDY ? BUDDY.excited : "🐶", "left:-24%;height:22%;bottom:12%");
      E.A(bd, [{left: "-24%", transform: "translateY(0)"}, {left: "20%", transform: "translateY(-5px)"}, {left: "34%", transform: "translateY(0)"}, {left: "47%", transform: "translateY(-5px)"}], {duration: 2200, easing: "linear"});
      E.say.innerHTML = bpic("excited") + '<div><b>Buddy:</b> Sniff sniff… this scent leads right to something the thief dropped!</div>';
      E.bub("sniff sniff…", "left:6%;top:30%", 300); E.bub("Found something! ❗", "left:52%;top:30%", 2300);
    });
    E.end(next, 6300);
  }

  /* ---------- 9. Rainy stakeout ---------- */
  function stakeout(next){
    var city = (S && CITIES[S.city]) ? H(CITIES[S.city].name) : "";
    var win_ = '<rect x="120" y="70" width="160" height="190" fill="#ffd978" stroke="#1a1208" stroke-width="6"/><path d="M200 70V260M120 165H280" stroke="#1a1208" stroke-width="5"/>';
    var E = stage({room: null, sky: "rain", rain: true, title: "🌧️ Stakeout!<small>A dark night in " + city + "</small>", btn: "Keep investigating", say: bpic("thinking") + '<div><b>Buddy:</b> Shh… someone walked past the window, Detective ' + nm() + '. I saw a shadow!</div>', bgx: '<rect x="70" y="30" width="260" height="300" fill="#2b2f4a"/><rect x="90" y="40" width="220" height="270" fill="#1d2038"/>' + win_ + '<rect x="100" y="262" width="200" height="14" fill="#5b5f80" stroke="#1a1208" stroke-width="4"/>'});
    var sh = E.add(shadow("walk"), "left:22%;height:40%;bottom:41%;opacity:.0");
    sh.style.clipPath = "inset(0 0 0 0)"; sh.style.zIndex = 1;
    E.A(sh, [{left: "20%", opacity: 0}, {left: "30%", opacity: .85, offset: .2}, {left: "56%", opacity: .85, offset: .8}, {left: "66%", opacity: 0}], {duration: 3000, delay: 1400, easing: "linear"});
    var bd = E.add(window.BUDDY ? BUDDY.thinking : "🐶", "left:10%;height:26%;bottom:6%;z-index:5");
    E.A(bd, [{transform: "rotate(-2deg)"}, {transform: "rotate(2deg)"}], {duration: 600, iterations: Infinity, direction: "alternate"});
    E.bub("Grrr… 👀", "left:46%;top:60%", 900);
    E.T(2400, function(){ E.A(E.flash, [{opacity: .6}, {opacity: 0}, {opacity: .4}, {opacity: 0}], {duration: 700}); });
    E.end(next, 4800);
  }

  /* ---------- 7. Wrong-arrest apology ---------- */
  function apology(w, next){
    var E = stage({sky: "day", title: "🍩 Our mistake!<small>The police say sorry to " + (w ? firstName(w) : "the suspect") + "</small>", btn: "Keep chasing", say: bpic("sad") + '<div><b>Buddy:</b> Oops! Wrong suspect, partner. At least ' + (w ? firstName(w) : "they") + ' got a snack. Check the clues again!</div>'});
    if (!w){ return E.end(next, 800); }
    var o = E.add(cops(1)[0], "left:-30%;height:36%;bottom:12%");
    E.A(o, [{left: "-30%"}, {left: "16%"}], {duration: 900});
    var s = E.add(sus(w, "u"), "left:46%;height:50%;bottom:12%");
    E.T(1000, function(){ s.src = sus(w, "i"); });
    var sn = E.add("🍩", "left:24%;bottom:36%;opacity:0");
    E.bub("Sorry! Have a donut.", "left:2%;top:22%", 900);
    E.T(1800, function(){ sn.style.opacity = 1; E.A(sn, [{left: "24%", bottom: "36%"}, {left: "50%", bottom: "50%"}], {duration: 700}); });
    E.T(2600, function(){ sn.remove(); });
    E.bub("Hmph! 😠", "left:50%;top:20%", 2800);
    E.A(s, [{left: "46%", transform: "translateY(0)"}, {left: "46%", transform: "translateY(0)", offset: .45}, {left: "120%", transform: "translateY(-4px)"}], {duration: 2000, delay: 3500, easing: "ease-in"});
    E.end(next, 5200);
  }

  /* ---------- 8. Rank ceremony ---------- */
  function rank(b, next){
    var E = stage({room: "office", title: "🎖️ PROMOTION!<small>" + H(b.t) + "</small>", btn: "Thank you! 🎉", say: chiefPic(46) + '<div><b>Chief Pennywhistle:</b> Step forward, Detective ' + nm() + '! The whole Crime Center is proud of you.</div>'});
    var coat = E.html('<svg viewBox="0 0 100 130" style="width:100%;height:auto"><path d="M30 30 L50 18 L70 30 L84 128 L16 128Z" fill="#6a5a46" stroke="#1a1208" stroke-width="4"/><path d="M50 18 L50 128" stroke="#1a1208" stroke-width="3"/><path d="M36 28 L50 46 L64 28" fill="#8a7860" stroke="#1a1208" stroke-width="3"/><circle cx="50" cy="8" r="12" fill="#e8c28a" stroke="#1a1208" stroke-width="3"/><path d="M36 6 Q50 -12 64 6Z" fill="#4a3a2a" stroke="#1a1208" stroke-width="3"/></svg>', "left:34%;width:32%;bottom:20%");
    var ch = E.add(window.GG_CHIEF_FULL || "🕵️", "right:2%;height:48%;bottom:14%");
    var bg = E.html('<div style="width:46px;height:46px;border-radius:50%;background:#ffd23a;border:4px solid #1a1208;font-size:24px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 14px #fff">' + b.e + '</div>', "left:46%;top:-12%");
    E.A(bg, [{top: "-12%", transform: "scale(1.8)"}, {top: "37%", transform: "scale(1)"}], {duration: 1200, delay: 900, easing: "ease-in"});
    var cs = cops(4);
    cs.forEach(function(src, i){ var o = E.add(src, "left:" + (4 + i * 22) + "%;height:26%;bottom:1%;z-index:4"); E.A(o, [{transform: "translateY(0)"}, {transform: "translateY(-10px)"}], {duration: 380, delay: 2200 + i * 90, iterations: 6, direction: "alternate"}); });
    E.T(2100, function(){ for (var i = 0; i < 22; i++){ var c = E.add(["🎉", "⭐", "✨", "🎊"][i % 4], "left:" + Math.round(Math.random() * 92) + "%;top:-8%;font-size:20px"); E.A(c, [{transform: "translateY(0) rotate(0)"}, {transform: "translateY(380px) rotate(360deg)"}], {duration: 1800 + Math.random() * 1400, delay: Math.random() * 600, easing: "linear"}); } });
    E.bub("Hooray! 👏", "left:6%;top:22%", 2300);
    E.end(next, 4200);
  }

  /* ---------- hook the existing Buddy's Nose sighting scene ---------- */
  var _s = window.ggSniff || window.ggSight2;
  function wrapSight(kind){
    var k = String(kind), run = function(){ _s(kind); };
    try {
      if (!S || S.over) return run();
      var t = S.sus[S.thiefIdx];
      if (k === "close") return chase(run);
      if (k === "stolen" && S.tour !== "rookie" && !S._stake && Math.random() < .6){ S._stake = 1; return stakeout(run); }
      return getaway(t, run);
    } catch (e) { return run(); }
  }
  if (_s){ window.ggSniff = wrapSight; try { ggSight2 = wrapSight; } catch (e) {} }

  window.ggCS = {freeze: freeze, win: win, mugshot: mugshot, cell: cell, chase: chase, getaway: getaway, stakeout: stakeout, apology: apology, rank: rank, wallHTML: wallHTML};
})();
