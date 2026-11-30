/* truck20.js (v1.187): police pickup truck with officers riding in the back. window.ggTruck({n, order}) -> HTML */
(function(){
  var css = document.createElement("style");
  css.textContent = ".gg-trk{position:relative;aspect-ratio:260/120;width:100%}.gg-trk>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}" +
    ".gg-trk-o{position:absolute;left:3.5%;width:56%;bottom:31%;height:68%}" +
    ".gg-trk-o img{position:absolute;bottom:0;height:100%;width:auto;image-rendering:pixelated;animation:gg-ob .38s infinite alternate ease-in-out}" +
    ".gg-trk-o img:nth-child(2n){animation-delay:.19s}.gg-trk-o img:nth-child(3n){animation-delay:.09s}" +
    "@keyframes gg-ob{from{transform:translateY(0)}to{transform:translateY(-6%)}}" +
    ".gg-trk .gt-w{transform-box:fill-box;transform-origin:center;animation:gg-spin .5s linear infinite}@keyframes gg-spin{to{transform:rotate(360deg)}}" +
    ".gg-trk .gt-r{animation:gg-fl .4s steps(1) infinite}.gg-trk .gt-b{animation:gg-fl .4s steps(1) infinite reverse}@keyframes gg-fl{0%{opacity:1}50%{opacity:.15}}";
  document.head.appendChild(css);
  function wheel(cx){ return '<g class="gt-w"><circle cx="' + cx + '" cy="96" r="15" fill="#222" stroke="#111" stroke-width="3"/><circle cx="' + cx + '" cy="96" r="6" fill="#bbb"/><rect x="' + (cx - 1.5) + '" y="82" width="3" height="28" fill="#777"/><rect x="' + (cx - 14) + '" y="94.5" width="28" height="3" fill="#777"/></g>'; }
  window.ggTruck = function(o){
    o = o || {}; var P = window.POLICE || [], n = Math.min(o.n || 4, P.length || 0), ord = o.order;
    if (!ord){ ord = []; for (var i = 0; i < P.length; i++) ord.push(i); }
    var back = '<svg viewBox="0 0 260 120" aria-hidden="true">' +
      '<rect x="6" y="78" width="150" height="14" fill="#555" stroke="#111" stroke-width="3"/>' +
      '<path d="M156 50 L176 32 H226 L240 56 H252 Q258 56 258 64 V90 H156Z" fill="#f4f4f4" stroke="#111" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M166 52 L182 37 H206 V52Z M212 52 V37 H224 L236 52Z" fill="#8fd0ff" stroke="#111" stroke-width="2"/>' +
      '<rect x="156" y="62" width="102" height="9" fill="#2c4a9a"/><rect x="250" y="70" width="8" height="6" fill="#ffd84a"/>' +
      '<rect x="186" y="24" width="14" height="8" rx="2" class="gt-r" fill="#ff2a2a"/><rect x="202" y="24" width="14" height="8" rx="2" class="gt-b" fill="#2a5aff"/>' + wheel(52) + wheel(212) + '</svg>';
    var offs = ''; var span = 100 - 34;
    for (var k = 0; k < n; k++){ var left = n > 1 ? k * span / (n - 1) : span / 2; offs += '<img src="' + P[ord[k] % P.length].src + '" alt="Police officer" style="left:' + left.toFixed(1) + '%;z-index:' + (k % 2 ? 2 : 1) + '">'; }
    var front = '<svg viewBox="0 0 260 120" aria-hidden="true" style="pointer-events:none"><rect x="4" y="56" width="154" height="36" rx="3" fill="#f4f4f4" stroke="#111" stroke-width="3"/><rect x="4" y="68" width="154" height="9" fill="#2c4a9a"/><text x="81" y="76" font-size="8" font-weight="900" fill="#fff" text-anchor="middle" font-family="Arial">POLICE</text></svg>';
    return '<div class="gg-trk ' + (o.cls || "") + '">' + back + '<div class="gg-trk-o">' + offs + '</div>' + front + '</div>';
  };
})();
