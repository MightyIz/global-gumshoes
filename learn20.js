/* v1.169: learning extras - compass clues, say-hello clues, landing quizzes (continent / flag / hello / farthest), continent explorer badges, Field Notebook */
(function(){
if (window.__ggLearn) return; window.__ggLearn = 1;
const $ = s => document.querySelector(s);
const E = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const hs = s => { s = String(s); let h = 2166136261; for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const LS = "gg-learn";
const st = document.createElement("style"); st.textContent = "#gg-tq .tqo,#gg-nb .lrn-tab{color:#111}"; document.head.appendChild(st);
const gst = document.createElement("style"); gst.textContent = [
"#gg-tq.gs{align-items:center!important;justify-content:center;padding:18px 14px!important;overflow:auto;background:radial-gradient(ellipse at 50% -10%,#8a4dff 0%,#3b0f9a 40%,#12023a 100%)!important}",
"#gg-tq.gs::before{content:'';position:fixed;inset:-50%;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,.12) 0 6deg,transparent 6deg 18deg);animation:gsspin 60s linear infinite;pointer-events:none}",
"#gg-tq.gs::after{content:'';position:fixed;inset:8px;border:8px dotted #ffd23f;border-radius:22px;pointer-events:none;animation:gsblink 1s steps(2) infinite}",
"@keyframes gsspin{to{transform:rotate(360deg)}}@keyframes gsblink{50%{border-color:#ff5ea8}}",
"#gg-tq.gs .gs-t{position:relative;text-align:center;font:900 32px/1 Anton,Impact,system-ui,sans-serif;letter-spacing:2px;color:#ffe45e;text-shadow:0 3px 0 #b3002d,0 0 18px rgba(255,228,94,.8);margin:0 0 12px}",
"#gg-tq.gs .gs-t small{display:block;font:800 13px system-ui,sans-serif;letter-spacing:1px;color:#fff;text-shadow:none;margin-top:6px}",
"#gg-tq.gs .gs-wrap{position:relative;width:100%;max-width:430px;margin:auto}",
"#gg-tq.gs .bd-card{position:relative;width:100%;max-width:none}",
"#gg-tq.gs .tqo{font-size:19px;padding:14px 12px;border-radius:14px;margin:6px 0;width:100%;background:linear-gradient(#fff,#ffe9a8)!important;border:3px solid #111!important;box-shadow:0 4px 0 #111!important}",
"#gg-tq.gs .bd-name{display:none}#gg-tq.gs .bd-card{flex-direction:column;align-items:center}#gg-tq.gs .bd-pic{width:110px;margin:0 0 -6px}",
"#gg-tq.gs .tqo.ok{background:#7dff9a!important}#gg-tq.gs .tqo.no{background:#ff8a8a!important}"
].join(""); document.head.appendChild(gst);
const load = () => { try { return JSON.parse(localStorage.getItem(LS) || "null") || {}; } catch (e) { return {}; } };
const store = o => { try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) {} };

/* ---------- greetings: Language|word|pronunciation|meaning (meaning blank = hello) ---------- */
const HELLO = {};
`Dari|Salaam|sah-LAAM|
Albanian|Përshëndetje|pur-shun-DET-yeh|
Arabic|Marhaba|MAR-hah-bah|
Catalan|Hola|OH-lah|
Portuguese|Olá|oh-LAH|
Spanish|Hola|OH-lah|
Armenian|Barev|bah-REV|
German|Guten Tag|GOO-ten tahk|good day
Azerbaijani|Salam|sah-LAHM|
Bengali|Nomoshkar|NOH-mosh-kar|
Belarusian|Dobry dzień|DOH-bree jen|good day
Dutch|Hallo|HAH-loh|
Dzongkha|Kuzuzangpo la|koo-zoo-ZONG-po lah|
Bosnian|Zdravo|ZDRAH-voh|
Setswana|Dumela|doo-MEH-lah|
Malay|Apa khabar|AH-pah KAH-bar|how are you
Bulgarian|Zdravei|ZDRAH-vay|
Khmer|Sua s'dei|soo-ah s'DAY|
French|Bonjour|bohn-ZHOOR|
Mandarin|Ni hao|nee HOW|
Croatian|Bok|BOHK|
Greek|Yassou|YAH-soo|
Czech|Ahoj|AH-hoy|
Danish|Hej|HY|
Estonian|Tere|TEH-reh|
Amharic|Selam|seh-LAHM|
Fijian|Bula|MBOO-lah|
Finnish|Hei|HAY|
Georgian|Gamarjoba|gah-mar-JOH-bah|
Twi|Akwaaba|ah-KWAH-bah|welcome
Haitian Creole|Bonjou|bohn-ZHOO|
Hungarian|Szia|SEE-ah|
Icelandic|Góðan daginn|GOH-thahn DY-in|good day
Hindi|Namaste|nuh-muh-STAY|
Indonesian|Halo|HAH-loh|
Persian|Salaam|sah-LAAM|
Irish|Dia duit|DEE-ah gwit|
Hebrew|Shalom|shah-LOHM|
Italian|Ciao|CHOW|
Jamaican Patois|Wah gwaan|wah GWAHN|what's going on
Japanese|Konnichiwa|kone-nee-chee-WAH|
Kazakh|Salem|sah-LEM|
Swahili|Jambo|JAHM-boh|
Kyrgyz|Salam|sah-LAHM|
Lao|Sabaidee|sah-BY-dee|
Latvian|Sveiki|SVAY-kee|
Sesotho|Dumela|doo-MEH-lah|
Lithuanian|Labas|LAH-bahs|
Luxembourgish|Moien|MOY-en|
Malagasy|Salama|sah-LAH-mah|
Chichewa|Moni|MOH-nee|
Dhivehi|Assalaam alaikum|ah-sah-LAAM ah-LAY-koom|peace be with you
Bambara|I ni ce|ee nee CHEH|
Maltese|Bonġu|bon-JOO|good day
Romanian|Salut|sah-LOOT|
Mongolian|Sain baina uu|SAIN BAIN oo|
Montenegrin|Zdravo|ZDRAH-voh|
Burmese|Mingalaba|min-gah-lah-BAH|
Afrikaans|Goeie dag|KHOO-yuh dakh|good day
Nepali|Namaste|nuh-muh-STAY|
Maori|Kia ora|kee-ah OR-ah|
Hausa|Sannu|SAHN-noo|
Korean|Annyeong haseyo|ahn-nyong hah-SEH-yo|
Macedonian|Zdravo|ZDRAH-voh|
Norwegian|Hei|HAY|
Urdu|Assalam alaikum|ah-sah-LAAM ah-LAY-koom|peace be with you
Tok Pisin|Gude|GOO-deh|good day
Filipino|Kumusta|koo-moos-TAH|
Polish|Cześć|CHESHCH|
Russian|Privet|pree-VYET|
Kinyarwanda|Muraho|moo-RAH-hoh|
Samoan|Talofa|tah-LOH-fah|
Wolof|Nanga def|NAN-gah def|how are you
Serbian|Zdravo|ZDRAH-voh|
Slovak|Ahoj|AH-hoy|
Slovene|Živjo|ZHEEV-yoh|
Somali|Iska warran|EES-kah WAH-run|how are you
Zulu|Sawubona|sah-woo-BOH-nah|
Sinhala|Ayubowan|eye-yoo-BOH-wahn|
Swedish|Hej|HAY|
Tajik|Salom|sah-LOM|
Thai|Sawasdee|sah-wah-DEE|
Tongan|Mālō e lelei|MAH-loh eh LEH-lay|
Turkish|Merhaba|mehr-hah-BAH|
Turkmen|Salam|sah-LAHM|
Luganda|Oli otya|OH-lee OH-chah|how are you
Ukrainian|Pryvit|pri-VEET|
Uzbek|Salom|sah-LOM|
Vietnamese|Xin chào|sin CHOW|
Bemba|Muli shani|moo-lee SHAH-nee|how are you
Shona|Mhoro|MOH-roh|`.split("\n").forEach(l => { const p = l.split("|"); HELLO[p[0]] = {word: p[1], pron: p[2], mean: p[3] || "hello"}; });
function helloFor(country){
  const info = window.__ggInfo && window.__ggInfo(country); if (!info || !info.lang) return null;
  const h = HELLO[info.lang]; return h ? Object.assign({lang: info.lang}, h) : null;
}
const helloLine = h => `“${h.word}” (${h.pron})${h.mean === "hello" ? "" : " = " + h.mean}`;

/* ---------- map helpers ---------- */
const pos = i => (typeof CITIES !== "undefined" && CITIES[i] && typeof AIRPORT !== "undefined") ? AIRPORT[CITIES[i].name] : null;
const DIRS = [["north","⬆️"],["north-east","↗️"],["east","➡️"],["south-east","↘️"],["south","⬇️"],["south-west","↙️"],["west","⬅️"],["north-west","↖️"]];
function dirOf(a, b){
  const dx = b.x - a.x, dy = b.y - a.y, deg = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
  return {d: DIRS[Math.round(deg / 45) % 8], dist: Math.hypot(dx, dy)};
}
const COMPASS = [
  (d, far) => `They said they were flying ${d[1]} ${d[0]} from here. ${far}`,
  (d, far) => `The ticket agent pointed ${d[1]} ${d[0]} and said “that way!” ${far}`,
  (d, far) => `Their plane ticket was headed ${d[1]} ${d[0]} on the map. ${far}`
];
const farWords = dist => dist > 900 ? "It looked like a really long flight." : dist > 450 ? "It looked like a medium flight." : "It looked like a short hop.";
const HELLO_CL = [
  h => `They said hello to me in a language I didn't know: ${helloLine(h)}`,
  h => `They kept practicing a greeting: ${helloLine(h)}`,
  h => `They waved and said ${helloLine(h)}`
];
function addClues(){
  if (typeof S === "undefined" || !S || !S.clues || !S.route) return;
  for (const key of Object.keys(S.clues)){
    const r = S.clues[key]; if (!r || r._lrn || !r.lines) continue;
    r._lrn = 1;
    if (!r.lines.some(l => l.kind === "dest")) continue;
    const parts = key.split("-"), st = +parts[0], from = +parts[1], to = S.route[st + 1];
    if (typeof to !== "number" || !CITIES[to]) continue;
    const h = hs("lrn|" + key + "|" + (S.thiefIdx || 0));
    const a = pos(from), b = pos(to);
    if (a && b && from !== to && h % 100 < 34){
      const o = dirOf(a, b); r.lines.push({kind: "dest", lrn: "compass", hint: `The compass clue says ${o.d[1]} ${o.d[0]}. Open the 🌍 map, find ${CITIES[from].name}, and look ${o.d[0]} from there. Which city is that way?`, text: COMPASS[(h >>> 9) % COMPASS.length](o.d, farWords(o.dist))});
      buddyOnce("compass", "Woof! That clue has a compass direction! Open the 🌍 map, find the city you are in, then look that way. The thief's next stop is over there!", "excited");
    }
    const hello = helloFor(CITIES[to].country);
    if (hello && (h >>> 7) % 100 < 26){
      r.lines.push({kind: "dest", lrn: "hello", hint: `That greeting is ${hello.lang}. Say it out loud! Which countries speak ${hello.lang}? Check the 🌍 map and your clues.`, text: HELLO_CL[(h >>> 14) % HELLO_CL.length](hello)});
      buddyOnce("hello", "Sniff sniff... a greeting in another language! Try saying it out loud with the sounds in the brackets. The thief's next stop speaks that language. Which countries do?", "thinking");
    }
  }
}

/* ---------- visited countries, continent badges ---------- */
const CONTS = ["Africa","Asia","Europe","North America","South America","Oceania"];
const CEMO = {"Africa":"🌍","Europe":"🌍","Asia":"🌏","Oceania":"🌏","North America":"🌎","South America":"🌎"};
const TIERS = [[3,"Explorer","🧭"],[6,"Expert","⭐"],[12,"Master","🏆"]];
const contCounts = v => { const o = {}; CONTS.forEach(c => o[c] = 0); Object.keys(v || {}).forEach(k => { const c = continentOf(k); if (c && o[c] != null) o[c]++; }); return o; };
const tierOf = n => { let t = -1; TIERS.forEach((x, i) => { if (n >= x[0]) t = i; }); return t; };
function toast(msg){
  const old = $("#gg-lt"); if (old) old.remove();
  const d = document.createElement("div"); d.id = "gg-lt";
  d.style.cssText = "position:fixed;left:12px;right:12px;bottom:70px;z-index:99990;background:#fffbe9;color:#111;border:4px solid #111;border-radius:14px;box-shadow:4px 4px 0 #111;padding:10px 12px;font:800 16px/1.3 var(--bd,sans-serif);text-align:center";
  d.innerHTML = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 5200);
}
/* ---------- Buddy first-time explanations (once ever per tip, skipped when Buddy tips are off) ---------- */
const seenTip = id => !!((load().seen || {})[id]);
const markTip = id => { const d = load(); d.seen = d.seen || {}; d.seen[id] = 1; store(d); };
const tipsOff = () => { try { if ((JSON.parse(localStorage.getItem("gg-tips") || "{}") || {}).off) return true; } catch (e) {} return !!(S && S._bOff); };
const tipQ = []; let tipT = null;
function buddyOnce(id, text, mood, screens){
  if (seenTip(id) || tipsOff() || tipQ.some(t => t.id === id)) return;
  tipQ.push({id, text, mood: mood || "happy", screens: screens || ["city", "place", "notes"], tries: 0, calm: 0});
  if (!tipT) tipT = setInterval(runTips, 700);
}
function runTips(){
  const t = tipQ[0];
  if (!t || !S || S.over){ if (!t || (S && S.over)){ tipQ.length = 0; clearInterval(tipT); tipT = null; } return; }
  if (seenTip(t.id) || tipsOff()){ tipQ.shift(); return; }
  if (++t.tries > 300){ tipQ.shift(); return; }
  if (!t.screens.includes(S.screen) || $(OVERLAYS)){ t.calm = 0; return; }
  if (++t.calm < 2) return;
  const g = window.ggTipGate ? window.ggTipGate(t.id, t.text) : null;
  if (g === "wait"){ t.tries--; t.calm = 0; return; }
  if (g === "dot"){ tipQ.shift(); markTip(t.id); return; }
  tipQ.shift(); markTip(t.id);
  if (window.ggBuddy) window.ggBuddy(t.text, t.mood, {mute: true});
}
let lastCity = null;
function recordVisit(){
  if (!S || S.screen !== "city" || S.city == null || !CITIES[S.city]) return;
  const country = CITIES[S.city].country, k = S.city + "|" + (S.step || 0);
  if (lastCity === k) return; lastCity = k;
  const d = load(); d.visited = d.visited || {};
  if (d.visited[country]) return;
  const before = contCounts(d.visited); d.visited[country] = 1; store(d);
  if (Object.keys(d.visited).length >= 2) buddyOnce("notebook", "Guess what, partner? Every country you visit gets saved in your 📒 Field Notebook! Open your 🛂 passport and tap Notebook to see flags, money, languages and hello words.", "happy");
  const c = continentOf(country); if (!c) return;
  const after = contCounts(d.visited), t0 = tierOf(before[c]), t1 = tierOf(after[c]);
  if (t1 > t0 && !seenTip("badge") && !tipsOff()){ buddyOnce("badge", `You earned your first continent badge: ${c} ${TIERS[t1][1]} ${TIERS[t1][2]}! Open 🏅 Badges and rewards to see them all. Visit more countries to level up!`, "excited"); }
  else if (t1 > t0) setTimeout(() => toast(`${CEMO[c]} New badge: <b>${E(c)} ${TIERS[t1][1]}</b> ${TIERS[t1][2]}<br><small>${after[c]} countries in ${E(c)}!</small>`), 2500);
}

/* ---------- landing quizzes ---------- */
const OVERLAYS = "#gg-pass,#gg-sight,#gg-fly,#gg-arrest,#gg-call,#gg-walk,#gg-bd,#gg-title,#gg-brief,#gg-tq,#gg-wz,#gg-nb,#gp-ov,#gg-lens,#gm.open";
const BLOCK_CONT = ["Turkey","Türkiye","Turkiye","Russia","Egypt","Kazakhstan","Azerbaijan","Georgia","Armenia","Cyprus","Indonesia","Panama"];
const bimg = m => (window.BUDDY && (BUDDY[m] || BUDDY.happy)) || "";
const pickN = (arr, n, seed) => { const a = arr.slice(), out = []; let s = seed; while (a.length && out.length < n){ s = hs(s + "x"); out.push(a.splice(s % a.length, 1)[0]); } return out; };
function earnPoints(n){ try { const c = JSON.parse(localStorage.getItem("gg-career") || "null") || {}; c.bonus = (c.bonus || 0) + n; localStorage.setItem("gg-career", JSON.stringify(c)); } catch (e) {} }
function makeQuiz(force){
  const c = CITIES[S.city], h = hs("lqk|" + S.step + "|" + S.city + "|" + (S.thiefIdx || 0));
  const kinds = [];
  const cont = continentOf(c.country);
  if (cont && !BLOCK_CONT.includes(c.country)) kinds.push("cont");
  if (c.flag) kinds.push("flag");
  if (helloFor(c.country)) kinds.push("hello");
  if (pos(S.city)) kinds.push("far");
  if (!kinds.length) return null;
  const kind = (force && kinds.includes(force)) ? force : kinds[h % kinds.length];
  const others = Array.from(new Set(CITIES.map(x => x.country))).filter(x => x !== c.country);
  if (kind === "cont"){
    const wrong = pickN(CONTS.filter(x => x !== cont), 2, h);
    return {kind, q: `🌍 Which continent is ${c.country} in?`, right: cont, list: pickN(wrong.concat([cont]), 3, h + 5), learn: `${c.country} is in ${cont}.`};
  }
  if (kind === "flag"){
    const fl = pickN(others.filter(x => CITIES.find(y => y.country === x && y.flag)), 2, h), flagOf = x => CITIES.find(y => y.country === x).flag;
    const right = c.flag, list = pickN(fl.map(flagOf).concat([right]), 3, h + 5);
    return {kind, big: 1, q: `🚩 Which flag belongs to ${c.country}${c.countryPron ? " (" + c.countryPron + ")" : ""}?`, right, list, learn: `This is the flag of ${c.country}.`};
  }
  if (kind === "hello"){
    const hl = helloFor(c.country), pool = Array.from(new Set(Object.values(HELLO).map(x => x.word))).filter(w => w !== hl.word);
    return {kind, np: 1, q: `👋 How do people say hello in ${c.country}? (They speak ${hl.lang}.)`, right: hl.word, list: pickN(pool, 2, h).concat([hl.word]).sort((a, b) => hs(a + h) - hs(b + h)), learn: `${helloLine(hl)}`};
  }
  // farthest
  const me = pos(S.city), ds = [];
  CITIES.forEach((x, i) => { const p = pos(i); if (p && i !== S.city) ds.push({i, d: Math.hypot(p.x - me.x, p.y - me.y)}); });
  ds.sort((a, b) => a.d - b.d);
  const far = ds.slice(Math.floor(ds.length * .75)).filter(x => x.d > 700), near = ds.slice(0, Math.floor(ds.length * .5));
  if (!far.length) return null;
  const f = far[h % far.length], n1 = near[(h >>> 4) % near.length], n2 = near[(h >>> 9) % near.length];
  if (n1.i === n2.i || f.d < Math.max(n1.d, n2.d) * 1.5) return null;
  const nm = x => CITIES[x.i].name + ", " + CITIES[x.i].country;
  return {kind, q: `📏 Look at the map! Which of these cities is the FARTHEST from ${c.name}?`, right: nm(f), list: pickN([nm(f), nm(n1), nm(n2)], 3, h + 3), learn: `${nm(f)} is the farthest from ${c.name} on the map.`};
}
function showQuiz(force){
  const q = makeQuiz(force); if (!q) return;
  const o = document.createElement("div"); o.id = "gg-tq"; o.className = "gs";
  o.innerHTML = `<div class="gs-wrap"><div class="gs-t">🎤 LANDING QUIZ!<small>Right answer = +10 ⭐ and +1 hour ⏱️</small></div><div class="bd-card">${bimg("happy") ? `<img class="bd-pic" src="${bimg("happy")}" alt="">` : "<div class='bd-emo'>🐶</div>"}<div class="bd-bal"><b class="bd-name">Landing quiz!</b><div class="bd-txt" style="min-height:0">${seenTip("quiz") ? "" : `<small style="display:block;margin-bottom:4px">A wrong answer costs nothing, you just learn something new.</small>`}${q.np ? `<span class="gg-w">${E(q.q)}</span>` : E(q.q)}</div>${(q.kind === "far" || q.kind === "cont") ? `<button type="button" class="tqmap" style="margin:6px 0 2px;padding:10px 14px;border-radius:12px;border:3px solid #111;background:#ffd23f;color:#111;font-weight:800;font-size:16px;cursor:pointer">🌍 Open the world map</button>` : ""}<div class="tqw">${q.list.map((x, i) => `<button type="button" class="tqo" data-i="${i}" ${q.big ? 'style="font-size:38px!important;line-height:1.1!important"' : ""}>${E(x)}</button>`).join("")}</div></div></div></div>`;
  document.body.appendChild(o); markTip("quiz");
  const mb = o.querySelector(".tqmap");
  if (mb) mb.onclick = () => {
    if (typeof openMap !== "function") return;
    o.style.display = "none";
    const bar = document.createElement("div"); bar.id = "gg-tqbar";
    bar.style.cssText = "position:fixed;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);z-index:9460;background:#fff;color:#111;border:3px solid #111;border-radius:14px;box-shadow:3px 3px 0 #111;padding:8px 10px;display:flex;gap:8px;align-items:center;font:700 14px system-ui,sans-serif";
    bar.innerHTML = `<span style="flex:1">${E(q.q)}</span><button type="button" style="padding:10px 12px;border-radius:12px;border:3px solid #111;background:#ffd23f;color:#111;font-weight:800;font-size:15px;cursor:pointer">Back to quiz</button>`;
    document.body.appendChild(bar);
    let done = false;
    const back = () => { if (done) return; done = true; clearInterval(iv); bar.remove(); if (o.isConnected) o.style.display = ""; };
    bar.querySelector("button").onclick = () => { try { closeMap(); } catch (e) {} back(); };
    const iv = setInterval(() => { const g = document.getElementById("gm"); if (!g || !g.classList.contains("open") || !o.isConnected) back(); }, 250);
    openMap();
  };
  o.querySelectorAll(".tqo").forEach(b => b.onclick = () => {
    const ok = q.list[+b.dataset.i] === q.right;
    const pic = o.querySelector(".bd-pic"), mp = bimg(ok ? "excited" : "thinking"); if (pic && mp) pic.src = mp;
    o.querySelectorAll(".tqo").forEach(x => { x.disabled = true; if (q.list[+x.dataset.i] === q.right) x.classList.add("ok"); });
    if (!ok) b.classList.add("no");
    let msg;
    if (ok){ earnPoints(10); if (S && !S.over){ S.hours += 1; } msg = "Right! +10 points ⭐ and +1 hour ⏱️"; }
    else msg = "Good try!";
    const w = o.querySelector(".tqw"), r = document.createElement("div");
    r.innerHTML = `<div style="margin:6px 0">${msg}<br><small>${E(q.learn)}</small></div><button type="button" class="bd-go">Got it!</button>`;
    r.querySelector("button").onclick = () => { o.remove(); try { render(); } catch (e) {} }; w.appendChild(r);
  });
}
let qTimer = null;
window.__ggQuizHold = false;
function scheduleQuiz(){
  clearInterval(qTimer); window.__ggQuizHold = false;
  if (!S || S.over) return;
  const k = S.step + ":" + S.city; S._lq = S._lq || {}; if (S._lq[k]) return;
  if (hs("lq|" + k + "|" + (S.thiefIdx || 0)) % 100 >= 55){ S._lq[k] = 1; return; }
  if (!makeQuiz()){ S._lq[k] = 1; return; }
  window.__ggQuizHold = true; // no spoken Buddy tips until the landing quiz has been shown
  if (typeof window.ggBuddyToast === "function" && !window.ggBuddyToast.__q){
    const _bt = window.ggBuddyToast;
    const w = function(){ const a = arguments, self = this; if (!window.__ggQuizHold) return _bt.apply(self, a); let n = 0; const iv = setInterval(() => { if (!window.__ggQuizHold || ++n > 200){ clearInterval(iv); try { _bt.apply(self, a); } catch (e) {} } }, 700); };
    w.__q = 1; window.ggBuddyToast = w;
  }
  let tries = 0, calm = 0;
  qTimer = setInterval(() => {
    if (++tries > 240){ clearInterval(qTimer); window.__ggQuizHold = false; return; }
    try {
      if (!S || S.over || S.city + "" !== k.split(":")[1]){ clearInterval(qTimer); window.__ggQuizHold = false; return; }
      if (S.screen !== "city" || $(OVERLAYS)){ calm = 0; return; }
      if (++calm < 2) return; // wait until the screen has been quiet for a moment
      clearInterval(qTimer); S._lq[k] = 1; showQuiz(); window.__ggQuizHold = false;
    } catch (e) { clearInterval(qTimer); window.__ggQuizHold = false; }
  }, 700);
}
if (typeof doFly === "function"){
  const _df = doFly;
  doFly = function(){ const r = _df.apply(this, arguments); try { scheduleQuiz(); } catch (e) {} return r; };
}

/* ---------- Field Notebook ---------- */
function infoFor(country){
  const c = CITIES.find(x => x.country === country); if (!c) return null;
  const info = (window.__ggInfo && window.__ggInfo(country)) || {}, hl = helloFor(country);
  return {c, cur: info.cur || "", lang: info.lang || "", hello: hl, cont: continentOf(country)};
}
function openNotebook(){
  if ($("#gg-nb")) return;
  const vis = load().visited || {};
  let tab = CONTS[1], sel = null;
  const o = document.createElement("div"); o.id = "gg-nb";
  o.style.cssText = "position:fixed;inset:0;z-index:99997;background:rgba(0,0,0,.6);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:12px";
  document.body.appendChild(o);
  const total = Object.keys(vis).length;
  function draw(){
    const countries = Array.from(new Set(CITIES.map(x => x.country))).filter(x => continentOf(x) === tab).sort();
    const got = countries.filter(x => vis[x]).length;
    let h = `<div style="background:#fffbe9;border:4px solid #111;border-radius:16px;box-shadow:4px 4px 0 #111;max-width:520px;width:100%;padding:14px;color:#111;font:700 16px/1.35 var(--bd,sans-serif)">`;
    h += `<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">${bimg("happy") ? `<img src="${bimg("happy")}" alt="" style="width:56px;height:auto;image-rendering:pixelated">` : "🐶"}<div><h2 style="margin:0">📒 Field Notebook</h2><div style="font-size:14px">Countries visited so far: <b>${total}</b>. Tap a flag to read your notes. ❔ means a country you haven't visited yet.</div></div></div>`;
    h += `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">` + CONTS.map(c => `<button type="button" class="lrn-tab" data-c="${E(c)}" style="border:3px solid #111;border-radius:10px;padding:6px 8px;font:800 13px var(--bd,sans-serif);background:${c === tab ? "#ffd23f" : "#fff"};cursor:pointer">${CEMO[c]} ${E(c)}</button>`).join("") + `</div>`;
    h += `<div style="font-size:14px;margin-bottom:6px">${CEMO[tab]} <b>${E(tab)}</b>: ${got} of ${countries.length} countries${tierOf(got) >= 0 ? " · " + TIERS[tierOf(got)][2] + " " + TIERS[tierOf(got)][1] : ""}</div>`;
    h += `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px">` + countries.map(x => {
      const ci = CITIES.find(y => y.country === x);
      return vis[x] ? `<button type="button" class="lrn-c" data-k="${E(x)}" aria-label="${E(x)}" style="border:3px solid ${sel === x ? "#e63b2e" : "#111"};border-radius:10px;background:#fff;font-size:30px;padding:4px 0;cursor:pointer">${ci.flag || "🏳️"}</button>` : `<div aria-label="Not visited yet" style="border:3px dashed #999;border-radius:10px;background:#eee;font-size:26px;padding:6px 0;text-align:center;opacity:.6">❔</div>`;
    }).join("") + `</div>`;
    if (sel && vis[sel]){
      const f = infoFor(sel);
      if (f){
        h += `<div style="margin-top:10px;padding:10px;border:3px solid #111;border-radius:12px;background:#fff">` +
          `<div style="font-size:40px;line-height:1">${f.c.flag || ""}</div><div style="font-size:20px"><b>${E(sel)}</b>${f.c.countryPron ? ` <small>(${E(f.c.countryPron)})</small>` : ""}</div>` +
          `<div>🏙️ City: <b>${E(f.c.name)}</b>${f.c.pron ? ` <small>(${E(f.c.pron)})</small>` : ""}</div>` +
          `<div>${CEMO[f.cont] || "🌍"} Continent: <b>${E(f.cont || "")}</b></div>` +
          (f.cur ? `<div>💰 Money: <b>${E(f.cur)}</b></div>` : "") + (f.lang ? `<div>🗣️ Language: <b>${E(f.lang)}</b></div>` : "") +
          (f.hello ? `<div>👋 Hello: <b>${E(helloLine(f.hello))}</b></div>` : "") +
          (f.c.facts && f.c.facts[0] ? `<div style="margin-top:4px">💡 ${E(f.c.facts[0])}</div>` : "") + `</div>`;
      }
    }
    h += `<button type="button" class="btn" id="lrn-close" style="margin-top:10px;width:100%">Close</button></div>`;
    o.innerHTML = h;
    o.querySelectorAll(".lrn-tab").forEach(b => b.onclick = () => { tab = b.dataset.c; sel = null; draw(); });
    o.querySelectorAll(".lrn-c").forEach(b => b.onclick = () => { sel = b.dataset.k; draw(); });
    o.querySelector("#lrn-close").onclick = () => o.remove();
  }
  draw();
}
window.ggNotebook = openNotebook; window.__ggBuddyOnce = buddyOnce; window.__ggLearnT = {showQuiz, makeQuiz, recordVisit};

/* ---------- hooks into passport and the badges panel ---------- */
const op = typeof openPassport === "function" ? openPassport : null;
if (op){
  openPassport = function(ns){
    const r = op.apply(this, arguments);
    try {
      if (!ns){ const bar = $("#gg-pass .gp-btns"); if (bar && !bar.querySelector("#lrn-nb")){ const b = document.createElement("button"); b.type = "button"; b.id = "lrn-nb"; b.textContent = "📒 Notebook"; b.onclick = openNotebook; bar.appendChild(b); } }
    } catch (e) {}
    return r;
  };
}
function badgeSection(){
  const o = $("#gp-ov"); if (!o || o.querySelector(".lrn-sec")) return;
  const close = o.querySelector("#gp-close"); if (!close) return;
  const v = load().visited || {}, cc = contCounts(v);
  const sec = document.createElement("div"); sec.className = "lrn-sec";
  sec.innerHTML = `<h3 style="margin:10px 0 4px">Continent explorer badges</h3><div style="font-size:14px;margin-bottom:4px">Visit 3 countries for 🧭 Explorer, 6 for ⭐ Expert, 12 for 🏆 Master.</div>` +
    CONTS.map(c => { const t = tierOf(cc[c]), nx = TIERS[t + 1]; return `<div style="margin:3px 0;opacity:${t >= 0 ? 1 : .6}">${CEMO[c]} <b>${E(c)}</b>: ${cc[c]} countries ${t >= 0 ? "· " + TIERS[t][2] + " <b>" + TIERS[t][1] + "</b>" : ""}${nx ? ` <small>(${nx[0] - cc[c]} more for ${nx[1]})</small>` : ""}</div>`; }).join("") +
    `<button type="button" class="btn alt" id="lrn-nb2" style="margin-top:8px;width:100%">📒 Open my Field Notebook</button>`;
  close.parentNode.insertBefore(sec, close);
  sec.querySelector("#lrn-nb2").onclick = openNotebook;
}
new MutationObserver(() => { try { badgeSection(); } catch (e) {} }).observe(document.body, {childList: true, subtree: true});


/* Buddy's ? hint button: explain the newest compass / hello clue instead of the generic hint */
document.addEventListener("click", ev => {
  const b = ev.target && ev.target.closest && ev.target.closest("#gg-hint"); if (!b || !S || !S.clues || !window.ggBuddy) return;
  let last = null;
  for (const r of Object.values(S.clues)) for (const l of (r.lines || [])) if (l.kind === "dest") last = l;
  if (last && last.hint){ ev.stopImmediatePropagation(); ev.preventDefault(); window.ggBuddy(last.hint, "thinking"); }
}, true);

const _r = render;
render = function(){ try { addClues(); } catch (e) {} const r = _r.apply(this, arguments); try { recordVisit(); } catch (e) {} return r; };
})();
