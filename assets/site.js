/* UniVerse v11 — global chrome: search, a11y (zoom + contrast), cookie banner, sticky apply chip. Language-aware (ar/en). */
(function(){
var EN=document.documentElement.lang==='en';
var T=EN?{
  search:'Search',zin:'Increase font size',zout:'Decrease font size',zreset:'Default font size',
  hc:'High contrast',
  ck:'We use cookies to improve your experience on our site. By continuing to browse you agree to our <a href="legal.html#privacy">privacy policy</a>.',
  ok:'Got it',apply:'Apply Now'
}:{
  search:'بحث',zin:'تكبير الخط',zout:'تصغير الخط',zreset:'الحجم الافتراضي',
  hc:'تباين أعلى',
  ck:'نستخدم ملفات تعريف الارتباط لتحسين تجربتك على موقعنا. بمتابعة التصفح أنت توافق على <a href="legal.html#privacy">سياسة الخصوصية</a>.',
  ok:'موافق',apply:'قدّم الآن'
};
var reduced=false;
try{reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}

// 1) real search submit from the overlay
var si=document.getElementById('srchInput');
if(si){
  var go=function(){var q=si.value.trim();if(q)location.href='search.html?q='+encodeURIComponent(q)};
  var fld=si.closest('.fld');
  if(fld){var b=document.createElement('button');b.className='srch-go';b.textContent=T.search;b.type='button';b.onclick=go;fld.appendChild(b);}
}
// 2) font-size + contrast accessibility controls in the utility bar
var ul=document.querySelector('.u-l');
if(ul){
  var wrap=document.createElement('span');wrap.className='u-a11y';
  wrap.innerHTML='<button type="button" data-z="out" aria-label="'+T.zout+'" title="'+T.zout+'">A−</button><button type="button" data-z="reset" aria-label="'+T.zreset+'" title="'+T.zreset+'">A</button><button type="button" data-z="in" aria-label="'+T.zin+'" title="'+T.zin+'">A+</button><button type="button" data-hc="1" aria-label="'+T.hc+'" title="'+T.hc+'" class="hcbtn"><svg viewBox="0 0 24 24" width="13" height="13"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/></svg></button>';
  ul.insertBefore(wrap,ul.firstChild);
  var zs=[1,1.125,1.25],cur=0;
  try{cur=parseInt(localStorage.getItem('uv_zi')||'0',10);if(!(cur>=0&&cur<=2))cur=0;}catch(e){}
  var apply=function(){document.body.style.zoom=zs[cur];try{localStorage.setItem('uv_zi',String(cur));}catch(e){}};
  if(cur)apply();
  var hc=false;
  try{hc=localStorage.getItem('uv_hc')==='1';}catch(e){}
  var applyHc=function(){document.documentElement.classList.toggle('hc',hc);wrap.querySelector('.hcbtn').classList.toggle('on',hc);};
  applyHc();
  wrap.addEventListener('click',function(e){
    var t=e.target.closest('[data-z],[data-hc]');if(!t)return;
    if(t.hasAttribute('data-hc')){hc=!hc;applyHc();try{localStorage.setItem('uv_hc',hc?'1':'0');}catch(e){}return;}
    var z=t.getAttribute('data-z');
    if(z==='in')cur=Math.min(2,cur+1);else if(z==='out')cur=Math.max(0,cur-1);else cur=0;
    apply();
  });
}
// 3) cookie consent banner
try{if(!localStorage.getItem('uv_ck')){
  var cb=document.createElement('div');cb.className='ck';cb.setAttribute('role','region');cb.setAttribute('aria-label','cookies');
  cb.innerHTML='<p>'+T.ck+'</p><button type="button">'+T.ok+'</button>';
  cb.querySelector('button').onclick=function(){cb.classList.add('hide');document.documentElement.classList.remove('ck-on');try{localStorage.setItem('uv_ck','1');}catch(e){}};
  document.body.appendChild(cb);
  setTimeout(function(){cb.classList.add('show');document.documentElement.classList.add('ck-on');try{document.documentElement.style.setProperty('--ck-h',cb.offsetHeight+'px');}catch(e){}},reduced?0:900);
}}catch(e){}
// 4) sticky apply chip (everywhere except the application and admission pages)
var page=location.pathname.split('/').pop()||'landing.html';
if(page!=='admission.html'&&page!=='apply.html'){
  var ap=document.createElement('a');ap.href='apply.html';ap.className='apply-chip';
  ap.innerHTML=T.apply+'<svg viewBox="0 0 24 24"><path d="M19 12H5m7-7-7 7 7 7"/></svg>';
  if(EN)ap.querySelector('svg').style.transform='scaleX(-1)';
  document.body.appendChild(ap);
  var lastY=scrollY;
  addEventListener('scroll',function(){
    var y=scrollY,down=y>lastY+4,up=y<lastY-4;lastY=y;
    if(y<=650||down)ap.classList.remove('show');
    else if(up)ap.classList.add('show');
  },{passive:true});
}
})();

