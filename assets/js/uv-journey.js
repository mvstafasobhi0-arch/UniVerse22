/* UniVerse application journey (application journey). Browser-only: state lives in this browser's localStorage. */
(function(){
var EN=document.documentElement.lang==='en',D=window.UV_DATA,pre='';
function ls(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function J(){return ls('uv_journey')||{}}
function setJ(o){var j=J();for(var k in o)j[k]=o[k];sv('uv_journey',j)}
var TX=EN?{
 h:'Your application journey',sub:'Five steps from choosing a program to submitting. Progress is saved in this browser only.',
 prog:'Program',pick:'Choose a program',
 st:['Choose a program','Estimate the cost','Prepare documents','Fill in the application','Submit'],
 go:['Choose above','Open the calculator','Open the checklist','Open the application','Open the application'],
 docs:function(n,t){return n+' of '+t+' documents ready'},draft:function(s){return 'Draft saved, step '+s+' of 5'},done:'Submitted',todo:'Not started',next:'Next step',all:'All steps are done in this browser.',ask:'Ask the assistant',reset:'Clear my saved progress',
 cont:'Continue',fresh:'Start over',note:''
}:{
 h:'رحلة التقديم',sub:'خمس خطوات من اختيار البرنامج حتى إرسال الطلب. التقدم يُحفظ في هذا المتصفح فقط.',
 prog:'البرنامج',pick:'اختر برنامجًا',
 st:['اختيار البرنامج','تقدير التكلفة','تجهيز الأوراق','تعبئة الطلب','الإرسال'],
 go:['اختر من الأعلى','افتح الحاسبة','افتح قائمة الأوراق','افتح نموذج التقديم','افتح نموذج التقديم'],
 docs:function(n,t){return n+' من '+t+' أوراق جاهزة'},draft:function(s){return 'مسودة محفوظة، الخطوة '+s+' من 5'},done:'تم الإرسال',todo:'لم تبدأ',next:'الخطوة التالية',all:'كل الخطوات تمت في هذا المتصفح.',ask:'اسأل المساعد',reset:'مسح تقدمي المحفوظ',
 cont:'متابعة',fresh:'ابدأ من جديد',note:''
};
function pn(p){return EN?p[3]:p[2]}
function state(){
 var j=J(),dr=ls('uv_apply_draft'),dc=ls('uv_journey_docs')||{n:0,total:6};
 return [
  {ok:!!j.prog,t:j.prog?pn(D.progs.filter(function(p){return p[0]===j.prog})[0]||['','','','']):''},
  {ok:!!j.fee,t:''},
  {ok:dc.total>0&&dc.n>=dc.total,t:TX.docs(dc.n,dc.total),part:dc.n>0},
  {ok:!!j.sub,t:dr?TX.draft(dr.step||1):'',part:!!dr},
  {ok:!!j.sub,t:j.sub?TX.done:''}];
}
var links=function(j){return [null,pre+'calc.html?p='+(j.prog||'')+'#progfee',pre+'admission.html#trackersec',pre+'apply.html',pre+'apply.html']};
/* ---- card on the admission page ---- */
var host=document.getElementById('journey');
function render(){
 if(!host)return;var j=J(),s=state(),L=links(j),nx=-1;
 s.forEach(function(x,i){if(nx<0&&!x.ok)nx=i});
 var opts='<option value="">'+TX.pick+'</option>'+D.progs.map(function(p){return '<option value="'+p[0]+'"'+(j.prog===p[0]?' selected':'')+'>'+pn(p)+'</option>'}).join('');
 host.innerHTML='<div class="jy-h"><div><h3>'+TX.h+'</h3><p>'+TX.sub+'</p></div><label class="jy-p"><span>'+TX.prog+'</span><select id="jyP">'+opts+'</select></label></div>'+
 '<ol class="jy-s">'+s.map(function(x,i){var c=x.ok?'done':(i===nx?'now':'');return '<li class="'+c+'"><i>'+(x.ok?'&#10003;':(i+1))+'</i><b>'+TX.st[i]+'</b><small>'+(x.t||(x.ok?TX.done:TX.todo))+'</small></li>'}).join('')+'</ol>'+
 '<div class="jy-f">'+(nx<0?'<span>'+TX.all+'</span>':'<span>'+TX.next+': <b>'+TX.st[nx]+'</b></span>'+(nx>0?'<a class="btn btn-fill" href="'+L[nx]+'">'+TX.go[nx]+'</a>':''))+'<a class="btn btn-line" href="'+pre+'assistant.html">'+TX.ask+'</a><button type="button" class="btn btn-line" id="jyR">'+TX.reset+'</button></div>';
 var rs=document.getElementById('jyR');if(rs)rs.onclick=function(){['uv_journey','uv_journey_docs','uv_apply_draft','uv_tk27'].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});location.reload()};
 var sel=document.getElementById('jyP');sel.onchange=function(){setJ({prog:sel.value||null});render()};
}
render();
/* ---- calculator: remember program + that the cost was estimated ---- */
var pc=document.getElementById('pcP');
if(pc){var qp=new URLSearchParams(location.search).get('p');if(qp&&D.progs.some(function(x){return x[0]===qp}))setJ({prog:qp,fee:true});
 pc.addEventListener('change',function(){setJ({prog:pc.value,fee:true})});
 var c0=J();if(c0.prog&&!qp&&D.progs.some(function(x){return x[0]===c0.prog})){pc.value=c0.prog;pc.dispatchEvent(new Event('change'))}}
/* ---- apply form: autosave of NON-identifying choices only, with resume and clear ---- */
var form=document.getElementById('appform');
if(form){
 var KEY='uv_apply_draft',t=null,SAFE=['qual','qyear','fac','nat','gender','gov'];
 var TD=EN?{scope:'Saved on this device only: your general choices (qualification, faculty, nationality, governorate). Your name, national ID, phone, email, address, scores, password and documents are never saved.',clear:'Clear saved draft',cleared:'Saved draft cleared.',none:'No saved draft on this device.'}:{scope:'يُحفظ على هذا الجهاز فقط: اختياراتك العامة (المؤهل، الكلية، الجنسية، المحافظة). لا يُحفظ اسمك ولا رقمك القومي ولا هاتفك ولا بريدك ولا عنوانك ولا درجاتك ولا كلمة المرور ولا مستنداتك.',clear:'مسح المسودة المحفوظة',cleared:'تم مسح المسودة المحفوظة.',none:'لا توجد مسودة محفوظة على هذا الجهاز.'};
 function curStep(){var p=form.querySelector('.panel.on');return p?+p.dataset.step:1}
 function clean(d){if(!d||!d.v)return null;var v={};SAFE.forEach(function(k){if(d.v[k])v[k]=d.v[k]});return Object.keys(v).length?{v:v,step:Math.min(d.step||1,4),t:d.t||Date.now()}:null}
 var old=ls(KEY);var dr=clean(old);
 if(old&&!dr){try{localStorage.removeItem(KEY)}catch(e){}}else if(old&&dr){sv(KEY,dr)}/* strips anything saved by earlier versions */
 function save(){var v={};SAFE.forEach(function(n){var el=form.elements[n];if(!el)return;var rs=(el.length&&el[0]&&el[0].type==='radio')?el:(el.type==='radio'?[el]:null);if(rs){for(var i=0;i<rs.length;i++){if(rs[i].checked){v[n]=rs[i].value;break}}}else if(el.value)v[n]=el.value});
  if(!Object.keys(v).length)return;sv(KEY,{v:v,step:Math.min(curStep(),4),t:Date.now()});bar()}
 function later(){clearTimeout(t);t=setTimeout(save,500)}
 form.addEventListener('change',later);form.addEventListener('click',function(e){if(e.target.closest('.next,.back'))setTimeout(save,300)});
 var gr=form.closest('.appw-grid')||form,b=document.createElement('div');b.className='jy-rb';b.id='jyBar';gr.parentNode.insertBefore(b,gr);
 function bar(){var d=ls(KEY);b.innerHTML='<span id="jyMsg">'+(d?(EN?'A saved draft was found on this device.':'وجدنا مسودة محفوظة على هذا الجهاز.'):TD.none)+'</span>'+(d?'<button type="button" class="btn btn-fill btn-sm" id="jyC">'+TX.cont+'</button><button type="button" class="btn btn-line btn-sm" id="jyN">'+TD.clear+'</button>':'')+'<small>'+TD.scope+'</small>';
  var c=document.getElementById('jyC'),n=document.getElementById('jyN');
  if(c)c.onclick=function(){var x=ls(KEY);if(!x)return;Object.keys(x.v).forEach(function(k){var els=form.elements[k];if(!els)return;var rs=(els.length&&els[0]&&els[0].type==='radio')?els:(els.type==='radio'?[els]:null);if(rs){for(var i=0;i<rs.length;i++){rs[i].checked=rs[i].value===x.v[k]}}else els.value=x.v[k]});
   var s0=x.step||1;form.querySelectorAll('.panel').forEach(function(p){p.classList.toggle('on',+p.dataset.step===s0)});
   document.querySelectorAll('#steps li').forEach(function(s,i){s.classList.toggle('on',i===s0-1);s.classList.toggle('done',i<s0-1)});form.scrollIntoView({behavior:'smooth',block:'start'})};
  if(n)n.onclick=function(){try{localStorage.removeItem(KEY)}catch(e){}bar();document.getElementById('jyMsg').textContent=TD.cleared}}
 bar();
 form.addEventListener('submit',function(){setTimeout(function(){var dn=document.getElementById('appdone');if(dn&&!dn.hidden){setJ({sub:true});try{localStorage.removeItem(KEY)}catch(e){}}},50)});
}
})();
