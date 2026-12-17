/* UniVerse study planner. Plans remaining courses of the catalogue (assets/js/uv-courses.js) into terms,
   respecting prerequisites with minimum grades and the GPA-based hour limit used on calc.html. No server. */
(function(){
var EN=document.documentElement.lang==='en';
var C=window.UV_COURSES||[],DP=EN?{CS:'Computer Science',SE:'Software Engineering',CE:'Computer Engineering',MTH:'Mathematics',HUM:'General University Requirements'}:(window.UV_DEPTS||{});
var RATE=2500,SVC=3500,GR={A:4,B:3,C:2,D:1};
var RULES=[[3.5,21],[3.0,18],[2.5,16],[2.0,14],[0,12]];
var T=EN?{
 term:'Term',hrs:function(h){return h+(h===1?' credit hour':' credit hours')},fee:'Estimated fees',retake:'retake',done:'Completed',noneLeft:'Nothing left to plan: every course in the catalogue is completed.',
 blocked:function(l){return 'These courses could not be placed: '+l+'. A prerequisite is missing from the catalogue or cannot be scheduled.'},
 sum:function(n,h,t,f){return n+' courses, '+h+(h===1?' credit hour':' credit hours')+', '+t+' terms. Estimated fees about '+f+' EGP: '+h+' credit hours x 2,500 (2026 rate) plus a 3,500 EGP service fee in each of the '+t+' terms.'},
 lim:function(g,h){return 'GPA '+g+' allows up to '+h+' credit hours per term (rule used on the calculators page).'},
 ret:function(a,b){return 'Retake '+a+' (grade below the minimum needed for '+b+').'},
 season:['Spring','Fall'],pre:'Prerequisite',none:'None',min:'min grade',build:'Build my plan',all:'Select all courses to plan'
}:{
 term:'الترم',hrs:function(h){if(h===1)return 'ساعة معتمدة';if(h===2)return 'ساعتان معتمدتان';if(h>=3&&h<=10)return h+' ساعات معتمدة';return h+' ساعة معتمدة'},fee:'المصروفات التقديرية',retake:'إعادة',done:'منتهٍ',noneLeft:'لا يوجد ما يُخطط: كل مقررات الكتالوج منتهية.',
 blocked:function(l){return 'تعذّر وضع هذه المقررات: '+l+'. متطلب سابق غير موجود في الكتالوج أو لا يمكن جدولته.'},
 sum:function(n,h,t,f){return n+' مقررًا، '+(h===1?'ساعة معتمدة':h===2?'ساعتان معتمدتان':(h>=3&&h<=10?h+' ساعات معتمدة':h+' ساعة معتمدة'))+'، '+t+' ترمات. المصروفات التقديرية حوالي '+f+' ج.م: '+h+' ساعة معتمدة × 2,500 (سعر 2026) بالإضافة إلى 3,500 ج.م رسم خدمات في كل ترم.'},
 lim:function(g,h){return 'معدل '+g+' يسمح بحد أقصى '+h+' ساعة في الترم (القاعدة المستخدمة في صفحة الحاسبات).'},
 ret:function(a,b){return 'إعادة '+a+' (التقدير أقل من الحد الأدنى المطلوب لمقرر '+b+').'},
 season:['الربيع','الخريف'],pre:'المتطلب السابق',none:'بدون',min:'حد أدنى',build:'ابنِ خطتي',all:'اختر كل المقررات للتخطيط'
};
function nm(c){return EN?c.en:c.ar}
function fmt(n){return n.toLocaleString(EN?'en-US':'ar-EG-u-nu-latn')}
function maxHours(g){for(var i=0;i<RULES.length;i++)if(g>=RULES[i][0])return RULES[i][1];return 12}
function byCode(c){for(var i=0;i<C.length;i++)if(C[i].c===c)return C[i]}
function plan(state,gpa){
 var mh=maxHours(gpa),notes=[],done={},remaining={};
 C.forEach(function(c){var s=state[c.c];if(!s||!s.plan)return;if(s.done)done[c.c]=s.grade;else remaining[c.c]=true});
 /* a completed prerequisite below the minimum grade must be retaken before its dependents */
 var retake={};
 C.forEach(function(c){var s=state[c.c];if(!s||!s.plan||!c.pre)return;var p=c.pre[0],g=done[p];
  if(g&&GR[g]<GR[c.pre[1]]){retake[p]=true;notes.push(T.ret(p,c.c))}});
 Object.keys(retake).forEach(function(p){delete done[p];remaining[p]=true});
 var terms=[],guard=0,doneSet=Object.keys(done).reduce(function(o,k){o[k]=1;return o},{});
 function deps(code){return C.filter(function(x){return remaining[x.c]&&x.pre&&x.pre[0]===code}).length}
 while(Object.keys(remaining).length&&guard++<20){
  var el=C.filter(function(c){return remaining[c.c]&&(!c.pre||doneSet[c.pre[0]])});
  if(!el.length)break;
  el.sort(function(a,b){return a.lv-b.lv||deps(b.c)-deps(a.c)||(a.c<b.c?-1:1)});
  var h=0,t=[];
  el.forEach(function(c){if(h+c.h<=mh){t.push(c);h+=c.h}});
  if(!t.length)break;
  t.forEach(function(c){delete remaining[c.c];});
  t.forEach(function(c){doneSet[c.c]=1});
  terms.push({list:t,h:h});
 }
 return {terms:terms,left:Object.keys(remaining),notes:notes,mh:mh,retake:retake};
}
function init(){
 var box=document.getElementById('uvPlan');if(!box)return;
 var list=box.querySelector('.pl-courses'),out=box.querySelector('.pl-out'),gpaI=box.querySelector('#plGpa'),state={};
 var grades=['A','B','C','D'];
 var PS={};try{PS=JSON.parse(localStorage.getItem('uv_plan'))||{}}catch(e){}
 if(PS.g!==undefined&&gpaI.value!==undefined)gpaI.value=PS.g;
 Object.keys(DP).forEach(function(d){
  var h=document.createElement('h3');h.className='pl-dept';h.textContent=DP[d];list.appendChild(h);
  C.filter(function(c){return c.d===d}).forEach(function(c){
   state[c.c]={plan:true,done:false,grade:'B'};
   var r=document.createElement('div');r.className='pl-row';
   r.innerHTML='<label class="pl-pick"><input type="checkbox" checked data-k="plan"><span><b class="latin">'+c.c+'</b> '+nm(c)+'<small>'+T.hrs(c.h)+' · '+T.pre+': '+(c.pre?'<bdi>'+c.pre[0]+'</bdi> ('+T.min+' '+c.pre[1]+')':T.none)+'</small></span></label>'+
    '<label class="pl-done"><input type="checkbox" data-k="done"> '+T.done+'</label>'+
    '<select data-k="grade" aria-label="grade" disabled>'+grades.map(function(g){return '<option'+(g==='B'?' selected':'')+'>'+g+'</option>'}).join('')+'</select>';
   r.addEventListener('change',function(e){var k=e.target.dataset.k;if(!k)return;
    if(k==='grade')state[c.c].grade=e.target.value;else state[c.c][k]=e.target.checked;
    r.querySelector('select').disabled=!state[c.c].done;render()});
   var sv=PS.s&&PS.s[c.c];if(sv){state[c.c]=sv;r.querySelector('[data-k=plan]').checked=!!sv.plan;r.querySelector('[data-k=done]').checked=!!sv.done;var se=r.querySelector('select');se.value=sv.grade;se.disabled=!sv.done}
   list.appendChild(r)});
 });
 function render(){
  var g=parseFloat(gpaI.value);if(isNaN(g))g=3;g=Math.max(0,Math.min(4,g));
  try{localStorage.setItem('uv_plan',JSON.stringify({s:state,g:gpaI.value}))}catch(e){}
  var p=plan(state,g),html='';
  html+='<p class="pl-lim">'+T.lim(g.toFixed(2),p.mh)+'</p>';
  if(!p.terms.length&&!p.left.length){out.innerHTML=html+'<p>'+T.noneLeft+'</p>';return}
  var tot=0,hh=0,n=0;
  p.notes.forEach(function(x){html+='<p class="pl-note">'+x+'</p>'});
  p.terms.forEach(function(t,i){
   var season=T.season[i%2],year=2027+Math.floor(i/2);
   var fee=t.h*RATE+SVC;tot+=fee;hh+=t.h;n+=t.list.length;
   html+='<div class="pl-term"><div class="pl-th"><b>'+T.term+' '+(EN?(i+1):(i+1))+'</b><span>'+season+' '+year+'</span><em>'+T.hrs(t.h)+' · '+T.fee+': '+fmt(fee)+(EN?' EGP':' ج.م')+'</em></div><ul>'+
    t.list.map(function(c){return '<li><b class="latin">'+c.c+'</b> '+nm(c)+' <small>'+c.h+(p.retake[c.c]?' · '+T.retake:'')+'</small></li>'}).join('')+'</ul></div>';
  });
  if(p.left.length)html+='<p class="pl-warn">'+T.blocked(p.left.join(', '))+'</p>';
  html='<p class="pl-sum">'+T.sum(n,hh,p.terms.length,fmt(tot))+'</p>'+html;
  out.innerHTML=html;
 }
 gpaI.addEventListener('input',render);
 box.querySelector('.pl-all').addEventListener('click',function(){Object.keys(state).forEach(function(k){state[k].plan=true});list.querySelectorAll('[data-k=plan]').forEach(function(i){i.checked=true});render()});
 render();
}
window.UV_PLAN=plan;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
