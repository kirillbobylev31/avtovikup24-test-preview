/* Lion Motors D-03 + D-01 (2026-12-24). ASCII-safe. */
(function(){
  'use strict';
  var MAX_URL='https://max.ru/u/f9LHodD0cOKsmGCJOyM8STm9zbR4I1V2DWd02bx7Jj-ZN8kBoaTzhNlpSwA';
  var TG_URL='https://t.me/+79045558666';
  var TEL='tel:+78123366380';
  var isService=!!document.querySelector('.lm-v3-page');
  if(isService) document.body.classList.add('lm24-service');
  function mq(){return window.matchMedia('(max-width:767px)').matches;}

  /* Active menu item highlight (desktop & mobile) */
  (function(){
    var nav=document.querySelector('.main-menu-nav');
    if(!nav) return;
    function norm(p){
      if(!p) return '/';
      p=p.split('#')[0].split('?')[0];
      if(p.length>1 && p.endsWith('/')) p=p.slice(0,-1);
      return p||'/';
    }
    var cur=norm(window.location.pathname);
    if(cur==='/') return;
    var best=null, bestLen=-1, exact=null;
    nav.querySelectorAll('a[href]').forEach(function(a){
      var h=a.getAttribute('href')||'';
      if(!h || h==='#' || h.indexOf('javascript:')===0) return;
      var p;
      try{ p=norm(new URL(h, window.location.origin).pathname); }catch(e){ return; }
      if(p==='/') return;
      if(p===cur){ exact=a; }
      else if(cur.indexOf(p+'/')===0 && p.length>bestLen){ best=a; bestLen=p.length; }
    });
    var hit=exact||best;
    if(hit){
      var li=hit.parentElement;
      var topLi=hit.closest('.main-menu-nav > li');
      if(hit.closest('.dropdown-menu') && li && li.tagName==='LI'){
        li.classList.add('lm24-active-sub');
      }
      if(topLi){ topLi.classList.add('lm24-active'); topLi.classList.add('active'); }
    } else if(isService || /^\/vykup-/.test(cur)){
      var top0=nav.querySelector(':scope > li#element0');
      if(top0){ top0.classList.add('lm24-active'); top0.classList.add('active'); }
    }
  })();

  /* Compact mobile header */
  var menu=document.querySelector('.b-mmenu');
  if(menu){
    var mh=document.createElement('div');
    mh.className='lm24-mhead';
    mh.innerHTML='<button type="button" class="lm24-burger" aria-label="\u041c\u0435\u043d\u044e" aria-expanded="false"><span></span><span></span><span></span></button>'+
      '<a class="lm24-logo" href="/"><img src="/images/logo.png" alt="Lion Motors"></a>'+
      '<a class="lm24-phone" href="'+TEL+'">8 (812) 336 63 80</a>'+
      '<a class="lm24-call" href="'+TEL+'" aria-label="\u041f\u043e\u0437\u0432\u043e\u043d\u0438\u0442\u044c"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></a>';
    menu.insertBefore(mh, menu.firstChild);
    var burger=mh.querySelector('.lm24-burger');
    burger.addEventListener('click',function(){
      var open=menu.classList.toggle('lm24-menu-open');
      mh.classList.toggle('lm24-open',open);
      burger.setAttribute('aria-expanded',open?'true':'false');
      document.body.classList.toggle('lm24-menu-lock',open);
    });
    menu.querySelectorAll('.main-menu-nav > li.dropdown > a.dropdown-toggle').forEach(function(a){
      a.addEventListener('click',function(e){
        if(!mq()||!menu.classList.contains('lm24-menu-open')) return;
        var li=a.parentElement;
        if(li.querySelector(':scope > .dropdown-menu')){
          e.preventDefault(); e.stopPropagation();
          li.classList.toggle('lm24-sub-open');
          li.classList.toggle('open', li.classList.contains('lm24-sub-open'));
        }
      },true);
    });
  }

  /* Bottom mobile bar + MAX/Telegram popover */
  var bar=document.createElement('nav');
  bar.className='lm24-bar'; bar.setAttribute('aria-label','\u0411\u044b\u0441\u0442\u0440\u044b\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044f');
  bar.innerHTML='<a class="lm24-bar-call" href="'+TEL+'"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg><span>\u041f\u043e\u0437\u0432\u043e\u043d\u0438\u0442\u044c</span></a>'+
    '<button type="button" class="lm24-bar-write" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg><span>\u041d\u0430\u043f\u0438\u0441\u0430\u0442\u044c</span></button>'+
    '<button type="button" class="lm24-bar-est"><svg viewBox="0 0 24 24"><path d="M12 2v20M17 6H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/></svg><span>\u041e\u0446\u0435\u043d\u0438\u0442\u044c</span></button>';
  document.body.appendChild(bar);

  var pop=document.createElement('div');
  pop.className='lm24-pop';
  pop.innerHTML='<p class="lm24-pop-t">\u041d\u0430\u043f\u0438\u0448\u0438\u0442\u0435 \u043d\u0430\u043c \u2014 \u043e\u0442\u0432\u0435\u0442\u0438\u043c \u0437\u0430 15\u201330 \u043c\u0438\u043d\u0443\u0442</p><div class="lm24-pop-row">'+
    '<a class="lm24-max" href="'+MAX_URL+'" target="_blank" rel="noopener"><img src="/bitrix/templates/autocity_default/images/max-head.png" alt="">MAX</a>'+
    '<a class="lm24-tg" href="'+TG_URL+'" target="_blank" rel="noopener"><img src="/bitrix/templates/autocity_default/images/Telegram-head.png" alt="">Telegram</a></div>';
  document.body.appendChild(pop);

  var wb=bar.querySelector('.lm24-bar-write');
  function setPop(v){ pop.classList.toggle('lm24-show',v); wb.setAttribute('aria-expanded',v?'true':'false'); document.body.classList.toggle('lm24-pop-open',v); }
  wb.addEventListener('click',function(e){ e.stopPropagation(); setPop(!pop.classList.contains('lm24-show')); });
  document.addEventListener('click',function(e){ if(pop.classList.contains('lm24-show') && !pop.contains(e.target)) setPop(false); });

  function scrollToForm(){
    var t=document.querySelector('#lm-form');
    if(!t) return;
    var head=mq()?62:0;
    var y=t.getBoundingClientRect().top+window.pageYOffset-head-10;
    window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
  }

  /* Bottom bar "Estimate" opens live /include/forms/recall/ Fancybox modal */
  function openRecall(){
    setPop(false);
    if(window.jQuery && jQuery.fancybox){
      var base=(window.app && app.fancyboxOptions && app.fancyboxOptions.popup)
        ? app.fancyboxOptions.popup
        : {padding:0, tpl:{closeBtn:'<a title="Close" class="fancybox-item fancybox-close" href="javascript:;">&#215</a>'}};
      jQuery.fancybox.open(jQuery.extend({}, base, {href:'/include/forms/recall/', type:'ajax', element:null, fixed:true, autoCenter:true}));
    } else {
      window.location.href='/include/forms/recall/';
    }
  }
  bar.querySelector('.lm24-bar-est').addEventListener('click',function(e){ e.preventDefault(); openRecall(); });

  /* Bottom bar hides on scroll down, shows on scroll up */
  (function(){
    var lastY=window.pageYOffset||0, acc=0, hidden=false, ticking=false;
    var TH=12;
    function setHidden(v){
      if(v===hidden) return;
      hidden=v;
      bar.classList.toggle('lm24-bar-off',v);
      document.body.classList.toggle('lm24-bar-hidden',v);
      bar.setAttribute('aria-hidden',v?'true':'false');
    }
    function onScroll(){
      ticking=false;
      var y=Math.max(0, window.pageYOffset||0);
      var dy=y-lastY; lastY=y;
      if(!mq()){ setHidden(false); acc=0; return; }
      if(y<=10){ setHidden(false); acc=0; return; }
      if(pop.classList.contains('lm24-show') || document.body.classList.contains('lm24-menu-lock')){ acc=0; return; }
      if((dy>0 && acc<0) || (dy<0 && acc>0)) acc=0;
      acc+=dy;
      if(acc>TH){ setHidden(true); acc=0; }
      else if(acc<-TH){ setHidden(false); acc=0; }
    }
    window.addEventListener('scroll',function(){ if(!ticking){ ticking=true; window.requestAnimationFrame(onScroll); } },{passive:true});
    window.addEventListener('resize',function(){ if(!mq()) setHidden(false); });
  })();

  /* D-01: Mobile CTA under H1 on 10 service pages (only button + benefits line) */
  if(isService){
    var col=document.querySelector('.lm-hero-in > div:first-child');
    if(col){
      var m=document.createElement('div');
      m.className='lm24-hero-m';
      m.innerHTML='<a class="lm24-est" href="#lm-form">\u041e\u0446\u0435\u043d\u0438\u0442\u044c \u0430\u0432\u0442\u043e</a>'+
        '<p class="lm24-hint">\u041e\u0446\u0435\u043d\u043a\u0430 \u0437\u0430 15\u201330 \u043c\u0438\u043d\u0443\u0442 \u00b7 \u0432\u044b\u0435\u0437\u0434 \u0438 \u044d\u0432\u0430\u043a\u0443\u0430\u0442\u043e\u0440 0 \u20bd \u00b7 24/7</p>';
      col.insertBefore(m,col.firstChild);
      m.querySelector('.lm24-est').addEventListener('click',function(e){ e.preventDefault(); scrollToForm(); });
    }
    document.querySelectorAll('.lm-hero-cta a[href="#lm-form"]').forEach(function(a){
      a.addEventListener('click',function(e){ e.preventDefault(); scrollToForm(); });
    });
  }

  /* Cookie banner accept cleanup */
  var cb=document.getElementById('cookieAccept');
  if(cb) cb.addEventListener('click',function(){ setTimeout(function(){ document.body.classList.remove('cookie-bar-on'); },0); });
})();
