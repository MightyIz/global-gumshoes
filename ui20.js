/* v1.171: text-size button moved next to the save button (lower left); text page arrows become bright round buttons */
(function(){
if (window.__ggUi20) return; window.__ggUi20 = 1;
const s = document.createElement("style");
s.textContent = `
#gg-txt{right:auto!important;left:max(64px,calc((100vw - 480px)/2 + 64px))!important;bottom:calc(env(safe-area-inset-bottom,0px) + 10px)!important;z-index:18!important}
.pg-nav button,.gg-fnav button{width:48px!important;height:48px!important;min-width:48px!important;padding:0!important;border-radius:50%!important;border:3px solid #111!important;background:radial-gradient(circle at 35% 30%,#ffe98a,#ffb300 70%)!important;color:#1b1a2e!important;font:900 22px/1 system-ui,sans-serif!important;display:inline-flex!important;align-items:center;justify-content:center;box-shadow:2px 3px 0 #111!important;cursor:pointer}
.pg-nav button:active:not(:disabled),.gg-fnav button:active:not(:disabled){transform:translate(1px,2px);box-shadow:1px 1px 0 #111!important}
.pg-nav button:disabled,.gg-fnav button:disabled{opacity:.35!important;box-shadow:none!important;background:#ddd!important}
.pg-nav,.gg-fnav{gap:14px!important}
`;
document.head.appendChild(s);

/* v1.172: "Case Score" (running point total for this case) replaces the "1 warrant" chip in the top bar */
const career = () => { try { return JSON.parse(localStorage.getItem("gg-career") || "null") || {}; } catch (e) { return {}; } };
function quizPts(){ if (!S || S._bonus0 == null) return 0; return Math.max(0, (career().bonus || 0) - S._bonus0); }
function caseScore(){
  if (!S) return 0;
  let n = Math.max(0, S.step || 0) * 10 + ((S.stamps && S.stamps.length) || 0) * 5;
  if (S.over && S.over.won){ n += 100; if (S.warrantFor != null) n += 25; n += Math.max(0, S.hours || 0) * 2; }
  return n + quizPts();
}
const STAR = '<svg width="22" height="22" viewBox="0 0 24 24" fill="#f5b800" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>';
const st2 = document.createElement("style");
st2.textContent = ".stats .cscore b{font-weight:inherit}.stats .cscore.pop{animation:ggScorePop .7s ease-out}@keyframes ggScorePop{0%{transform:scale(1)}30%{transform:scale(1.35);color:#e63b2e}100%{transform:scale(1)}}";
document.head.appendChild(st2);
let lastScore = null;
if (typeof statsBar === "function"){
  const _sb = statsBar;
  statsBar = function(){
    const h = _sb.apply(this, arguments);
    try {
      if (S && S._bonus0 == null) S._bonus0 = career().bonus || 0;
      const sc = caseScore(), up = lastScore !== null && sc > lastScore; lastScore = sc;
      const i = h.indexOf("</span><span>"); if (i < 0) return h;
      if (S && S.begun && window.__ggBuddyOnce) window.__ggBuddyOnce("score", "Look up top, partner! That's your Case Score. You earn points for finding the right cities, visiting new countries, and answering quizzes. Solve the case for a big bonus!", "excited");
      return h.slice(0, i) + `</span><span class="cscore${up ? " pop" : ""}" aria-label="Case score ${sc}">${STAR} Case Score <b>${sc}</b></span></div>`;
    } catch (e) { return h; }
  };
}
/* end-of-case card: include the quiz points in "Case points" */
new MutationObserver(() => {
  try {
    const c = document.getElementById("gp-card"); if (!c || c.dataset.q || !S || !S.over) return; c.dataset.q = 1;
    const q = quizPts(); if (q <= 0) return;
    const b = c.querySelector("b"), m = b && b.textContent.match(/(\d+)/); if (!m) return;
    b.textContent = "⭐ Case points: " + (+m[1] + q);
    const row = document.createElement("div"); row.style.cssText = "display:flex;justify-content:space-between;gap:8px"; row.innerHTML = "<span>Quiz bonus</span><b>+" + q + "</b>";
    b.insertAdjacentElement("afterend", row);
  } catch (e) {}
}).observe(document.body, {childList: true, subtree: true});

/* v1.173: lifetime score in the Save menu + "case trail" on the world map */
function lifetime(){ const c = career(); return (c.points || 0) + (c.bonus || 0); }
function trailOf(){
  if (!S || !S.route) return [];
  if (!S._trail) { const a = S.route.slice(0, (S.step || 0) + 1); if (a.indexOf(S.city) < 0) a.push(S.city); S._trail = a; }
  return S._trail;
}
if (typeof doFly === "function"){
  const _df2 = doFly;
  doFly = function(){
    const r = _df2.apply(this, arguments);
    try {
      const t = trailOf(); if (S && S.city != null && t[t.length - 1] !== S.city) t.push(S.city);
      if (t.length >= 2 && window.__ggBuddyOnce) window.__ggBuddyOnce("trail", "Tip, partner! Open the 🌍 map and tap the 📍 button. It shows your trail: numbers 1, 2, 3 mark every city we have been to, in order.", "happy");
      if (typeof drawTrail === "function") drawTrail();
    } catch (e) {}
    return r;
  };
}
/* Save menu: lifetime total */
new MutationObserver(() => {
  try {
    const box = document.getElementById("gg-box"); if (!box || box.querySelector(".gg-life")) return;
    const first = box.querySelector(".gg-i"); if (!first || !/Cases solved/.test(first.textContent)) return;
    const d = document.createElement("div"); d.className = "gg-i gg-life"; d.style.cssText = "font-size:17px;font-weight:700;color:#ffe08a;margin:6px 0";
    const now = S && !S.over ? caseScore() : 0;
    d.innerHTML = "⭐ Lifetime score: " + lifetime() + " points" + (now ? " <span style='font-weight:400;font-size:14px'>(+" + now + " this case so far)</span>" : "");
    first.insertAdjacentElement("beforebegin", d);
  } catch (e) {}
}).observe(document.body, {childList: true, subtree: true});
/* World map: 📍 trail button */
let trailOn = false;
const NS3 = "http://www.w3.org/2000/svg";
function drawTrail(){
  const svg = document.getElementById("gm-svg"); if (!svg) return;
  let g = svg.querySelector("#gm-trail"); if (g) g.remove();
  if (!trailOn) return;
  const t = trailOf(); if (!t.length) return;
  const vb = (svg.getAttribute("viewBox") || "0 0 2000 1040").split(/\s+/).map(Number), r = svg.getBoundingClientRect();
  const sp = Math.max(vb[2] / (r.width || 1), vb[3] / (r.height || 1));
  g = document.createElementNS(NS3, "g"); g.id = "gm-trail"; g.setAttribute("pointer-events", "none");
  const pts = t.map(i => AIRPORT[CITIES[i].name]).filter(Boolean);
  if (pts.length > 1) {
    const pl = document.createElementNS(NS3, "polyline");
    pl.setAttribute("points", pts.map(p => p.x + "," + p.y).join(" ")); pl.setAttribute("fill", "none"); pl.setAttribute("stroke", "#e63b2e");
    pl.setAttribute("stroke-width", (3 * sp).toFixed(3)); pl.setAttribute("stroke-dasharray", (8 * sp) + " " + (6 * sp)); pl.setAttribute("stroke-linejoin", "round"); g.appendChild(pl);
  }
  t.forEach((ci, k) => {
    const p = AIRPORT[CITIES[ci].name]; if (!p) return;
    const c = document.createElementNS(NS3, "circle");
    c.setAttribute("cx", p.x); c.setAttribute("cy", p.y); c.setAttribute("r", (11 * sp).toFixed(3));
    c.setAttribute("fill", k === t.length - 1 ? "#ffb300" : "#e63b2e"); c.setAttribute("stroke", "#fff"); c.setAttribute("stroke-width", (2.5 * sp).toFixed(3)); g.appendChild(c);
    const n = document.createElementNS(NS3, "text");
    n.setAttribute("x", p.x); n.setAttribute("y", p.y + 4.5 * sp); n.setAttribute("text-anchor", "middle");
    n.setAttribute("font-size", (13 * sp).toFixed(3)); n.setAttribute("font-weight", "800"); n.setAttribute("font-family", "system-ui,sans-serif");
    n.setAttribute("fill", k === t.length - 1 ? "#111" : "#fff"); n.textContent = k + 1; g.appendChild(n);
    const l = document.createElementNS(NS3, "text");
    const up = k % 2 === 1;
    l.setAttribute("x", p.x + 15 * sp); l.setAttribute("y", p.y + (up ? -10 : 17) * sp);
    l.setAttribute("font-size", (13 * sp).toFixed(3)); l.setAttribute("font-weight", "800"); l.setAttribute("font-family", "system-ui,sans-serif");
    l.setAttribute("fill", "#111"); l.setAttribute("stroke", "#fff"); l.setAttribute("stroke-width", (3.5 * sp).toFixed(3)); l.setAttribute("paint-order", "stroke");
    l.textContent = CITIES[ci].name; g.appendChild(l);
  });
  svg.appendChild(g);
}
function ensureTrailBtn(){
  const z = document.querySelector("#gm .zoom"); if (!z) return;
  let b = document.getElementById("gm-trailbtn");
  if (!b) {
    b = document.createElement("button"); b.className = "gm-btn"; b.id = "gm-trailbtn"; b.type = "button"; b.textContent = "📍";
    b.setAttribute("aria-label", "Show my case trail with numbers"); b.setAttribute("title", "My case trail");
    b.addEventListener("click", () => { trailOn = !trailOn; b.style.outline = trailOn ? "4px solid #e63b2e" : ""; drawTrail(); });
    const lens = document.getElementById("gm-lensbtn"); z.insertBefore(b, lens || z.lastChild);
  }
  const h = document.querySelector("#gm .hint");
  if (h && !h.dataset.tr) { h.dataset.tr = 1; h.textContent += " Tap 📍 to show your case trail: numbers show the order of the cities you have visited."; }
}
if (typeof openMap === "function"){
  const _om = openMap;
  openMap = function(){ const r = _om.apply(this, arguments); try { ensureTrailBtn(); trailOf(); drawTrail(); const svg = document.getElementById("gm-svg"); if (svg && !svg._trObs) { svg._trObs = 1; new MutationObserver(() => drawTrail()).observe(svg, {attributes: true, attributeFilter: ["viewBox"]}); } } catch (e) {} return r; };
}

/* v1.176: Buddy gets his own screen between the case file page and the Crime Computer */
const stB = document.createElement("style");
stB.textContent = "#gg-brief{position:fixed;inset:0;z-index:9400;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 40%,rgba(40,34,90,.93),rgba(8,6,24,.97));backdrop-filter:blur(3px);padding:16px;animation:bdFade .35s both}" +
  "#gg-brief .bd-card{flex-direction:column;align-items:center;gap:0;width:min(94vw,460px);margin:0}" +
  "#gg-brief .bd-pic{width:min(46vw,190px);margin:0;filter:drop-shadow(0 0 14px rgba(255,236,170,.55))}#gg-brief .bd-emo{width:auto}" +
  "#gg-brief .bd-bal{width:100%;margin:22px 0 0;font-size:20px}" +
  "#gg-brief .bd-bal::before{left:50%;bottom:auto;top:-17px;margin-left:-10px;border-width:0 10px 17px 10px;border-color:transparent transparent var(--k) transparent}" +
  "#gg-brief .bd-bal::after{left:50%;bottom:auto;top:-11px;margin-left:-7px;border-width:0 7px 12px 7px;border-color:transparent transparent #fff transparent}" +
  "body:has(#gg-brief) #gg-bt{display:none!important}#gg-brief .bd-go{width:100%;margin-top:6px;font-size:19px;padding:10px 14px}";
document.head.appendChild(stB);
function briefing(done){
  const o = document.createElement("div"); o.id = "gg-brief"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Buddy the labradoodle briefs you on the crime");
  const art = window.BUDDY && (BUDDY.excited || BUDDY.thinking || BUDDY.happy);
  const pic = art ? '<img class="bd-pic" src="' + art + '" alt="Sherlock Buddy Bones, the labradoodle detective">' : '<div class="bd-emo" style="font-size:90px" aria-hidden="true">🐶</div>';
  const intro = (S.log && S.log[0]) || "";
  let met = true; try { met = localStorage.getItem("gg-buddy-met") === "1"; localStorage.setItem("gg-buddy-met", "1"); } catch (e) {}
  try { S._bc = S._bc || {}; S._bc[S.step + ":" + S.city] = 1; } catch (e) {} /* no second Buddy popup (intro + fun fact) when the case starts */
  const text = (met ? "" : "Woof! I'm Sherlock \u201CBuddy\u201D Bones, your detective partner. ") + "Sniff, sniff... we have a crime, partner! " + intro.replace(/\s*Chase the thief and make the arrest before time runs out\./, "") + " Let's open the Crime Computer and get the case file started.";
  o.innerHTML = '<div class="bd-card">' + pic + '<div class="bd-bal"><b class="bd-name">Buddy says:</b><div class="bd-txt"></div><div class="bd-row"><button type="button" class="bd-go">🖥️ Open the Crime Computer</button></div></div></div>';
  document.body.appendChild(o);
  const txt = o.querySelector(".bd-txt"); txt.textContent = text;
  let typing = false, fin = false;
  const finish = () => { if (fin) return; fin = true; try { if (window.ggTalkStop) ggTalkStop(); } catch (e) {} o.remove(); done(); };
  o.querySelector(".bd-go").addEventListener("click", finish);
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && window.ggTalk2) {
    txt.style.visibility = "hidden";
    setTimeout(() => { if (!document.body.contains(txt)) return; txt.style.visibility = "visible"; typing = true; try { ggTalk2(txt, "buddy", () => { typing = false; }); } catch (e) { typing = false; } }, 300);
    o.addEventListener("pointerdown", e => { if (typing && !(e.target.closest && e.target.closest(".bd-go"))) { try { document.dispatchEvent(new KeyboardEvent("keydown", {key: "Shift"})); } catch (x) {} } });
  }
}
if (typeof go === "function"){
  const _go3 = go;
  go = function(screen){
    if (screen === "main" && S && S.screen === "cutscene" && !S._briefed && !window.GG_NOBRIEF && !document.getElementById("gg-brief")) {
      S._briefed = 1; briefing(() => _go3("main")); return;
    }
    return _go3.apply(this, arguments);
  };
}

/* v1.178: when Buddy talks, the bouncing hand points at what he is talking about (and is hidden if there is nothing to point at) */
const POINT = [
  [/back of the postcard|where this country is on the map/i, ".pc-globe"],
  [/magnifying glass shows up|Detective trick/i, ".pc-front"],
  [/Someone saw something/i, ".pl-face"],
  [/This is the Crime Computer/i, ".sus-th"],
  [/Case Score/i, ".stats .cscore"],
  [/my .{0,3} button|you ever get stuck|sniff out a hint/i, "#gg-hint"],
  [/Crime Computer|Suspects|warrant/i, "#tb-sus"],
  [/notes button|notepad|clue notes/i, "#tb-note"],
  [/Field Notebook|passport/i, "#tb-pass"],
  [/🌍 map|world map|📍/i, '[onclick*="openMap"]'],
  [/flag/i, '[onclick*="openFlags"]'],
  [/Places|visit the places|search in this city/i, "#tb-loc"]
];
function buddyTarget(text){
  for (const [re, sel] of POINT) { if (re.test(text || "")) { const e = document.querySelector(sel); if (e && !e.hidden && e.getBoundingClientRect().width > 0) return e; } }
  return null;
}
let buddyText = "";
if (typeof window.ggBuddy === "function") {
  const _gb = window.ggBuddy;
  window.ggBuddy = function(text){ buddyText = text || ""; return _gb.apply(this, arguments); };
}
if (typeof handTarget === "function") {
  const _ht = handTarget;
  handTarget = function(){
    if (document.getElementById("gg-bd") || document.getElementById("gg-brief")) return document.getElementById("gg-brief") ? null : buddyTarget(buddyText);
    return _ht.apply(this, arguments);
  };
}
const stH = document.createElement("style");
stH.textContent = "body:has(#gg-bd) #hand{z-index:9600!important}";
document.head.appendChild(stH);
})();