/* ===== v12: mobile drawer nav + table scroll wrapping ===== */
(function(){
var EN=document.documentElement.lang==='en';
var L=EN?{menu:'Menu',close:'Close',quick:'Quick links',apply:'Apply Now',login:'Sign in'}:{menu:'القائمة',close:'إغلاق',quick:'روابط سريعة',apply:'قدّم الآن',login:'تسجيل الدخول'};

// 1) wrap wide tables so they scroll inside their card instead of breaking the page
document.querySelectorAll('table').forEach(function(t){
  if(t.closest('.tblw')||t.closest('#srch')||t.closest('.mdraw'))return;
  var d=document.createElement('div');d.className='tblw';
  t.parentNode.insertBefore(d,t);d.appendChild(t);
});

// 2) hamburger + slide-in drawer built from the existing desktop nav markup
var mast=document.querySelector('.mast');
if(!mast)return;
var btn=document.createElement('button');
btn.className='mbtn';btn.type='button';btn.setAttribute('aria-label',L.menu);
btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
mast.appendChild(btn);

var back=document.createElement('div');back.className='mback';
var dr=document.createElement('nav');dr.className='mdraw';dr.setAttribute('aria-label',L.menu);
document.body.appendChild(back);document.body.appendChild(dr);

// header
var dh=document.createElement('div');dh.className='md-h';
dh.innerHTML='<span class="wm"><b>Uni</b><span>Verse</span></span>';
var x=document.createElement('button');x.className='md-x';x.type='button';x.setAttribute('aria-label',L.close);
x.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
dh.appendChild(x);dr.appendChild(dh);
var body=document.createElement('div');body.className='md-b';dr.appendChild(body);

// groups cloned from .mnav
var mnav=document.querySelector('.mnav');
if(mnav){
  mnav.querySelectorAll(':scope > div').forEach(function(g){
    var nl=g.querySelector(':scope > .nl');var dd=g.querySelector(':scope > .dd');
    if(!nl)return;
    if(!dd&&nl.tagName==='A'){
      var top=document.createElement('a');top.className='md-top';top.href=nl.getAttribute('href');
      top.textContent=nl.textContent.trim();
      top.innerHTML+='<svg viewBox="0 0 24 24"><path d="M19 12H5m7-7-7 7 7 7"/></svg>';
      if(EN)top.querySelector('svg').style.transform='scaleX(-1)';
      body.appendChild(top);return;
    }
    if(!dd)return;
    var grp=document.createElement('div');grp.className='mg';
    var gb=document.createElement('button');gb.type='button';
    gb.textContent=nl.textContent.trim();
    gb.innerHTML+='<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';
    var list=document.createElement('div');list.className='md-l';
    var li=document.createElement('div');li.className='md-li';
    dd.querySelectorAll('a').forEach(function(a){
      var c=document.createElement('a');c.href=a.getAttribute('href');
      var clone=a.cloneNode(true);
      clone.querySelectorAll('small').forEach(function(s){s.remove();});
      c.textContent=clone.textContent.trim();
      li.appendChild(c);
    });
    list.appendChild(li);grp.appendChild(gb);grp.appendChild(list);
    gb.addEventListener('click',function(){grp.classList.toggle('open');});
    body.appendChild(grp);
  });
}

// quick utility links
var util=document.querySelector('.util nav');
if(util){
  var qu=document.createElement('div');qu.className='md-util';
  qu.setAttribute('aria-label',L.quick);
  util.querySelectorAll('a').forEach(function(a){
    var c=document.createElement('a');c.href=a.getAttribute('href');c.textContent=a.textContent.trim();
    qu.appendChild(c);
  });
  body.appendChild(qu);
}

// actions: apply + login + language switch
var acts=document.createElement('div');acts.className='md-a';
var ap=document.createElement('a');ap.className='md-apply';ap.href='apply.html';ap.textContent=L.apply;
acts.appendChild(ap);
var login=document.querySelector('.macts .btn-login');
if(login){var lg=document.createElement('a');lg.className='md-login';lg.href=login.getAttribute('href');lg.textContent=login.textContent.trim();acts.appendChild(lg);}
var lang=document.querySelector('.u-lang');
if(lang){var la=document.createElement('a');la.className='md-lang';la.href=lang.getAttribute('href');la.textContent=lang.textContent.trim();acts.appendChild(la);}
dr.appendChild(acts);

// open/close wiring
var root=document.documentElement;
function mf(){return [].slice.call(dr.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')).filter(function(e){return e.offsetParent!==null;});}
function open(){root.classList.add('mopen');btn.setAttribute('aria-expanded','true');setTimeout(function(){var f=mf();(f[0]||x).focus();},80);}
function close(){var inDrawer=dr.contains(document.activeElement);root.classList.remove('mopen');btn.setAttribute('aria-expanded','false');if(inDrawer||document.activeElement===document.body)btn.focus();}
btn.setAttribute('aria-expanded','false');
btn.addEventListener('click',function(){root.classList.contains('mopen')?close():open();});
back.addEventListener('click',close);
x.addEventListener('click',close);
dr.addEventListener('click',function(e){if(e.target.closest('a'))close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
dr.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var f=mf();if(!f.length)return;var a=document.activeElement,first=f[0],last=f[f.length-1];if(e.shiftKey&&a===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&a===last){e.preventDefault();first.focus();}});
})();

/* v12.1: abbreviate long EN weekday headers on narrow screens */
(function(){
if(document.documentElement.lang!=='en')return;
function abbr(){var small=innerWidth<560;document.querySelectorAll('.cal .dh').forEach(function(d){
  if(!d.dataset.full)d.dataset.full=d.textContent;
  d.textContent=small?d.dataset.full.slice(0,3):d.dataset.full;
});}
abbr();addEventListener('resize',abbr,{passive:true});
// calendar grid may render after this script; re-run shortly after load
setTimeout(abbr,300);setTimeout(abbr,1200);
})();

/* ===== v25: inner-page motion layer ===== */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page=(location.pathname.split('/').pop()||'').replace('.html','');

  /* page transitions: fade in on load, fade out on internal links */
  if(!RM){
    document.documentElement.classList.remove('pt-pre');
    addEventListener('pageshow',function(){document.documentElement.classList.remove('pt-out')});
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href]');
      if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      if(a.target&&a.target!=='_self')return;if(a.hasAttribute('download'))return;
      var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^(mailto:|tel:|javascript:)/i.test(h))return;
      var u;try{u=new URL(a.href,location.href)}catch(x){return}
      if(u.origin!==location.origin&&location.protocol!=='file:')return;
      if(u.pathname===location.pathname&&u.hash)return;
      if(!/\.html?$|\/$/.test(u.pathname))return;
      e.preventDefault();document.documentElement.classList.add('pt-out');
      setTimeout(function(){location.href=a.href},200);
    });
  }

  /* hero content drift + fade on scroll */
  var pw=document.querySelector('.phead .wrap');
  if(pw&&!RM){
    var tick=false;
    addEventListener('scroll',function(){
      if(tick)return;tick=true;
      requestAnimationFrame(function(){
        tick=false;var y=scrollY;if(y>760)return;
        pw.style.transform='translateY('+(y*.16).toFixed(1)+'px)';
        pw.style.opacity=(1-Math.min(y/620,1)*.55).toFixed(2);
      });
    },{passive:true});
  }

  /* staggered reveal per group */
  var seen=new Map();
  document.querySelectorAll('.rv').forEach(function(el){
    var p=el.parentNode;var n=seen.get(p)||0;seen.set(p,n+1);
    el.style.transitionDelay=Math.min(n*.08,.4)+'s';
  });

  /* counters on content pages */
  var CP={about:1,faculties:1,admission:1,research:1,'campus-life':1,medical:1,alumni:1};
  if(CP[page]&&!RM){
    var re=/^([+]?)([\d\u0660-\u0669][\d\u0660-\u0669,\u066c]*(?:\.[\d\u0660-\u0669]+)?)\s*([+%\u066a]?)$/;
    var cands=[];
    document.querySelectorAll('main b,main strong,main span,main div,main bdi,section b,section strong,section span,section div,section bdi').forEach(function(el){
      if(el.children.length||el.dataset.count||el.dataset.cdone)return;
      if(el.closest('header,footer,table,form,nav,.util,.crumb,.tl-item,.yr,.stp,.mn,.mock,.bigmock,.bm,.mock-float,[class*="date"],[class*="day"]'))return;
      var t=el.textContent.trim();if(t.length>9)return;var m=t.match(re);if(!m)return;
      var raw=m[2];if(/^0\d/.test(raw)||/^[\u0660]\d/.test(raw))return;
      var fs=parseFloat(getComputedStyle(el).fontSize);if(fs<26)return;
      var arabic=/[\u0660-\u0669]/.test(raw);
      var digits=raw.replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[,\u066c]/g,'');
      var val=parseFloat(digits);if(isNaN(val))return;
      if(!m[3]&&!m[1]&&raw.indexOf(',')<0&&val>=1900&&val<=2100)return;
      cands.push({el:el,pre:m[1],suf:m[3],val:val,arabic:arabic,comma:/[,\u066c]/.test(raw),orig:t});
    });
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;io.unobserve(e.target);
      var c=e.target._c;var el=c.el;el.dataset.cdone='1';
      el.style.minWidth=el.getBoundingClientRect().width+'px';el.style.display='inline-block';
      var t0=performance.now(),dur=1500;
      function fmt(n){var s=String(Math.round(n));if(c.comma)s=s.replace(/\B(?=(\d{3})+(?!\d))/g,',');
        if(c.arabic)s=s.replace(/\d/g,function(d){return String.fromCharCode(1632+ +d)});return c.pre+s+c.suf}
      (function step(t){var p=Math.min((t-t0)/dur,1),ease=1-Math.pow(1-p,3);
        el.textContent=p<1?fmt(c.val*ease):c.orig;if(p<1)requestAnimationFrame(step)})(t0);
    })},{threshold:.6});
    cands.forEach(function(c){c.el._c=c;io.observe(c.el)});
  }

  /* sliders */
  document.querySelectorAll('[data-slider]').forEach(function(tr){
    tr.classList.add('sl-track');
    var nav=document.createElement('div');nav.className='sl-nav';
    var EN=document.documentElement.lang==='en';
    var rtl=getComputedStyle(tr).direction==='rtl';
    function mk(lbl,dir,path){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',lbl);
      b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>';
      b.addEventListener('click',function(){var f=tr.querySelector('figure,.sl-item');var w=f?f.getBoundingClientRect().width+18:tr.clientWidth*.8;
        tr.scrollBy({left:dir*(rtl?-1:1)*w,behavior:'smooth'})});return b}
    var prev=mk(EN?'Previous':'السابق',-1,'M9 6l6 6-6 6');var next=mk(EN?'Next':'التالي',1,'M15 6l-6 6 6 6');
    if(rtl){prev.innerHTML='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';next.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>'}
    else{prev.innerHTML='<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>';next.innerHTML='<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>'}
    nav.appendChild(prev);nav.appendChild(next);tr.parentNode.insertBefore(nav,tr.nextSibling);
    function upd(){var max=tr.scrollWidth-tr.clientWidth-2;var x=Math.abs(tr.scrollLeft);
      prev.disabled=x<=2;next.disabled=x>=max}
    tr.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
  });
})();

