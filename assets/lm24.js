/* LMAC-24 test: Д-03 + Д-01 */
(function(){
  var MAX_URL='https://max.ru/u/f9LHodD0cOKsmGCJOyM8STm9zbR4I1V2DWd02bx7Jj-ZN8kBoaTzhNlpSwA';
  var TG_URL='https://t.me/+79045558666';
  var TEL='tel:+78123366380';
  var A=(window.LM24_ASSETS||'assets/');
  var page=document.body.getAttribute('data-lm24-page')||'';
  var isService=page==='bitykh'||page==='lizing'||page==='estimate'||page==='avtolombard'||!!document.querySelector('.lm-v3-page');
  if(isService) document.body.classList.add('lm24-service');
  function mq(){return window.matchMedia('(max-width:767px)').matches}

  /* активный пункт меню */
  if(isService){
    var top=document.querySelector('.main-menu-nav > li#element0');
    if(top){ top.classList.add('lm24-active'); top.classList.add('active'); }
    var path=page==='bitykh'?'vykup-bitykh-avtomobiley':'vykup-avto-iz-lizinga';
    document.querySelectorAll('.main-menu-nav a[href*="'+path+'"]').forEach(function(a){ if(a.parentElement.tagName==='LI' && a.closest('.dropdown-menu')) a.parentElement.classList.add('lm24-active-sub'); });
  }

  /* компактная мобильная шапка */
  var menu=document.querySelector('.b-mmenu');
  if(menu){
    var mh=document.createElement('div');
    mh.className='lm24-mhead';
    mh.innerHTML='<button type="button" class="lm24-burger" aria-label="Меню" aria-expanded="false"><span></span><span></span><span></span></button>'+
      '<a class="lm24-logo" href="index.html"><img src="'+A+'images/logo.png" alt="Lion Motors"></a>'+
      '<a class="lm24-phone" href="'+TEL+'">8 (812) 336 63 80</a>'+
      '<a class="lm24-call" href="'+TEL+'" aria-label="Позвонить"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></a>';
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
        if(li.querySelector(':scope > .dropdown-menu')){ e.preventDefault(); e.stopPropagation(); li.classList.toggle('lm24-sub-open'); li.classList.toggle('open', li.classList.contains('lm24-sub-open')); }
      },true);
    });
  }

  /* нижняя панель + поповер */
  var bar=document.createElement('nav');
  bar.className='lm24-bar'; bar.setAttribute('aria-label','Быстрые действия');
  bar.innerHTML='<a class="lm24-bar-call" href="'+TEL+'"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg><span>Позвонить</span></a>'+
    '<button type="button" class="lm24-bar-write" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg><span>Написать</span></button>'+
    '<button type="button" class="lm24-bar-est"><svg viewBox="0 0 24 24"><path d="M12 2v20M17 6H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/></svg><span>Оценить</span></button>';
  document.body.appendChild(bar);
  var pop=document.createElement('div');
  pop.className='lm24-pop';
  pop.innerHTML='<p class="lm24-pop-t">Напишите нам — ответим за 15–30 минут</p><div class="lm24-pop-row">'+
    '<a class="lm24-max" href="'+MAX_URL+'" target="_blank" rel="noopener"><img src="'+A+'bitrix/templates/autocity_default/images/max-head.png" alt="">MAX</a>'+
    '<a class="lm24-tg" href="'+TG_URL+'" target="_blank" rel="noopener"><img src="'+A+'bitrix/templates/autocity_default/images/Telegram-head.png" alt="">Telegram</a></div>';
  document.body.appendChild(pop);
  var wb=bar.querySelector('.lm24-bar-write');
  function setPop(v){ pop.classList.toggle('lm24-show',v); wb.setAttribute('aria-expanded',v?'true':'false'); document.body.classList.toggle('lm24-pop-open',v); }
  wb.addEventListener('click',function(e){ e.stopPropagation(); setPop(!pop.classList.contains('lm24-show')); });
  document.addEventListener('click',function(e){ if(pop.classList.contains('lm24-show') && !pop.contains(e.target)) setPop(false); });

  function findForm(){
    if(isService) return document.querySelector('#lm-form');
    var f=document.querySelector('form input[type=submit], form button[type=submit], form .btn');
    if(f){ var fm=f.closest('form'); var box=fm.closest('.banner, .slider, section, .container')||fm; return fm; }
    return document.querySelector('form');
  }
  function scrollToForm(){
    var t=findForm(); if(!t) return;
    var head=mq()?62:0;
    var y=t.getBoundingClientRect().top+window.pageYOffset-head-10;
    window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
    setTimeout(function(){ var inp=t.querySelector('input[type=text], input[type=tel], input:not([type=hidden]):not([type=checkbox]):not([type=submit])'); if(inp && !mq()) inp.focus({preventScroll:true}); },700);
  }
  /* v3: «Оценить» в нижней панели открывает модалку «Обратный звонок» (/include/forms/recall/) — локальная копия для теста */
  function openRecall(){
    setPop(false);
    if(window.jQuery && jQuery.fancybox){
      var base=(window.app && app.fancyboxOptions && app.fancyboxOptions.popup) ? app.fancyboxOptions.popup : {padding:0, tpl:{closeBtn:'<a title="Close" class="fancybox-item fancybox-close" href="javascript:;">&#215</a>'}};
        jQuery.fancybox.open(jQuery.extend({}, base, {href:'assets/recall-modal.html', type:'ajax', element:null}));
    }
  }
  window.LM24_openRecall=openRecall;
  bar.querySelector('.lm24-bar-est').addEventListener('click',function(e){ e.preventDefault(); openRecall(); });
  document.addEventListener('click',function(e){
    var a=e.target.closest && e.target.closest('a[href*="include/forms/recall"]');
    if(!a) return;
    e.preventDefault(); e.stopImmediatePropagation();
    openRecall();
  },true);


  /* нижняя панель: прячется при прокрутке вниз, возвращается при прокрутке вверх */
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

  /* Д-01 мобильный CTA в первом экране услуги */
  if(isService){
    var col=document.querySelector('.lm-hero-in > div:first-child');
    if(col){
      var m=document.createElement('div');
      m.className='lm24-hero-m';
      m.innerHTML='<a class="lm24-est" href="#lm-form">Оценить авто</a>'+
        '<p class="lm24-hint">Оценка за 15–30 минут · выезд и эвакуатор 0 ₽ · 24/7</p>';
      col.insertBefore(m,col.firstChild);
      m.querySelector('.lm24-est').addEventListener('click',function(e){ e.preventDefault(); scrollToForm(); });
    }
    document.querySelectorAll('.lm-hero-cta a[href="#lm-form"]').forEach(function(a){ a.addEventListener('click',function(e){ e.preventDefault(); scrollToForm(); }); });
  }

  /* куки: компактный текст */
  var cw=document.getElementById('cookieWindow');
  if(cw){
    var p=cw.querySelector('p');
    /* v2: полный оригинальный текст cookie-баннера с живого сайта сохранён */
    var cb=document.getElementById('cookieAccept');
    if(cb) cb.addEventListener('click',function(){ setTimeout(function(){ document.body.classList.remove('cookie-bar-on'); },0); });
  }

  /* тестовый режим форм: ничего не отправляем на живой сайт */
  var toast=document.createElement('div'); toast.className='lm24-toast'; toast.setAttribute('role','status');
  toast.innerHTML='<b>Тестовый режим</b>Форма заполнена корректно, заявка на живой сайт не отправлялась.<br><button type="button">Понятно</button>';
  var bd=document.createElement('div'); bd.className='lm24-backdrop';
  document.body.appendChild(bd); document.body.appendChild(toast);
  function hide(){ toast.classList.remove('lm24-show'); bd.classList.remove('lm24-show'); }
  toast.querySelector('button').addEventListener('click',hide); bd.addEventListener('click',hide);
  function isLivePost(u){ try{ var a=new URL(u, location.href); return a.origin===location.origin || /(^|\\.)avtovikup24\\.com$/.test(a.hostname); }catch(e){ return true } }
  function showTest(form){
    var ok=true;
    if(form && form.querySelector){
      form.querySelectorAll('input,textarea').forEach(function(i){
        if(i.type==='hidden'||i.name==='lg_hp') return;
        if(i.type==='checkbox'){ if(i.required && !i.checked) ok=false; return; }
        if(/phone|tel/i.test(i.name+' '+i.type+' '+i.id) && (i.value.replace(/\D/g,'').length<10)) ok=false;
      });
    }
    toast.querySelector('b').nextSibling; 
    toast.innerHTML=(ok?'<b>Тестовый режим</b>Форма заполнена корректно, заявка на живой сайт не отправлялась.':'<b>Тестовый режим</b>Заполните телефон и обязательные поля. Заявка на живой сайт не отправлялась.')+'<br><button type="button">Понятно</button>';
    toast.querySelector('button').addEventListener('click',hide);
    toast.classList.add('lm24-show'); bd.classList.add('lm24-show');
  }
  window.LM24_showTest=showTest;
  document.addEventListener('submit',function(e){ e.preventDefault(); e.stopImmediatePropagation(); showTest(e.target); },true);
  document.addEventListener('click',function(e){
    var b=e.target.closest && e.target.closest('form button, form input[type=submit], form input[type=button], form .btn');
    if(!b) return;
    var f=b.closest('form'); if(!f) return;
    if(b.tagName==='BUTTON' && (b.getAttribute('type')||'submit')!=='submit' && !b.classList.contains('btn')) return;
    e.preventDefault(); e.stopImmediatePropagation(); showTest(f);
  },true);
  var xo=XMLHttpRequest.prototype.open, xs=XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open=function(m,u){ this.__lm24post=String(m).toUpperCase()==='POST' && isLivePost(u); return xo.apply(this,arguments); };
  XMLHttpRequest.prototype.send=function(){ if(this.__lm24post){ showTest(null); return; } return xs.apply(this,arguments); };
  if(window.fetch){ var of=window.fetch; window.fetch=function(u,o){ if(o && String(o.method||'GET').toUpperCase()==='POST' && isLivePost(typeof u==='string'?u:(u&&u.url))){ showTest(null); return Promise.resolve(new Response('{}',{status:200})); } return of.apply(this,arguments); }; }
  document.querySelectorAll('form').forEach(function(f){ f.setAttribute('action','#'); });
})();
