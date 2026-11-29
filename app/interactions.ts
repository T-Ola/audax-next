// @ts-nocheck
/* Page interactions. Runs from a client component after React hydrates the page. */
export function initInteractions(){

(function(){
  var r=document.getElementById('plansRight'),m=document.getElementById('planMonth'),x=document.getElementById('planSix'),p=document.getElementById('mgmtPrice');
  if(!r||!m||!x||!p||r.dataset.ready)return;r.dataset.ready='1';
  function set(mode){
    var six=mode==='six';
    r.setAttribute('data-mode',mode);
    p.textContent=six?'$1,350':'$1,800';
    m.classList.toggle('on',!six);x.classList.toggle('on',six);
    m.setAttribute('aria-pressed',String(!six));x.setAttribute('aria-pressed',String(six));
  }
  m.addEventListener('click',function(){set('month')});
  x.addEventListener('click',function(){set('six')});
})();

(function(){
  var view=document.getElementById('phonesView'),track=document.getElementById('phonesTrack'),dots=document.getElementById('phonesDots'),
      prev=document.getElementById('phonesPrev'),next=document.getElementById('phonesNext');
  if(!view||!track||!prev||!next||track.dataset.ready)return;track.dataset.ready='1';
  var cards=[].slice.call(track.children),n=cards.length,idx=0,gap=28;
  function per(){var w=window.innerWidth;return w>960?3:(w>620?2:1)}
  function pages(){return Math.ceil(n/per())}
  function maxIdx(){return Math.max(0,n-per())}
  function build(){
    dots.innerHTML='';
    for(var i=0;i<pages();i++){(function(i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Page '+(i+1));b.addEventListener('click',function(){go(i*per())});dots.appendChild(b)})(i)}
  }
  function go(i){
    idx=Math.min(Math.max(0,i),maxIdx());
    var step=cards[0].getBoundingClientRect().width+gap;
    track.style.transform='translateX('+(-idx*step)+'px)';
    var page=Math.min(pages()-1,Math.round(idx/per()));
    if(idx===maxIdx())page=pages()-1;
    [].forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===page)});
    prev.disabled=idx<=0;next.disabled=idx>=maxIdx();
  }
  prev.addEventListener('click',function(){go(idx-per())});
  next.addEventListener('click',function(){go(idx+per())});
  window.addEventListener('resize',function(){build();go(idx)});
  var sx=null,sy=null;
  view.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
  view.addEventListener('touchend',function(e){
    if(sx===null)return;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){dx<0?go(idx+per()):go(idx-per())}
  },{passive:true});
  cards.forEach(function(c){
    var sc=c.querySelector('.phone-screen');
    function touched(){c.classList.add('touched')}
    sc.addEventListener('scroll',touched,{passive:true});
    sc.addEventListener('wheel',touched,{passive:true});
    sc.addEventListener('touchmove',touched,{passive:true});
    sc.addEventListener('pointerdown',touched);
    sc.addEventListener('keydown',touched);
  });
  build();go(0);
})();

(function(){
  var $=function(i){return document.getElementById(i)};
  var aov=$('roiAov'),cr=$('roiCr'),list=$('roiList'),out=$('roiOut');
  if(!aov||!cr||!list||!out||out.dataset.ready)return;out.dataset.ready='1';
  var usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}),num=new Intl.NumberFormat('en-US');
  var cur=0,raf=0;
  function fill(el){el.style.setProperty('--p',((el.value-el.min)/(el.max-el.min)*100)+'%')}
  function tween(to){
    cancelAnimationFrame(raf);var from=cur,t0=null;
    function step(t){if(!t0)t0=t;var k=Math.min((t-t0)/350,1),e=1-Math.pow(1-k,3);cur=from+(to-from)*e;out.textContent=usd.format(cur);if(k<1)raf=requestAnimationFrame(step)}
    raf=requestAnimationFrame(step);
  }
  function calc(){
    var a=+aov.value,c=+cr.value,l=+list.value,orders=l*c/100,m=orders*a;
    $('roiAovV').textContent=usd.format(a);$('roiCrV').textContent=c.toFixed(1)+'%';$('roiListV').textContent=num.format(l);
    $('roiOrders').textContent=num.format(Math.round(orders));$('roiYear').textContent=usd.format(m*12);
    [aov,cr,list].forEach(fill);tween(m);
  }
  [aov,cr,list].forEach(function(e){e.addEventListener('input',calc)});
  calc();
})();