/* ===== v26: in-page section navigator with scroll-spy ===== */
(function(){
  var page=(location.pathname.split('/').pop()||'').replace('.html','');
  var EN=document.documentElement.lang==='en';
  var C={
    about:[['vision','الرؤية والرسالة','Vision & Mission'],['history','ما نبنيه','What We Build'],['leaders','القيادات','Leadership'],['accred','الجودة والتميّز','Quality & Excellence']],
    faculties:[['eng','الهندسة والحاسبات','Engineering & Computing']],
    admission:[['steps','خطوات التقديم','Application Steps'],['fees','المصروفات والمنح','Fees & Scholarships'],['faq','الأسئلة الشائعة','FAQ']],
    research:[['centers','المراكز البحثية','Research Centers'],['journal','المجلة العلمية','Journal'],['pubs','المنشورات','Publications']],
    'campus-life':[['facilities','المرافق','Facilities'],['gallery','المعرض','Gallery'],['activities','الأنشطة','Activities']],
    alumni:[['services','الخدمات','Services'],['jobs','الوظائف','Jobs']],
    contact:[['offices','الإدارات','Offices'],['map','الخريطة','Map'],['write','أرسل رسالتك','Write to us']]
  };
  var cfg=C[page];var ph=document.querySelector('section.phead');if(!cfg||!ph)return;
  var items=cfg.filter(function(c){return document.getElementById(c[0])});if(items.length<2)return;
  var nav=document.createElement('nav');nav.className='subnav';nav.setAttribute('aria-label',EN?'On this page':'في هذه الصفحة');
  var w=document.createElement('div');w.className='wrap';
  var l=document.createElement('span');l.className='sn-l';l.textContent=EN?'ON THIS PAGE':'في هذه الصفحة';w.appendChild(l);
  items.forEach(function(c){var a=document.createElement('a');a.href='#'+c[0];a.textContent=EN?c[2]:c[1];a.dataset.t=c[0];w.appendChild(a)});
  nav.appendChild(w);ph.parentNode.insertBefore(nav,ph.nextSibling);
  var mast=document.getElementById('mast');
  function pos(){nav.style.top=Math.max((mast?mast.getBoundingClientRect().height:80)-1,0)+'px';nav.classList.toggle('stuck',nav.getBoundingClientRect().top<=parseFloat(nav.style.top)+1)}
  pos();addEventListener('resize',pos);addEventListener('scroll',pos,{passive:true});
  var links=[].slice.call(w.querySelectorAll('a'));
  function spy(){var y=scrollY+170,cur=null;items.forEach(function(c){var e=document.getElementById(c[0]);if(e&&e.getBoundingClientRect().top+scrollY<=y)cur=c[0]});
    links.forEach(function(a){var on=a.dataset.t===cur;a.classList.toggle('on',on);if(on&&w.scrollWidth>w.clientWidth){var o=a.offsetLeft-w.clientWidth/2+a.clientWidth/2;w.scrollTo({left:o,behavior:'smooth'})}})}
  addEventListener('scroll',spy,{passive:true});spy();
})();

