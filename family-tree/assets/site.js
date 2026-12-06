(function(){
function init(){
  var P=window.SAVINI_PEOPLE||[],R=window.SAVINI_ROOT||"";
  // ---- search dropdown
  var q=document.getElementById("q"),box=document.getElementById("results");
  if(q){
    var sel=-1;
    function show(){
      var t=q.value.trim().toLowerCase();
      if(!t){box.hidden=true;return;}
      var hits=P.filter(function(p){return (p.n+" "+p.t+" "+p.k).toLowerCase().indexOf(t)>-1}).slice(0,8);
      box.innerHTML=hits.length?hits.map(function(p){return '<a href="'+R+'people/'+p.id+'.html">'+p.n+'<small>'+(p.y||p.t||"")+'</small></a>'}).join(""):'<a style="color:#999">No match</a>';
      box.hidden=false;sel=-1;
    }
    q.addEventListener("input",show);
    q.addEventListener("keydown",function(e){
      var a=box.querySelectorAll("a[href]");
      if(e.key==="ArrowDown"){sel=Math.min(sel+1,a.length-1);}
      else if(e.key==="ArrowUp"){sel=Math.max(sel-1,0);}
      else if(e.key==="Enter"){if(a.length){location.href=a[Math.max(sel,0)].getAttribute("href");}return;}
      else if(e.key==="Escape"){box.hidden=true;return;}
      else return;
      a.forEach(function(x,i){x.classList.toggle("sel",i===sel)});e.preventDefault();
    });
    document.addEventListener("click",function(e){if(!box.contains(e.target)&&e.target!==q)box.hidden=true});
  }
  // ---- tree view toggles
  var tw=document.getElementById("treewrap");
  if(tw){
    var cv=document.getElementById("canvas"),lv=document.getElementById("listview"),
        bt=document.getElementById("vt"),bl=document.getElementById("vl"),bf=document.getElementById("vf");
    var W=parseInt(cv.style.width),H=parseInt(cv.style.height);
    function fit(){var s=Math.min(1,(tw.clientWidth-20)/W);cv.style.transform="scale("+s+")";tw.style.height=(H*s+24)+"px";tw.dataset.s=s;}
    function full(){cv.style.transform="none";tw.style.height="auto";tw.dataset.s=1;}
    function mode(m){var isTree=m==="tree";tw.hidden=!isTree;lv.hidden=isTree;bt.classList.toggle("on",isTree);bl.classList.toggle("on",!isTree);bf.style.display=isTree?"":"none";}
    bt.onclick=function(){mode("tree");full();tw.scrollLeft=0;};
    bl.onclick=function(){mode("list");};
    bf.onclick=function(){fit();};
    // Auto-fit only when the tree still stays readable; otherwise scroll sideways at full size.
    if(window.innerWidth<720){mode("list");}else{
      mode("tree");
      var s0=(tw.clientWidth-20)/W;
      if(s0<1 && s0>=0.72)fit();
    }
    window.addEventListener("resize",function(){if(!tw.hidden&&tw.dataset.s&&tw.dataset.s!=="1")fit();});
    if(location.hash&&document.getElementById(location.hash.slice(1))){mode("tree");full();}
  }
  // ---- everyone filter
  var f=document.getElementById("flt");
  if(f){
    var items=[].slice.call(document.querySelectorAll("#all li")),chips=[].slice.call(document.querySelectorAll(".fc")),br="";
    function apply(){
      var t=f.value.trim().toLowerCase(),n=0;
      items.forEach(function(li){var ok=(!br||li.dataset.b===br)&&(!t||li.dataset.s.indexOf(t)>-1);li.hidden=!ok;if(ok)n++;});
      document.getElementById("none").hidden=n>0;
      chips.forEach(function(c){c.classList.toggle("on",c.dataset.b===br)});
    }
    f.addEventListener("input",apply);
    chips.forEach(function(c){c.onclick=function(){br=c.dataset.b;apply();}});
    var m=location.search.match(/branch=(\w+)/);if(m)br=m[1];
    var s=location.search.match(/q=([^&]+)/);if(s)f.value=decodeURIComponent(s[1]);
    apply();
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
