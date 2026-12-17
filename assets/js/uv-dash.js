/* UniVerse student dashboard . Everything is stored in this browser (localStorage). No account, no server. */
(function(){
var EN=document.documentElement.lang==='en',K='uv_dash',D=window.UV_DATA;
var $=function(s){return document.querySelector(s)};
var ST=EN?['Application submitted','Documents reviewed','Placement test','Admission decision','Fees paid']:['تقديم الطلب','مراجعة المستندات','اختبار القبول','قرار القبول','سداد المصروفات'];
var DATES=[['2026-11-01',EN?'Applications open':'فتح باب التقديم'],['2026-12-15',EN?'Application deadline':'آخر موعد للتقديم'],['2026-12-20',EN?'Placement test':'اختبار القبول'],['2027-02-08',EN?'Classes start':'بدء الدراسة']];
var DAYS=EN?['Sun','Mon','Tue','Wed','Thu']:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
var DAYK=['Sun','Mon','Tue','Wed','Thu'];
var MON=EN?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function dstr(iso){var p=iso.split('-');return (+p[2])+' '+MON[+p[1]-1]+' '+p[0]}
var SCHED=[{t:['08:30','10:00'],d:{Sun:'CS401|B204',Mon:'CS322|B210',Tue:'CS315|B204',Wed:'MTH310|C105'}},
 {t:['09:00','11:00'],d:{Thu:'HUM302|A12'}},
 {t:['10:15','11:45'],d:{Sun:'CS315|B204',Mon:'MTH310|C105',Tue:'CS401|AI-1',Wed:'CS322|NET-2'}}];
var S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
S=S||{name:'',prog:0,step:1,hours:15,paid:0};
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
function fmt(n){return n.toLocaleString(EN?'en-US':'ar-EG-u-nu-latn')}
function nm(p){return EN?p[3]:p[2]}
function render(){
 var p=D.progs[S.prog],rate=D.fees.filter(function(x){return x[0]===2026})[0][1];
 var svc=3500,total=S.hours*rate+svc,paid=Math.min(S.paid,total);
 $('#dbHello').textContent=(S.name?S.name:(EN?'Student':'طالب'))+(EN?' · ':' · ')+nm(p);
 $('#dbSteps').innerHTML=ST.map(function(s,i){var c=i<S.step?'done':(i===S.step?'cur':'');return '<li class="'+c+'"><i>'+(i<S.step?'✓':(i+1))+'</i><span>'+s+'</span></li>'}).join('');
 var now=new Date(),nx=null;
 $('#dbDates').innerHTML=DATES.map(function(d){var dt=new Date(d[0]+'T00:00:00'),left=Math.ceil((dt-now)/864e5),past=left<0;if(!past&&!nx)nx=d;
  var tag=past?(EN?'passed':'انتهى'):(EN?(left===1?'1 day left':left+' days left'):(left===1?'باقي يوم واحد':left===2?'باقي يومان':((left>=3&&left<=10)?'باقي '+fmt(left)+' أيام':'باقي '+fmt(left)+' يومًا')));
  return '<li class="'+(past?'past':'')+'"><b>'+dstr(d[0])+'</b><span>'+d[1]+'</span><em>'+tag+'</em></li>'}).join('');
 $('#dbFee').innerHTML='<div class="db-fr"><span>'+(EN?'Credit hours':'الساعات المسجلة')+'</span><b>'+S.hours+'</b></div><div class="db-fr"><span>'+(EN?'Hour rate 2026':'سعر الساعة 2026')+'</span><b>'+fmt(rate)+(EN?' EGP':' ج.م')+'</b></div><div class="db-fr"><span>'+(EN?'Services':'الخدمات')+'</span><b>'+fmt(svc)+(EN?' EGP':' ج.م')+'</b></div><div class="db-fr tot"><span>'+(EN?'Estimated term total':'إجمالي الترم التقديري')+'</span><b>'+fmt(total)+(EN?' EGP':' ج.م')+'</b></div><div class="db-bar"><i style="width:'+Math.round(paid/total*100)+'%"></i></div><p class="db-s">'+(EN?'Paid ':'المسدد ')+fmt(paid)+(EN?' of ':' من ')+fmt(total)+(EN?' EGP (your entry)':' ج.م (إدخالك)')+'</p>';
 var rows=SCHED.map(function(sl){return '<tr><th class="latin">'+sl.t[0]+' - '+sl.t[1]+'</th>'+DAYK.map(function(k,i){
   var e=sl.d[k];if(!e)return '<td></td>';var q=e.split('|');
   return '<td data-l="'+DAYS[i]+'"><b class="latin">'+q[0]+'</b><i class="rm latin">'+q[1]+'</i></td>'}).join('')+'</tr>'}).join('');
 $('#dbSched').innerHTML='<thead><tr><th>'+(EN?'Time':'الوقت')+'</th>'+DAYS.map(function(d){return '<th>'+d+'</th>'}).join('')+'</tr></thead><tbody>'+rows+'</tbody>';
 $('#dbNext').textContent=nx?(EN?'Next date: ':'الموعد القادم: ')+dstr(nx[0])+' · '+nx[1]:(EN?'All listed dates have passed.':'مرت كل المواعيد المعروضة.');
}
function init(){
 if(!$('#dbHello'))return;
 $('#fName').value=S.name;$('#fHours').value=S.hours;$('#fPaid').value=S.paid;$('#fStep').value=S.step;
 var sel=$('#fProg');D.progs.forEach(function(p,i){var o=document.createElement('option');o.value=i;o.textContent=nm(p);sel.appendChild(o)});sel.value=S.prog;
 $('#dbForm').addEventListener('input',function(){S.name=$('#fName').value.slice(0,40);S.prog=+sel.value;S.hours=Math.max(1,Math.min(21,+$('#fHours').value||1));S.paid=Math.max(0,+$('#fPaid').value||0);S.step=+$('#fStep').value;save();render()});
 $('#dbReset').addEventListener('click',function(){localStorage.removeItem(K);location.reload()});
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