/* v27: global search with grouped live results, "/" and Ctrl/Cmd+K shortcuts */
(function(){
var srch=document.getElementById('srch'),inp=document.getElementById('srchInput');
if(!srch||!inp)return;
var EN=document.documentElement.lang==='en',base='',root='';
try{base=(document.currentScript&&document.currentScript.src||'').replace(/site\.js.*$/,'');root=base.replace(/assets\/$/,'')+(EN?'en/':'')}catch(e){}
var L=EN?{p:'Programs',g:'Pages',e:'Events',all:'See all results for',none:'No quick matches. Press Enter to search the whole site.',hint:'Press / to search anywhere',cur:'programs.html?q=',pg:'Program'}
 :{p:'البرامج',g:'الصفحات',e:'الفعاليات',all:'عرض كل النتائج عن',none:'لا توجد نتائج سريعة. اضغط Enter للبحث في الموقع كله.',hint:'اضغط / للبحث من أي صفحة',pg:'برنامج'};
var res=document.createElement('div');res.id='srchRes';res.setAttribute('role','listbox');
var fld=srch.querySelector('.fld'),pop=srch.querySelector('.pop');
fld.parentNode.insertBefore(res,pop);
var k=srch.querySelector('.k');if(k){var h=document.createElement('span');h.className='sk';h.innerHTML='<kbd>/</kbd> '+(EN?'or':'أو')+' <kbd>Ctrl</kbd>+<kbd>K</kbd>';k.appendChild(h)}
var D=null,loading=false,act=-1;
function load(cb){if(D)return cb();if(window.UV_DATA){D=window.UV_DATA;return cb()}if(loading)return;loading=true;var s=document.createElement('script');s.src=base+'js/uv-data.js';s.onload=function(){D=window.UV_DATA;cb()};document.head.appendChild(s)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mk(s,q){var i=s.toLowerCase().indexOf(q);return i<0?esc(s):esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length))}
function row(u,t,d,q,tag){return '<a role="option" href="'+u+'"><span class="sr-t">'+mk(t,q)+'</span>'+(d?'<span class="sr-d">'+esc(d)+'</span>':'')+(tag?'<em>'+tag+'</em>':'')+'</a>'}
function run(){
 var q=inp.value.trim().toLowerCase();act=-1;
 if(!q){res.innerHTML='';res.classList.remove('on');if(pop)pop.style.display='';return}
 load(function(){
  var o='',n=0;
  var pr=D.progs.filter(function(p){return (p[2]+' '+p[3]+' '+D.colleges[p[1]].ar+' '+D.colleges[p[1]].en).toLowerCase().indexOf(q)>=0}).slice(0,4);
  if(pr.length){o+='<div class="sr-g"><h4>'+L.p+'</h4>'+pr.map(function(p){n++;return row(root+'programs.html?q='+encodeURIComponent(EN?p[3]:p[2]),EN?p[3]:p[2],EN?D.colleges[p[1]].en:D.colleges[p[1]].ar,q,'')}).join('')+'</div>'}
  var pg=(D.pages[EN?'en':'ar']||[]).filter(function(x){return (x[0]+' '+x[2]+' '+x[3]).toLowerCase().indexOf(q)>=0}).slice(0,5);
  if(pg.length){o+='<div class="sr-g"><h4>'+L.g+'</h4>'+pg.map(function(x){n++;return row(root+x[1],x[0],x[2],q,'')}).join('')+'</div>'}
  var ev=(D.evs[EN?'en':'ar']||[]).filter(function(x){return x[0].toLowerCase().indexOf(q)>=0}).slice(0,3);
  if(ev.length){o+='<div class="sr-g"><h4>'+L.e+'</h4>'+ev.map(function(x){n++;return row(root+'calendar.html',x[0],x[1],q,'')}).join('')+'</div>'}
  o+=n?'':'<p class="sr-none">'+L.none+'</p>';
  o+='<a class="sr-all" href="'+root+'search.html?q='+encodeURIComponent(inp.value.trim())+'">'+L.all+' «'+esc(inp.value.trim())+'»</a>';
  res.innerHTML=o;res.classList.add('on');if(pop)pop.style.display='none'})}
inp.addEventListener('input',run);
inp.addEventListener('keydown',function(e){
 var it=[].slice.call(res.querySelectorAll('a'));
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!it.length)return;e.preventDefault();act=(act+(e.key==='ArrowDown'?1:-1)+it.length)%it.length;it.forEach(function(a,i){a.classList.toggle('act',i===act)});it[act].scrollIntoView({block:'nearest'})}
 else if(e.key==='Enter'&&act>=0&&it[act]){e.preventDefault();location.href=it[act].href}
});
addEventListener('keydown',function(e){
 var t=e.target,typing=t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable);
 var k=e.key,open=(k==='/'&&!typing&&!e.ctrlKey&&!e.metaKey)||((k==='k'||k==='K')&&(e.ctrlKey||e.metaKey));
 if(open){e.preventDefault();var b=document.getElementById('srchOpen');if(b)b.click();else{srch.classList.add('open');setTimeout(function(){inp.focus()},120)}}
 else if(k==='Escape'&&srch.classList.contains('open')){srch.classList.remove('open');setTimeout(function(){var opn=document.getElementById('srchOpen');if(opn&&opn.focus)opn.focus();},30);}
});
var ob=document.getElementById('srchOpen');if(ob)ob.title=L.hint;
/* Escape may be handled by the page's own inline handler first; return focus to the trigger either way */
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;setTimeout(function(){if(srch.classList.contains('open'))return;if(srch.contains(document.activeElement)){var o=document.getElementById('srchOpen');if(o&&o.focus)o.focus();}},40);},true);

})();

