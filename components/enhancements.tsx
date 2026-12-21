/**
 * Every interaction on the page is imperative DOM work: reveal on scroll, mark
 * the current section, open the menu, switch the theme. One inline script keeps
 * the page free of client components, so nothing has to hydrate before it
 * responds. The theme's initial value is set earlier, in the head.
 */
const SCRIPT = `(function(){
  var d=document, reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- scroll reveal: a sweep, so a fast scroll or an anchor jump can never
  // strand an element at opacity 0 ---
  var pending=[].slice.call(d.querySelectorAll(".reveal"));
  function revealAll(){for(var i=0;i<pending.length;i++)pending[i].classList.add("is-visible");pending=[];}
  if(reduced){revealAll();}else{
    var queued=false;
    var sweep=function(){
      queued=false;
      var limit=innerHeight*0.94,next=[];
      for(var i=0;i<pending.length;i++){
        if(pending[i].getBoundingClientRect().top>limit){next.push(pending[i]);}
        else{pending[i].classList.add("is-visible");}
      }
      pending=next;
      if(!pending.length)stopSweep();
    };
    var onScroll=function(){if(!queued){queued=true;requestAnimationFrame(sweep);}};
    var stopSweep=function(){removeEventListener("scroll",onScroll);removeEventListener("resize",onScroll);};
    addEventListener("scroll",onScroll,{passive:true});
    addEventListener("resize",onScroll);
    sweep();
  }

  // --- current section: drives both the nav underline and the rail ---
  var marks=[].slice.call(d.querySelectorAll(".nav__link,[data-rail]"));
  if(marks.length&&"IntersectionObserver" in window){
    var mark=function(id){
      for(var i=0;i<marks.length;i++){
        var href=marks[i].getAttribute("href");
        if(href==="#"+id)marks[i].setAttribute("aria-current","true");
        else marks[i].removeAttribute("aria-current");
      }
    };
    var io=new IntersectionObserver(function(entries){
      for(var i=0;i<entries.length;i++)if(entries[i].isIntersecting)mark(entries[i].target.id);
    },{rootMargin:"-45% 0px -50% 0px"});
    var seen={};
    marks.forEach(function(a){
      var id=(a.getAttribute("href")||"").slice(1);
      if(!id||seen[id])return;
      seen[id]=1;
      var el=d.getElementById(id);
      if(el)io.observe(el);
    });
  }

  // --- menu ---
  var toggle=d.querySelector(".nav__toggle"), panel=d.getElementById("nav-panel");
  if(toggle&&panel){
    toggle.addEventListener("click",function(){
      var open=toggle.getAttribute("aria-expanded")==="true";
      toggle.setAttribute("aria-expanded",String(!open));
      panel.hidden=open;
    });
    panel.addEventListener("click",function(e){
      if(e.target.tagName==="A"){toggle.setAttribute("aria-expanded","false");panel.hidden=true;}
    });
  }

  // --- theme ---
  var themeBtn=d.getElementById("theme-toggle");
  if(themeBtn){
    themeBtn.addEventListener("click",function(){
      var root=d.documentElement;
      var current=root.getAttribute("data-theme")||
        (matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
      var next=current==="dark"?"light":"dark";
      root.setAttribute("data-theme",next);
      try{localStorage.setItem("monakes-theme",next);}catch(e){}
    });
  }
})();`

export function Enhancements() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
}