(function(){
  [].forEach.call(document.querySelectorAll('.case'),function(root){
  var view=root.querySelector('.phones-view'),track=root.querySelector('.phones-track'),dots=root.querySelector('.phones-dots'),
      prev=root.querySelector('.cs-prev'),next=root.querySelector('.cs-next');
  if(!view||!track||!prev||!next||!dots||track.dataset.ready)return;track.dataset.ready='1';
  var cards=[].slice.call(track.children),n=cards.length,idx=0,gap=28;
  function per(){var w=window.innerWidth;return w>960?3:(w>620?2:1)}
  function pages(){return Math.ceil(n/per())}
  function maxIdx(){return Math.max(0,n-per())}
  function build(){dots.innerHTML='';for(var i=0;i<pages();i++){(function(i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Page '+(i+1));b.addEventListener('click',function(){go(i*per())});dots.appendChild(b)})(i)}}
  function go(i){
    idx=Math.min(Math.max(0,i),maxIdx());
    var step=cards[0].getBoundingClientRect().width+gap;
    track.style.transform='translateX('+(-idx*step)+'px)';
    var page=idx===maxIdx()?pages()-1:Math.min(pages()-1,Math.round(idx/per()));
    [].forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===page)});
    prev.disabled=idx<=0;next.disabled=idx>=maxIdx();
  }
  prev.addEventListener('click',function(){go(idx-per())});
  next.addEventListener('click',function(){go(idx+per())});
  window.addEventListener('resize',function(){build();go(idx)});
  var sx=null,sy=null;
  view.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
  view.addEventListener('touchend',function(e){if(sx===null)return;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){dx<0?go(idx+per()):go(idx-per())}},{passive:true});
  cards.forEach(function(c){var sc=c.querySelector('.phone-screen');function t(){c.classList.add('touched')}
    sc.addEventListener('scroll',t,{passive:true});sc.addEventListener('wheel',t,{passive:true});sc.addEventListener('touchmove',t,{passive:true});sc.addEventListener('pointerdown',t);sc.addEventListener('keydown',t)});
  build();go(0);
  });
})();

/* Mobile sticky CTA: shows after the hero button scrolls away, hides at the final CTA */
(function(){
  var bar=document.getElementById('mCta'),hero=document.getElementById('heroCta'),fin=document.getElementById('book');
  if(!bar||!hero||!('IntersectionObserver' in window)||bar.dataset.ready)return;bar.dataset.ready='1';
  var link=bar.querySelector('a'),heroGone=false,finVisible=false;
  function upd(){
    var on=heroGone&&!finVisible;
    bar.classList.toggle('show',on);
    bar.setAttribute('aria-hidden',String(!on));
    if(link)link.tabIndex=on?0:-1;
  }
  new IntersectionObserver(function(e){heroGone=!e[0].isIntersecting&&e[0].boundingClientRect.top<0;upd()}).observe(hero);
  if(fin)new IntersectionObserver(function(e){finVisible=e[0].isIntersecting;upd()},{rootMargin:'0px 0px -10% 0px'}).observe(fin);
})();

/* Swipe rows on mobile: progress dots under each horizontal card row */
(function(){
  var mq=window.matchMedia('(max-width:620px)');
  [].forEach.call(document.querySelectorAll('.services,.pillars,.stats,.reviews'),function(row){
    if(row.dataset.ready)return;row.dataset.ready='1';
    var kids=[].slice.call(row.children),dots=document.createElement('div');
    dots.className='swipe-dots';dots.setAttribute('aria-hidden','true');
    kids.forEach(function(){dots.appendChild(document.createElement('i'))});
    row.parentNode.insertBefore(dots,row.nextSibling);
    function upd(){
      if(!mq.matches)return;
      var w=kids[0].getBoundingClientRect().width+12,i=Math.round(row.scrollLeft/w);
      if(row.scrollLeft+row.clientWidth>=row.scrollWidth-4)i=kids.length-1;
      [].forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===i)});
    }
    row.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});
    upd();
  });
})();

/* Light / dark toggle: remembers the visitor's choice, otherwise follows the device */
(function(){
  var btn=document.getElementById('themeToggle'),root=document.documentElement;
  if(!btn||btn.dataset.ready)return;btn.dataset.ready='1';
  var meta=document.querySelectorAll('meta[name="theme-color"]');
  function saved(){try{return localStorage.getItem('theme')}catch(e){return null}}
  function apply(t){
    root.setAttribute('data-theme',t);
    btn.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');
    [].forEach.call(meta,function(m){m.setAttribute('content',t==='dark'?'#111111':'#F7F6F2')});
  }
  var mq=window.matchMedia('(prefers-color-scheme: light)');
  apply(root.getAttribute('data-theme')||(mq.matches?'light':'dark'));
  btn.addEventListener('click',function(){
    var t=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.classList.add('theme-anim');apply(t);
    try{localStorage.setItem('theme',t)}catch(e){}
    setTimeout(function(){root.classList.remove('theme-anim')},450);
  });
  var onSys=function(e){if(!saved())apply(e.matches?'light':'dark')};
  mq.addEventListener?mq.addEventListener('change',onSys):mq.addListener(onSys);
})();


/* Sticky header: hairline border once the page scrolls */
(function(){
  var h=document.querySelector('.site-head');
  if(!h||h.dataset.ready)return;h.dataset.ready='1';
  function upd(){h.classList.toggle('scrolled',window.scrollY>8)}
  window.addEventListener('scroll',upd,{passive:true});upd();
})();
}