/* a11y: associate bare labels with their field */
document.addEventListener('DOMContentLoaded',function(){var n=0;document.querySelectorAll('label:not([for])').forEach(function(l){if(l.querySelector('input,select,textarea'))return;var f=l.parentElement&&l.parentElement.querySelector('input:not([type=hidden]),select,textarea');if(!f)return;if(!f.id)f.id='uvf'+(++n);l.setAttribute('for',f.id)})});

/* social links: do not navigate */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-link-off]');if(a)e.preventDefault()});

/* contact actions: no navigation */
window.uvToast=function(m){var t=document.getElementById('uvToast');if(!t){t=document.createElement('div');t.id='uvToast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.className='on';clearTimeout(t._h);t._h=setTimeout(function(){t.className=''},4200)};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-mail-off]');if(a){e.preventDefault();var ar=document.documentElement.lang=='ar';uvToast(ar?'لا تُرسل الرسائل من هذه الصفحة؛ استخدم نموذج التواصل.':'Email is not sent from this page. Use the contact form.')}});

/* sequential word reveal for section headings (adapted from the rise-in motion seen on nub.edu.eg: 1em rise, expo ease-out) */
(function(){
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 function go(){
  var hs=[].slice.call(document.querySelectorAll('main h2, section h2, .h2x')).filter(function(h,i,a){return a.indexOf(h)===i&&!h.closest('header,nav,footer,.hero,.hcont,.uv-asst,#uvAsst,[class*=assistant]')&&!h.querySelector('img,svg,canvas,input')&&h.textContent.trim().length>2&&h.textContent.length<140&&!h.classList.contains('uvsplit')});
  var n=0;
  hs.forEach(function(h){
   var i=0;h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());
   (function walk(node){[].slice.call(node.childNodes).forEach(function(c){
    if(c.nodeType===3){if(!c.nodeValue.trim())return;var f=document.createDocumentFragment();c.nodeValue.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(' '));return}var s=document.createElement('span');s.className='uvw';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',Math.min(i++,14));s.textContent=w;f.appendChild(s)});c.parentNode.replaceChild(f,c)}
    else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})})(h);
   h.classList.add('uvsplit');n++});
  var els=hs.concat([].slice.call(document.querySelectorAll('.lede3')));
  els.forEach(function(e){if(!e.classList.contains('uvsplit'))e.classList.add('uvrise')});
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('uvin')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('uvin');io.unobserve(x.target)}})},{threshold:.3,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

/* reveal safety net: if a scroll observer never fires (harness capture,
   restored page, odd reduced-motion path) paint what is already on screen. */
(function(){
  setTimeout(function(){
    try{
      var vh=window.innerHeight||0;
      document.querySelectorAll('.uvsplit:not(.uvin),.rv:not(.in)').forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.top<vh*0.92&&r.bottom>0){
          el.classList.add(el.classList.contains('uvsplit')?'uvin':'in');
        }
      });
    }catch(e){}
  },1400);
})();
/* keep the assistant empty state anchored at the top: focus/scroll can park the log mid-way and clip it */
(function(){
  function fix(){
    var logs=document.querySelectorAll('#uvChat .uv-log');
    for(var i=0;i<logs.length;i++){
      var l=logs[i];
      if(l.children.length===1&&l.firstElementChild&&l.firstElementChild.classList.contains('uv-empty')&&l.scrollTop!==0)l.scrollTop=0;
    }
  }
  window.addEventListener('load',function(){fix();setTimeout(fix,120);setTimeout(fix,600)});
  document.addEventListener('focusin',function(){setTimeout(fix,0)});
  window.addEventListener('resize',fix);
})();

/* v12.2: poster first, hero video after the page is usable */
addEventListener('load',function(){
  var v=document.getElementById('heroVideo'); if(!v) return;
  var go=function(){
    try{v.load();}catch(e){}
    var pr=v.play(); if(pr&&pr.catch) pr.catch(function(){});
  };
  if('requestIdleCallback' in window) requestIdleCallback(go,{timeout:2500}); else setTimeout(go,1200);
});
