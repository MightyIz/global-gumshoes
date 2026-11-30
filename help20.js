/* help20.js v1.001: emoji toolbar icons (match the emoji Buddy and tips use), an (i) Help button with a label for every icon,
   "NEW" dots instead of most Buddy pop-ups, and a safety limit on spoken tips. */
(function(){
  "use strict";
  var $ = function(q, r){ return (r || document).querySelector(q); };
  var ICONS = {"Places to visit": "🔍", "World map": "🌍", "Passport": "🛂", "Crime computer": "🕵️", "Clue notepad": "📝", "Flag glossary": "🚩", "Trophy Room": "🏆"};
  /* ---- emoji icons on the toolbar ---- */
  var css = document.createElement("style");
  css.textContent =
    ".toolbar{gap:4px!important}.toolbar button{width:40px!important;height:40px!important}.toolbar button .gg-ei{font-size:21px;line-height:1;font-family:'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif}" +
    ".toolbar #tb-mus{font-size:21px}" +
    "@keyframes ggnp{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}" +
    ".gg-new:not(#gg-hint){position:relative}.gg-new::after{content:'NEW';position:absolute;top:-9px;right:-9px;background:#e53935;color:#fff;font:800 9px/1 system-ui,sans-serif;padding:3px 5px;border-radius:9px;border:2px solid #111;animation:ggnp 1s infinite;pointer-events:none;z-index:3}" +
    "#gg-hint.gg-new{box-shadow:0 0 0 4px #e53935,3px 3px 0 #111;animation:ggnp 1s infinite}" +
    "#gg-help{position:fixed;inset:0;z-index:99980;background:rgba(0,0,0,.72);overflow:auto;padding:12px}" +
    "#gg-help .hp{max-width:480px;margin:0 auto;background:#fffbe9;color:#111;border:4px solid #111;border-radius:18px;box-shadow:5px 5px 0 #111;padding:14px;font:700 15px/1.3 var(--bd,system-ui)}" +
    "#gg-help h2{margin:0 0 4px;font:800 24px var(--hd,var(--bd,system-ui))}#gg-help h3{margin:14px 0 4px;font-size:17px;color:#c23a3a}" +
    "#gg-help .hr{display:flex;gap:10px;align-items:center;margin:7px 0}#gg-help .hi{flex:0 0 46px;height:46px;border:3px solid #111;border-radius:50%;background:#7fd1ff;box-shadow:2px 2px 0 #111;display:flex;align-items:center;justify-content:center;font:22px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif}" +
    "#gg-help .hr b{display:block;font-size:16px}#gg-help .hr small{font-weight:600;font-size:14px;color:#3a2f1a}" +
    "#gg-help .btn{width:100%;margin-top:8px}";
  document.head.appendChild(css);
  function icons(){
    var tb = $(".toolbar"); if (!tb) return;
    [].forEach.call(tb.querySelectorAll("button[aria-label]"), function(b){
      var e = ICONS[b.getAttribute("aria-label")]; if (!e || b.getAttribute("data-ei") === e) return;
      b.innerHTML = '<span class="gg-ei" aria-hidden="true">' + e + '</span>'; b.setAttribute("data-ei", e);
    });
    if (!$("#tb-help")){
      var h = document.createElement("button"); h.id = "tb-help"; h.type = "button"; h.setAttribute("aria-label", "Help: what every button does"); h.title = "Help";
      h.innerHTML = '<span class="gg-ei" aria-hidden="true">ℹ️</span>'; h.onclick = openHelp; tb.appendChild(h);
    }
  }
  /* ---- NEW dots ---- */
  var DOT = {places: "#tb-loc", notes: "#tb-note", suspect: "#tb-sus", hint: "#gg-hint", notebook: "#tb-pass", badge: "#tb-pass", trophy: "#tb-help", print: "#tb-help"};
  function pend(){ try { return JSON.parse(localStorage.getItem("gg-dots") || "{}") || {}; } catch (e) { return {}; } }
  function savePend(p){ try { localStorage.setItem("gg-dots", JSON.stringify(p)); } catch (e) {} }
  function paint(){
    var p = pend(), sels = {};
    Object.keys(p).forEach(function(k){ if (DOT[k]) sels[DOT[k]] = 1; });
    [].forEach.call(document.querySelectorAll(".gg-new"), function(e){ var ok = false; Object.keys(sels).forEach(function(s){ if (e.matches(s)) ok = true; }); if (!ok) e.classList.remove("gg-new"); });
    Object.keys(sels).forEach(function(s){ var e = $(s); if (e && !e.classList.contains("gg-new")) e.classList.add("gg-new"); });
  }
  document.addEventListener("click", function(ev){
    var p = pend(), ch = false;
    Object.keys(p).forEach(function(k){ var e = ev.target && ev.target.closest ? ev.target.closest(DOT[k]) : null; if (e){ delete p[k]; ch = true; } });
    if (ch){ savePend(p); setTimeout(paint, 50); }
  }, true);
  /* ---- safety limit: dots for toolbar features, one spoken tip per 3 minutes ---- */
  var lastSpoken = 0, GAP = 180000;
  window.ggTipGate = function(id){
    if (DOT[id]){ var p = pend(); p[id] = 1; savePend(p); setTimeout(paint, 50); return "dot"; }
    if (window.__ggQuizHold) return "wait"; /* landing quiz goes first */
    var now = Date.now(); if (now - lastSpoken < GAP) return "wait";
    lastSpoken = now; return null;
  };
  /* ---- Help screen ---- */
  var ROWS = [
    ["🔍", "Places", "Choose where to search in this city. Every visit costs 2 hours."],
    ["🌍", "World map", "See every city, the thief's trail and compass clues."],
    ["🛂", "Passport", "Your stamps, Field Notebook and continent badges."],
    ["🕵️", "Crime computer", "Enter clues and it crosses off suspects. Ask for a warrant here."],
    ["📝", "Clue notes", "Every clue you have found, ready to read again."],
    ["🚩", "Flags", "Every country's flag, with its name."],
    ["🎵", "Radio", "Music and sound on or off."],
    ["ℹ️", "Help", "This screen!"]
  ];
  var ROWS2 = [
    ["🐶", "Buddy hint", "Stuck? Tap Buddy's round button for a hint."],
    ["🏆", "Trophy Room", "Open the 💾 Save menu, then tap Trophy Room. Stamps, badges, rank and printables live there."],
    ["🖨️", "Print worksheets", "On the case briefing, or Trophy Room then Print. Pick how many detectives, then print a lineup, notes, map and more."],
    ["⏱️", "Hours", "Time left to catch the thief. Visits cost 2 hours, flights 6 to 12."],
    ["⭐", "Case score", "Points for good detective work this case."]
  ];
  function row(r){ return '<div class="hr"><span class="hi">' + r[0] + '</span><span><b>' + r[1] + '</b><small>' + r[2] + '</small></span></div>'; }
  function openHelp(){
    var o = document.getElementById("gg-help"); if (o) o.remove();
    var p = pend(); delete p.trophy; delete p.print; savePend(p); paint();
    o = document.createElement("div"); o.id = "gg-help"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Help");
    o.innerHTML = '<div class="hp"><h2>ℹ️ What every button does</h2><div style="font-weight:600;font-size:14px">A red NEW dot shows a button you have not tried yet.</div><h3>Top buttons</h3>' + ROWS.map(row).join("") + '<h3>More</h3>' + ROWS2.map(row).join("") +
      '<button class="btn alt" type="button" id="hp-reset">🔁 Show the NEW dots and Buddy tips again</button><button class="btn" type="button" id="hp-x">Close</button></div>';
    document.body.appendChild(o);
    o.onclick = function(e){ if (e.target === o) o.remove(); };
    o.querySelector("#hp-x").onclick = function(){ o.remove(); };
    o.querySelector("#hp-reset").onclick = function(){
      try { var d = JSON.parse(localStorage.getItem("gg-learn") || "{}") || {}; d.seen = {}; localStorage.setItem("gg-learn", JSON.stringify(d)); } catch (e) {}
      try { var t = JSON.parse(localStorage.getItem("gg-tips") || "{}") || {}; t.seen = {}; t.off = false; localStorage.setItem("gg-tips", JSON.stringify(t)); } catch (e) {}
      var q = {}; Object.keys(DOT).forEach(function(k){ q[k] = 1; }); savePend(q); paint(); o.remove();
    };
  }
  window.ggHelp = openHelp;
  setInterval(function(){ try { icons(); paint(); } catch (e) {} }, 700);
  try { icons(); } catch (e) {}
})();
