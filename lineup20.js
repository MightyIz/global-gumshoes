/* v1.203: lineups share traits. Each case rebuilds its 6 suspects so decoys look like the thief (same hat/outfit type where possible, and shared item/hobby/vehicle), so one or two clues never name the thief. The thief keeps their own traits. */
(function(){
try{
var K=["hat","scarf","item","hobby","vehicle"];
var FAM={scarf:[[/(coat|jacket|parka|cardigan|blazer)$/,"coat"],[/(cloak|cape)$/,"cloak"],[/(suit|jumpsuit|wetsuit)$/,"suit"],[/(shirt|smock|pajamas)$/,"shirt"]],hat:[[/(hat|cap|helmet|sombrero|nightcap)$/,"hat"],[/(headphones|earmuffs)$/,"headphones"]]};
/* generic form of a clue: colors dropped, and for hats/outfits the kind of thing (hat, coat, ...) so look-alike suspects really are look-alikes */
function gen(v,k){ var t=String(v).replace(/\b(red|blue|green|yellow|purple|white|black|gray|brown|orange|pink|teal|tan|navy|khaki|starry)\s+/g,"").replace(/^(a|an)\s+/,""); var f=FAM[k]; if(f) for(var i=0;i<f.length;i++) if(f[i][0].test(t)) return f[i][1]; return t; }
window.ggGen=gen;
function vague(L,T,k){
  var v=T[k]; if(k==="item"||k==="hobby"||v==="no hat"||L.length<3) return false;
  var ex=0,gn=0,g=gen(v,k); L.forEach(function(s){ if(s[k]===v) ex++; if(s[k]!=="no hat"&&gen(s[k],k)===g) gn++; });
  return ex<2&&gn>=2;
}
function fits(L,T,s,k,vg){ var v=T[k]; if(vg[k]) return v!=="no hat"&&s[k]!=="no hat"&&gen(s[k],k)===gen(v,k); return s[k]===v; }
var SUBS=[]; (function(){ for(var m=1;m<32;m++){ var a=[]; for(var i=0;i<5;i++) if(m&(1<<i)) a.push(K[i]); SUBS.push(a); } })();
function stats(L,T){
  var vg={}; K.forEach(function(k){ vg[k]=vague(L,T,k); });
  var tot=[0,0,0,0,0,0], iso=[0,0,0,0,0,0];
  SUBS.forEach(function(ks){
    var n=ks.length, rem=0;
    L.forEach(function(s){ if(ks.every(function(k){ return fits(L,T,s,k,vg); })) rem++; });
    tot[n]++; if(rem===1) iso[n]++;
  });
  var o=[]; for(var n=1;n<=5;n++) o[n]=iso[n]/tot[n]; return o;
}
function cost(st){ return 8*st[1]+5*st[2]+2*Math.abs(st[3]-.2)+4*Math.max(0,.7-st[4])+20*(1-st[5]); }
function rnd(n){ return Math.floor(Math.random()*n); }
function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=rnd(i+1),t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function build(){
  var all=SUSPECTS.slice(), shadow=all.filter(function(x){ return x.slug==="the-velvet-shadow"; })[0];
  var T=(shadow&&Math.random()<.25)?shadow:all[rnd(all.length)];
  var cand=all.filter(function(x){ return x.slug!==T.slug; });
  function sim(c){ var s=0; if(c.hat===T.hat||(c.hat!=="no hat"&&T.hat!=="no hat"&&gen(c.hat,"hat")===gen(T.hat,"hat"))) s++; if(gen(c.scarf,"scarf")===gen(T.scarf,"scarf")) s++; if(c.vehicle===T.vehicle||gen(c.vehicle,"vehicle")===gen(T.vehicle,"vehicle")) s+=.5; if(c.item===T.item) s+=.5; if(c.hobby===T.hobby) s+=.5; return s+Math.random()*1.4; }
  cand.sort(function(a,b){ return sim(b)-sim(a); });
  function hm(c){ return c.hat===T.hat||(c.hat!=="no hat"&&T.hat!=="no hat"&&gen(c.hat,"hat")===gen(T.hat,"hat")); }
  function om(c){ return gen(c.scarf,"scarf")===gen(T.scarf,"scarf"); }
  var thief=Object.assign({},T,{out:false});
  var pool={item:[],hobby:[],vehicle:[]};
  SUSPECTS.forEach(function(s){ ["item","hobby","vehicle"].forEach(function(k){ if(pool[k].indexOf(s[k])<0) pool[k].push(s[k]); }); });
  var best=null;
  for(var att=0;att<30;att++){
    var sc=cand.map(function(c){ return {c:c,v:sim(c)+Math.random()*1.4}; }).sort(function(a,b){ return b.v-a.v; });
    var dec=sc.slice(0,5).map(function(x){ return Object.assign({},x.c,{out:false}); });
    var h=dec.filter(hm).length, o=dec.filter(om).length;
    if(att<29&&(h<1||h>3||o<1||o>3)) continue;
    for(var it=0;it<160;it++){
      var d2=dec.map(function(x){
        var o2=Object.assign({},x);
        ["item","hobby","vehicle"].forEach(function(k){
          var r=Math.random();
          if(r<.42) o2[k]=T[k]; else if(r<.6) o2[k]=x[k]; else if(r<.85) o2[k]=dec[rnd(5)][k]; else o2[k]=pool[k][rnd(pool[k].length)];
        });
        return o2;
      });
      var L=[thief].concat(d2), c=cost(stats(L,thief));
      ["item","hobby","vehicle"].forEach(function(k){ var m=d2.filter(function(x){ return x[k]===T[k]; }).length; c+=3*Math.max(0,m-3)+3*Math.max(0,1-m); });
      if(!best||c<best.c) best={c:c,L:L};
      if(c<.3) break;
    }
    if(best&&best.c<.8) break;
  }
  return {lineup:best.L,thief:thief,cost:best.c};
}
window.__ggBuildLineup=build; window.__ggLineupStats=stats;
if(typeof start==="function"){
  var _s=start;
  start=function(){
    var r=_s.apply(this,arguments);
    try{
      if(S&&S.sus){
        var b=build(), sus=shuffle(b.lineup.slice());
        S.sus=sus; S.thiefIdx=sus.indexOf(b.thief); S.shadow=pickShadow();
        render();
      }
    }catch(e){ try{ console.warn("lineup20",e); }catch(_){} }
    return r;
  };
}
}catch(e){ try{ console.warn("lineup20",e); }catch(_){} }
})();
