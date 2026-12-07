(function(){
  var W=2576,H=1438,stage=document.getElementById('stage');
  function sc(){return Math.min(innerWidth/W,innerHeight/H);}
  function place(){var s=sc();stage.style.transform='translate('+(-W*s/2)+'px,'+(-H*s/2)+'px) scale('+s+')';}
  function fit(){
    place();var s=sc();
    stage.querySelectorAll('[data-fit]').forEach(function(el){
      var target=+el.dataset.fit,ls=+el.dataset.ls||0,probe=100;
      el.style.fontSize=probe+'px';el.style.letterSpacing=ls+'em';
      var inner=el.querySelector('.inner')||el,r=document.createRange();r.selectNodeContents(inner);
      var w=r.getBoundingClientRect().width/s-ls*probe;if(!(w>0))return;
      var fs=probe*target/w,h=+el.dataset.h||Math.ceil(fs*1.6);
      el.style.fontSize=fs+'px';el.style.height=h+'px';el.style.top=(+el.dataset.cy-h/2)+'px';el.style.left=el.dataset.left+'px';
      el.style.display='flex';el.style.alignItems='center';
    });
  }
  var tl;
  function A(n){return stage.querySelectorAll('[data-a="'+n+'"]');}
  function build(){
    gsap.set(stage.querySelectorAll('[data-a]'),{opacity:0});
    gsap.set(A('t'),{opacity:1,yPercent:112});
    gsap.set(A('hline'),{scaleX:0,opacity:1});
    stage.querySelectorAll('.px[data-a="rule"],.px[data-a="side"]').forEach(function(el){gsap.set(el,{opacity:1,scaleX:el.style.width==='3px'?1:0,scaleY:el.style.width==='3px'?0:1});});
    gsap.set(A('logo'),{y:10});gsap.set(A('nav'),{y:8});gsap.set(A('para'),{y:14});gsap.set(stage.querySelectorAll('.abs[data-a="side"]'),{y:14});gsap.set(A('btn'),{y:14});gsap.set(A('inq'),{y:10});
    gsap.fromTo('#plate',{scale:1.012,transformOrigin:'55% 45%'},{scale:1,duration:4.5,ease:'power1.out'});
    var t=gsap.timeline({defaults:{ease:'power2.out'}});
    t.to(A('hline'),{scaleX:1,duration:1.1,ease:'power2.inOut'},.2)
     .to(A('logo'),{opacity:1,y:0,duration:.7,stagger:.05},.3)
     .to(A('nav'),{opacity:1,y:0,duration:.5,stagger:.05},.65)
     .to(A('t'),{yPercent:0,duration:.85,stagger:.2,ease:'power3.out'},1.1)
     .to(A('rule'),{scaleX:1,duration:.6},1.95)
     .to(A('para'),{opacity:1,y:0,duration:.6,stagger:.1},2.05)
     .to(stage.querySelectorAll('.abs[data-a="side"]'),{opacity:1,y:0,duration:.55,stagger:.07},2.5)
     .to(stage.querySelectorAll('.px[data-a="side"]'),{scaleX:1,scaleY:1,duration:.6},2.5)
     .to(A('btn'),{opacity:1,y:0,duration:.6},3.4).to(A('inq'),{opacity:1,y:0,duration:.6},3.5);
    return t;
  }
  function start(){
    if(tl)tl.kill();fit();
    if(!window.gsap||matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.remove('js');return;}
    tl=build();
  }
  addEventListener('resize',fit);
  addEventListener('keydown',function(e){if(e.key==='r'||e.key==='R')start();});
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);
})();
