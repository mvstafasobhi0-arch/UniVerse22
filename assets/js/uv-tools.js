/* UniVerse v27: program finder, fee estimate, application checklist. Data comes only from faculties/admission pages. */
(function(){
var EN=document.documentElement.lang==='en';
var D=window.UV_DATA;
var S=EN?{
 all:'All',col:'Track',dur:'Duration',yrs:'years',yr:'years',sort:'Sort',s0:'Default order',s1:'Shortest first',s2:'Lowest estimated tuition',s3:'Fewest credit hours',
 q:'Search programs',score:'My Thanaweya Amma score (%)',scoreH:'Shows only programs you meet the minimum for',
 cnt:function(n){return n+(n===1?' program':' programs')},none:'No programs match these filters.',reset:'Reset filters',
 deg:'Degree',len:'Study length',cr:'Credit hours',min:'Minimum admission score',est:'Estimated tuition',units:'units',intern:'+ internship year',
 cmp:'Compare',cmpOn:'Added',cmpMax:'You can compare up to 3 programs.',cmpGo:'Compare',cmpClr:'Clear',cmpSel:function(n){return n+' of 3 selected'},
 cmpT:'Program comparison',close:'Close',calc:'Estimate cost',apply:'Apply',
 noEst:'Not estimated (counted in units)',note:'Estimate = credit hours x 2026 cohort rate (EGP 2,500). Services fee EGP 3,500 per term is extra. Rates are updated yearly.',
 meets:'Meets minimum',below:'Below minimum',cur:'EGP',scoreR:'Score',
 fProg:'Program',fCoh:'Admission cohort',fSch:'Scholarship',
 sch0:'No scholarship',sch1:'Academic excellence (50%)',sch2:'Sports or arts (25%)',sch3:'Social circumstances (100%)',
 rTerm:'Typical 18-hour term',rTuition:'Program tuition (credit hours x rate)',rDisc:'Scholarship deduction',rSvc:'Services fees',rTot:'Estimated program total',
 fNote:'Guide only. Scholarship percentages are as published on the admissions page. The scholarship committee makes the final decision, and the rate is that of the selected cohort.',
 fMb:'MBBCh is counted in units rather than credit hours, so no estimate is shown. Contact admissions for the exact figure.',
 pick:'Choose a program',terms:'Assumes two terms per year.',
 tkT:'Application checklist',tkSteps:'Application steps',tkDocs:'Required documents',tkProg:function(a,b){return a+' of '+b+' done'},
 tkD:'days',tkH:'hours',tkM:'minutes',tkReset:'Reset',tkSave:'Your progress is saved on this device only.',
 steps:['Create your admissions-portal account','Complete the application and upload your documents','Pay the application fee (EGP 1,500)','Receive your acceptance and register for courses'],
 docs:['Original Thanaweya Amma certificate or equivalent','Copy of a valid national ID card','Recent birth certificate (issued within the last 3 months)','6 recent personal photos with a white background','Military service status (male students)','Cultural attache approval (international students only)']
}:{
 all:'الكل',col:'المسار',dur:'مدة الدراسة',yrs:'سنوات',yr:'سنة',sort:'الترتيب',s0:'الترتيب الافتراضي',s1:'الأقصر مدة',s2:'الأقل مصروفات تقديرية',s3:'الأقل في الساعات',
 q:'ابحث في البرامج',score:'مجموعي في الثانوية العامة (%)',scoreH:'يعرض البرامج التي تستوفي حدها الأدنى فقط',
 cnt:function(n){return n===1?'برنامج واحد':n===2?'برنامجان':((n>=3&&n<=10)?n+' برامج':n+' برنامجًا')},none:'لا توجد برامج تطابق هذه الاختيارات.',reset:'إعادة ضبط الفلاتر',
 deg:'الدرجة',len:'مدة الدراسة',cr:'الساعات المعتمدة',min:'الحد الأدنى للقبول',est:'المصروفات التقديرية',units:'وحدة',intern:'+ سنة امتياز',
 cmp:'قارن',cmpOn:'تمت الإضافة',cmpMax:'يمكنك مقارنة 3 برامج كحد أقصى.',cmpGo:'قارن',cmpClr:'مسح',cmpSel:function(n){return 'تم اختيار '+n+' من 3'},
 cmpT:'مقارنة البرامج',close:'إغلاق',calc:'احسب التكلفة',apply:'قدّم الآن',
 noEst:'لا تُقدَّر (تُحسب بالوحدات)',note:'التقدير = الساعات المعتمدة × سعر ساعة دفعة 2026 (2,500 ج.م). رسوم الخدمات 3,500 ج.م لكل ترم تُضاف. تُحدَّث الأسعار سنويًا.',
 meets:'يستوفي الحد الأدنى',below:'أقل من الحد الأدنى',cur:'ج.م',scoreR:'المجموع',
 fProg:'البرنامج',fCoh:'دفعة الالتحاق',fSch:'المنحة',
 sch0:'بدون منحة',sch1:'التفوق الأكاديمي (50%)',sch2:'النشاط الرياضي أو الفني (25%)',sch3:'الحالات الاجتماعية (100%)',
 rTerm:'ترم نموذجي 18 ساعة',rTuition:'مصروفات البرنامج (ساعات × سعر)',rDisc:'خصم المنحة',rSvc:'رسوم الخدمات',rTot:'إجمالي البرنامج التقديري',
 fNote:'للاسترشاد فقط. نسب المنح كما هي معلنة في صفحة القبول، والقرار النهائي للجنة المنح، والسعر هو سعر الدفعة المختارة.',
 fMb:'يُحسب برنامج MBBCh بالوحدات وليس بالساعات المعتمدة، لذلك لا يظهر له تقدير. تواصل مع القبول للرقم الدقيق.',
 pick:'اختر برنامجًا',terms:'بافتراض فصلين دراسيين في السنة.',
 tkT:'قائمة متابعة التقديم',tkSteps:'خطوات التقديم',tkDocs:'المستندات المطلوبة',tkProg:function(a,b){return 'اكتمل '+a+' من '+b},
 tkD:'يوم',tkH:'ساعة',tkM:'دقيقة',tkReset:'إعادة ضبط',tkSave:'يُحفظ تقدمك على هذا الجهاز فقط.',
 steps:['أنشئ حسابك على بوابة القبول','املأ الطلب وارفع مستنداتك','سدّد رسوم التقديم (1,500 ج.م)','استلم قبولك وسجّل مقرراتك'],
 docs:['أصل شهادة الثانوية العامة أو ما يعادلها','صورة بطاقة الرقم القومي سارية','شهادة ميلاد حديثة (لا يتجاوز استخراجها 3 أشهر)','6 صور شخصية حديثة بخلفية بيضاء','موقف التجنيد للطلاب الذكور','موافقة الملحق الثقافي (للطلاب الوافدين فقط)']
};
var N=function(n){return Math.round(n).toLocaleString('en-US')};
var nm=function(p){return EN?p[3]:p[2]};
var cn=function(i){return EN?D.colleges[i].en:D.colleges[i].ar};
var rate26=2500;
function estTotal(p){return p[7]*rate26}
function yearsTxt(p){return p[6]+' '+S.yrs+(p[8]?' '+S.intern:'')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var H=EN?'':'';
var root=document.getElementById('finder');
/* ---------- program finder ---------- */
if(root){
 var st={c:-1,y:0,q:'',score:'',sort:0,cmp:[]};
 var qs=new URLSearchParams(location.search);
 if(qs.get('c')!==null&&+qs.get('c')>=0&&+qs.get('c')<4)st.c=+qs.get('c');
 if(qs.get('q'))st.q=qs.get('q');
 var arrow='<svg viewBox="0 0 24 24"><path d="M19 12H5m7-7-7 7 7 7"/></svg>';
 root.innerHTML='<div class="pf-bar"><div class="pf-row"><span class="pf-l">'+S.col+'</span><div class="pf-chips" id="pfC"></div></div>'+
  '<div class="pf-row"><span class="pf-l">'+S.dur+'</span><div class="pf-chips" id="pfY"></div></div>'+
  '<div class="pf-row pf-in"><label class="pf-f"><span>'+S.q+'</span><input id="pfQ" type="search" autocomplete="off"></label>'+
  '<label class="pf-f"><span>'+S.score+'</span><input id="pfS" type="number" min="0" max="100" step="0.1" inputmode="decimal"><small>'+S.scoreH+'</small></label>'+
  '<label class="pf-f"><span>'+S.sort+'</span><select id="pfO"><option value="0">'+S.s0+'</option><option value="1">'+S.s1+'</option><option value="2">'+S.s2+'</option><option value="3">'+S.s3+'</option></select></label></div></div>'+
  '<div class="pf-meta"><b id="pfN"></b><button type="button" class="pf-rs" id="pfR">'+S.reset+'</button></div>'+
  '<div class="pf-grid" id="pfG"></div><p class="pf-note">'+S.note+'</p>'+
  '<div class="pf-tray" id="pfT" hidden><div class="pf-tw"><div class="pf-tc" id="pfTC"></div><div class="pf-ta"><button type="button" class="btn btn-line" id="pfX">'+S.cmpClr+'</button><button type="button" class="btn btn-fill" id="pfGo">'+S.cmpGo+'</button></div></div></div>'+
  '<div class="pf-modal" id="pfM" hidden role="dialog" aria-modal="true" aria-label="'+S.cmpT+'"><div class="pf-mb"><button type="button" class="pf-mx" id="pfMX" aria-label="'+S.close+'">&times;</button><h3>'+S.cmpT+'</h3><div class="pf-mt" id="pfMT"></div></div></div>';
 var $=function(id){return document.getElementById(id)};
 var chipsC=[[-1,S.all]].concat(D.colleges.map(function(c,i){return [i,EN?c.en:c.ar]}));
 var chipsY=[[0,S.all],[4,'4 '+S.yrs],[5,'5 '+S.yrs]];
 function chips(el,arr,key){el.innerHTML=arr.map(function(a){return '<button type="button" data-v="'+a[0]+'" class="'+(st[key]===a[0]?'on':'')+'" aria-pressed="'+(st[key]===a[0])+'">'+a[1]+'</button>'}).join('')}
 function list(){
  var q=st.q.trim().toLowerCase(),sc=parseFloat(st.score);
  var r=D.progs.filter(function(p){
   if(st.c>=0&&p[1]!==st.c)return false;
   if(st.y&&p[6]!==st.y)return false;
   if(q&&(p[2]+' '+p[3]+' '+cn(p[1])+' '+D.colleges[p[1]].ar+' '+D.colleges[p[1]].en).toLowerCase().indexOf(q)<0)return false;
   if(!isNaN(sc)&&sc<D.colleges[p[1]].min)return false;
   return true});
  var o=st.sort;
  if(o===1)r.sort(function(a,b){return a[6]-b[6]});
  if(o===2)r.sort(function(a,b){return (a[8]?1e9:a[7])-(b[8]?1e9:b[7])});
  if(o===3)r.sort(function(a,b){return a[7]-b[7]});
  return r}
 function card(p){
  var on=st.cmp.indexOf(p[0])>=0,sc=parseFloat(st.score),m=D.colleges[p[1]].min,badge='';
  if(!isNaN(sc))badge='<span class="pf-b '+(sc>=m?'ok':'no')+'">'+(sc>=m?S.meets:S.below)+'</span>';
  var cr=p[8]?p[7]+' '+S.units:p[7];
  return '<article class="pf-c rv in" data-id="'+p[0]+'"><div class="pf-ch"><span class="pf-col">'+cn(p[1])+'</span>'+badge+'</div>'+
   '<h3>'+nm(p)+'</h3>'+
   '<dl><div><dt>'+S.deg+'</dt><dd>'+(EN?p[5]:p[4])+'</dd></div><div><dt>'+S.len+'</dt><dd>'+yearsTxt(p)+'</dd></div><div><dt>'+S.cr+'</dt><dd class="latin">'+cr+'</dd></div><div><dt>'+S.min+'</dt><dd class="latin">'+m+'%</dd></div></dl>'+
   '<div class="pf-est"><span>'+S.est+'</span><b class="latin">'+(p[8]?'-':N(estTotal(p))+' '+S.cur)+'</b></div>'+
   '<div class="pf-act"><label class="pf-cmp'+(on?' on':'')+'"><input type="checkbox" data-cmp="'+p[0]+'"'+(on?' checked':'')+'><i></i><span>'+(on?S.cmpOn:S.cmp)+'</span></label>'+
   '<a class="pf-lk" href="calc.html?p='+p[0]+'#progfee">'+S.calc+'</a><a class="pf-lk fill" href="apply.html">'+S.apply+arrow+'</a></div></article>'}
 function render(){
  chips($('pfC'),chipsC,'c');chips($('pfY'),chipsY,'y');
  var r=list();$('pfN').textContent=S.cnt(r.length);
  $('pfG').innerHTML=r.length?r.map(card).join(''):'<div class="pf-empty">'+S.none+'</div>';
  tray()}
 function tray(){
  var t=$('pfT');t.hidden=!st.cmp.length;
  document.body.classList.toggle('pf-has',!!st.cmp.length);
  $('pfTC').innerHTML='<b>'+S.cmpSel(st.cmp.length)+'</b>'+st.cmp.map(function(id){var p=D.progs.filter(function(x){return x[0]===id})[0];return '<span class="pf-tp">'+nm(p)+'<button type="button" data-rm="'+id+'" aria-label="'+S.close+'">&times;</button></span>'}).join('');
  $('pfGo').disabled=st.cmp.length<2}
 function table(){
  var ps=st.cmp.map(function(id){return D.progs.filter(function(x){return x[0]===id})[0]});
  var rows=[[S.col,function(p){return cn(p[1])}],[S.deg,function(p){return EN?p[5]:p[4]}],[S.len,yearsTxt],[S.cr,function(p){return p[8]?p[7]+' '+S.units:p[7]}],
   [S.min,function(p){return D.colleges[p[1]].min+'%'}],[S.est,function(p){return p[8]?S.noEst:N(estTotal(p))+' '+S.cur}]];
  var h='<table><thead><tr><th></th>'+ps.map(function(p){return '<th>'+nm(p)+'</th>'}).join('')+'</tr></thead><tbody>'+
   rows.map(function(r){return '<tr><th scope="row">'+r[0]+'</th>'+ps.map(function(p){return '<td class="latin-n">'+r[1](p)+'</td>'}).join('')+'</tr>'}).join('')+
   '<tr class="ac"><th></th>'+ps.map(function(p){return '<td><a class="pf-lk" href="calc.html?p='+p[0]+'#progfee">'+S.calc+'</a><a class="pf-lk fill" href="apply.html">'+S.apply+arrow+'</a></td>'}).join('')+'</tr></tbody></table><p class="pf-note">'+S.note+'</p>';
  $('pfMT').innerHTML=h}
 root.addEventListener('click',function(e){
  var b=e.target.closest('[data-v]');
  if(b){var pc=b.parentNode.id==='pfC';if(pc)st.c=+b.dataset.v;else st.y=+b.dataset.v;render();return}
  var rm=e.target.closest('[data-rm]');
  if(rm){st.cmp=st.cmp.filter(function(x){return x!==rm.dataset.rm});render();return}
  if(e.target.closest('#pfR')){st.c=-1;st.y=0;st.q='';st.score='';st.sort=0;$('pfQ').value='';$('pfS').value='';$('pfO').value='0';render();return}
  if(e.target.closest('#pfX')){st.cmp=[];render();return}
  if(e.target.closest('#pfGo')&&st.cmp.length>1){table();$('pfM').hidden=false;document.body.style.overflow='hidden';$('pfMX').focus();return}
  if(e.target.closest('#pfMX')||e.target===$('pfM')){$('pfM').hidden=true;document.body.style.overflow='';return}
 });
 root.addEventListener('change',function(e){
  var c=e.target.closest('[data-cmp]');
  if(c){var id=c.dataset.cmp,i=st.cmp.indexOf(id);
   if(i>=0)st.cmp.splice(i,1);else{if(st.cmp.length>=3){c.checked=false;var n=root.querySelector('.pf-note');n.classList.add('flash');n.textContent=S.cmpMax;setTimeout(function(){n.classList.remove('flash');n.textContent=S.note},2600);return}st.cmp.push(id)}
   var y=scrollY;render();scrollTo(0,y);return}
  if(e.target.id==='pfO'){st.sort=+e.target.value;render()}
 });
 $('pfQ').addEventListener('input',function(){st.q=this.value;render()});
 $('pfS').addEventListener('input',function(){st.score=this.value;render()});
 addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('pfM').hidden){$('pfM').hidden=true;document.body.style.overflow=''}});
 $('pfQ').value=st.q;render();
}
/* ---------- fee and scholarship estimate (calc page) ---------- */
var fc=document.getElementById('pfCalc');
if(fc){
 var qp=new URLSearchParams(location.search).get('p');
 fc.innerHTML='<div class="pfc-g"><div class="pfc-f"><div class="field"><label for="pcP">'+S.fProg+'</label><select id="pcP"><option value="">'+S.pick+'</option>'+D.colleges.map(function(c,i){return '<optgroup label="'+(EN?c.en:c.ar)+'">'+D.progs.filter(function(p){return p[1]===i}).map(function(p){return '<option value="'+p[0]+'">'+nm(p)+'</option>'}).join('')+'</optgroup>'}).join('')+'</select></div>'+
  '<div class="field"><label for="pcC">'+S.fCoh+'</label><select id="pcC">'+D.fees.map(function(f){return '<option value="'+f[0]+'"'+(f[0]===2026?' selected':'')+'>'+(EN?'Cohort ':'دفعة ')+f[0]+'</option>'}).join('')+'</select></div>'+
  '<div class="field"><label for="pcS">'+S.fSch+'</label><select id="pcS"><option value="0">'+S.sch0+'</option><option value="50">'+S.sch1+'</option><option value="25">'+S.sch2+'</option><option value="100">'+S.sch3+'</option></select></div>'+
  '</div>'+
  '<div class="pfc-r" id="pcR"></div></div><p class="pf-note">'+S.fNote+' '+S.terms+'</p>';
 var g=function(id){return document.getElementById(id)};
 function calc(){
  var p=D.progs.filter(function(x){return x[0]===g('pcP').value})[0],out=g('pcR');
  if(!p){out.innerHTML='<div class="pfc-e">'+S.pick+'</div>';return}
  if(p[8]){out.innerHTML='<div class="pfc-e"><b>'+nm(p)+'</b><br>'+S.fMb+'</div>';return}
  var rate=D.fees.filter(function(f){return f[0]===+g('pcC').value})[0][1],sch=+g('pcS').value/100;
  var tu=p[7]*rate,ded=tu*sch,terms=p[6]*2,sv=terms*D.svc,tot=tu-ded+sv;
  var term=18*rate*(1-sch)+D.svc;
  out.innerHTML='<div class="pfc-t"><span>'+S.rTot+'</span><b class="latin">'+N(tot)+' <small>'+S.cur+'</small></b><em>'+nm(p)+' · '+yearsTxt(p)+' · '+p[7]+' '+S.cr+'</em></div>'+
   '<div class="pfc-l"><div><span>'+S.rTerm+'</span><b class="latin">'+N(term)+' '+S.cur+'</b></div><div><span>'+S.rTuition+'</span><b class="latin">'+N(tu)+' '+S.cur+'</b></div>'+
   (sch?'<div><span>'+S.rDisc+'</span><b class="latin neg">-'+N(ded)+' '+S.cur+'</b></div>':'')+
   '<div><span>'+S.rSvc+' ('+terms+' x '+N(D.svc)+')</span><b class="latin">'+N(sv)+' '+S.cur+'</b></div>'+
   '</div>'}
 ['pcP','pcC','pcS'].forEach(function(id){g(id).addEventListener('change',calc)});
 if(qp&&D.progs.some(function(x){return x[0]===qp}))g('pcP').value=qp;
 calc();
}
/* ---------- application checklist (admission page) ---------- */
var tk=document.getElementById('tracker');
if(tk){
 var key='uv_tk27',sv={};
 try{sv=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
 function lst(id,arr,t){return '<div class="tk-col"><h3>'+t+'</h3><ul>'+arr.map(function(x,i){var k=id+i;return '<li><label><input type="checkbox" data-k="'+k+'"'+(sv[k]?' checked':'')+'><i></i><span>'+x+'</span></label></li>'}).join('')+'</ul></div>'}
 tk.innerHTML='<div class="tk-top"><div class="tk-pr"><div class="tk-ring"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle id="tkArc" cx="22" cy="22" r="19"/></svg><b id="tkPct" class="latin">0%</b></div><div><b id="tkTxt"></b><small>'+S.tkSave+'</small></div></div>'+
  '</div>'+
  '<div class="tk-g">'+lst('s',S.steps,S.tkSteps)+lst('d',S.docs,S.tkDocs)+'</div><button type="button" class="pf-rs" id="tkR">'+S.tkReset+'</button>';
 var total=S.steps.length+S.docs.length,arc=document.getElementById('tkArc'),C=2*Math.PI*19;arc.style.strokeDasharray=C;
 function upd(){var n=tk.querySelectorAll('input:checked').length;arc.style.strokeDashoffset=C*(1-n/total);document.getElementById('tkPct').textContent=Math.round(n/total*100)+'%';document.getElementById('tkTxt').textContent=S.tkProg(n,total);try{localStorage.setItem('uv_journey_docs',JSON.stringify({n:tk.querySelectorAll('input[data-k^=d]:checked').length,total:S.docs.length}))}catch(x){}
  tk.querySelectorAll('li').forEach(function(li){li.classList.toggle('done',li.querySelector('input').checked)})}
 tk.addEventListener('change',function(e){var k=e.target.dataset.k;if(!k)return;sv[k]=e.target.checked;try{localStorage.setItem(key,JSON.stringify(sv))}catch(x){}upd()});
 document.getElementById('tkR').onclick=function(){sv={};try{localStorage.removeItem(key)}catch(x){}tk.querySelectorAll('input[type=checkbox]').forEach(function(i){i.checked=false});upd()};
 upd();
}
})();