/* v1.182: in-game confirm (browser confirm() is blocked inside the phone app, so "Request warrant" did nothing) */
(function(){
  var st=document.createElement("style");
  st.textContent="#gg-ask{position:fixed;inset:0;z-index:9700;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.55);padding:16px}"
  +"#gg-ask .ak{background:#fff;color:#1b1a2e;border:3px solid #1b1a2e;border-radius:18px;box-shadow:4px 4px 0 #1b1a2e;padding:16px;max-width:420px;width:100%;font:600 18px/1.35 var(--bd,sans-serif)}"
  +"#gg-ask .ak-r{display:flex;flex-direction:column;gap:10px;margin-top:14px}#gg-ask .ak-r button{border:3px solid #1b1a2e;border-radius:12px;padding:12px;font:800 18px var(--bd,sans-serif);cursor:pointer;box-shadow:2px 2px 0 #1b1a2e}"
  +"#gg-ask .ak-y{background:var(--sun,#f7d94c);color:#1b1a2e}#gg-ask .ak-n{background:#fff;color:#1b1a2e}"
  +".sus{flex-wrap:wrap}.sus .who{flex:1 1 100%;min-width:0}.sus .actions{flex:1 1 100%;flex-direction:row}.sus .actions .btn.small{width:100%}";
  document.head.appendChild(st);
  window.ggAsk=function(msg,yes,yl,nl){
    var o=document.getElementById("gg-ask"); if(o) o.remove();
    o=document.createElement("div"); o.id="gg-ask"; o.setAttribute("role","dialog");
    o.innerHTML='<div class="ak"><div class="ak-m"></div><div class="ak-r"><button type="button" class="ak-y"></button><button type="button" class="ak-n"></button></div></div>';
    o.querySelector(".ak-m").textContent=msg; o.querySelector(".ak-y").textContent=yl||"Yes"; o.querySelector(".ak-n").textContent=nl||"Not yet";
    o.querySelector(".ak-y").onclick=function(){ o.remove(); try{ yes(); }catch(e){} };
    o.querySelector(".ak-n").onclick=function(){ o.remove(); };
    document.body.appendChild(o);
  };
  window.ccWarrant=function(i){
    if(!S||S.over||S.warrantFor!=null) return;
    if(window.ccCanWarrant&&!window.ccCanWarrant()){ try{ if(window.ggBuddy) ggBuddy(window.ccGateText?window.ccGateText():"We need more clues first, partner!","thinking"); }catch(e){} return; }
    var nm=S.sus[i].name;
    ggAsk("Request a warrant for "+nm+"? You get ONE warrant per try. Show it when you find the thief in the last city. If it's the wrong suspect, the thief gets away!",function(){
      S.warrantFor=i; render();
      if(window.ggChiefCall) ggChiefCall("Your warrant for "+nm+" is approved! Now find the thief in the final city. Remember: show it when you find them, and choose the right hideout!");
    },"Yes, request it","Not yet");
  };
})();
/* v1.183: solid header band behind the top icons + city name so scrolled content never shows through */
(function(){ var s=document.createElement("style");
 s.textContent="body.incase::before{content:'';position:fixed;left:0;right:0;top:0;height:calc(env(safe-area-inset-top,0px) + 114px);z-index:18;background:#2f221c;border-bottom:3px solid #111;box-shadow:0 4px 10px rgba(0,0,0,.45);pointer-events:none}";
 document.head.appendChild(s); })();
