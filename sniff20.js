/* sniff20.js (v1.150): "Buddy's Nose" replaces the old shadow-figure sighting scene (ggSight2) */
(function(){
  var SP = ["data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEwAAAA0CAYAAAAg5t6HAAAEyUlEQVR4Xu2aT0hUQRzHJ7HoIB5ElmXbZFkkKiSWEIlFKMQusUSHEFlCOkV5jA4F4iGEOnXcolMsIiEeRCSCQjzIEtJhCamQTZYykUU6dSssfrP91tnZmTe/eX98m+4HHjn7/s37vt/3N7+ZF2MtWrRocUiIRfv+HJJH1dJOEQCFWspl2NA446Jtba8doZwbFLYvz6/+GgWDjoFQCP4NwvnVCbfkbveSTh1/ViIdR6GNchAQSZ6mHnqgcbSVHF1IZbvC/xx9uOpbqNuAdpy41kU6bWr+Bz/OD0c4RhjcYGh8sa5TolhhQhULsDnWBNmSAIoFFPJZ07UPJMakX42y6sj4cnKA9fTSEm3QnFvbDfoWSoyCofchb0DOKuTVgtkO82EAffSax0iCIaIN02Mz/GdRqPxkv1aHWCLhm0bLC0uMWUYY5DFM/l6wEkyHk1BcVB/F8orsBNuI8yyYSqwgBHqem6tpdSrexT70WY1XnBHJALPv7eX3JJgpsnj+K5fte2VgfbNaV/mBbV6zf03/oIjlF4uvXIQCATniKLgW7CBhM8KTVxzwojBSlkrrjnqJOcxvSwYRbZDLqMmfnMPggjZvIigyV/pZ26/fbPP7Douf6La+zcKboqtkj/yXltw92s4y2VEWOxnnwsGWujisbMtcvZxi0w9StZ8hEKjRBVgLhgWr3/Sno3WbicrGZ37IwIXqw6vaW982ayKCuCKiaDaQLQk0iy2PsTa2+q7IxYJ/E4lYQ3tvlaXI+z6tse++lRVhEolG+O1BLLCmrl3+WuSbDowym9xsbclmwcmKIomevXylwlY0K0uqWC9tNfwslhWq/dTr6IhHo1orolUBk1gIiHbjUZFkT0+CUcXwk472av4CK0KiL5e3lO211/f4/uMdnXW33/j0URtpFNFcWzIMsQCTFeX9MskzZ+s2EYo9XQkWlliY6HFUpLRNgIA2olkJZjOaBAWOisnCT+MoCdbtjMSMXcGoE3MaAM8rPzNpLimeNJE1d+DScLp28+W3BWOHbRgaPM8P33myoj2t++5gLfrAonIecwJyHOQyGZwNGCOs9g0wGyOJFTQQNRTEgtaG+S9pdn1kvOEU1MEoGECJqv3EJJpc0FKhTPs8lRU6/LahCE6H0HaAWHuhVXFuabuiMTebc9SXFGFTM43FaVjIVpPbG+mOulHUb4wRpptwiyK6+QpuCn/dNWHUcypY5YIWIwySuVxCuMEomIgcaV5XL1TrUKbSRVzGgegytQGs7sUqXyUevCTTiyQLhmKpHlI33XD7RnXRBfeBxUKnZR1x2ed+fpMxBhtrWP/CPst91IlGLisAXJVUiRUGpmUd3I84LRaCcOKmijDxuUlJv5nwOpd0AgtWMUDkICFb0onBOy+Uu1ee3nSltc7ieJ/K9i3jiqtYq6kqd13UmVzki2D7Dayw6pZ1cJSE/2mE6UTuHwwssohOthUJ1ZKmEVFHMjNltKZOLDknY0SpolAFafLthNNDO62nA7AiKlsArkc57/FYnBeoEGniqIlt+AhispcbPFtS1ym30UMFSoalXKrBmtyKvJwIhlAt6QfiqImf1mw/ztrg2ZI6qBGmsqTNA4A1qwVqlSBsKBKYYPuB+FKCFqpFixZNyV8SA/Ktqh06/gAAAABJRU5ErkJggg==", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEwAAAA0CAYAAAAg5t6HAAAEwUlEQVR4Xu2aT0hUQRzHJ7HoIB5ElsU2WUSiQkJCJBahELuERIcQkZCOucfoUCAeRKhTR4tOsYiIeBCRCArxIBLSYQmpkG1ZaltEpFO3QuP39PecnZ2Z38zuvH2r7Qce+nx/Zt73/b6/38w8GatTp06dOv8Np47rk7ZFu/Zt+l7Y3nTyrI26RqFTrhoKgukHnUa3Tb7MGJ1nglQwfHsr04OsP8m8N1nLwlWTEsFALBAKwd9BuFoRDV9oYfuXsVau3NKgajHScdG4M2EwfqfFuFmbcymKBOOjayf71b92Z3uHzU30Wifak0iRJcFyYD3ekiAWMDy5UVPPf2VzL5T+aKskigWsp0ZYYnRW2UnbMh8GLvJYiWAYZfBAYMP2Tn3p5oVKTfSoBY3HnWm0urTCmGWEQR6bWjQvEiqkEYbVcHiS7a+n1IKhWDqhAJdiVYroBNvKr7WkDp1YQQj0anrB786FWAv71KUs8EqGBAPMf1SfaxVhFDqxRAq5HHU7a7bylVsLsc1r1q/JRixXLL8pIxQMECPOBFIwvjJCpTyJ2FR4rWCqhEgledcM3urxN9fYRpl10ocoy2S2XPfbGBCv4c9flv+5y2LnWo2vQ5bepctK9ghpSQBsqRu0Vpu9041scGSYtZ2PecLB1n19QLovcvtmN5t50u3/GVxkM7QgBbO9Ybn0JKJFGwXOdXuvHTy8bL/wI++LCOLy8KLZYGVJjLJq5zCRM6yBbXxIe2LBz3i8rWS/P7l8eFna+zmjsG9gw4pqRZoJkWjEOw3EAmuq9nPf096mAqPMWZWsZXRW5Im3H+UrGbaiWVlSxlamUPJnfmokO256HxWxaFRpRbQqQImFgGj3nqaN7FmRYKZiuKSp8SB/gRUh0edyBen+5ttH3vGzTc1FzWe/fFZGmoloZJVUEYZYAGVF8bhIx6XLRRuPiT3LEiwssQC+KprsU4CANqJZCWZTTYICq2LH+m+ySoK4zZE2sisYdXxOA+B5xWc2+hrMXzQ+QnfgxkDCb3z1/TrZYRv6+656p+8+X1Ne1vqwz48+sKiYx3RAjoNcJoKzATLCUCwQykSsoIGoMUG0rimL3xLs7lCy5HTUgRQMqAWheCjRxAGtKSbz5YqGFSpc25AHp0NoO4Afe6FVcW5pu6KxMD+t1dcowqZmSwenYUFVyWyiyZ9bBgEZYZDsZNVRFNF2NVYX/rp7QdXTDVjFAS1GGCRzcQhRDqRgPKJIKjFNka1DyV4OD7+MA9FG7QM4uudH+TLxqI/VgLFgKJbsIVURoZqGUKiug4eklnX4449TecYYbKxk/QvbEIVTiWY8rABwaUcmVhhQyzp4HNEtFoJw/CZLFfxzGyX9oKDsJ6PSuaQOHLDyASIGibEldags1Df2WnlZbky9/KK6bu3Ffe9+shVWmVUR2chdFXWUi5wIVm1ghVW1rINVEv89S1VYRBF1tuUJ1ZLlAh83KGti7pW1IbOcLAplOIkwnfU8CxHLxCKq8/n1+bnxQa01baBsyGO0WqEDErfuQwMKZtMpGbJ2ssvj/rwSrXj0tSiY//w+lpbk4a2JYgX5hctJhGlD8BAXESZr59lo7HCAekCl7VBULFiY8OO4oIWqU6dOTfIP7Uf+TY7T4WYAAAAASUVORK5CYII="];
  var css = document.createElement("style");
  css.textContent = [
    "#gg-sight .gn-scene{position:relative;width:100%;max-width:480px;aspect-ratio:4/4.2;border-radius:14px;overflow:hidden;background:#3a9be0;border:4px solid #1a1208;box-shadow:6px 6px 0 #1a1208;user-select:none;-webkit-user-select:none}",
    "#gg-sight .gn-svg{position:absolute;inset:0;width:100%;height:100%;display:block}",
    "#gg-sight .gn-t{position:absolute;left:0;right:0;top:10px;text-align:center;font-family:var(--hd);color:#fff;font-size:clamp(20px,6vw,30px);line-height:1.1;letter-spacing:1px;text-shadow:0 3px 0 #1a1208,2px 2px 0 #1a1208,-2px 2px 0 #1a1208;padding:0 12px;z-index:3}",
    "#gg-sight .gn-t small{display:block;font-family:inherit;font-size:.62em;color:#ffe9a8;margin-top:2px}",
    "#gg-sight .gn-b{position:absolute;left:0;bottom:5%;width:44%;image-rendering:pixelated;transform-origin:50% 100%;z-index:2}",
    "#gg-sight .gn-pop{position:absolute;font-family:var(--hd);color:#fff;font-size:clamp(18px,5vw,26px);text-shadow:0 2px 0 #1a1208,2px 2px 0 #1a1208,-2px 2px 0 #1a1208;opacity:0;z-index:4;pointer-events:none}",
    "#gg-sight .gn-top{position:absolute;left:12px;right:12px;top:78px;z-index:5;display:flex;flex-direction:column;gap:8px}",
    "#gg-sight .gn-top .gs-btn{position:static!important;left:auto;right:auto;bottom:auto;width:100%;padding:10px!important;font-size:16px!important}",
    "#gg-sight .gn-say{position:static;background:#fff8e1;color:#1a1208;border:3px solid #1a1208;border-radius:14px;box-shadow:3px 3px 0 #1a1208;padding:8px 10px;opacity:0;transition:opacity .5s;font-weight:800;font-size:clamp(13px,3.7vw,17px);line-height:1.25}",
    "#gg-sight .gn-say.on{opacity:1}",
    "#gg-sight .gn-say .gn-row{display:flex;align-items:center;gap:8px}",
    "#gg-sight .gn-sv{display:block}"
  ].join("");
  document.head.appendChild(css);

  window.ggSniff = function(kind){
    var old = document.getElementById("gg-sight"); if (old) old.remove();
    var stolen = kind === "stolen", close = kind === "close";
    var c = CITIES[S.city], city = c.name, country = c.country;
    var nm = (typeof UI !== "undefined" && UI && UI.name) ? esc(UI.name) : "";
    var scape = (typeof GG_SCAPES !== "undefined" && GG_SCAPES[country]) ? GG_SCAPES[country] : null;
    var SK = [["#3a9be0","#8fd0f7","#fff1c7"],["#f08a5d","#f7bf7a","#fff0c2"],["#6f8bf0","#b9c8ff","#ffe9ef"],["#2fb3a6","#9fe3d6","#fff6cf"]];
    var hs = (typeof hashStr === "function") ? hashStr(country) : country.length;
    var sk = SK[hs % 4];
    var tc = close ? ["#ff6a3d","#ffd13d"] : ["#7dffb0","#d9ffe8"];
    function bpic(mood, w){ var a = window.BUDDY && BUDDY[mood]; return a ? '<img src="' + a + '" alt="Buddy the labradoodle" style="width:' + w + 'px;height:auto;image-rendering:pixelated;flex:none">' : '<span style="font-size:' + Math.round(w * .6) + 'px">🐶</span>'; }
    var town = "";
    if (scape) town = '<g transform="translate(-50 318) scale(1.05)">' + scape.b + '</g>';
    else { var x = -10, s = 11; var r = function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; };
      while (x < 420){ var w = 28 + r() * 34, h = 60 + r() * 90; town += '<rect x="' + x.toFixed(1) + '" y="' + (318 - h).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="#6f86b8"/>';
        for (var wy = 318 - h + 8; wy < 306; wy += 14) for (var wx = x + 5; wx < x + w - 6; wx += 10) if (r() > .6) town += '<rect x="' + wx.toFixed(1) + '" y="' + wy.toFixed(1) + '" width="4" height="6" fill="#ffe08a"/>';
        x += w + 2 + r() * 6; } }
    var clouds = '<g fill="#fff" opacity=".85"><rect x="40" y="86" width="60" height="12" rx="6"/><rect x="58" y="76" width="34" height="14" rx="7"/><rect x="250" y="64" width="70" height="12" rx="6"/><rect x="270" y="54" width="34" height="14" rx="7"/></g>';
    var trail = '<path id="gn-tr" d="M-20 372 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="' + tc[0] + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12" opacity=".95"/>' +
      '<path d="M-20 372 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="' + tc[1] + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="2 12" opacity=".28"/>';
    var ov = document.createElement("div"); ov.id = "gg-sight";
    var title = close ? '🔥 You\'re getting too close!<small>in ' + esc(city) + '</small>' : stolen ? '🐾 Something is wrong in ' + esc(city) + '…' : '👃 Buddy caught a scent!<small>in ' + esc(city) + '</small>';
    var say = close ? '<b>Buddy says:</b> <span class="gs-bt">The scent is VERY strong, Detective ' + nm + '! The thief is running scared. The trail ends in the next city!</span>'
      : stolen ? '<b>Buddy says:</b> <span class="gs-bt">Sniff sniff… someone was just here! Good work, Detective ' + nm + '. Stay on the case.</span>'
      : '<b>Buddy says:</b> <span class="gs-bt">Sniff sniff! You\'re on the right trail, Detective ' + nm + '! Keep going!</span>';
    ov.innerHTML = '<div class="gn-scene"><svg class="gn-svg" viewBox="0 0 400 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      '<defs><linearGradient id="gn-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sk[0] + '"/><stop offset=".55" stop-color="' + sk[1] + '"/><stop offset="1" stop-color="' + sk[2] + '"/></linearGradient></defs>' +
      '<rect width="400" height="420" fill="url(#gn-sky)"/><circle cx="330" cy="70" r="26" fill="#fff6c8"/><circle cx="330" cy="70" r="36" fill="#fff6c8" opacity=".3"/>' + clouds + town +
      '<rect x="0" y="318" width="400" height="102" fill="#9aa0b4"/><rect x="0" y="318" width="400" height="6" fill="#c9cddb"/><rect x="0" y="324" width="400" height="3" fill="#7d8398"/>' +
      '<rect x="0" y="352" width="400" height="68" fill="#7e849a"/><g id="gn-dash"></g>' + trail + '</svg>' +
      '<div class="gn-t">' + title + '</div>' +
      '<img class="gn-b" alt="" src="' + SP[0] + '">' +
      '<div class="gn-pop">sniff!</div>' +
      '<div class="gn-top"><div class="gn-say"><div class="gn-row">' + bpic("excited", 50) + '<div>' + say + '</div></div></div>' +
      '<div class="ga-siren" style="' + (close ? "" : "display:none") + '"></div>' +
      '<button class="gs-btn" type="button">Keep investigating</button></div><button class="gs-skip" type="button">Skip</button></div>';
    document.body.appendChild(ov);
    if (!stolen && typeof ggmRightTrail === "function") ggmRightTrail();
    var sc = ov.querySelector(".gn-scene"), b = ov.querySelector(".gn-b"), pop = ov.querySelector(".gn-pop"), say_ = ov.querySelector(".gn-say"), btn = ov.querySelector(".gs-btn"), skip = ov.querySelector(".gs-skip"), tr = ov.querySelector("#gn-tr");
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var done = false, raf, spoke = false, last = -1, sn = 0, t0 = performance.now(), dur = close ? 5200 : 6200;
    function sniffSound(){ try{ if (typeof ggmReady === "function" && ggmReady() && GGM.sfxOn !== false){ var t = GGM.ctx.currentTime + .02; ggmBlip(t, 520, 380, .06, .07, "triangle"); ggmBlip(t + .11, 540, 390, .06, .07, "triangle"); } }catch(e){} }
    function speak(){ if (spoke) return; spoke = true; try { var bt = say_.querySelector(".gs-bt"); if (window.ggTalk2 && !still) ggTalk2(bt, "buddy", function(){}); } catch (e) {} }
    function finish(){ if (done) return; done = true; cancelAnimationFrame(raf); b.style.visibility = "hidden"; pop.style.opacity = 0; btn.classList.add("on"); skip.style.display = "none"; say_.classList.add("on"); speak(); }
    function frame(now){
      var el = now - t0, t = Math.min(el / dur, 1), w = sc.clientWidth, bw = b.clientWidth;
      var x, k = 0, bob = 0, rot = 0;
      if (t < .58){ var p = t / .58; x = -bw * .6 + (w * .5 - bw * .35 + bw * .6) * p; k = Math.floor(el / (close ? 130 : 210)) % 2; bob = Math.abs(Math.sin(el / 120)) * 3; rot = Math.sin(el / 120) * 1.2; }
      else if (t < .72){ x = w * .5 - bw * .35; k = 0; bob = 0; rot = 0; }
      else { var q = (t - .72) / .28; x = w * .5 - bw * .35 + q * q * w * .9; k = Math.floor(el / 100) % 2; bob = Math.abs(Math.sin(el / 80)) * 4; }
      if (k !== last){ last = k; b.src = SP[k]; if (t < .6 && k === 0){ sn++; if (sn % 2 === 1) sniffSound(); } }
      b.style.transform = "translate(" + x.toFixed(1) + "px," + (-bob).toFixed(1) + "px) rotate(" + rot.toFixed(2) + "deg)";
      // the scent trail drifts toward Buddy's nose
      if (tr) tr.setAttribute("stroke-dashoffset", (el / 30 % 14).toFixed(1));
      // "sniff!" / "!" pops
      if (t >= .58 && t < .74){ pop.textContent = "!"; pop.style.left = (x + bw * .55) + "px"; pop.style.top = (sc.clientHeight * .5) + "px"; pop.style.opacity = 1; pop.style.fontSize = "clamp(30px,9vw,46px)"; pop.style.color = tc[0]; }
      else if (t < .58 && Math.floor(el / 700) % 2 === 0){ pop.textContent = "sniff!"; pop.style.left = (x + bw * .62) + "px"; pop.style.top = (sc.clientHeight * .5) + "px"; pop.style.opacity = .95; }
      else pop.style.opacity = 0;
      if (t > .6 && !say_.classList.contains("on")){ say_.classList.add("on"); speak(); }
      if (t < 1) raf = requestAnimationFrame(frame); else finish();
    }
    if (still){ b.src = SP[0]; b.style.transform = "translate(" + (sc.clientWidth * .32) + "px,0)"; btn.classList.add("on"); skip.style.display = "none"; say_.classList.add("on"); b.style.visibility = "hidden"; }
    else raf = requestAnimationFrame(frame);
    skip.onclick = finish;
    btn.onclick = function(){ ov.remove(); };
  };
  ggSight2 = window.ggSniff;
})();
