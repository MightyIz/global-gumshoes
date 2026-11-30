/* trophy20.js (v1.190): Trophy Room (all rewards in one place) + printable rank certificate and passport booklet */
(function(){
  if (window.__ggTrophy) return; window.__ggTrophy = 1;
  var RANKS = [[0, "Rookie", "🔰"], [3, "Detective", "🥈"], [8, "Senior Detective", "🥇"], [15, "Chief", "🎩"], [30, "Master Gumshoe", "🔎"]];
  var BADGES = [[0, "Rookie Sniffer", "🐾"], [150, "Bronze Badge", "🥉"], [400, "Silver Badge", "🥈"], [800, "Gold Badge", "🥇"], [1500, "Platinum Badge", "💎"], [3000, "Legend of the Yard", "🏆"]];
  var EXTRAS = [[150, "Sunglasses Buddy"], [400, "Detective Coat Buddy"]];
  var TIERS = [[3, "Explorer", "🧭"], [6, "Expert", "⭐"], [12, "Master", "🏆"]];
  var CONTS = [["Africa", "🌍"], ["Asia", "🌏"], ["Europe", "🌍"], ["North America", "🌎"], ["South America", "🌎"], ["Oceania", "🌏"]];
  var INK = ["#1f4fb5", "#b32727", "#1c7a45", "#6a2fa8", "#b06a10"];
  var MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  function E(t){ return String(t == null ? "" : t).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); }
  function $(s){ return document.querySelector(s); }
  function J(k){ try { return JSON.parse(localStorage.getItem(k) || "null") || {}; } catch (e) { return {}; } }
  function career(){ return J("gg-career"); }
  function pts(c){ return (c.points || 0) + (c.bonus || 0); }
  function rankOf(n){ var r = RANKS[0]; RANKS.forEach(function(x){ if (n >= x[0]) r = x; }); return r; }
  function nextRank(n){ for (var i = 0; i < RANKS.length; i++) if (n < RANKS[i][0]) return RANKS[i]; return null; }
  function badgeOf(n){ var b = BADGES[0]; BADGES.forEach(function(x){ if (n >= x[0]) b = x; }); return b; }
  function nextBadge(n){ for (var i = 0; i < BADGES.length; i++) if (n < BADGES[i][0]) return BADGES[i]; return null; }
  function detName(){ var c = career(); try { if (typeof UI !== "undefined" && UI.name) return UI.name; } catch (e) {} return c.name || "Detective"; }
  function stamps(){
    var c = career(), all = (c.stamps || []).slice(), have = {};
    all.forEach(function(s){ have[s.country] = 1; });
    try { if (S && S.stamps) S.stamps.forEach(function(s){ if (!have[s.country]){ have[s.country] = 1; all.push(s); } }); } catch (e) {}
    return all;
  }
  function visited(){ return Object.keys(J("gg-learn").visited || {}); }
  function contCount(){
    var o = {}; CONTS.forEach(function(c){ o[c[0]] = 0; });
    visited().forEach(function(k){ try { var c = continentOf(k); if (c && o[c] != null) o[c]++; } catch (e) {} });
    return o;
  }
  function tierOf(n){ var t = -1; TIERS.forEach(function(x, i){ if (n >= x[0]) t = i; }); return t; }
  function today(){ var d = new Date(); return String(d.getDate()).padStart(2, "0") + " " + MON[d.getMonth()] + " " + d.getFullYear(); }

  /* ---------- record what was won in each case (for the Cases tab) ---------- */
  function recordLoot(){
    try {
      if (!S || !S.over || !S.over.won || S._trLoot) return;
      var c = career(); if (!c.history || !c.history.length) return;
      S._trLoot = 1;
      var h = c.history[c.history.length - 1];
      if (h.loot) return;
      h.loot = loot().name; h.thief = thiefName(); h.where = CITIES[S.city].name + ", " + CITIES[S.city].country; h.score = (typeof S._pts === "object" && S._pts) ? S._pts.sum : undefined;
      localStorage.setItem("gg-career", JSON.stringify(c));
    } catch (e) {}
  }

  /* ---------- Trophy Room overlay ---------- */
  var css = document.createElement("style");
  css.textContent = "#gg-tr{position:fixed;inset:0;z-index:99997;background:rgba(20,12,6,.78);display:flex;align-items:flex-start;justify-content:center;padding:10px;overflow:auto}" +
    "#gg-tr .tr-box{width:100%;max-width:520px;background:#fffbe9;color:#111;border:4px solid #111;border-radius:16px;box-shadow:4px 4px 0 #111;padding:12px;font-size:16px;line-height:1.35}" +
    "#gg-tr h2{margin:0 0 8px;font-size:22px}#gg-tr h3{margin:12px 0 4px;font-size:17px}" +
    "#gg-tr .tr-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 10px}#gg-tr .tr-tabs button{flex:1 1 auto;min-width:0;padding:8px 6px;border:3px solid #111;border-radius:12px;background:#fff;font:800 14px/1.1 inherit;color:#111;box-shadow:2px 2px 0 #111}" +
    "#gg-tr .tr-tabs button.on{background:#ffd23a}" +
    "#gg-tr .tr-bar{height:14px;background:#e8dfc0;border:3px solid #111;border-radius:9px;overflow:hidden;margin:4px 0}#gg-tr .tr-bar i{display:block;height:100%;background:linear-gradient(#ffcf3a,#f29d1c)}" +
    "#gg-tr .tr-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}#gg-tr .tr-stat{background:#fff;border:3px solid #111;border-radius:12px;padding:6px 8px;text-align:center}#gg-tr .tr-stat b{display:block;font-size:24px}" +
    "#gg-tr .tr-row{display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:2px dashed #d9cfa8}" +
    "#gg-tr .tr-st{display:grid;grid-template-columns:1fr 1fr;gap:8px}#gg-tr .tr-stamp{border:3px solid var(--c);color:var(--c);border-radius:10px;padding:6px;text-align:center;background:#fff;font-weight:800;font-size:13px;line-height:1.2;transform:rotate(var(--r))}#gg-tr .tr-stamp span{display:block;font-size:30px}" +
    "#gg-tr .tr-lock{opacity:.45}#gg-tr .btn{width:100%;margin-top:8px}#gg-tr .tr-prev{display:block;width:100%;border:3px solid #111;border-radius:10px;background:#fff;margin:6px 0}" +
    "#gg-tr-img{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.9);overflow:auto;padding:10px;text-align:center;color:#fff}#gg-tr-img img{width:100%;max-width:640px;display:block;margin:10px auto;background:#fff}" +
    "#gp-menu{display:none!important}" +
    "#gg-tr-print{display:none}@media print{@page{margin:.25in}body>*:not(#gg-tr-print){display:none!important}#gg-tr-print{display:block!important}#gg-tr-print img{width:100%;display:block;page-break-after:always;break-after:page}}";
  document.head.appendChild(css);

  var tab = "over", ov = null;
  function close(){ if (ov){ ov.remove(); ov = null; } }
  function open(t){
    tab = t || tab || "over"; close();
    ov = document.createElement("div"); ov.id = "gg-tr"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Trophy Room");
    document.body.appendChild(ov); paint();
  }
  function paint(){
    var c = career(), n = c.solved || 0, tot = pts(c), r = rankOf(n), nx = nextRank(n), b = badgeOf(tot), nb = nextBadge(tot), st = stamps();
    var tabs = [["over", "🏆 Home"], ["pass", "🛂 Stamps"], ["badge", "🏅 Badges"], ["cases", "📜 Cases"], ["wall", "🖼️ Wall"], ["print", "🖨️ Print"]];
    var h = '<div class="tr-box"><h2>🏆 Trophy Room</h2><div class="tr-tabs">' + tabs.map(function(x){ return '<button type="button" data-t="' + x[0] + '" class="' + (tab === x[0] ? "on" : "") + '">' + x[1] + '</button>'; }).join("") + '</div><div id="tr-body">';
    if (tab === "over"){
      var from = 0; RANKS.forEach(function(x){ if (n >= x[0]) from = x[0]; });
      var pr = nx ? Math.round((n - from) / (nx[0] - from) * 100) : 100;
      var bf = 0; BADGES.forEach(function(x){ if (tot >= x[0]) bf = x[0]; }); var pb = nb ? Math.round((tot - bf) / (nb[0] - bf) * 100) : 100;
      h += '<div style="font-size:19px"><b>' + r[2] + " " + E(r[1]) + " " + E(detName()) + '</b></div>' +
        '<div class="tr-bar"><i style="width:' + pr + '%"></i></div><div style="font-size:14px">' + (nx ? (nx[0] - n) + " more solved case" + (nx[0] - n > 1 ? "s" : "") + " to " + nx[2] + " " + E(nx[1]) : "Top rank reached!") + '</div>' +
        '<div class="tr-grid"><div class="tr-stat"><b>' + n + '</b>cases solved</div><div class="tr-stat"><b>⭐ ' + tot + '</b>points</div><div class="tr-stat"><b>' + st.length + '</b>passport stamps</div><div class="tr-stat"><b>' + visited().length + '</b>countries learned</div></div>' +
        '<div><b>' + b[2] + " " + E(b[1]) + '</b></div><div class="tr-bar"><i style="width:' + pb + '%"></i></div><div style="font-size:14px">' + (nb ? (nb[0] - tot) + " more points to " + nb[2] + " " + E(nb[1]) : "Top badge earned!") + '</div>' +
        '<div style="font-size:14px;margin-top:8px"><b>How to earn points:</b> right city on each leg 10, each country visited 5, solving the case 100, the right warrant 25, each hour left 2, bonus quizzes 10 per right answer (+20 for a perfect score).</div>' +
        '<button class="btn" type="button" data-t="print">🖨️ Print my certificate or passport</button>';
    } else if (tab === "pass"){
      h += '<div>' + st.length + ' stamp' + (st.length === 1 ? "" : "s") + ' collected</div>';
      if (!st.length) h += '<p>No stamps yet. Land in a new country to earn your first one!</p>';
      h += '<div class="tr-st" style="margin-top:8px">' + st.slice().reverse().map(function(s){ var seed = s.seed || 0; return '<div class="tr-stamp gg-w" style="--c:' + INK[seed % 5] + ';--r:' + (((seed >> 5) % 9) - 4) + 'deg"><span>' + E(s.flag || "🌍") + '</span>' + E(s.country) + '<br><small>' + E(s.city || "") + (s.date ? " · " + E(s.date) : "") + '</small></div>'; }).join("") + '</div>';
    } else if (tab === "badge"){
      h += '<h3 style="margin-top:0">Point badges</h3>';
      BADGES.forEach(function(x){ var got = tot >= x[0]; h += '<div class="tr-row ' + (got ? "" : "tr-lock") + '"><span style="font-size:24px">' + (got ? x[2] : "🔒") + '</span><span><b>' + E(x[1]) + '</b> · ' + x[0] + ' points</span></div>'; });
      h += '<h3>Buddy extras</h3>';
      EXTRAS.forEach(function(x){ var got = tot >= x[0]; h += '<div class="tr-row ' + (got ? "" : "tr-lock") + '"><span style="font-size:24px">' + (got ? "🐶" : "🔒") + '</span><span><b>' + E(x[1]) + '</b> · ' + x[0] + ' points</span></div>'; });
      h += '<h3>Continent explorer badges</h3><div style="font-size:14px">Visit 3 countries in a continent for Explorer, 6 for Expert, 12 for Master.</div>';
      var cc = contCount();
      CONTS.forEach(function(x){ var k = cc[x[0]], t = tierOf(k), nt = TIERS[t + 1];
        h += '<div class="tr-row ' + (t < 0 ? "tr-lock" : "") + '"><span style="font-size:24px">' + x[1] + '</span><span><b>' + E(x[0]) + '</b> · ' + k + ' countr' + (k === 1 ? "y" : "ies") + '<br><small>' + (t >= 0 ? TIERS[t][2] + " " + TIERS[t][1] : "No badge yet") + (nt ? " · " + (nt[0] - k) + " more for " + nt[1] : " · top badge!") + '</small></span></div>'; });
    } else if (tab === "wall"){
      h += window.ggCS ? ggCS.wallHTML() : "";
    } else if (tab === "cases"){
      var hist = (c.history || []).slice().reverse();
      if (!hist.length) h += '<p>No finished cases yet. Your solved cases and recovered treasures will show up here.</p>';
      hist.forEach(function(x){
        h += '<div class="tr-row"><span style="font-size:26px">' + (x.won ? "✅" : "❌") + '</span><span><b>' + E((x.icon || "") + " " + (x.name || x.tour || "Case")) + '</b><br><small>' + E(String(x.date || "").slice(0, 10)) + (x.loot ? " · Returned: " + E(x.loot) : "") + (x.thief ? " · Caught: " + E(x.thief) : "") + (x.where ? " · " + E(x.where) : "") + '</small></span></div>';
      });
    } else {
      h += '<p style="margin-top:0">Every page is made just for you! Tap Print to get a PDF file, then open it and print.</p><label style="display:flex;gap:8px;align-items:center;font-size:16px;font-weight:700;margin:8px 0"><input type="checkbox" id="tr-bw"' + (bw ? ' checked' : '') + ' style="width:24px;height:24px"> ⚫ Black &amp; white (saves ink)</label>' + (cur() ? packUI() : '') +
        '<h3>📜 Rank certificate</h3><div style="font-size:14px">Shows your name, rank, cases solved and points, signed by Chief Pennywhistle.</div><img class="tr-prev" id="tr-pc" alt="Certificate preview" hidden>' +
        '<button class="btn" type="button" data-a="cert-print">🖨️ Print certificate</button><button class="btn alt" type="button" data-a="cert-save">🖼️ Save as picture</button>' +
        '<h3>🛂 Passport booklet</h3><div style="font-size:14px">A cover, an ID page and ' + Math.max(1, Math.ceil(st.length / 6)) + ' stamp page' + (st.length > 6 ? "s" : "") + ' with all ' + st.length + ' of your stamps. Empty spots are for new ones!</div><img class="tr-prev" id="tr-pp" alt="Passport cover preview" hidden>' +
        '<button class="btn" type="button" data-a="pass-print">🖨️ Print passport</button><button class="btn alt" type="button" data-a="pass-save">🖼️ Save as pictures</button>' +
        '<h3>🗺️ World map</h3><div style="font-size:14px">A clean black-and-white world map to follow the thief. Red dots show every city a thief can run to. Draw the route, and fill in the trail log.</div>' +
        '<button class="btn" type="button" data-a="map-print">🖨️ Print world map</button><button class="btn alt" type="button" data-a="map-save">🖼️ Save as picture</button>' +
        '<h3>📝 Detective notes sheet</h3><div style="font-size:14px">Write down destination clues and suspect clues by hand, just like a real detective.</div>' +
        '<button class="btn" type="button" data-a="notes-print">🖨️ Print notes sheet</button><button class="btn alt" type="button" data-a="notes-save">🖼️ Save as picture</button><div id="tr-msg" style="font-size:14px;margin-top:6px"></div>';
    }
    h += '</div><button class="btn alt" type="button" id="tr-x" style="margin-top:12px">Close</button></div>';
    ov.innerHTML = h;
    ov.querySelector("#tr-x").onclick = close;
    ov.onclick = function(e){ if (e.target === ov) close(); };
    ov.querySelectorAll("[data-t]").forEach(function(b){ b.onclick = function(){ tab = b.getAttribute("data-t"); paint(); ov.scrollTop = 0; }; });
    ov.querySelectorAll("[data-a]").forEach(function(b){ b.onclick = function(){ act(b.getAttribute("data-a")); }; });
    var bwb = ov.querySelector("#tr-bw"); if (bwb) bwb.onchange = function(){ bw = bwb.checked; try { localStorage.setItem("gg-bw", bw ? "1" : "0"); } catch (e) {} };
    ov.querySelectorAll("[data-n]").forEach(function(b){ b.onclick = function(){ setTeam(+b.getAttribute("data-n")); var t = ov.scrollTop; paint(); ov.scrollTop = t; }; });
    ov.querySelectorAll("[data-p]").forEach(function(b){ b.onchange = function(){ sel[b.getAttribute("data-p")] = b.checked; }; });
    if (tab === "print"){
      cert().then(function(cv){ var i = $("#tr-pc"); if (i){ i.src = cv.toDataURL("image/jpeg", .6); i.hidden = false; } });
      passPages(true).then(function(a){ var i = $("#tr-pp"); if (i){ i.src = a[0]; i.hidden = false; } });
    }
  }
  function msg(t){
    var m = $("#tr-msg"); if (m) m.textContent = t;
    var o = document.getElementById("tr-toast"); if (!t){ if (o) o.remove(); return; }
    if (!o){ o = document.createElement("div"); o.id = "tr-toast"; o.style.cssText = "position:fixed;left:12px;right:12px;bottom:14px;z-index:100000;background:#111;color:#fff;border:3px solid #ffd23f;border-radius:14px;padding:12px 14px;font:700 16px/1.3 system-ui;text-align:center"; document.body.appendChild(o); }
    o.textContent = t; clearTimeout(o._t); o._t = setTimeout(function(){ if (o.parentNode) o.remove(); }, 9000);
  }

  /* ---------- canvas drawing ---------- */
  var W = 1700, H = 2200;
  var HEAD = "Impact,'Arial Black',Haettenschweiler,sans-serif", SCRIPT = "'Snell Roundhand','Brush Script MT','Segoe Script','Lucida Handwriting',cursive", BODY = "Georgia,'Times New Roman',serif";
  function img(src){ return new Promise(function(res){ if (!src){ res(null); return; } var i = new Image(); i.onload = function(){ res(i); }; i.onerror = function(){ res(null); }; i.src = src; }); }
  function mk(){ var cv = document.createElement("canvas"); cv.width = W; cv.height = H; return cv; }
  function fit(x, t, maxW, size, font, weight){ var s = size; do { x.font = (weight || "") + " " + s + "px " + font; s -= 4; } while (x.measureText(t).width > maxW && s > 20); }
  function ctr(x, t, y, maxW, size, font, color, weight){ fit(x, t, maxW, size, font, weight); x.fillStyle = color; x.textAlign = "center"; x.fillText(t, W / 2, y); }
  function star(x, cx, cy, r1, r2, color){ x.beginPath(); for (var i = 0; i < 10; i++){ var r = i % 2 ? r2 : r1, a = -Math.PI / 2 + i * Math.PI / 5; x[i ? "lineTo" : "moveTo"](cx + r * Math.cos(a), cy + r * Math.sin(a)); } x.closePath(); x.fillStyle = color; x.fill(); }
  function rr(x, a, b, w, h, r){ x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function paper(x){
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#fffbea"); g.addColorStop(1, "#fbefc9"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.save(); x.globalAlpha = .06; x.strokeStyle = "#2c4a9a"; x.lineWidth = 6; x.beginPath(); x.arc(W / 2, H / 2, 700, 0, 7); x.stroke(); x.beginPath(); x.ellipse(W / 2, H / 2, 280, 700, 0, 0, 7); x.stroke();
    x.beginPath(); x.moveTo(W / 2 - 700, H / 2); x.lineTo(W / 2 + 700, H / 2); x.moveTo(W / 2, H / 2 - 700); x.lineTo(W / 2, H / 2 + 700); x.stroke(); x.restore();
  }
  function frame(x, navy, gold){
    x.lineWidth = 26; x.strokeStyle = navy; x.strokeRect(60, 60, W - 120, H - 120);
    x.lineWidth = 10; x.strokeStyle = gold; x.strokeRect(100, 100, W - 200, H - 200);
    x.lineWidth = 4; x.strokeStyle = navy; x.strokeRect(118, 118, W - 236, H - 236);
    [[150, 150], [W - 150, 150], [150, H - 150], [W - 150, H - 150]].forEach(function(p){ star(x, p[0], p[1], 34, 15, gold); });
  }
  function seal(x, cx, cy, r){
    x.save(); x.fillStyle = "#c23a3a"; [[-1, 1], [1, 1]].forEach(function(s){ x.beginPath(); x.moveTo(cx + s[0] * 30, cy + r - 20); x.lineTo(cx + s[0] * 100, cy + r + 110); x.lineTo(cx + s[0] * 66, cy + r + 85); x.lineTo(cx + s[0] * 10, cy + r + 120); x.closePath(); x.fill(); }); x.restore();
    var g = x.createRadialGradient(cx - 40, cy - 40, 10, cx, cy, r); g.addColorStop(0, "#ffe98a"); g.addColorStop(1, "#c89012");
    x.beginPath(); for (var i = 0; i < 48; i++){ var a = i * Math.PI / 24, rad = r + (i % 2 ? -10 : 8); x[i ? "lineTo" : "moveTo"](cx + rad * Math.cos(a), cy + rad * Math.sin(a)); } x.closePath(); x.fillStyle = g; x.fill();
    x.lineWidth = 6; x.strokeStyle = "#8a5f0a"; x.beginPath(); x.arc(cx, cy, r - 22, 0, 7); x.stroke();
    star(x, cx, cy - 18, r * .42, r * .18, "#fff3b8"); x.lineWidth = 4; x.strokeStyle = "#8a5f0a"; x.stroke();
    x.font = "900 " + Math.round(r * .2) + "px " + HEAD; x.fillStyle = "#6a4606"; x.textAlign = "center"; x.fillText("OFFICIAL", cx, cy + r * .58);
  }
  function cert(){
    var c = career(), n = c.solved || 0, r = rankOf(n), nm = detName();
    return Promise.all([img(window.GG_CHIEF_FULL), img(window.BUDDY && (BUDDY.happy || BUDDY.excited)), logoImg("stamp")]).then(function(im){
      var cv = mk(), x = cv.getContext("2d"); paper(x); frame(x, "#1f2f66", "#d9a21b");
      x.textBaseline = "alphabetic";
      x.fillStyle = "#1f2f66"; fit(x, "GLOBAL GUMSHOES", 1300, 190, HEAD); x.textAlign = "center"; x.fillText("GLOBAL GUMSHOES", W / 2 + 6, 366);
      ctr(x, "GLOBAL GUMSHOES", 360, 1300, 190, HEAD, "#d23a3a");
      ctr(x, "CERTIFICATE OF ACHIEVEMENT", 480, 1250, 84, HEAD, "#1f2f66");
      x.fillStyle = "#d9a21b"; x.fillRect(450, 520, 800, 8);
      ctr(x, "This certifies that", 650, 1200, 58, BODY, "#3a2f1a", "italic");
      ctr(x, nm, 830, 1300, 210, SCRIPT, "#1f2f66");
      x.fillStyle = "#d9a21b"; x.fillRect(350, 870, 1000, 6);
      ctr(x, "has earned the rank of", 990, 1200, 58, BODY, "#3a2f1a", "italic");
      ctr(x, r[1].toUpperCase(), 1160, 1400, 200, HEAD, "#d23a3a");
      var ri = RANKS.indexOf(r) + 1; for (var i = 0; i < 5; i++) star(x, W / 2 + (i - 2) * 110, 1250, 44, 19, i < ri ? "#e6aa14" : "#e2d7b4");
      var line1 = n ? "for solving " + n + " case" + (n === 1 ? "" : "s") + " around the world," : "for joining the Global Gumshoes detective team,";
      ctr(x, line1, 1400, 1300, 56, BODY, "#3a2f1a");
      ctr(x, "visiting " + stamps().length + " countr" + (stamps().length === 1 ? "y" : "ies") + " and earning " + pts(c) + " points.", 1480, 1300, 56, BODY, "#3a2f1a");
      if (im[0]) x.drawImage(im[0], 170, 1560, 357, 500);
      if (im[1]){ var bh = 370, bw = bh * im[1].width / im[1].height; x.imageSmoothingEnabled = false; x.drawImage(im[1], W - 170 - bw, 1690, bw, bh); x.imageSmoothingEnabled = true; }
      if (im[2]) x.drawImage(im[2], W / 2 - 150, 1575, 300, 300); else seal(x, W / 2, 1640, 140);
      x.fillStyle = "#1f2f66"; x.fillRect(600, 2000, 500, 4);
      x.font = "70px " + SCRIPT; x.fillStyle = "#1f2f66"; x.textAlign = "center"; x.fillText("Chief Pennywhistle", W / 2, 1985);
      x.font = "34px " + BODY; x.fillStyle = "#3a2f1a"; x.fillText("Chief of Police · Issued " + today(), W / 2, 2050);
      return cv;
    });
  }
  function cover(x, nm){
    var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#1d3a86"); g.addColorStop(1, "#0b1740"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.lineWidth = 14; x.strokeStyle = "#e6b422"; x.strokeRect(90, 90, W - 180, H - 180); x.lineWidth = 5; x.strokeRect(120, 120, W - 240, H - 240);
    x.fillStyle = "#e6b422"; fit(x, "GLOBAL GUMSHOES", 1200, 170, HEAD); x.textAlign = "center"; x.fillText("GLOBAL GUMSHOES", W / 2, 420);
    var cx = W / 2, cy = 1000;
    x.lineWidth = 16; x.strokeStyle = "#e6b422"; x.beginPath(); x.arc(cx, cy, 330, 0, 7); x.stroke(); x.lineWidth = 8;
    x.beginPath(); x.ellipse(cx, cy, 130, 330, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx - 330, cy); x.lineTo(cx + 330, cy); x.moveTo(cx - 290, cy - 160); x.lineTo(cx + 290, cy - 160); x.moveTo(cx - 290, cy + 160); x.lineTo(cx + 290, cy + 160); x.stroke();
    x.lineWidth = 30; x.beginPath(); x.moveTo(cx + 230, cy + 230); x.lineTo(cx + 400, cy + 400); x.stroke();
    ctr(x, "PASSPORT", 1620, 1300, 240, HEAD, "#e6b422");
    ctr(x, "DETECTIVE " + nm.toUpperCase(), 1760, 1250, 80, HEAD, "#f3d77a");
    star(x, W / 2, 1900, 50, 22, "#e6b422");
  }
  function idPage(x, nm){
    var c = career(), n = c.solved || 0, r = rankOf(n);
    paper(x); frame(x, "#1f2f66", "#d9a21b");
    ctr(x, "DETECTIVE IDENTIFICATION", 330, 1300, 120, HEAD, "#1f2f66");
    x.setLineDash([22, 14]); x.lineWidth = 6; x.strokeStyle = "#8a7a50"; rr(x, 200, 440, 520, 640, 24); x.stroke(); x.setLineDash([]);
    x.font = "40px " + BODY; x.fillStyle = "#8a7a50"; x.textAlign = "center"; x.fillText("Draw your", 460, 720); x.fillText("detective self!", 460, 775);
    var rows = [["NAME", nm], ["RANK", r[2] + " " + r[1]], ["CASES SOLVED", String(n)], ["PASSPORT STAMPS", String(stamps().length)], ["POINTS", "⭐ " + pts(c)], ["ISSUED", today()]];
    rows.forEach(function(p, i){ var y = 500 + i * 110; x.textAlign = "left"; x.font = "800 32px " + BODY; x.fillStyle = "#8a7a50"; x.fillText(p[0], 790, y); x.font = "52px " + BODY; x.fillStyle = "#1f2f66"; fit(x, p[1], 700, 58, BODY); x.fillText(p[1], 790, y + 56); x.fillStyle = "#d9c98a"; x.fillRect(790, y + 70, 700, 3); });
    x.font = "34px " + BODY; x.fillStyle = "#8a7a50"; x.textAlign = "left"; x.fillText("Detective's signature", 200, 1330); x.fillStyle = "#1f2f66"; x.fillRect(200, 1290, 700, 4);
    x.fillText("Chief's signature", 1000, 1330); x.fillRect(1000, 1290, 500, 4); x.font = "64px " + SCRIPT; x.fillText("Chief Pennywhistle", 1000, 1270);
    ctr(x, "This passport belongs to a real detective. If found, please return it to the nearest mystery!", 1560, 1300, 44, BODY, "#3a2f1a", "italic");
    seal(x, W / 2, 1820, 110);
  }
  function stampPage(x, list, pg, pages, off){
    paper(x); frame(x, "#1f2f66", "#d9a21b");
    x.save(); x.globalAlpha = .12; x.strokeStyle = "#2c4a9a"; x.lineWidth = 3; for (var k = 0; k < 18; k++){ x.beginPath(); for (var t = 0; t <= W; t += 20){ var yy = 260 + k * 100 + Math.sin(t / 90 + k) * 22; x[t ? "lineTo" : "moveTo"](t, yy); } x.stroke(); } x.restore();
    ctr(x, "VISAS & STAMPS", 280, 1200, 100, HEAD, "#1f2f66");
    for (var i = 0; i < 6; i++){
      var col = i % 2, row = Math.floor(i / 2), cx = 450 + col * 800, cy = 700 + row * 520, s = list[i];
      if (!s){ x.setLineDash([18, 14]); x.lineWidth = 5; x.strokeStyle = "#b9a870"; rr(x, cx - 330, cy - 200, 660, 400, 30); x.stroke(); x.setLineDash([]); x.font = "40px " + BODY; x.fillStyle = "#b9a870"; x.textAlign = "center"; x.fillText("stamp here", cx, cy + 12); continue; }
      var seed = s.seed || 0, color = INK[seed % 5], rot = (((seed >> 5) % 13) - 6) * Math.PI / 180;
      x.save(); x.translate(cx, cy); x.rotate(rot); x.globalAlpha = .92; x.strokeStyle = color; x.fillStyle = color; x.lineWidth = 10;
      if ((seed >> 3) % 2){ x.beginPath(); x.arc(0, 0, 215, 0, 7); x.stroke(); x.lineWidth = 4; x.beginPath(); x.arc(0, 0, 192, 0, 7); x.stroke(); }
      else { rr(x, -285, -200, 570, 400, 26); x.stroke(); x.lineWidth = 4; rr(x, -265, -180, 530, 360, 18); x.stroke(); }
      x.textAlign = "center"; x.font = "110px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif"; x.fillText(s.flag || "🌍", 0, -40);
      fit(x, String(s.country).toUpperCase(), 460, 56, HEAD); x.fillText(String(s.country).toUpperCase(), 0, 40);
      fit(x, "ARRIVED · " + s.city, 460, 34, BODY, "bold"); x.fillText("ARRIVED · " + (s.city || ""), 0, 90);
      x.font = "bold 32px " + BODY; x.fillText((s.date || "") + (s.time ? " " + s.time : ""), 0, 138);
      x.restore();
    }
    x.font = "34px " + BODY; x.fillStyle = "#8a7a50"; x.textAlign = "center"; x.fillText("Page " + (pg + 2) + " · " + (off + 1) + "–" + Math.min(off + 6, off + list.filter(Boolean).length) + " of " + stampsCount, W / 2, 2060);
  }
  var stampsCount = 0;
  function passPages(coverOnly){
    var nm = detName(), all = stamps(); stampsCount = all.length;
    var out = [], cv = mk(), x = cv.getContext("2d"); cover(x, nm); out.push(cv.toDataURL("image/jpeg", coverOnly ? .6 : .92));
    if (coverOnly) return Promise.resolve(out);
    cv = mk(); x = cv.getContext("2d"); idPage(x, nm); out.push(cv.toDataURL("image/jpeg", .92));
    var pages = Math.max(1, Math.ceil(all.length / 6));
    for (var p = 0; p < pages; p++){ cv = mk(); x = cv.getContext("2d"); stampPage(x, all.slice(p * 6, p * 6 + 6), p, pages, p * 6); out.push(cv.toDataURL("image/jpeg", .92)); }
    return Promise.resolve(out);
  }

  /* ---------- world map + notes sheet ---------- */
  var mapCache = null;
  function logoImg(kind){
    return new Promise(function(res){
      try { var svg = (window.ggLogo ? ggLogo(300, kind || "mark", true, true) : logo(300)), b = new Blob([svg], {type: "image/svg+xml;charset=utf-8"}), u = URL.createObjectURL(b), i = new Image(); i.onload = function(){ res(i); }; i.onerror = function(){ res(null); }; i.src = u; } catch (e) { res(null); }
    });
  }
  function mapImg(){
    if (mapCache) return Promise.resolve(mapCache);
    return new Promise(function(res){
      try {
        var tpl = document.getElementById("gm-tpl"), src = tpl && tpl.content.querySelector("svg"); if (!src){ res(null); return; }
        var svg = src.cloneNode(true);
        svg.setAttribute("width", "2000"); svg.setAttribute("height", "1040");
        var want = {}; try { CITIES.forEach(function(c){ want[c.name] = 1; }); } catch (e) {}
        var pts = [], seen = {};
        [].slice.call(svg.querySelectorAll("text.cy")).forEach(function(t){ var nm = t.textContent; if (want[nm] && !seen[nm]){ seen[nm] = 1; pts.push({n: nm, x: +t.getAttribute("x"), y: +t.getAttribute("y")}); } });
        [].slice.call(svg.querySelectorAll(".gm-lv")).forEach(function(g){ if (+g.getAttribute("data-z") > 3) g.remove(); else [].slice.call(g.querySelectorAll("text")).forEach(function(t){ if (!/\b(n|w)\b/.test(t.getAttribute("class") || "")) t.remove(); }); });
        [].slice.call(svg.querySelectorAll(".gm-dots,.gm-rivers")).forEach(function(g){ g.remove(); });
        var st = document.createElementNS("http://www.w3.org/2000/svg", "style");
        st.textContent = "svg>path:first-of-type{fill:#e3f1fb}svg>path:nth-of-type(2){stroke:#a9c6dc;stroke-opacity:.8;stroke-width:1}.country{fill:#ffffff!important}#small-countries{fill:#fff}#borders{stroke:#2a2944;stroke-width:1.6}.gm-lakes{fill:#e3f1fb;stroke:#2a2944;stroke-width:1}.gm-labels{font:700 17px Arial,sans-serif;text-anchor:middle}.gm-labels text{fill:#222;paint-order:stroke;stroke:#fff;stroke-width:4px}.gm-labels text.w{fill:#3d6f9c;font-style:italic;font-weight:400}";
        svg.insertBefore(st, svg.firstChild);
        var NS = "http://www.w3.org/2000/svg", grp = document.createElementNS(NS, "g"), boxes = [];
        pts.sort(function(a, b){ return a.x - b.x; });
        pts.forEach(function(p){
          var c = document.createElementNS(NS, "circle"); c.setAttribute("cx", p.x); c.setAttribute("cy", p.y); c.setAttribute("r", 6); c.setAttribute("fill", "#d23a3a"); c.setAttribute("stroke", "#fff"); c.setAttribute("stroke-width", 2); grp.appendChild(c);
          var w = p.n.length * 7.6 + 4, left = p.x > 1800, x0 = left ? p.x - 10 - w : p.x + 10, bx = {a: x0, b: p.y - 9, c: x0 + w, d: p.y + 9}, hit = false;
          boxes.forEach(function(o){ if (bx.a < o.c && bx.c > o.a && bx.b < o.d && bx.d > o.b) hit = true; });
          if (hit) return; boxes.push(bx);
          var t = document.createElementNS(NS, "text"); t.setAttribute("x", left ? p.x - 10 : p.x + 10); t.setAttribute("y", p.y + 5); t.setAttribute("text-anchor", left ? "end" : "start");
          t.setAttribute("style", "font:700 13px Arial,sans-serif;fill:#7a1c24;paint-order:stroke;stroke:#fff;stroke-width:3.5px"); t.textContent = p.n; grp.appendChild(t);
        });
        svg.appendChild(grp);
        var str = new XMLSerializer().serializeToString(svg), u = URL.createObjectURL(new Blob([str], {type: "image/svg+xml;charset=utf-8"})), i = new Image();
        i.onload = function(){ mapCache = i; res(i); }; i.onerror = function(){ res(null); }; i.src = u;
      } catch (e) { res(null); }
    });
  }
  function head(x, lg, title, sub){
    x.fillStyle = "#fff"; x.fillRect(0, 0, W, H);
    x.lineWidth = 10; x.strokeStyle = "#1f2f66"; rr(x, 55, 55, W - 110, H - 110, 30); x.stroke();
    x.lineWidth = 4; x.strokeStyle = "#d9a21b"; rr(x, 75, 75, W - 150, H - 150, 24); x.stroke();
    if (lg) x.drawImage(lg, 110, 100, 240, 240);
    x.textAlign = "left"; x.fillStyle = "#1f2f66"; fit(x, title, 1050, 120, HEAD); x.fillText(title, 380, 245);
    x.fillStyle = "#d23a3a"; fit(x, "GLOBAL GUMSHOES", 1000, 52, HEAD); x.fillText("GLOBAL GUMSHOES", 384, 140);
    x.fillStyle = "#3a2f1a"; fit(x, sub, 1200, 44, BODY, "italic"); x.fillText(sub, 384, 310);
  }
  function blank(x, label, x0, y, w, val){ x.textAlign = "left"; x.font = "800 36px " + BODY; x.fillStyle = "#1f2f66"; x.fillText(label, x0, y); var lw = x.measureText(label).width + 14; x.fillStyle = "#1f2f66"; x.fillRect(x0 + lw, y + 6, w - lw, 3); if (val){ fit(x, val, w - lw - 10, 44, SCRIPT); x.fillStyle = "#2a4fb0"; x.textAlign = "left"; x.fillText(val, x0 + lw + 8, y); } }
  var packMode = false, teamN = 1, sel = {};
  function nameVal(){ return (packMode && teamN > 1) ? "" : detName(); }
  function cur(){ try { if (S && !S.over && S.route){ var c0 = CITIES[S.route[0]]; return {tour: S.tourName || "", loot: loot().name, start: c0.name + ", " + c0.country, sus: S.sus}; } } catch (e) {} return null; }
  function mapSheet(){
    return Promise.all([logoImg(), mapImg()]).then(function(im){
      var cv = mk(), x = cv.getContext("2d"); head(x, im[0], "WORLD MAP", "Follow the thief! Draw their path and circle every city you visit.");
      var cc = cur(); blank(x, "Detective:", 110, 395, 780, nameVal()); blank(x, "Case:", 940, 395, 650, cc && cc.tour);
      if (im[1]){ x.drawImage(im[1], 100, 450, 1500, 780); } else { x.font = "40px " + BODY; x.fillStyle = "#888"; x.textAlign = "center"; x.fillText("Open the world map in the game once, then try again.", W / 2, 840); }
      x.lineWidth = 6; x.strokeStyle = "#1f2f66"; x.strokeRect(100, 450, 1500, 780);
      x.textAlign = "left"; x.fillStyle = "#1f2f66"; x.font = "70px " + HEAD; x.fillText("MY TRAIL", 110, 1320);
      x.font = "34px " + BODY; x.fillStyle = "#555"; x.fillText("Write each stop as you go.", 560, 1318);
      for (var i = 0; i < 7; i++){
        var y = 1400 + i * 100; x.beginPath(); x.arc(150, y - 12, 34, 0, 7); x.fillStyle = "#1f2f66"; x.fill(); x.fillStyle = "#fff"; x.font = "800 38px " + BODY; x.textAlign = "center"; x.fillText(String(i + 1), 150, y);
        blank(x, "City", 215, y, 480); blank(x, "Country", 720, y, 420); blank(x, "Clue", 1165, y, 435);
      }
      return cv;
    });
  }
  function notesSheet(){
    return Promise.all([logoImg(), img(window.BUDDY && (BUDDY.happy || BUDDY.excited))]).then(function(im){
      var cv = mk(), x = cv.getContext("2d"); head(x, im[0], "DETECTIVE NOTES", "Write down every clue. Good detectives never forget!");
      var cc = cur(); blank(x, "Detective:", 110, 395, 620, nameVal()); blank(x, "Case:", 760, 395, 470, cc && cc.tour); blank(x, "Date:", 1260, 395, 340, cc && today());
      blank(x, "Stolen item:", 110, 470, 1490, cc && cc.loot);
      function bar(y, color, title, sub){ x.fillStyle = color; rr(x, 100, y, 1500, 110, 22); x.fill(); x.textAlign = "left"; x.fillStyle = "#fff"; x.font = "62px " + HEAD; x.fillText(title, 135, y + 78); x.font = "italic 34px " + BODY; x.textAlign = "right"; x.fillText(sub, 1570, y + 70); }
      bar(530, "#1f2f66", "🧭 DESTINATION CLUES", "Where is the thief going next?");
      x.lineWidth = 5; x.strokeStyle = "#1f2f66"; rr(x, 100, 530, 1500, 660, 22); x.stroke();
      for (var i = 0; i < 7; i++){ x.fillStyle = "#c8cfe6"; x.fillRect(135, 700 + i * 70, 1430, 3); }
      x.font = "34px " + BODY; x.textAlign = "left"; x.fillStyle = "#8a8fa6"; for (var q = 0; q < 7; q++) x.fillText(String(q + 1) + ".", 120, 690 + q * 70); if (cc){ x.font = "40px " + SCRIPT; x.fillStyle = "#2a4fb0"; x.fillText("Start in " + cc.start + ". Visit places to get clues!", 175, 690); }
      bar(1230, "#c23a3a", "🕵️ SUSPECT CLUES", "What does the thief look like?");
      x.lineWidth = 5; x.strokeStyle = "#c23a3a"; rr(x, 100, 1230, 1500, 780, 22); x.stroke();
      var f = ["Hat", "Scarf", "Carries", "Loves", "Rides", "Other"];
      f.forEach(function(t, k){ blank(x, t + ":", 135 + (k % 2) * 760, 1420 + Math.floor(k / 2) * 90, 700); });
      for (var j = 0; j < 2; j++){ x.fillStyle = "#e7c9c9"; x.fillRect(135, 1740 + j * 70, 1430, 3); }
      blank(x, "My suspect is:", 135, 1960, 1000);
      if (im[1]){ var bh = 150, bw = bh * im[1].width / im[1].height; x.imageSmoothingEnabled = false; x.drawImage(im[1], 1560 - bw, 1845, bw, bh); x.imageSmoothingEnabled = true; }
      x.font = "italic 34px " + BODY; x.textAlign = "left"; x.fillStyle = "#555"; x.fillText("Buddy says: cross out suspects who don't match!", 135, 2075);
      return cv;
    });
  }

  function lineupSheet(){
    var cc = cur(); if (!cc) return Promise.resolve(null);
    return logoImg().then(function(lg){
      var list = cc.sus.slice(0, 6);
      return Promise.all(list.map(function(t){ var im = (typeof SUS_IMG !== "undefined" && SUS_IMG[t.slug]) || null; return img(im && (im.h || im.i)); })).then(function(pics){
        var cv = mk(), x = cv.getContext("2d"); head(x, lg, "CASE FILE", cc.tour ? "Tour: " + cc.tour : "Who stole it? Compare the clues!");
        blank(x, "Detective:", 110, 395, 620, nameVal()); blank(x, "Stolen:", 760, 395, 840, cc.loot);
        blank(x, "Case starts in:", 110, 470, 1490, cc.start);
        x.font = "italic 36px " + BODY; x.fillStyle = "#3a2f1a"; x.textAlign = "left"; x.fillText("Match the clues to the suspects. Cross out anyone who doesn't match!", 110, 548);
        list.forEach(function(t, i){
          var y = 580 + i * 240; x.lineWidth = 5; x.strokeStyle = "#1f2f66"; rr(x, 100, y, 1500, 222, 20); x.stroke();
          x.fillStyle = "#f2f5ff"; rr(x, 115, y + 15, 200, 200, 14); x.fill();
          if (pics[i]){ var ph = 190, pw = ph * pics[i].width / pics[i].height; x.imageSmoothingEnabled = false; x.drawImage(pics[i], 115 + (200 - pw) / 2, y + 20, pw, ph); x.imageSmoothingEnabled = true; }
          x.beginPath(); x.arc(133, y + 33, 28, 0, 7); x.fillStyle = "#c23a3a"; x.fill(); x.fillStyle = "#fff"; x.font = "800 36px " + BODY; x.textAlign = "center"; x.fillText(String(i + 1), 133, y + 46);
          x.textAlign = "left"; x.fillStyle = "#1f2f66"; fit(x, t.name, 760, 54, HEAD); x.fillText(t.name, 345, y + 70);
          x.font = "34px " + BODY; x.fillStyle = "#3a2f1a";
          x.fillText(t.hat + ", " + t.scarf + ", " + t.item, 345, y + 125, 800); x.fillText("Likes " + t.hobby + ". " + (/^(a|an)\s/i.test(t.vehicle) || true ? "Vehicle: " : "") + t.vehicle, 345, y + 175, 800);
          x.strokeStyle = "#c23a3a"; x.lineWidth = 5; rr(x, 1190, y + 40, 60, 60, 10); x.stroke(); x.font = "30px " + BODY; x.fillStyle = "#c23a3a"; x.fillText("Cross out", 1265, y + 82);
          x.strokeStyle = "#1c7a45"; rr(x, 1190, y + 130, 60, 60, 10); x.stroke(); x.fillStyle = "#1c7a45"; x.fillText("Still a match", 1265, y + 172);
        });
        blank(x, "The thief is:", 110, 2065, 1000);
        return cv;
      });
    });
  }
  var PAGES = [["team", "Team HQ (jobs for each detective)", teamSheet, 0], ["lineup", "Suspect lineup", lineupSheet, 1], ["tracker", "Clue Tracker", trackerSheet, 0], ["notes", "Notes sheet", notesSheet, 1], ["flight", "Flight Log", flightSheet, 0], ["map", "World map", mapSheet, 0], ["facts", "Country Cards", factsSheet, 0], ["finale", "Case Closed Report + secret code", finaleSheet, 1], ["word", "Word search", wordSheet, 0]];
  var DEF = {1: ["lineup", "notes", "map", "finale"], 2: ["team", "lineup", "tracker", "notes", "flight", "map", "finale"], 3: ["team", "lineup", "tracker", "notes", "flight", "map", "facts", "finale"], 4: ["team", "lineup", "tracker", "notes", "flight", "map", "facts", "finale", "word"]};
  function setTeam(n){ teamN = n; sel = {}; DEF[n].forEach(function(k){ sel[k] = true; }); }
  setTeam(1);
  function casePack(){
    var urls = [], chain = Promise.resolve(); packMode = true;
    PAGES.forEach(function(p){
      if (!sel[p[0]] || (p[0] === "team" && teamN < 2)) return;
      chain = chain.then(function(){ return p[2](); }).then(function(cv){ if (!cv) return; var u = cv.toDataURL("image/jpeg", .9); cv.width = cv.height = 1; var n = p[3] ? teamN : 1; for (var i = 0; i < n; i++) urls.push(u); });
    });
    return chain.then(function(){ packMode = false; return urls; }, function(e){ packMode = false; throw e; });
  }
  function packUI(){
    var h = '<h3>📁 This case: worksheet pack</h3><div style="font-size:14px">Custom pages for this case. How many detectives are playing? Bigger teams get more activities (you can tick or untick any page).</div><div style="display:flex;gap:8px;margin:8px 0">';
    for (var i = 1; i <= 4; i++) h += '<button class="btn' + (i === teamN ? '' : ' alt') + '" type="button" data-n="' + i + '" style="margin:0">' + i + '</button>';
    h += '</div>';
    PAGES.forEach(function(p){ var dis = p[0] === "team" && teamN < 2; h += '<label style="display:flex;gap:8px;align-items:center;font-size:15px;margin:6px 0' + (dis ? ';opacity:.45' : '') + '"><input type="checkbox" data-p="' + p[0] + '"' + (sel[p[0]] && !dis ? ' checked' : '') + (dis ? ' disabled' : '') + ' style="width:22px;height:22px"> ' + p[1] + (p[3] && teamN > 1 ? ' <small>(one each)</small>' : '') + '</label>'; });
    return h + '<button class="btn" type="button" data-a="case-print">🖨️ Print the case pack</button><button class="btn alt" type="button" data-a="case-save">🖼️ Save pack as pictures</button>';
  }
  function bossPrint(h){
    if (typeof h !== "string") return h;
    return h.replace(/(<button class="btn" onclick="go\('main'\)">[^<]*<\/button>)/, '$1<button class="btn alt" type="button" style="margin-top:8px" onclick="ggTrophy.open(\'print\')">🖨️ Print worksheets for this case</button>');
  }
  try { var _bs = bossScreen; bossScreen = function(){ return bossPrint(_bs.apply(this, arguments)); }; } catch (e) {}


  /* ---------- companion worksheet pages ---------- */
  function rng(seed){ var a = seed >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hstr(t){ var h = 2166136261; t = String(t); for (var i = 0; i < t.length; i++){ h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function caseSeed(){ var c = cur(); return hstr((c && c.loot) + "|" + (c && c.start) + "|" + (c && c.tour)); }
  function sheet(title, sub, lg){ var cv = mk(), x = cv.getContext("2d"); head(x, lg, title, sub); var cc = cur(); blank(x, "Detective:", 110, 395, 620, nameVal()); blank(x, "Case:", 760, 395, 840, cc && cc.tour); return [cv, x, cc]; }
  function tbl(x, x0, y0, cols, rows, rh, hdrColor){
    var tw = cols.reduce(function(a, c){ return a + c[1]; }, 0), cx = x0;
    x.fillStyle = hdrColor || "#1f2f66"; rr(x, x0, y0, tw, 80, 14); x.fill();
    cols.forEach(function(c){ x.fillStyle = "#fff"; x.font = "800 32px " + BODY; x.textAlign = "center"; fit(x, c[0], c[1] - 16, 32, BODY, "800"); x.fillText(c[0], cx + c[1] / 2, y0 + 53); cx += c[1]; });
    x.strokeStyle = "#1f2f66"; x.lineWidth = 4; for (var r = 0; r < rows; r++){ var yy = y0 + 80 + r * rh; cx = x0; cols.forEach(function(c){ x.strokeRect(cx, yy, c[1], rh); cx += c[1]; }); }
    return y0 + 80;
  }
  function teamSheet(){
    return logoImg().then(function(lg){
      var a = sheet("TEAM HQ", "One case, " + teamN + " detectives. Pick a job and switch every city!", lg), x = a[1];
      blank(x, "Team name:", 110, 470, 1490);
      var R4 = [["🗺️", "NAVIGATOR", "Uses the World Map and Flight Log. Plans the flights and counts the hours."], ["📝", "CLUE KEEPER", "Uses the Notes sheet and Clue Tracker. Writes down every clue the witnesses give."], ["🕵️", "SUSPECT SLEUTH", "Uses the Case File lineup. Crosses out suspects who do not match the clues."], ["🌍", "FACT FINDER", "Uses the Country Cards and Word Search. Collects facts and cracks the secret code."]];
      var R3 = [R4[0], R4[1], ["🕵️", "SUSPECT SLEUTH", "Uses the lineup, Country Cards and Word Search. Crosses out suspects and collects country facts."]];
      var R2 = [["🗺️", "NAVIGATOR", "Uses the World Map, Flight Log and Country Cards. Plans the flights and counts the hours."], ["📝", "CLUE KEEPER", "Uses the lineup, Notes sheet and Clue Tracker. Writes down clues and crosses out suspects."]];
      var roles = teamN >= 4 ? R4 : teamN === 3 ? R3 : R2, n = roles.length, gap = 30, ch = Math.floor((1360 - gap * (n - 1)) / n), es = Math.min(150, ch - 100);
      roles.forEach(function(r, i){
        var y = 540 + i * (ch + gap); x.fillStyle = i % 2 ? "#fdeceb" : "#eaf0ff"; rr(x, 100, y, 1500, ch, 26); x.fill(); x.lineWidth = 5; x.strokeStyle = i % 2 ? "#c23a3a" : "#1f2f66"; rr(x, 100, y, 1500, ch, 26); x.stroke();
        x.font = es + "px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif"; x.textAlign = "center"; x.fillStyle = "#000"; x.fillText(r[0], 260, y + ch / 2 + es * .35);
        x.textAlign = "left"; x.fillStyle = "#1f2f66"; fit(x, r[1], 1000, 76, HEAD); x.fillText(r[1], 400, y + 90);
        x.font = "36px " + BODY; x.fillStyle = "#3a2f1a"; wrap(x, r[2], 400, y + 145, 1150, 46);
        blank(x, "Name:", 400, y + ch - 45, 1100);
      });
      x.font = "italic 38px " + BODY; x.fillStyle = "#555"; x.textAlign = "center"; x.fillText("Swap jobs in every new city so everyone gets a turn!", W / 2, 2000);
      return a[0];
    });
  }
  function wrap(x, t, x0, y, w, lh){ var words = t.split(" "), line = ""; words.forEach(function(wd){ var tst = line ? line + " " + wd : wd; if (x.measureText(tst).width > w && line){ x.fillText(line, x0, y); y += lh; line = wd; } else line = tst; }); if (line) x.fillText(line, x0, y); }
  function trackerSheet(){
    return logoImg().then(function(lg){
      var a = sheet("CLUE TRACKER", "Every witness knows something. Write down what they say!", lg), x = a[1];
      var cols = [["#", 80], ["Place I visited", 380], ["Who I asked", 300], ["What they said", 500], ["Not them", 240]];
      var y = tbl(x, 100, 450, cols, 7, 190);
      for (var r = 0; r < 7; r++){ var yy = y + r * 190; x.font = "800 40px " + BODY; x.fillStyle = "#1f2f66"; x.textAlign = "center"; x.fillText(String(r + 1), 140, yy + 105);
        for (var k = 0; k < 6; k++){ var cx = 100 + 80 + 380 + 300 + 500 + 40 + (k % 3) * 70, cy = yy + 55 + Math.floor(k / 3) * 80; x.beginPath(); x.arc(cx + 10, cy, 28, 0, 7); x.strokeStyle = "#c23a3a"; x.lineWidth = 3; x.stroke(); x.font = "800 28px " + BODY; x.fillStyle = "#c23a3a"; x.fillText(String(k + 1), cx + 10, cy + 10); } }
      x.font = "italic 34px " + BODY; x.fillStyle = "#555"; x.textAlign = "left"; x.fillText("Circle the numbers of suspects the clue rules out. Numbers match your Case File lineup.", 110, 2070);
      return a[0];
    });
  }
  function flightSheet(){
    return logoImg().then(function(lg){
      var a = sheet("FLIGHT LOG", "Time is ticking! Track every hour like a real navigator.", lg), x = a[1], cc = a[2];
      var start = 0; try { start = (TOUR_BY_ID[S.tour] || {}).hours || 0; } catch (e) {}
      x.fillStyle = "#fff8e1"; rr(x, 100, 450, 1500, 190, 22); x.fill(); x.lineWidth = 5; x.strokeStyle = "#d9a21b"; rr(x, 100, 450, 1500, 190, 22); x.stroke();
      x.font = "800 44px " + BODY; x.fillStyle = "#1f2f66"; x.textAlign = "left"; x.fillText("Hours at the start: " + (start || "____"), 135, 520);
      x.font = "36px " + BODY; x.fillStyle = "#3a2f1a"; x.fillText("Visiting a place costs 2 hours. A flight costs 6 to 12 hours.", 135, 575); x.fillText("Hours left = hours before minus hours used.", 135, 620);
      var cols = [["Leg", 100], ["From", 400], ["To", 400], ["Hours used", 300], ["Hours left", 300]];
      var y = tbl(x, 100, 690, cols, 8, 150, "#1f2f66");
      for (var r = 0; r < 8; r++){ x.font = "800 40px " + BODY; x.fillStyle = "#1f2f66"; x.textAlign = "center"; x.fillText(String(r + 1), 150, y + r * 150 + 90); }
      if (cc && cc.start){ x.font = "40px " + SCRIPT; x.fillStyle = "#2a4fb0"; x.textAlign = "left"; x.fillText(cc.start, 320, y + 90); }
      if (start){ x.font = "50px " + SCRIPT; x.fillStyle = "#2a4fb0"; x.textAlign = "center"; x.fillText("Start: " + start, 1450, y + 90 - 10); }
      x.font = "italic 34px " + BODY; x.fillStyle = "#555"; x.textAlign = "left"; x.fillText("Bonus points: every hour you have left when you catch the thief is worth 2 points!", 110, 2070);
      return a[0];
    });
  }
  function factsSheet(){
    return logoImg().then(function(lg){
      var a = sheet("COUNTRY CARDS", "Collect a card for every country you visit.", lg), x = a[1];
      for (var i = 0; i < 6; i++){
        var cx = 100 + (i % 2) * 760, cy = 460 + Math.floor(i / 2) * 530; x.fillStyle = "#fffdf4"; rr(x, cx, cy, 740, 510, 24); x.fill(); x.lineWidth = 5; x.strokeStyle = "#1f2f66"; rr(x, cx, cy, 740, 510, 24); x.stroke();
        x.setLineDash([14, 10]); x.lineWidth = 4; x.strokeStyle = "#8a7a50"; rr(x, cx + 25, cy + 25, 200, 130, 10); x.stroke(); x.setLineDash([]);
        x.font = "30px " + BODY; x.fillStyle = "#8a7a50"; x.textAlign = "center"; x.fillText("Draw the flag", cx + 125, cy + 98);
        blank(x, "Country:", cx + 245, cy + 75, 470); blank(x, "City:", cx + 245, cy + 140, 470);
        blank(x, "Language:", cx + 30, cy + 235, 680); blank(x, "Money:", cx + 30, cy + 310, 680); blank(x, "Hello word:", cx + 30, cy + 385, 680); blank(x, "Neat fact:", cx + 30, cy + 460, 680);
      }
      return a[0];
    });
  }
  var MSGS = ["GREAT JOB DETECTIVE", "THE WORLD IS YOURS TO EXPLORE", "BUDDY SAYS GOOD WORK", "NEVER STOP ASKING QUESTIONS", "THE CHIEF IS PROUD OF YOU", "FOLLOW EVERY CLUE"];
  function finaleSheet(){
    return logoImg().then(function(lg){
      var a = sheet("CASE CLOSED REPORT", "Prove it! Show how you caught the thief.", lg), x = a[1], cc = a[2];
      blank(x, "The thief is:", 110, 480, 1490);
      x.font = "800 44px " + HEAD; x.fillStyle = "#c23a3a"; x.textAlign = "left"; x.fillText("WHY I THINK IT'S THEM", 110, 580);
      ["Hat / scarf:", "Carries / loves:", "Rides:"].forEach(function(t, i){ blank(x, t, 110, 660 + i * 85, 1490); });
      x.font = "36px " + BODY; x.fillStyle = "#3a2f1a"; x.fillText("The clues that matched:", 110, 960);
      ["Hat", "Scarf", "Item", "Hobby", "Ride"].forEach(function(t, i){ var cx = 110 + i * 300; x.strokeStyle = "#1c7a45"; x.lineWidth = 5; rr(x, cx, 985, 56, 56, 10); x.stroke(); x.fillStyle = "#1c7a45"; x.font = "800 36px " + BODY; x.fillText(t, cx + 72, 1030); });
      x.font = "800 44px " + HEAD; x.fillStyle = "#1f2f66"; x.fillText("SECRET MESSAGE FROM THE CHIEF", 110, 1150);
      x.font = "32px " + BODY; x.fillStyle = "#3a2f1a"; x.fillText("Crack the code! Each number is a letter: A = 1, B = 2, C = 3 ... Z = 26.", 110, 1200);
      for (var k = 0; k < 26; k++){ var kx = 110 + (k % 13) * 115, ky = 1245 + Math.floor(k / 13) * 70; x.font = "800 30px " + BODY; x.fillStyle = "#1f2f66"; x.textAlign = "left"; x.fillText(String.fromCharCode(65 + k) + "=" + (k + 1), kx, ky + 30); }
      var msg = MSGS[caseSeed() % MSGS.length], words = msg.split(" "), px = 110, py = 1440;
      words.forEach(function(wd){ var wl = wd.length * 96 + 40; if (px + wl > 1600){ px = 110; py += 190; } for (var i = 0; i < wd.length; i++){ x.strokeStyle = "#1f2f66"; x.lineWidth = 4; x.strokeRect(px, py + 55, 84, 84); x.fillStyle = "#c23a3a"; x.font = "800 36px " + BODY; x.textAlign = "center"; x.fillText(String(wd.charCodeAt(i) - 64), px + 42, py + 40); px += 96; } px += 40; });
      x.textAlign = "left"; x.font = "italic 32px " + BODY; x.fillStyle = "#555"; x.fillText("Write each letter in its box. Then show the Chief!", 110, 2080);
      return a[0];
    });
  }
  function wordSheet(){
    return logoImg().then(function(lg){
      var a = sheet("WORD SEARCH", "Mystery of the day: find every hidden word!", lg), x = a[1], cc = a[2];
      var words = ["BUDDY", "CHIEF", "CLUE", "WARRANT", "PASSPORT", "DETECTIVE", "SUSPECT", "PASSPORT"], extra = [];
      try { cc.sus.forEach(function(t){ var v = String(t.vehicle || "").toUpperCase().replace(/[^A-Z ]/g, "").split(" ").pop(); if (v && v.length >= 3 && v.length <= 10 && extra.indexOf(v) < 0 && words.indexOf(v) < 0) extra.push(v); }); } catch (e) {}
      words = words.filter(function(w, i, a2){ return a2.indexOf(w) === i; }).concat(extra.slice(0, 4));
      var N = 14, grid = [], R = rng(caseSeed() + 7); for (var i = 0; i < N; i++){ grid.push(new Array(N).fill("")); }
      var dirs = [[1, 0], [0, 1], [1, 1], [1, -1]];
      words.slice().sort(function(a1, b1){ return b1.length - a1.length; }).forEach(function(w){
        for (var tries = 0; tries < 300; tries++){ var d = dirs[Math.floor(R() * 4)], sx = Math.floor(R() * N), sy = Math.floor(R() * N), ex = sx + d[0] * (w.length - 1), ey = sy + d[1] * (w.length - 1); if (ex < 0 || ex >= N || ey < 0 || ey >= N) continue; var ok = true; for (var j = 0; j < w.length; j++){ var c = grid[sy + d[1] * j][sx + d[0] * j]; if (c && c !== w[j]) ok = false; } if (!ok) continue; for (var j2 = 0; j2 < w.length; j2++) grid[sy + d[1] * j2][sx + d[0] * j2] = w[j2]; break; }
      });
      var AL = "ABCDEFGHIJKLMNOPRSTUVWY"; for (var gy = 0; gy < N; gy++) for (var gx = 0; gx < N; gx++) if (!grid[gy][gx]) grid[gy][gx] = AL[Math.floor(R() * AL.length)];
      var cs = 96, gx0 = 178, gy0 = 460; x.strokeStyle = "#1f2f66"; x.lineWidth = 5; x.strokeRect(gx0, gy0, cs * N * 1.0 - 0, cs * N); 
      x.lineWidth = 1.5; x.strokeStyle = "#c8cfe6"; for (var l = 1; l < N; l++){ x.beginPath(); x.moveTo(gx0 + l * cs, gy0); x.lineTo(gx0 + l * cs, gy0 + N * cs); x.moveTo(gx0, gy0 + l * cs); x.lineTo(gx0 + N * cs, gy0 + l * cs); x.stroke(); }
      x.font = "800 54px " + BODY; x.fillStyle = "#1f2f66"; x.textAlign = "center"; for (var yy = 0; yy < N; yy++) for (var xx = 0; xx < N; xx++) x.fillText(grid[yy][xx], gx0 + xx * cs + cs / 2, gy0 + yy * cs + 68);
      x.textAlign = "left"; x.font = "800 40px " + HEAD; x.fillStyle = "#c23a3a"; x.fillText("FIND THESE:", 110, 1868);
      words.forEach(function(w, i){ var wx = 110 + (i % 4) * 390, wy = 1920 + Math.floor(i / 4) * 54; x.strokeStyle = "#1f2f66"; x.lineWidth = 4; x.strokeRect(wx, wy - 30, 32, 32); x.font = "800 32px " + BODY; x.fillStyle = "#1f2f66"; x.fillText(w, wx + 46, wy); });
      return a[0];
    });
  }
  /* ---------- print / save ---------- */
  var bw = false; try { bw = localStorage.getItem("gg-bw") === "1"; } catch (e) {}
  function bwUrls(urls){
    if (!bw) return Promise.resolve(urls);
    var cache = {}, out = [], chain = Promise.resolve();
    urls.forEach(function(u, i){
      chain = chain.then(function(){
        if (cache[u]) return out[i] = cache[u];
        return new Promise(function(res){
          var im = new Image(); im.onload = function(){
            var c = document.createElement("canvas"); c.width = im.width; c.height = im.height; var x = c.getContext("2d"); x.drawImage(im, 0, 0);
            var d = x.getImageData(0, 0, c.width, c.height), a = d.data;
            for (var k = 0; k < a.length; k += 4){ var g = .299 * a[k] + .587 * a[k + 1] + .114 * a[k + 2]; g = (g - 128) * 1.4 + 140; g = g < 0 ? 0 : g > 255 ? 255 : g; a[k] = a[k + 1] = a[k + 2] = g; }
            x.putImageData(d, 0, 0); cache[u] = out[i] = c.toDataURL("image/jpeg", .88); c.width = c.height = 1; res();
          }; im.onerror = function(){ out[i] = u; res(); }; im.src = u;
        });
      });
    });
    return chain.then(function(){ return out; });
  }
  function b64(u){ var b = atob(u.split(",")[1]), a = new Uint8Array(b.length); for (var k = 0; k < b.length; k++) a[k] = b.charCodeAt(k); return a; }
  function makePdf(urls){
    var enc = new TextEncoder(), parts = [], off = 0, offs = [];
    function put(x){ var a = typeof x === "string" ? enc.encode(x) : x; parts.push(a); off += a.length; }
    function obj(n, body){ offs[n] = off; put(n + " 0 obj\n"); put(body); put("\nendobj\n"); }
    var uniq = [], idx = urls.map(function(u){ var i = uniq.indexOf(u); if (i < 0){ uniq.push(u); i = uniq.length - 1; } return i; });
    var nU = uniq.length, nP = urls.length, firstImg = 3, firstPg = firstImg + nU;
    put("%PDF-1.4\n");
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    var kids = []; for (var i = 0; i < nP; i++) kids.push((firstPg + i * 2) + " 0 R");
    obj(2, "<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + nP + " >>");
    uniq.forEach(function(u, i){ var d = b64(u), w = 1700, h = 2200;
      offs[firstImg + i] = off; put((firstImg + i) + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + w + " /Height " + h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + d.length + " >>\nstream\n"); put(d); put("\nendstream\nendobj\n"); });
    var ph = 744, pw = Math.round(ph * 1700 / 2200), px = Math.round((612 - pw) / 2), py = 24;
    for (var j = 0; j < nP; j++){
      var pn = firstPg + j * 2, cn = pn + 1, im = "Im" + idx[j], c = "q " + pw + " 0 0 " + ph + " " + px + " " + py + " cm /" + im + " Do Q";
      obj(pn, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /" + im + " " + (firstImg + idx[j]) + " 0 R >> >> /Contents " + cn + " 0 R >>");
      obj(cn, "<< /Length " + c.length + " >>\nstream\n" + c + "\nendstream");
    }
    var total = firstPg + nP * 2, xr = off; put("xref\n0 " + total + "\n0000000000 65535 f \n");
    for (var k = 1; k < total; k++) put(("0000000000" + offs[k]).slice(-10) + " 00000 n \n");
    put("trailer\n<< /Size " + total + " /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
    return new Blob(parts, {type: "application/pdf"});
  }
  function dlPdf(urls, name){
    var cl = (window.claude && claude.use) ? claude.use("downloads") : Promise.resolve(null);
    return cl.then(function(d){
      if (!d) return false;
      return d.save({filename: name + ".pdf", data: makePdf(urls)}).then(function(){ msg("Saved " + name + ".pdf. Open it, then tap Print."); return true; });
    }).catch(function(e){ if (e && e.code === "declined"){ msg("Cancelled."); return true; } return false; });
  }
  function printUrls(urls){ bwUrls(urls).then(function(u){ dlPdf(u, "gumshoe-print").then(function(ok){ if (!ok) printUrls0(u); }); }); }
  function saveUrls(urls, name){ bwUrls(urls).then(function(u){ dlPdf(u, name).then(function(ok){ if (!ok) saveUrls0(u, name); }); }); }
  function printUrls0(urls){
    var old = document.getElementById("gg-tr-print"); if (old) old.remove();
    var d = document.createElement("div"); d.id = "gg-tr-print"; d.innerHTML = urls.map(function(u){ return '<img alt="" src="' + u + '">'; }).join(""); document.body.appendChild(d);
    var imgs = [].slice.call(d.querySelectorAll("img")), left = imgs.length;
    function go(){
      var fired = false, bp = function(){ fired = true; }; window.addEventListener("beforeprint", bp);
      try { window.print(); } catch (e) {}
      setTimeout(function(){ window.removeEventListener("beforeprint", bp); if (!fired){ d.remove(); msg("Opening the share menu. Tap Print there."); saveUrls0(urls, "gumshoe-print"); } }, 1200);
      setTimeout(function(){ if (d.parentNode) d.remove(); }, 60000);
    }
    imgs.forEach(function(i){ if (i.complete){ if (!--left) go(); } else i.onload = function(){ if (!--left) go(); }; });
  }
  function saveUrls0(urls, name){
    try {
      if (navigator.canShare && urls.length){
        var files = urls.map(function(u, i){ var b = atob(u.split(",")[1]), a = new Uint8Array(b.length); for (var k = 0; k < b.length; k++) a[k] = b.charCodeAt(k); return new File([a], name + (urls.length > 1 ? "-" + (i + 1) : "") + ".jpg", {type: "image/jpeg"}); });
        if (navigator.canShare({files: files})){ navigator.share({files: files, title: name}).catch(function(){ showImgs(urls); }); return; }
      }
    } catch (e) {}
    showImgs(urls);
  }
  function showImgs(urls){
    var o = document.createElement("div"); o.id = "gg-tr-img";
    o.innerHTML = '<div style="font:800 17px/1.3 system-ui">Press and hold a picture, then choose Save, Share or Print.</div>' + urls.map(function(u){ return '<img alt="Printable page" src="' + u + '">'; }).join("") + '<button class="btn" type="button" style="width:100%;max-width:640px">Done</button>';
    document.body.appendChild(o); o.querySelector("button").onclick = function(){ o.remove(); };
  }
  function act(a){
    msg("Getting your pages ready...");
    if (a.indexOf("case") === 0){ casePack().then(function(u){ msg(""); a === "case-print" ? printUrls(u) : saveUrls(u, "gumshoe-case-pack"); }).catch(function(){ msg("Could not build that page here. Try again."); }); return; }
    if (a.indexOf("map") === 0 || a.indexOf("notes") === 0){ (a.indexOf("map") === 0 ? mapSheet : notesSheet)().then(function(cv){ var u = cv.toDataURL("image/jpeg", .92); msg(""); a.slice(-5) === "print" ? printUrls([u]) : saveUrls([u], a.indexOf("map") === 0 ? "gumshoe-world-map" : "gumshoe-notes"); }).catch(function(){ msg("Could not build that page here. Try again."); }); return; }
    if (a.indexOf("cert") === 0) cert().then(function(cv){ var u = cv.toDataURL("image/jpeg", .92); msg(""); a === "cert-print" ? printUrls([u]) : saveUrls([u], "gumshoe-certificate"); });
    else passPages(false).then(function(u){ msg(""); a === "pass-print" ? printUrls(u) : saveUrls(u, "gumshoe-passport"); });
  }

  /* ---------- entry points ---------- */
  function addTopBtn(){
    var tb = $(".toolbar"), mus = $("#tb-mus"); if (!tb || $("#tb-trophy")) return;
    var b = document.createElement("button"); b.id = "tb-trophy"; b.type = "button"; b.setAttribute("aria-label", "Trophy Room"); b.title = "Trophy Room";
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 20h8"/></svg>';
    b.onclick = function(){ open("over"); }; tb.insertBefore(b, mus || null);
  }
  function addMenu(){
    var box = document.getElementById("gg-box"); if (!box || box.querySelector("#tr-menu") || !box.querySelector("#g3")) return;
    var b = document.createElement("button"); b.type = "button"; b.id = "tr-menu"; b.textContent = "🏆 Trophy Room ( ⭐ " + pts(career()) + " )"; b.onclick = function(){ var o = document.getElementById("gg-ov"); if (o) o.style.display = "none"; open("over"); };
    var z = box.querySelector("#g0"); if (z && z.parentNode === box) box.insertBefore(b, z); else box.appendChild(b);
  }
  document.addEventListener("click", function(ev){
    var t = ev.target && ev.target.closest ? ev.target.closest("#gp-open,#gp-menu") : null; if (!t) return;
    ev.stopImmediatePropagation(); ev.preventDefault(); var o = document.getElementById("gg-ov"); if (o) o.style.display = "none"; open("badge");
  }, true);
  /* first-time Buddy tips + hint-button tip for the Trophy Room and printables */
  var TIP_TR = "Psst, partner! Your 🏆 Trophy Room keeps all your stamps, badges and rank in one place. Find it in the 💾 Save menu. You can print a rank certificate and a passport there too!";
  var TIP_PR = "Playing with friends or family? Tap 🖨️ Print worksheets for this case! Pick how many detectives are playing and print a lineup, notes sheet, map, flight log and more. Everybody gets a job!";
  function tips(){
    try { var bo = window.__ggBuddyOnce; if (typeof bo !== "function" || !S) return;
      if (S.screen === "boss") bo("print", TIP_PR, "excited", ["boss"]);
      else if (S.screen === "city" && (S.step || 0) >= 1) bo("trophy", TIP_TR, "happy", ["city", "place", "notes"]);
    } catch (e) {}
  }
  var hintT = 0;
  document.addEventListener("click", function(ev){ if (ev.target && ev.target.closest && ev.target.closest("#gg-hint")) hintT = Date.now(); }, true);
  var _gb0 = window.ggBuddy;
  if (typeof _gb0 === "function") window.ggBuddy = function(text){
    var a = [].slice.call(arguments);
    try { if (Date.now() - hintT < 400 && S && !S._prHint && (S.step || 0) >= 2 && typeof text === "string"){ S._prHint = 1; a[0] = text + " Tip: you can 🖨️ print a Clue Tracker and Flight Log. Open 💾 Save, then 🏆 Trophy Room, then Print!"; } } catch (e) {}
    return _gb0.apply(this, a);
  };
  var _r = render;
  render = function(){
    var v = _r.apply(this, arguments);
    try { addTopBtn(); var tb = $("#tb-trophy"); if (tb) tb.hidden = !!(S && !S.over); recordLoot(); tips(); } catch (e) {}
    return v;
  };
  setInterval(function(){ try { addTopBtn(); addMenu(); } catch (e) {} }, 900);
  try { addTopBtn(); } catch (e) {}
  window.ggTrophy = {open: open, cert: cert, passPages: passPages, mapSheet: mapSheet, notesSheet: notesSheet, lineupSheet: lineupSheet, teamSheet: teamSheet, trackerSheet: trackerSheet, flightSheet: flightSheet, factsSheet: factsSheet, finaleSheet: finaleSheet, wordSheet: wordSheet, pack: casePack, setTeam: setTeam};
})();
