/* UniVerse assistant v2 . Rule-based and runs only in this browser: no external API, no language model.
   It answers from the site's own data (uv-data.js, uv-courses.js, the admission page facts below) and, if present,
   from this browser's saved planner and dashboard data. Arabic and English, never mixed. */
(function(){
var EN=document.documentElement.lang==='en';
var D=window.UV_DATA,C=window.UV_COURSES||[];
var RATE=2500,SVC=3500,MIN=80,APPFEE=1500;
var KBMIN=2.4; /* kb19: floor for answering from the site knowledge base */
var DATES=[
 ['open','1 نوفمبر 2026','Nov 1, 2026','فتح باب التقديم','Applications open'],
 ['deadline','15 ديسمبر 2026','Dec 15, 2026','آخر موعد للتقديم','Application deadline'],
 ['placement','20 ديسمبر 2026','Dec 20, 2026','اختبار تحديد المستوى (إنجليزي)','English placement test'],
 ['start','1 فبراير 2027','Feb 1, 2027','بداية الدراسة','Start of classes']];
var CAL={
 reg:[['1 ديسمبر 2026','Dec 1, 2026'],['20 ديسمبر 2026','Dec 20, 2026']],
 fin:['15 ديسمبر 2026','Dec 15, 2026'],
 exams:[
  ['CS305','الثلاثاء 12 يناير 2027','Tue Jan 12, 2027','9:00 ص','9:00 AM','مدرج A1','Hall A1'],
  ['CS315','الخميس 14 يناير 2027','Thu Jan 14, 2027','11:00 ص','11:00 AM','قاعة B204','Room B204'],
  ['CS322','الأحد 17 يناير 2027','Sun Jan 17, 2027','9:00 ص','9:00 AM','مدرج A1','Hall A1'],
  ['CS401','الثلاثاء 19 يناير 2027','Tue Jan 19, 2027','12:00 م','12:00 PM','قاعة B204','Room B204'],
  ['MTH310','الخميس 21 يناير 2027','Thu Jan 21, 2027','9:00 ص','9:00 AM','مدرج B2','Hall B2']]};
var X=EN?{
 regT:'Course registration (from the academic calendar)',
 reg:'Early registration for spring 2027 opens Dec 1, 2026 and closes Dec 20, 2026. You register on UniVerse Portal. The term-fee financial deadline is Dec 15, 2026.',
 regL:'Student portal',
 examT:'Final exam schedule (fall 2026, from the academic calendar)',
 examNote:'Each student\'s detailed committee and room are published on UniVerse Portal two weeks before the exams.',
 placeT:'English placement test',
 place:'The English placement test is on Dec 20, 2026 and is mandatory for all admitted students.',
 cohortT:'Price per credit hour by cohort (from the admission page)',
 cohortN:'Tuition is registered hours x your cohort\'s hourly rate, plus EGP 3,500 services per term. The full table up to the 2030 cohort is in the fee calculator.',
 listLead:'The six programs on this site, with their full estimated tuition:',
 noFac:'The faculties page lists two faculties only: Computing & Information, and Engineering. These are the six programs available:',
 fbLead:'I could not match that exactly to the text of the site pages.',
 fbTopic:'Closest topic:',
 fbWhat:{fit:'the six programs and comparing them',fees:'the hourly rate, tuition and scholarships',dates:'admission dates, the calendar and exams',adm:'application steps, documents and the application fee',con:'the hotline, address and office hours'},
 fbAll:'I can help with these topics, and I can also look for anything else across the rest of the site:'
}:{
 regT:'التسجيل في المقررات (من التقويم الأكاديمي)',
 reg:'التسجيل المبكر لربيع 2027 يفتح 1 ديسمبر 2026 ويغلق 20 ديسمبر 2026. التسجيل نفسه من بوابة UniVerse Portal، والمهلة المالية لمصروفات الترم 15 ديسمبر 2026.',
 regL:'بوابة الطالب',
 examT:'جدول امتحانات نهاية الترم (خريف 2026، من التقويم الأكاديمي)',
 examNote:'اللجنة والقاعة التفصيلية لكل طالب تُنشر على بوابة UniVerse قبل الامتحانات بأسبوعين.',
 placeT:'اختبار تحديد المستوى',
 place:'اختبار تحديد المستوى (إنجليزي) يوم 20 ديسمبر 2026، وهو إلزامي لجميع المقبولين.',
 cohortT:'سعر الساعة المعتمدة حسب دفعة الالتحاق (من صفحة القبول)',
 cohortN:'المصروفات = الساعات المسجلة × سعر ساعة دفعتك، وتُضاف 3,500 ج.م رسوم خدمات لكل ترم. الجدول الكامل حتى دفعة 2030 في حاسبة المصروفات.',
 listLead:'البرامج الستة المعروضة في الموقع، بتكلفتها التقديرية الكاملة:',
 noFac:'صفحة الكليات تعرض كليتين فقط: الحاسبات والمعلومات والهندسة. وهذه هي البرامج الستة المتاحة:',
 fbLead:'لم أطابق سؤالك تمامًا مع نص صفحات الموقع.',
 fbTopic:'أقرب موضوع:',
 fbWhat:{fit:'البرامج الستة ومقارنتها',fees:'سعر الساعة والمصروفات والمنح',dates:'مواعيد التقديم والتقويم والامتحانات',adm:'خطوات التقديم والمستندات ورسوم التقديم',con:'الخط الساخن والعنوان ومواعيد العمل'},
 fbAll:'أقدر أساعد في الموضوعات دي، وأقدر كذلك أدوّر على أي حاجة في باقي صفحات الموقع:'
};
var TOPICS=[
 {k:'fit',p:'fit',n:EN?'Programs and majors':'البرامج والتخصصات',kw:['برنامج','برامج','كليه','كليات','تخصص','program','programs','major','faculty','faculties','يناسب','اختار','which program']},
 {k:'fees',p:'fees',n:EN?'Fees and scholarships':'المصروفات والمنح',kw:['مصروف','مصاريف','رسوم','سعر','تكلف','فلوس','قسط','منح','منحه','خصم','fee','fees','tuition','cost','price','scholar','discount','installment']},
 {k:'dates',p:'dates',n:EN?'Dates and the calendar':'المواعيد والتقويم',kw:['موعد','مواعيد','ميعاد','تاريخ','امتي','deadline','when','date','تقويم','امتحان','امتحانات','تسجيل','exam','calendar','registration']},
 {k:'adm',p:'adm',n:EN?'Applying and documents':'التقديم والمستندات',kw:['تقديم','اقدم','مستند','مستندات','اوراق','شهاده','سكن','housing','apply','application','document','papers','requirement']},
 {k:'con',p:'con',n:EN?'Contact and campus':'التواصل والحرم',kw:['تليفون','هاتف','رقم','بريد','ايميل','عنوان','فين','تواصل','contact','phone','email','address','campus','حرم']}];
function closest(q,tk){
 var best=null,bs=0;
 TOPICS.forEach(function(t){
  var sc=0;
  t.kw.forEach(function(w){var n=norm(w);
   if(n.indexOf(' ')>-1){if(q.indexOf(n)>-1)sc+=3;return}
   for(var j=0;j<tk.length;j++){var x=tk[j],y=strip(x);
    if(x===n||y===n){sc+=3;break}
    if(n.length>=3&&(x.indexOf(n)===0||y.indexOf(n)===0)){sc+=2;break}
    if(n.length>=(/[\u0600-\u06ff]/.test(n)?6:4)&&(fuzz(x,n)||fuzz(y,n))){sc+=1;break}}});
  if(sc>bs){bs=sc;best=t}});
 return bs>0?best:null}
var KW={
 cs:['علوم الحاسب','علوم الحاسوب','حاسبات','computer science','cs'],
 se:['هندسه البرمجيات','برمجيات','software','se'],
 ai:['ذكاء','الذكاء الاصطناعي','ai','artificial','تعلم الاله'],
 cy:['شبكات','سيبراني','الامن السيبراني','network','cyber','security','امن المعلومات'],
 ar:['معماري','العماره','architect','architecture'],
 ce:['مدني','civil','هندسه مدنيه']};
var INT={
 cs:[['برمج','كود','coding','code','algorithm','خوارزم','software','تطبيقات','apps','web','ويب','العاب','games'],['cs','se']],
 ai:[['ذكاء','بيانات','data','ai','تعلم الاله','machine','روبوت','robot'],['ai','cs']],
 sec:[['امن','اختراق','hack','cyber','سيبراني','شبكات','network'],['cy']],
 des:[['تصميم','رسم','design','draw','فن','art','عماره'],['ar']],
 bld:[['انشاء','مباني','بناء','construction','build','جسور','bridge','طرق','roads'],['ce','ar']]};
var DOCS=EN?['Original Thanaweya Amma certificate or equivalent (or an official temporary statement until the original is issued)','Copy of a valid national ID card','Recent birth certificate (issued within the last 3 months)','6 recent personal photos with a white background','Military-service status for male students (Form 2 Gond or proof of deferral)','Cultural attaché approval, for international students only']
 :['أصل شهادة الثانوية العامة أو ما يعادلها (أو مستخرج رسمي مؤقت لحين صدور الأصل)','صورة بطاقة الرقم القومي سارية','شهادة ميلاد حديثة (لا يتجاوز استخراجها 3 أشهر)','6 صور شخصية حديثة بخلفية بيضاء','موقف التجنيد للطلاب الذكور (نموذج 2 جند أو ما يثبت تأجيل التجنيد)','موافقة الملحق الثقافي، للطلاب الوافدين فقط'];
var STEPS=EN?[
 ['Create your admissions-portal account','Free, about 5 minutes. Register your email and national ID. You receive a confirmation message with a tracking number, keep it safe.'],
 ['Complete the application and upload documents','Personal details, program preferences in priority order, and the required documents as PDF or clear photos. You can save and return before the deadline.'],
 ['Pay the application fee','EGP 1,500, non-refundable. By bank card on the portal or in cash at the New Cairo campus. Proof of payment appears within minutes.'],
 ['Receive your decision and register','Review takes up to 5 working days; the decision arrives by SMS and email. Your university account is then created and you register for courses on UniVerse Portal.']]
 :[
 ['أنشئ حسابك على بوابة القبول','مجانًا وفي حدود 5 دقائق. سجّل بريدك الإلكتروني ورقمك القومي، وستصلك رسالة تأكيد برقم متابعة، احتفظ به.'],
 ['املأ الطلب وارفع مستنداتك','بياناتك الشخصية، والرغبات بترتيب الأولوية، والمستندات المطلوبة بصيغة PDF أو صور واضحة. يمكنك الحفظ والعودة قبل الموعد النهائي.'],
 ['سدّد رسوم التقديم','1,500 ج.م غير مستردة. بالبطاقة البنكية عبر البوابة أو نقدًا في مقر الجامعة بالقاهرة الجديدة. يظهر إثبات السداد خلال دقائق.'],
 ['استلم قرارك وسجّل مقرراتك','تستغرق المراجعة حتى 5 أيام عمل، ويصلك القرار برسالة نصية وبريد إلكتروني. بعدها يُنشأ حسابك الجامعي وتسجّل مقرراتك عبر UniVerse Portal.']];
var ST=EN?['Application submitted','Documents reviewed','Placement test','Admission decision','Fees paid']:['تقديم الطلب','مراجعة المستندات','اختبار القبول','قرار القبول','سداد المصروفات'];
var T=EN?{
 hi:function(n){return (n?'Hello '+n+'. ':'Hello. ')+'I am the UniVerse assistant. I answer from this site\'s own data: programs, fees, dates, scholarships, documents and course prerequisites. Ask in your own words, or pick a quick action.'},
 title:'UniVerse assistant',sub:'Runs in your browser',stat:'From the site data',
 sug:[['Which program fits me?','From your score and interests','Which program fits me?'],['Fees and scholarships','Term estimate and waivers','Fees'],['Admission dates','From opening to first day','Admission dates'],['Required documents','What to prepare first','Documents']],
 note:'Your question is matched by fixed rules against the text of this site\'s own pages, and the answer is quoted from the page it came from: fees and scholarships, dates and the calendar, application steps and documents, programs, contact - and also the faculty directory, news, events, campus life, research, policies and the systems pages. Nothing is sent anywhere and nothing is invented; if the site does not answer it, the assistant says so and points to the nearest page.',
 about:'About this assistant',
 abt:'<p><b>What it is.</b> A rule-based helper that runs entirely in your browser. It matches keywords (tolerating small typos), remembers the conversation in this tab, and reads your saved planner and dashboard data on this device if you used them.</p><p><b>What it is not.</b> It is not a language model, it cannot reason beyond its rules, and it only knows what is on this site. Course and schedule figures come from the course tables on this site.</p><p><b>What a real AI backend would add later:</b> understanding free-form and long questions, answering from the live student system (grades, balance, timetable) after sign-in, reading uploaded documents, handing off to staff, and keeping a verified audit trail. Those need a server, authentication and university approval.</p>',
 ph:'Ask about programs or fees',send:'Send',clear:'New chat',chat:'Conversation',
 qa:['Which program fits me?','Fees','Admission dates','Documents','Scholarships','My status'],
 flows:['Estimate my fees','Plan my term','How to apply'],
 typing:'Typing',
 fb:'I could not match that to the site data. I can help with the topics below. You can also try the ',fbl:'site search',
 fb2:'Did you mean one of these?',
 thanks:'You are welcome. Anything else?',bye:'Goodbye. Come back any time.',
 cap:'Here is what I can do:',
 capl:['Suggest a program from your score and interests','Show program details and estimated tuition','Estimate a term\'s fees and plan a term','Explain admission steps, documents and dates','Scholarships and installments','Course prerequisites and seats','Show your saved dashboard and planner status','Answer from any other page on the site - faculty directory, news, events, campus life, research, policies, the systems pages - and quote the page'],
 low:function(x){return 'With '+x+'%, no program on this site is open yet: the minimum shown for all six programs is '+MIN+'%. The admission page lists the exact rules and any exceptions.'},
 fitIntro:function(x,ints){return (x!==null?'With '+x+'% you meet the '+MIN+'% minimum shown for these programs. ':'')+(ints?'Closest to what you described:':'All six programs are open to you. Tell me what you enjoy (coding, AI, security, design, construction) and I will narrow it down.')},
 schNo:function(x){return 'With '+x+'% the academic excellence scholarship (95% or above) does not apply. The other two scholarships have their own conditions, listed below.'},
 sch95:'At 95% or above you may qualify for the academic excellence scholarship (50%, kept with a cumulative GPA of A- or higher).',
 schT:'Scholarships listed on the site',
 sch:[['50%','Academic excellence','For 95% or above in secondary school or equivalent. Renewed yearly with a cumulative GPA of A- or higher.'],['25%','Sports and arts','For republic champions and national-team athletes, and certified arts winners, after passing the admission test.'],['100%','Need-based grants','Full or partial, by the scholarships committee after a documented social review.']],
 lvl:'Level',yrs:' years',ch:' credit hours',deg:'Degree',len:'Length',cr:'Credit hours',tui:'Estimated tuition',min:'Minimum score',
 feeT:'Tuition (per credit hour)',feeP:function(p){return nm(p)+': '+p[7]+' credit hours, about '+money(p[7]*RATE)+' in tuition for the whole program (2026 rate, estimate).'},
 feeG:function(){return 'Fees are per credit hour. The 2026 cohort pays '+money(RATE)+' per hour plus '+money(SVC)+' services per term. Example: an 18-hour term costs '+money(18*RATE+SVC)+'.'},
 pay:'Tuition is paid in two installments (60% before the first term, 40% before the second), as stated on the admission page. Books, uniforms and housing are not included.',
 appfee:'The application fee is '+'EGP 1,500'+' and is non-refundable. You can pay by bank card on the portal or in cash at the New Cairo campus.',
 decision:'The decision arrives within 5 working days after your documents are complete and the application fee is paid, by SMS and email.',
 foreign:'Foreign certificates (IGCSE, American Diploma, Baccalaureate) are accepted once the Supreme Council of Universities equivalency rules are met. Upload the equivalency letter with your documents. The minimum is computed per the equivalency rules announced each year.',
 docsT:'Required documents',
 datesT:'Admission dates (from the admission page)',
 pre:function(x,chain){return '<b>'+x.c+' '+x.en+'</b>, '+x.h+' credit hours. '+(chain.length?'Prerequisite chain (minimum grade in brackets):':'It has no prerequisites.')},
 seats:function(x){return !x.open?'No seats are open for this course in the current schedule.':(x.cap-x.se)+' of '+x.cap+' seats are free in the schedule.'},
 unlocks:function(l){return 'It is a prerequisite for: '+l+'.'},
 contactT:'Contact',contact:['Hotline 16488, Sunday to Thursday, 9 AM to 5 PM','General: info@universe.edu.eg','Admissions: admission@universe.edu.eg','Students affairs: students@universe.edu.eg','Technical support: support@universe.edu.eg'],
 loc:'New Cairo (Fifth Settlement), main gate on University Street. Campus tours run every Tuesday and Thursday at 12 PM, booked through the admissions office.',
 hours:'Offices are open Sunday to Thursday, 9 AM to 5 PM. The library is open daily until 10 PM.',
 noDash:'I do not see saved dashboard data on this device yet. Open the student dashboard, enter your details, and I will use them here.',
 dashHi:function(n,p,st,h,paid){return (n?n+', here':'Here')+' is your saved dashboard (kept on this device):'},
 dashL:function(p,st,h,paid,pct){return ['Program: '+nm(p),'Application stage: '+ST[st-1]+' ('+st+' of '+ST.length+')','Registered hours: '+h+' · estimated term fees '+money(h*RATE+SVC),'Paid so far: '+money(paid)+' ('+pct+'% of the term)']},
 noPlan:'I do not see a saved plan on this device. Open the study planner, tick your completed courses, and I will use it here.',
 splan:'The study planner builds your plan term by term: it works from the course catalogue, follows the prerequisites and keeps to the credit-hour limit. The course catalogue lists every course with its code, credit hours and prerequisites.',
 planHi:function(g,mh){return 'From your saved planner (GPA '+g+', up to '+mh+' credit hours per term), these courses are eligible next:'},
 planNone:'Based on your saved planner, there are no remaining eligible courses.',
 open:'Open',
 flowFeeQ:'Which program?',flowHrsQ:'How many credit hours this term?',
 flowFeeR:function(p,h){var t=h*RATE+SVC;return 'Estimated term fees for '+nm(p)+' at '+h+' hours: '+money(h*RATE)+' tuition + '+money(SVC)+' services = <b>'+money(t)+'</b>. First installment (60%): '+money(Math.round(t*.6))+'. Second (40%): '+money(Math.round(t*.4))+'.'},
 flowLvlQ:'Which level are you planning for?',
 flowLvlR:function(l,n,h,f){return n?'Open courses at level '+l+' ('+n+' courses, '+h+' credit hours, about '+f+' for the term):':'There are no open courses at level '+l+'.'},
 stepOf:function(i,n){return 'Step '+i+' of '+n},next:'Next step',stop:'Stop',done:'That is all four steps. Ready when you are.',
 startApply:'Start application',
 pages:{fit:['Program finder','programs.html'],fees:['Fee calculator','calc.html#progfee'],dates:['Academic calendar','calendar.html'],adm:['Admissions','admission.html'],crs:['Course catalogue','courses.html'],fac:['Faculty','faculties.html'],sch:['Scholarships','admission.html#fees'],plan:['Study planner','planner.html'],dash:['Student dashboard','dashboard.html'],con:['Contact','contact.html'],apply:['Apply online','apply.html']},
 related:'Related pages: ',
 fu:{fit:'More about a program',fees:'Estimate my term',pre:'Seats in this course',scholar:'Do I qualify?'}
}:{
 hi:function(n){return (n?'أهلًا '+n+'. ':'أهلًا. ')+'أنا مساعد UniVerse. أجيب من بيانات الموقع نفسها: البرامج والمصروفات والمواعيد والمنح والمستندات ومتطلبات المقررات. اسأل بطريقتك، أو اختر إجراءً سريعًا.'},
 title:'مساعد UniVerse',sub:'يعمل في متصفحك',stat:'من بيانات الموقع',
 sug:[['أي برنامج يناسبني؟','من مجموعك واهتماماتك','أي برنامج يناسبني؟'],['المصروفات والمنح','تقدير الترم والمنح','المصروفات'],['مواعيد التقديم','من الفتح حتى بداية الدراسة','مواعيد التقديم'],['المستندات المطلوبة','ما تجهزه قبل التقديم','المستندات']],
 note:'سؤالك يُطابَق بقواعد ثابتة على نص صفحات هذا الموقع نفسه، والإجابة تُقتبس من الصفحة اللي جت منها: المصروفات والمنح، والمواعيد والتقويم، وخطوات التقديم والمستندات، والبرامج، والتواصل - وكذلك دليل أعضاء هيئة التدريس والأخبار والفعاليات والحياة الجامعية والبحث العلمي والسياسات وصفحات الأنظمة. مفيش حاجة بتتبعت لأي مكان ومفيش معلومة بتتألف؛ ولو السؤال مش موجود في الموقع، المساعد بيقول كده ويدلّك على أقرب صفحة.',
 about:'عن هذا المساعد',
 abt:'<p><b>ما هو.</b> مساعد بقواعد ثابتة يعمل بالكامل داخل متصفحك. يطابق الكلمات مع تحمّل الأخطاء الإملائية البسيطة، ويتذكر المحادثة داخل هذه الصفحة، ويقرأ بيانات المخطط واللوحة المحفوظة على جهازك إن استخدمتهما.</p><p><b>ما ليس هو.</b> ليس نموذجًا لغويًا، ولا يستنتج خارج قواعده، ولا يعرف إلا ما في هذا الموقع. بيانات المقررات والجداول مأخوذة من جداول المقررات في الموقع.</p><p><b>ما يضيفه نظام ذكاء اصطناعي حقيقي لاحقًا:</b> فهم الأسئلة الحرة والطويلة، والإجابة من نظام الطلاب الفعلي (الدرجات والرصيد والجدول) بعد تسجيل الدخول، وقراءة المستندات المرفوعة، والتحويل لموظف مختص، وسجل مراجعة موثق. وكل ذلك يحتاج خادمًا ومصادقة وموافقة الجامعة.</p>',
 ph:'اسأل عن البرامج أو المصروفات',send:'إرسال',clear:'محادثة جديدة',chat:'المحادثة',
 qa:['أي برنامج يناسبني؟','المصروفات','مواعيد التقديم','المستندات','المنح','حالتي'],
 flows:['قدّر مصروفاتي','خطط ترمي','كيف أقدّم؟'],
 typing:'يكتب',
 fb:'لم أستطع ربط سؤالك ببيانات الموقع. أستطيع مساعدتك في المواضيع بالأسفل. وتقدر تجرب ',fbl:'البحث في الموقع',
 fb2:'هل تقصد أحد هذه الأسئلة؟',
 thanks:'على الرحب والسعة. هل من سؤال آخر؟',bye:'مع السلامة. تقدر ترجع في أي وقت.',
 cap:'هذا ما أستطيع فعله:',
 capl:['اقتراح برنامج حسب مجموعك واهتماماتك','تفاصيل البرامج والتكلفة التقديرية','تقدير مصروفات الترم وتخطيط ترم','شرح خطوات التقديم والمستندات والمواعيد','المنح والتقسيط','متطلبات المقررات والمقاعد','عرض حالة لوحتك ومخططك','الإجابة من أي صفحة تانية في الموقع - دليل أعضاء هيئة التدريس، الأخبار، الفعاليات، الحياة الجامعية، البحث العلمي، السياسات، صفحات الأنظمة - مع ذكر الصفحة اللي الإجابة منها'],
 low:function(x){return 'بمجموع '+x+'% لا يوجد برنامج مفتوح حاليًا في بيانات الموقع: الحد الأدنى المعروض لكل البرامج الستة هو '+MIN+'%. صفحة القبول فيها الشروط الدقيقة وأي استثناءات.'},
 fitIntro:function(x,ints){return (x!==null?'بمجموع '+x+'% تستوفي الحد الأدنى ('+MIN+'%) المعروض لهذه البرامج. ':'')+(ints?'الأقرب لما وصفته:':'كل البرامج الستة متاحة لك. قل لي ما الذي تحبه (برمجة، ذكاء اصطناعي، أمن، تصميم، إنشاءات) وأضيّق الاختيار.')},
 schNo:function(x){return 'بمجموع '+x+'% لا تنطبق منحة التفوق الأكاديمي (95% فأكثر). للمنحتين الأخريين شروطهما، وهما بالأسفل.'},
 sch95:'بمجموع 95% فأكثر قد تستحق منحة التفوق الأكاديمي (50%، وتُجدد بتقدير تراكمي A- فأعلى).',
 schT:'المنح المعروضة في الموقع',
 sch:[['50%','التفوق الأكاديمي','لمن حصل على 95% فأكثر في الثانوية العامة أو ما يعادلها. تُجدد سنويًا بتقدير تراكمي A- فأعلى.'],['25%','النشاط الرياضي والفني','لأبطال الجمهورية والمنتخبات الوطنية في الألعاب الرياضية، والفائزين بجوائز فنية معتمدة، بعد اجتياز اختبار القبول.'],['100%','منح الحالات الاجتماعية','كاملة أو جزئية بقرار لجنة المنح بعد بحث اجتماعي موثق.']],
 lvl:'المستوى',yrs:' سنوات',ch:' ساعة معتمدة',deg:'الدرجة',len:'المدة',cr:'الساعات',tui:'التكلفة التقديرية',min:'الحد الأدنى للمجموع',
 feeT:'المصروفات (بالساعة المعتمدة)',feeP:function(p){return nm(p)+': '+p[7]+' ساعة معتمدة، بتكلفة تقديرية حوالي '+money(p[7]*RATE)+' للبرنامج كاملًا (سعر 2026).'},
 feeG:function(){return 'المصروفات بالساعة المعتمدة. سعر الساعة لدفعة 2026 هو '+money(RATE)+' بالإضافة إلى '+money(SVC)+' رسوم خدمات لكل ترم. مثال: ترم 18 ساعة يساوي '+money(18*RATE+SVC)+'.'},
 pay:'تُسدد المصروفات على قسطين (60% قبل بداية الفصل الأول و40% قبل الفصل الثاني)، كما في صفحة القبول. لا تشمل الكتب أو الزي الجامعي أو السكن.',
 appfee:'رسوم التقديم 1,500 ج.م وهي غير مستردة. تُسدد بالبطاقة البنكية عبر البوابة أو نقدًا في مقر الجامعة بالقاهرة الجديدة.',
 decision:'يصلك القرار خلال 5 أيام عمل من اكتمال مستنداتك وسداد رسوم التقديم، برسالة نصية وبريد إلكتروني.',
 foreign:'تُقبل الشهادات الأجنبية (IGCSE والدبلومة الأمريكية والبكالوريا) بعد استيفاء قواعد المعادلة الصادرة عن المجلس الأعلى للجامعات. ارفع خطاب المعادلة مع مستنداتك. ويُحتسب الحد الأدنى وفق قواعد المعادلة المعلنة كل عام.',
 docsT:'المستندات المطلوبة',
 datesT:'مواعيد التقديم (من صفحة القبول)',
 pre:function(x,chain){return '<b>'+x.c+' '+x.ar+'</b>، '+x.h+' ساعات معتمدة. '+(chain.length?'سلسلة المتطلبات السابقة (الحد الأدنى للتقدير بين قوسين):':'بدون متطلبات سابقة.')},
 seats:function(x){return !x.open?'لا توجد مقاعد مفتوحة لهذا المقرر في الجدول الحالي.':'المتاح '+(x.cap-x.se)+' مقعدًا من '+x.cap+' في الجدول.'},
 unlocks:function(l){return 'هو متطلب سابق لـ: '+l+'.'},
 contactT:'التواصل',contact:['الخط الساخن 16488، من الأحد إلى الخميس، 9 صباحًا إلى 5 مساءً','البريد العام: info@universe.edu.eg','القبول والتسجيل: admission@universe.edu.eg','شئون الطلاب: students@universe.edu.eg','الدعم الفني: support@universe.edu.eg'],
 loc:'التجمع الخامس، القاهرة الجديدة، البوابة الرئيسية بشارع الجامعة. جولات الحرم كل ثلاثاء وخميس 12 ظهرًا، والحجز من مكتب القبول.',
 hours:'المكاتب تعمل من الأحد إلى الخميس، 9 ص إلى 5 م. والمكتبة يوميًا حتى 10 م.',
 noDash:'لا أرى بيانات محفوظة للوحة الطالب على هذا الجهاز بعد. افتح لوحة الطالب وأدخل بياناتك وسأستخدمها هنا.',
 dashHi:function(n){return (n?n+'، هذه':'هذه')+' لوحتك المحفوظة (على هذا الجهاز):'},
 dashL:function(p,st,h,paid,pct){return ['البرنامج: '+nm(p),'مرحلة الطلب: '+ST[st-1]+' ('+st+' من '+ST.length+')','الساعات المسجلة: '+h+' · مصروفات الترم التقديرية '+money(h*RATE+SVC),'المسدد حتى الآن: '+money(paid)+' ('+pct+'% من الترم)']},
 noPlan:'لا أرى خطة محفوظة على هذا الجهاز. افتح مخطط الدراسة وعلّم مقرراتك المنجزة وسأستخدمها هنا.',
 splan:'مخطط الدراسة يبني خطتك ترمًا بترم من دليل المقررات، ويراعي المتطلبات السابقة والحد الأقصى للساعات المعتمدة. ودليل المقررات يعرض كل مقرر بكوده وساعاته المعتمدة ومتطلباته السابقة.',
 planHi:function(g,mh){return 'من مخططك المحفوظ (معدل '+g+'، حتى '+mh+' ساعة في الترم) هذه المقررات المؤهلة للترم القادم:'},
 planNone:'حسب مخططك المحفوظ لا توجد مقررات مؤهلة متبقية.',
 open:'افتح',
 flowFeeQ:'أي برنامج؟',flowHrsQ:'كم ساعة معتمدة في هذا الترم؟',
 flowFeeR:function(p,h){var t=h*RATE+SVC;return 'مصروفات الترم التقديرية لبرنامج '+nm(p)+' بـ '+h+' ساعة: '+money(h*RATE)+' مصروفات دراسية + '+money(SVC)+' خدمات = <b>'+money(t)+'</b>. القسط الأول (60%): '+money(Math.round(t*.6))+'. والثاني (40%): '+money(Math.round(t*.4))+'.'},
 flowLvlQ:'لأي مستوى تخطط؟',
 flowLvlR:function(l,n,h,f){return n?'المقررات المفتوحة في المستوى '+l+' ('+n+' مقررات، '+h+' ساعة معتمدة، حوالي '+f+' للترم):':'لا توجد مقررات مفتوحة في المستوى '+l+'.'},
 stepOf:function(i,n){return 'الخطوة '+i+' من '+n},next:'الخطوة التالية',stop:'إيقاف',done:'هذه الخطوات الأربع كلها. أنا جاهز متى شئت.',
 startApply:'ابدأ الطلب',
 pages:{fit:['محرك البرامج','programs.html'],fees:['حاسبة المصروفات','calc.html#progfee'],dates:['التقويم الأكاديمي','calendar.html'],adm:['القبول والتسجيل','admission.html'],crs:['دليل المقررات','courses.html'],fac:['الكلية','faculties.html'],sch:['المنح','admission.html#fees'],plan:['مخطط الدراسة','planner.html'],dash:['لوحة الطالب','dashboard.html'],con:['تواصل معنا','contact.html'],apply:['التقديم الإلكتروني','apply.html']},
 related:'صفحات ذات صلة: ',
 fu:{fit:'تفاصيل برنامج',fees:'قدّر ترمي',pre:'المقاعد في هذا المقرر',scholar:'هل أستحق منحة؟'}
};
function norm(s){
 s=String(s).replace(/[\u060c\u061b\u061f\u066b\u066c\u066d\u06d4\u00ab\u00bb\u2026\u2018\u2019\u201c\u201d]/g,' ').replace(/[\u200e\u200f]/g,'').replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[\u06f0-\u06f9]/g,function(c){return c.charCodeAt(0)-1776}).replace(/([\u0600-\u06ff])\1{2,}/g,'$1');
 return s.toLowerCase().replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');}
function lev(a,b){var m=a.length,n=b.length,p=[],i,j,c,t;for(j=0;j<=n;j++)p[j]=j;
 for(i=1;i<=m;i++){var prev=p[0];p[0]=i;for(j=1;j<=n;j++){t=p[j];c=a.charCodeAt(i-1)===b.charCodeAt(j-1)?0:1;p[j]=Math.min(p[j]+1,p[j-1]+1,prev+c);prev=t}}return p[n]}
function osa(a,b){var m=a.length,n=b.length,d=[],i,j,c;for(i=0;i<=m;i++){d[i]=[i]}for(j=0;j<=n;j++)d[0][j]=j;
 for(i=1;i<=m;i++)for(j=1;j<=n;j++){c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[m][n]}
function toks(q){return q.split(/[^a-z0-9\u0600-\u06ff]+/).filter(Boolean)}
function strip(t){return t.replace(/^(وال|بال|لل|ال|و|ب|ل)(?=.{3,})/,'')}
function fuzz(a,b){if(Math.abs(a.length-b.length)>2)return false;if(b.length<=5&&a[0]!==b[0])return false;var m=b.length>=7?2:1;return osa(a,b)<=m}
function has(q,tk,arr,fz){
 for(var i=0;i<arr.length;i++){var n=norm(arr[i]);
  if(n.indexOf(' ')>-1){if(q.indexOf(n)>-1)return true;continue}
  for(var j=0;j<tk.length;j++){var t=tk[j],s=strip(t);
   if(t===n||s===n)return true;
   var pf=/[\u0600-\u06ff]/.test(n)?n.length>=3:n.length>=4;
   if(pf&&(t.indexOf(n)===0||s.indexOf(n)===0))return true;
   var fmin=/[\u0600-\u06ff]/.test(n)?6:4;
   if(fz!==false&&n.length>=fmin&&(fuzz(t,n)||fuzz(s,n)))return true}}
 return false}
function nm(p){return EN?p[3]:p[2]}
function cname(x){return EN?x.en:x.ar}
function money(n){return n.toLocaleString(EN?'en-US':'ar-EG-u-nu-latn')+(EN?' EGP':' ج.م')}
function progById(id){for(var i=0;i<D.progs.length;i++)if(D.progs[i][0]===id)return D.progs[i]}
function course(code){for(var i=0;i<C.length;i++)if(C[i].c===code)return C[i]}
function ls(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function a(k){var p=T.pages[k];return '<a href="'+p[1]+'">'+p[0]+'</a>'}
function lnk(arr){return '<p class="uv-rel">'+T.related+arr.map(a).join(' · ')+'</p>'}
function ask(t){return {q:t}}
function kv(rows){return '<dl class="uv-kv">'+rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>'}).join('')+'</dl>'}
function progCard(p,full){
 var col=D.colleges[p[1]];
 return '<div class="uv-card"><h4>'+nm(p)+'</h4><p class="uv-sub">'+(EN?col.en:col.ar)+'</p>'+
  kv([[T.deg,EN?p[5]:p[4]],[T.len,p[6]+T.yrs],[T.cr,p[7]],[T.tui,money(p[7]*RATE)],[T.min,MIN+'%']])+'</div>'}
function miniProg(p){
 return '<li class="uv-li"><b>'+nm(p)+'</b><span>'+(EN?p[5]:p[4])+' · '+p[6]+T.yrs+' · '+p[7]+T.ch+'</span><small>'+T.tui+': '+money(p[7]*RATE)+'</small></li>'}
function chain(code){var r=[],c=course(code),g=0;while(c&&c.pre&&g++<8){r.push(c.pre);c=course(c.pre[0])}return r}
function maxHours(g){var R=[[3.5,21],[3.0,18],[2.5,16],[2.0,14],[0,12]];for(var i=0;i<R.length;i++)if(g>=R[i][0])return R[i][1];return 12}
var GR={A:4,B:3,C:2,D:1};

var PROGWORDS={};
function detect(q,tk,ctx){
 var e={score:null,progs:[],ints:[],course:null},m;
 m=q.match(/(\d{2,3}(?:\.\d+)?)\s*(?:%)?/);
 if(m){var v=parseFloat(m[1]);if(v>=40&&v<=100&&!/[a-z]{2,3}\s*-?\d{3}/.test(q.slice(Math.max(0,m.index-4),m.index+3)))e.score=v}
 Object.keys(KW).forEach(function(id){if(has(q,tk,KW[id]))e.progs.push(id)});
 Object.keys(INT).forEach(function(k){if(has(q,tk,INT[k][0]))INT[k][1].forEach(function(id){if(e.ints.indexOf(id)<0)e.ints.push(id)})});
 var cm=q.match(/\b([a-z]{2,3})\s*-?(\d{3})\b/);
 if(cm)e.course=course((cm[1]+cm[2]).toUpperCase())||null;
 if(!e.course)C.forEach(function(x){if(!e.course&&(q.indexOf(norm(x.ar))>-1||q.indexOf(x.en.toLowerCase())>-1)){e.course=x;e.byName=true}});
 return e}

function reply(raw,ctx){
 var q=norm(raw),tk=toks(q),e=detect(q,tk,ctx),P=function(arr){return has(q,tk,arr)};
 var P2=function(arr){return has(q,tk,arr,false)};
 var f={
  hi:P2(['مرحبا','اهلا','السلام','hello','hi','hey','صباح الخير','مساء الخير']),
  thanks:P2(['thx','شكرا','thanks','thank','متشكر','تسلم']),
  bye:P2(['وداعا','مع السلامه','bye','goodbye']),
  help:P2(['تقدر','تساعد','تعمل ايه','ماذا تفعل','what can you','help','مساعده','who are you','من انت','انت مين','capabilities','what do you do']),
  jny:P2(['وين وصلت','وصلت فين','رحلتي','تقدمي في التقديم','مراحل تقديمي','my journey','where am i in','my application progress','application progress','how far am i']),
  dash:P2(['حالتي','طلبي','لوحتي','my status','my application','my dashboard','my fees','my balance','رصيدي','سددت','كم دفعت','how much did i pay']),
  plan:P2(['خطتي','مخططي','ترمي','الترم القادم','my plan','my planner','next term','what should i take','اسجل ايه','اخد ايه','ماذا اسجل']),
  splan:P(['خطة الدراسة','الخطة الدراسية','خطه دراسيه','الخطه الدراسيه','study plan','plan of study','curriculum','المنهج الدراسي','منهج دراسي']),
  fflow:P(['قدر مصروفاتي','estimate my fees','estimate my term','احسب مصروفاتي','قدر ترمي','حاسبه المصروفات','احسب مصروفات','احسب تكلفه','قدّر مصروفاتي']),
  pflow:P(['خطط ترمي','plan my term','plan a term','plan my semester']),
  steps:P(['ازاي اقدم','ازاي اتقدم','كيف التقديم','خطوات','كيف اقدم','كيف اتقدم','طريقه التقديم','how to apply','how do i apply','how can i apply','steps to apply','application process','application steps','كيف اقدّم','اقدم','اتقدم','التقديم الالكتروني','apply online','submit my application','apply','submit','بوابه القبول','admissions portal']),
  appfee:P(['رسوم التقديم','application fee','fee to apply','apply fee','رسوم الطلب','ثمن التقديم']),
  inst:P(['تقسيط','قسط','اقساط','installment','payment plan','pay in parts','طرق السداد','payment methods','early payment','سداد مبكر','اقسم المصروفات','ادفع على مراحل']),
  fees:P(['fees','fee','مصروف','مصاريف','مصروفات','تكلف','تكاليف','سعر','اسعار','رسوم','cost','tuition','price','how much','كم','فلوس','مبلغ','جنيه','egp','invoice','فاتوره','سعر الساعه','الساعه المعتمده','credit hour','per credit','hourly rate','بكام','كام الساعه']),
  cohort:P(['دفعه','دفعتك','الدفعه','cohort','batch','intake','سعر ساعه الدفعه','سعر ساعتنا','دفعه الالتحاق']),
  dates:P(['ميعاد','معاد','موعد','مواعيد','تاريخ','متي','امتي','deadline','last day','last date','apply by','application deadline','closing date','date','when','يبدا','تبدا','بدايه','بدايه الدراسه','بدء الدراسه','بدايه الفصل','فتح باب','بيفتح','يفتح','open','opens','calendar','تقويم','semester','فصل دراسي','academic calendar','موعد التقديم','اخر موعد']),
  exam:P(['امتحان','امتحانات','اختبار','نهائي','نهائيه','exam','exams','final','finals','midterm','جدول الامتحانات']),
  place:P(['تحديد المستوي','placement test','placement exam','اختبار تحديد المستوي','اختبار القبول','placement']),
  reg:P(['تسجيل','التسجيل','اسجل','registration','register','enroll','enrol','registration window','تسجيل المواد','تسجيل المقررات','open registration']),
  sch:P(['qualify','eligible','استحق','اتاهل','منح','منحه','منح دراسيه','scholar','scholarship','discount','grant','bursary','خصم','تخفيض','waiver','تفوق','امتياز','مجانيه','اعانه','financial aid','top student','المتفوقين','متفوق','درجات عاليه']),
  pre:P(['متطلب','prereq','يسبق','prerequisite','متطلبات سابقه']),
  docs:P(['مستند','مستندات','اوراق','ورق','document','documents','papers','مطلوب','requirements','checklist','شهاده ميلاد','بطاقه','صور شخصيه','تجنيد','bring','what do i need','ايه المطلوب','المطلوب','الاوراق']),
  foreign:P(['اجنبي','اجنبيه','igcse','دبلومه','american','معادله','foreign','baccalaureate','بكالوريا','equivalen','شهاده اجنبيه','sat','act']),
  decision:P(['نتيجه القبول','قرار القبول','رد القبول','متي يصلني','admission decision','decision','hear back','when will i hear','نتيجتي','قرارك','القرار']),
  contact:P(['اتصل','تواصل','هاتف','تليفون','ارقام','بريد','ايميل','contact','phone','email','hotline','call','خط ساخن','16488','mail','whatsapp','واتساب','support','دعم فني','شكوي','وظائف','careers']),
  loc:P(['عنوان','فين','اين','مواصلات','address','where','location','directions','transport','خريطه','طريق','map','campus','حرم','الحرم','اتوبيس','bus','مكان الجامعه']),
  hours:P2(['offices','office','what time','يفتحوا','تفتح','بتفتح','المكاتب','مكتب','ساعات العمل','مواعيد العمل','دوام','working hours','opening hours','office hours','library','مكتبه','من كام','لكام','ساعات']),
  seats:P(['مقاعد','seats','مقعد','available seats','متاح','seats available']),
  cmp:P(['فرق','مقارنه','compare','difference','versus','vs','الفرق بين','مقارنه بين','difference between']),
  list:P(['البرامج','برامج','برنامج','programs','program','major','majors','faculty','faculties','كليات','كليه','تخصص','تخصصات','what do you offer','fields of study','degrees','اقسام','كل البرامج','البرامج الموجوده']),
  noFac:P(['طب','صيدله','اسنان','تمريض','تجاره','حقوق','اعلام','سياسيه','بترول','medicine','pharmacy','dentistry','nursing','law','business school','medical school']),
  fit:e.score!==null||P(['يناسب','انسب','اختار','which program','fit','recommend','suit','اي برنامج','انهي','suggest','اقترح','best program','what should i study','اي كليه','افضل برنامج','ينفع ادخل','ينفع اقدم في','ينفع ادرس'])
 };
 if(f.sch&&e.score!==null)f.fit=false;
 var out=[],fu=[],links=[],topic=null,used=false;
 function say(h){out.push(h);used=true}
 var progs=e.progs.slice(),crs=(e.byName&&progs.length)?null:e.course,score=e.score,anyIntent=false;
 Object.keys(f).forEach(function(k){if(f[k]&&k!=='fit'&&k!=='hi')anyIntent=true});
 if(!anyIntent&&e.ints.length&&!progs.length&&!crs)f.fit=true;
 if(f.fit)anyIntent=true;
 /* follow-ups from the conversation memory */
 if(!anyIntent&&ctx.topic&&(progs.length||crs||score!==null)&&tk.length<=4&&!e.ints.length){
  if(crs){f.pre=true}else if(progs.length){f[ctx.topic==='fees'?'fees':'cmpx']=true}else{f.fit=true}}
 if(f.fees&&!progs.length&&!crs&&ctx.prog&&tk.length<=5&&!f.appfee&&!f.inst)progs=[ctx.prog];
 if((f.pre||f.seats)&&!crs&&ctx.course)crs=ctx.course;
 if(f.fit&&score===null&&ctx.score!=null&&!progs.length)score=ctx.score;
 /* 1: small talk, flows */
 if(f.thanks&&!anyIntentExcept(f,'thanks'))return fin(T.thanks,[],[]);
 if(f.bye&&!anyIntentExcept(f,'bye'))return fin(T.bye,[],[]);
  if(f.fflow)return {h:'',flow:'fee'};
 if(f.pflow)return {h:'',flow:'plan'};
 /* an event question ("when is the conference") is not a calendar-dates question */
 var eventQ=/(مؤتمر|فعاليات|فعاليه|فعالية|ندوه|ندوة|ورشه|ورشة|conference|event|workshop|seminar|open day|upcoming)/.test(q);
 var sysq=sysHit(q);
 if(sysq.length>=2){var syc0=sysCompare(sysq);if(syc0)return syc0}
 if(centQ(q)){var cts=kbCentres();if(cts.length>=2)return {h:centHtml(cts),ch:[],fb:false}}
 var TF=['fees','cohort','sch','dates','exam','place','reg','docs','appfee','inst','foreign','decision','contact','loc','hours','fit','cmp','pre','seats','dash','plan','jny','list','noFac'];
 function onlyOne(k){for(var zi=0;zi<TF.length;zi++){if(TF[zi]!==k&&f[TF[zi]])return false}return true}
 if(f.steps&&onlyOne('steps'))return {h:'',flow:'apply'};
 var KBPG={fit:['programs.html','faculties.html','admission.html','calendar.html'],list:['programs.html','faculties.html','admission.html','calendar.html'],cmp:['programs.html','faculties.html','admission.html','calendar.html'],
  fees:['calc.html','admission.html','faculties.html','programs.html'],cohort:['calc.html','admission.html','faculties.html'],sch:['admission.html'],
  dates:['admission.html','calendar.html'],exam:['calendar.html'],place:['admission.html','calendar.html'],
  reg:['calendar.html','portal.html'],docs:['admission.html'],appfee:['admission.html'],inst:['admission.html','calc.html'],
  decision:['admission.html'],foreign:['admission.html'],contact:['contact.html'],loc:['contact.html','campus-map.html'],
  hours:['contact.html'],crs:['courses.html'],pre:['courses.html'],seats:['courses.html'],
  dash:['dashboard.html'],plan:['planner.html'],jny:['apply.html','dashboard.html'],steps:['apply.html'],noFac:[]};
 var ovOk=true,ovAny=false,ovPg={};
 Object.keys(f).forEach(function(k){if(f[k]&&k!=='hi'&&k!=='thanks'&&k!=='bye'){ovAny=true;if(!(k in KBPG)){ovOk=false}else{(KBPG[k]||[]).forEach(function(pp){ovPg[pp]=1})}}});
 if(f.sch||f.appfee||f.inst||f.docs||f.decision||f.foreign||f.cohort||f.pre||f.seats||f.dash||f.plan||f.jny)ovOk=false;
 if(progs.length||crs)ovAny=true;
 if(ovOk&&ovAny){var kbH=kbFind(q,tk);if(kbH){var kbP=KBX.r[kbH.i].p.replace(/^en\//,'');if(!ovPg[kbP]&&kbH.score>=KBMIN){var kbo=kbAnswer(q,tk,'strict',kbH);if(kbo)return kbo}}}
 if(f.help&&!progs.length&&!crs){return fin('<p>'+T.cap+'</p><ul class="uv-ul">'+T.capl.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>',T.qa.slice(0,3),[]);}
 /* 2: personal data */

 if(f.jny){var jj=ls('uv_journey')||{},dd=ls('uv_journey_docs')||{n:0,total:6},da=ls('uv_apply_draft'),pg=jj.prog&&progById(jj.prog);
  var L=[[EN?'Program':'البرنامج',pg?nm(pg):(EN?'not chosen yet':'لم يُختر بعد')],[EN?'Cost estimate':'تقدير التكلفة',jj.fee?(EN?'done':'تم'):(EN?'not done':'لم يتم')],[EN?'Documents':'الأوراق',dd.n+' / '+dd.total],[EN?'Application':'نموذج التقديم',jj.sub?(EN?'submitted':'تم الإرسال'):(da?(EN?'draft saved, step '+(da.step||1)+' of 5':'مسودة محفوظة، الخطوة '+(da.step||1)+' من 5'):(EN?'not started':'لم يبدأ'))]];
  say('<p>'+(EN?'Here is where you are in the application journey on this device:':'هذا موقعك في رحلة التقديم على هذا الجهاز:')+'</p><div class="uv-card"><ul class="uv-ul">'+L.map(function(x){return '<li><b>'+x[0]+':</b> '+x[1]+'</li>'}).join('')+'</ul></div><p><small>'+(EN?'Open the admission page to continue.':'افتح صفحة القبول لإكمال الخطوات.')+'</small></p>');links.push('adm');topic='jny'}
 if(f.dash&&!f.jny){var d=ls('uv_dash');
  if(!d||!progById(D.progs[d.prog|0]&&D.progs[d.prog|0][0])){say('<p>'+T.noDash+'</p>');links.push('dash')}
  else{var p=D.progs[d.prog|0],h=d.hours||15,paid=d.paid||0,tot=h*RATE+SVC,pct=Math.min(100,Math.round(paid/tot*100));
   say('<p>'+T.dashHi(d.name?esc(d.name):'')+'</p><div class="uv-card"><ul class="uv-ul">'+T.dashL(p,d.step||1,h,paid,pct).map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>');links.push('dash')}
  topic='dash'}
 if(f.splan&&!f.plan&&!f.dash){say('<p>'+T.splan+'</p>');links.push('plan');links.push('crs');topic='plan'}
 if(f.plan&&!f.dash){var pl=ls('uv_plan');
  if(!pl||!pl.s){say('<p>'+T.noPlan+'</p>');links.push('plan')}
  else{var g=parseFloat(pl.g);if(isNaN(g))g=3;var mh=maxHours(g),s=pl.s,el=C.filter(function(c){var st=s[c.c];if(!st||!st.plan||st.done)return false;if(!c.pre)return true;var ps=s[c.pre[0]];return ps&&ps.done&&GR[ps.grade]>=GR[c.pre[1]]}).sort(function(x,y){return x.lv-y.lv}),sel=[],hh=0;
   el.forEach(function(c){if(hh+c.h<=mh){sel.push(c);hh+=c.h}});
   say(sel.length?'<p>'+T.planHi(g.toFixed(2),mh)+'</p><ul class="uv-ul">'+sel.map(function(c){return '<li><b class="latin">'+c.c+'</b> '+cname(c)+' <small>'+c.h+T.ch+'</small></li>'}).join('')+'</ul><p><small>'+T.feeG().replace(/\..*/,'')+'.</small></p>':'<p>'+T.planNone+'</p>');links.push('plan')}
  topic='plan'}
 /* 3: course */
 if(crs&&(f.pre||f.seats||!f.fit||true)&&!f.fees&&!(f.fit&&score!==null)){
  var ch=chain(crs.c),un=C.filter(function(x){return x.pre&&x.pre[0]===crs.c}).map(function(x){return x.c});
  var rows='';if(ch.length){var prev=crs.c;rows='<ol class="uv-ch">'+ch.map(function(pp){var cc=course(pp[0]);return '<li><b class="latin">'+pp[0]+'</b> '+(cc?cname(cc):'')+' <small>('+pp[1]+')</small></li>'}).join('')+'</ol>'}
  if(f.seats&&!f.pre&&!/متطلب|prereq/.test(q)){say('<div class="uv-card"><p><b class="latin">'+crs.c+'</b> '+cname(crs)+'</p><p class="uv-sub">'+T.seats(crs)+'</p></div>')}else
  say('<div class="uv-card"><p>'+T.pre(crs,ch)+'</p>'+rows+'<p class="uv-sub">'+T.seats(crs)+(un.length?' '+T.unlocks(un.join(', ')):'')+'</p></div>');links.push('crs');topic='pre';
  fu.push(ask(EN?'Prerequisite of '+(ch.length?ch[0][0]:crs.c):'متطلب سابق لمقرر '+(ch.length?ch[0][0]:crs.c)));
 }
 /* 4: program fit */
 if(f.noFac&&P(['كليه','كلية','faculty','college','عندكم','do you have','فيه','هل'])){
  say('<p>'+X.noFac+'</p><ul class="uv-ul uv-pl">'+D.progs.map(miniProg).join('')+'</ul>');links.push('fit');topic='fit';f.list=false;f.fit=false}
 if(f.list&&!progs.length&&score===null&&!f.fees&&!f.cmp&&!crs&&!f.fit){
  say('<p>'+X.listLead+'</p><ul class="uv-ul uv-pl">'+D.progs.map(miniProg).join('')+'</ul>');links.push('fit');topic='fit';
  fu.push(ask(EN?'Compare two programs':'قارن بين برنامجين'))}
 if(f.fit&&!crs){
  if(score!==null&&score<MIN){say('<p>'+T.low(score)+'</p>')}
  else{var order=D.progs.slice();if(e.ints.length)order=e.ints.map(progById).filter(Boolean);
   say('<p>'+T.fitIntro(score!==null?score:null,e.ints.length>0)+'</p><ul class="uv-ul uv-pl">'+order.map(miniProg).join('')+'</ul>'+(score!==null&&score>=95?'<p>'+T.sch95+'</p>':''));
   order.slice(0,2).forEach(function(p){fu.push(ask((EN?'Fees for ':'مصروفات ')+nm(p)))});}
  links.push('fit');topic='fit'}
 else if(f.cmp&&progs.length>=2){var A=progById(progs[0]),B=progById(progs[1]);
  say('<div class="uv-cmp">'+[A,B].map(function(p){return progCard(p)}).join('')+'</div>');links.push('fit');topic='prog'}
 else if(progs.length&&!crs){
  progs.slice(0,2).forEach(function(id){var p=progById(id);say(f.fees?'<p>'+T.feeP(p)+'</p>':progCard(p))});
  if(f.fees){say('<p><small>'+T.feeG()+'</small></p>');links.push('fees')}else{links.push('fac')}
  ctx.prog=progs[0];topic=f.fees?'fees':'prog';
  fu.push(ask(f.fees?(EN?'Scholarships':'المنح'):(EN?'Fees for '+nm(progById(progs[0])):'مصروفات '+nm(progById(progs[0])))));
 }
 /* 5: money */
 if(f.appfee){say('<p>'+T.appfee+'</p>');links.push('apply')}
 if(f.inst){say('<p>'+T.pay+'</p>');links.push('fees')}
 if(f.cohort&&(f.fees||P2(['دفعه','cohort','batch','intake','دفعتك']))){
  say('<p><b>'+X.cohortT+'</b></p>'+kv(D.fees.slice(0,5).map(function(r){return [String(r[0]),money(r[1])]}))+'<p><small>'+X.cohortN+'</small></p>');links.push('fees');topic='fees'}
 if(f.fees&&!progs.length&&!crs&&!f.appfee&&!f.inst&&!f.fit&&!f.hours&&!f.contact&&!f.loc&&!f.reg&&!f.exam&&!f.place&&!f.docs&&!f.sch){say('<p>'+T.feeG()+'</p>');links.push('fees');topic='fees';fu.push({act:'flow:fee',t:T.flows[0]})}
 if(f.sch){if(score!==null)say('<p>'+(score>=95?T.sch95:T.schNo(score))+'</p>');say('<p><b>'+T.schT+'</b></p><div class="uv-sch">'+T.sch.map(function(s){return '<div class="uv-card"><b class="uv-pct">'+s[0]+'</b><h4>'+s[1]+'</h4><p>'+s[2]+'</p></div>'}).join('')+'</div>');links.push('sch');topic='sch'}
 /* 6: admission facts */
 if(f.docs&&!crs){say('<p><b>'+T.docsT+'</b></p><ul class="uv-ul">'+DOCS.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>');links.push('adm');fu.push(ask(EN?'How to apply':'كيف أقدّم؟'))}
 if(f.foreign){say('<p>'+T.foreign+'</p>');links.push('adm')}
 if(f.decision){say('<p>'+T.decision+'</p>');links.push('adm')}
 if(f.reg&&!f.exam&&!f.place){say('<p><b>'+X.regT+'</b></p><p>'+X.reg+'</p><p class="uv-rel">'+T.related+'<a href="portal.html">'+X.regL+'</a> · '+a('dates')+'</p>');links.push('dates');topic='dates'}
 if(f.place){say('<p><b>'+X.placeT+'</b></p><p>'+X.place+'</p>');links.push('dates');topic='dates'}
 if(f.exam&&!f.place){say('<p><b>'+X.examT+'</b></p><ul class="uv-tl">'+CAL.exams.map(function(e){var c=course(e[0]);return '<li><b class="latin">'+e[0]+'</b> <span>'+(c?cname(c):'')+' · '+(EN?e[2]:e[1])+' · '+(EN?e[4]:e[3])+' · '+(EN?e[6]:e[5])+'</span></li>'}).join('')+'</ul><p><small>'+X.examNote+'</small></p>');links.push('dates');topic='dates'}
 if(f.dates&&!eventQ&&!f.fees&&!crs&&!f.decision&&!f.hours&&!f.docs&&!f.exam&&!f.reg&&!f.place||f.dates&&!eventQ&&f.fit&&false){
  var foc=null;
  if(P(['تبدا','بدايه','بدء الدراسه','بدايه الدراسه','بدايه الفصل','classes start','start of classes','semester start','term start','start studying']))foc='start';
  else if(P(['اخر موعد','deadline','اخر يوم','last day','اخر تاريخ']))foc='deadline';
  else if(P(['يفتح','فتح باب','بيفتح','applications open','opens','open']))foc='open';
  var fdl=foc?DATES.filter(function(d){return d[0]===foc})[0]:null;
  if(fdl)say('<p><b>'+(EN?fdl[2]:fdl[1])+'</b> — '+(EN?fdl[4]:fdl[3])+'</p>');
  say('<p><b>'+T.datesT+'</b></p><ul class="uv-tl">'+DATES.map(function(d){return '<li><b>'+(EN?d[2]:d[1])+'</b><span>'+(EN?d[4]:d[3])+'</span></li>'}).join('')+'</ul>');links.push('dates');topic='dates'}
 if(f.contact){say('<p><b>'+T.contactT+'</b></p><ul class="uv-ul">'+T.contact.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>');links.push('con')}
 if(f.hours){say('<p>'+T.hours+'</p>');links.push('con')}
 else if(f.loc&&!f.contact){say('<p>'+T.loc+'</p>');links.push('con')}
 if(!used){
  if(f.hi)return fin(null,[],[],true);
  if(sysq.length===1){var syo=sysOne(sysq[0]);if(syo)return syo}
  var kbH2=kbFind(q,tk);
  var kbr=(kbH2&&kbH2.score>=KBMIN)?kbAnswer(q,tk,'strict',kbH2):null;if(kbr)return kbr;
  var ct=closest(q,tk),head='<p>'+X.fbLead+'</p>';
  if(ct){head+='<p>'+X.fbTopic+' <a href="'+T.pages[ct.p][1]+'"><b>'+ct.n+'</b></a> — '+X.fbWhat[ct.k]+'.</p>'}
  else{head+='<p>'+X.fbAll+'</p><ul class="uv-ul">'+TOPICS.map(function(t){return '<li><a href="'+T.pages[t.p][1]+'">'+t.n+'</a></li>'}).join('')+'</ul>'}
  head+='<p><small><a href="search.html">'+T.fbl+'</a></small></p>';
  return {h:head,fb:true,ch:[]};
 }
 ctx.topic=topic||ctx.topic;
 if(crs)ctx.course=crs;
 if(score!==null)ctx.score=score;
 if(progs.length)ctx.prog=progs[0];
 var uniq=[];links.forEach(function(l){if(uniq.indexOf(l)<0)uniq.push(l)});
 return {h:out.join('')+(uniq.length?lnk(uniq.slice(0,3)):''),ch:fu.slice(0,3)};
 function fin(h,c){return {h:h,ch:c,hi:h===null}}
}
/* ================= site knowledge base: answer from any page on this site ================= */
var KB_SW=(function(){var o={},i,a=('من في عن علي على الى ان انا انت هو هي هم هل ما ماذا ايه ايش كام كم ازاي كيف امتي متى ليه لماذا عايز عاوز عايزه عاوزة اريد ابغي ممكن لو سمحت يا ده دي دا هذا هذه ذلك تلك كل بعض عند عندي عندكم فيه فيها كان كانت يكون بس او ثم قد لا لم لن مع بين الي التي الذي بعد قبل جدا برضه كمان يعني اوي قوي شويه حاجه بتاع بتاعت ياريت رجاء محتاج محتاجه احتاج ابقي اقول قوللي عرفني يوجد توجد ايهما منين كذلك ايضا ولا لاه جامعه الجامعه يونيفرس جامعة يونيفرسى الرئيسيه صفحه الصفحه ايه').split(' ');
for(i=0;i<a.length;i++)o[a[i]]=1;
a=('the a an is are was were do does did can could i you we they it of to in on for at by with and or but what which when where how who why my our your me us please tell about there any some get got want need know if that this these those be been have has had will would should from as so than then also more most give show universe university page home').split(' ');
for(i=0;i<a.length;i++)o[a[i]]=1;return o})();
var KBX=null;
function kbTk(s){return String(s).split(/[^a-z0-9\u0600-\u06ff]+/).filter(function(x){return x.length>=2})}
function kbPre(t){return t.replace(/^(وال|بال|كال|فال|لل|ال|و|ب|ك|ف|ل)(?=.{3,})/,'')}
function kbSuf(t){return t.length>=5?t.replace(/(ات|ون|ين|ان|ها|هم|هن|كم|نا|يه|ه|ي)$/,'')||t:t}
function kbSkel(t){var s=t.replace(/[\u0627\u0648\u064a\u0649\u0647\u0629\u0621\u0624\u0626]/g,'');return s.length>=3?s:''}
function kbKeysOf(text){
 var arr=kbTk(text),out=[],seen={},i;
 for(i=0;i<arr.length;i++){
  var t=arr[i];if(KB_SW[t])continue;
  var base=kbSuf(kbPre(t));
  if(!seen[base]){seen[base]=1;out.push(base)}
  var sk=kbSkel(base);
  if(sk&&!seen['~'+sk]){seen['~'+sk]=1;out.push('~'+sk)}
 }
 return out;
}
function kbBuild(){
 if(KBX)return KBX;
 var KB=window.UV_KB;if(!KB||!KB.r)return null;
 var recs=[],inv={},i,j;
 for(i=0;i<KB.r.length;i++){
  var r=KB.r[i],pp=KB.p[r[0]][0];
  if((pp.indexOf('en/')===0)!==!!EN)continue;
  if(/(^|\/)(404|assistant|index|dashboard|planner|calc|apply|search)\.html$/.test(pp))continue;
  var t=r[2];if(!t||t.length<45)continue;
  var h=KB.h[r[1]]||'',nt=norm(h+' '+t),keys=kbKeysOf(nt),set={};
  for(j=0;j<keys.length;j++)set[keys[j]]=1;
  var tt={},ta=kbKeysOf(norm(KB.p[r[0]][1]||''));
  for(j=0;j<ta.length;j++)tt[ta[j]]=1;
  var ord=0;for(j=0;j<recs.length;j++)if(recs[j].p===pp)ord++;
  var idx=recs.length;recs.push({p:pp,h:h,t:t,nt:nt,k:keys,tt:tt,ord:ord,nrm:Math.sqrt(keys.length)||1});
  for(j=0;j<keys.length;j++){(inv[keys[j]]||(inv[keys[j]]=[])).push(idx)}
 }
 var ks=Object.keys(inv),N=recs.length,idf={};
 for(j=0;j<ks.length;j++)idf[ks[j]]=Math.log(1+N/(1+inv[ks[j]].length));
 KBX={r:recs,inv:inv,keys:ks,idf:idf,N:N};return KBX;
}
function kbFind(q,tk,pgOnly){
 var K=kbBuild();if(!K)return null;
 var qs=[],seen={},i,j;
 for(i=0;i<tk.length;i++){
  var t=kbSuf(kbPre(tk[i]));
  if(!t||t.length<3||KB_SW[t]||KB_SW[tk[i]]||seen[t])continue;
  if(!/[\u0600-\u06ff]/.test(t)&&t.length<3)continue;
  seen[t]=1;qs.push(t);
 }
 if(!qs.length)return null;
 var raw={},hit={},used=0;
 for(i=0;i<qs.length;i++){
  var qt=qs[i],sk=kbSkel(qt),cand=[];
  for(j=0;j<K.keys.length;j++){
   var k=K.keys[j];
   if(k===qt){cand.push([k,1]);continue}
   if(sk&&k==='~'+sk){cand.push([k,.88]);continue}
   if(k.charAt(0)==='~')continue;
   if(qt.length>=4&&k.indexOf(qt)===0&&k.length-qt.length<=3){cand.push([k,.95]);continue}
   if(k.length>=4&&qt.indexOf(k)===0&&qt.length-k.length<=3){cand.push([k,.9]);continue}
   if(Math.abs(k.length-qt.length)<=1&&qt.length>=4&&fuzz(qt,k))cand.push([k,.6]);
  }
  if(!cand.length)continue;
  used++;
  var best={};
  for(j=0;j<cand.length;j++){
   var lst=K.inv[cand[j][0]],w=K.idf[cand[j][0]]*cand[j][1];
   for(var z=0;z<lst.length;z++){var ri=lst[z];if(!(ri in best)||best[ri]<w)best[ri]=w}
  }
  for(var r2 in best){raw[r2]=(raw[r2]||0)+best[r2];hit[r2]=(hit[r2]||0)+1}
 }
 var mailQ=/\u0627\u064a\u0645\u064a\u0644|\u0628\u0631\u064a\u062f|email|mail/.test(q);
 var cands=Object.keys(raw),ttH={};
 if(!cands.length)return null;
 /* a page-title match or an adjacent phrase lifts the passage that is actually about the topic */
 for(i=0;i<cands.length;i++){
  var id=+cands[i],rec=K.r[id],tb=0;
  for(j=0;j<qs.length;j++){
   var qq=qs[j],qq2=kbSkel(qq);
   if(rec.tt[qq]||(qq2&&rec.tt['~'+qq2]))tb++;
  }
  if(tb){raw[id]*=(1+0.3*tb);ttH[id]=tb}
  if(mailQ&&rec.t.indexOf('@')>-1)raw[id]*=1.45;
  for(j=0;j<qs.length-1;j++){
   if(rec.nt.indexOf(qs[j]+' '+qs[j+1])>-1)raw[id]+=Math.min(K.idf[qs[j]]||1,K.idf[qs[j+1]]||1);
  }
 }
 var bi=null,bs=0;
 for(i=0;i<cands.length;i++){
  var rr=+cands[i],v=raw[rr]/(K.r[rr].nrm||1);
  if(pgOnly&&K.r[rr].p.replace(/^en\//,'')!==pgOnly)continue;
  if(/^en\/landing\.html$/.test(K.r[rr].p)||K.r[rr].p==='landing.html')v*=0.72;
  raw[rr]=v;if(v>bs){bs=v;bi=rr}
 }
 if(bi===null)return null;
 var res={i:bi,score:bs,cov:hit[bi]/used,m:hit[bi],n:used,all:raw,hit:hit,tt:ttH};
 return res;
}
var SYSDEF=[['lms.html',/(^|[^a-z])lms([^a-z]|$)|نظام التعلم|learning management/],
            ['portal.html',/portal|بواب/],
            ['paperless.html',/paperless|بلا ورق/]];
function sysName(p){return p==='lms.html'?'UniVerse LMS':(p==='portal.html'?'UniVerse Portal':'UniVerse Paperless')}
function sysHit(q){var r=[];for(var i=0;i<SYSDEF.length;i++){if(SYSDEF[i][1].test(q))r.push(SYSDEF[i][0])}return r}
function sysSent(t,n){
 var parts=String(t).split(/(?<=[.!?؟])\s+/),out='';
 for(var i=0;i<parts.length;i++){var x=parts[i].trim();if(!x)continue;if(out&&out.length+x.length>n)break;out=(out?out+' ':'')+x;if(out.length>=70)break}
 if(!out)out=String(t);
 return out.length>n?kbCut(out,n):out}
function sysLede(pg){
 var K=kbBuild();if(!K)return '';
 var p=(EN?'en/':'')+pg;
 for(var i=0;i<K.r.length;i++){var r=K.r[i];if(r.p!==p)continue;
  if(r.t.indexOf('.universe.edu.eg')>-1){
   return r.t.split('\n').filter(function(x){return x.indexOf('.universe.edu.eg')<0}).join(' ').trim()}}
 return ''}
function sysCite(pgs){
 var c=pgs.map(function(p){var g=kbPage((EN?'en/':'')+p);return '<a href="'+g.h+'"><b>'+esc(g.t||sysName(p))+'</b></a>'});
 return '<p class="uv-rel">'+(EN?'From ':'من صفحات ')+c.join(' · ')+'</p>'}
function sysOne(pg){
 var t=sysLede(pg);if(!t)return null;
 return {h:'<p>'+esc(sysSent(t,300))+'</p>'+sysCite([pg]),ch:[],fb:false}}
function sysCompare(pgs){
 var rows=[],used=[];
 for(var i=0;i<pgs.length&&i<3;i++){var t=sysLede(pgs[i]);if(!t)continue;
  rows.push('<p><b>'+sysName(pgs[i])+'</b> — '+esc(sysSent(t,230))+'</p>');used.push(pgs[i])}
 if(rows.length<2)return null;
 return {h:(EN?'<p>The site describes each system like this:</p>':'<p>الموقع بيوصّف كل نظام كده:</p>')+rows.join('')+sysCite(used),ch:[],fb:false}}

function centQ(q){return /مراكز\s*ال?بحث|مركز\s*ال?بحث|research cent|research group|مراكز البحثيه/.test(q)}
function kbCentres(){
 var K=kbBuild();if(!K)return [];
 var p=(EN?'en/':'')+'research.html',out=[];
 for(var i=0;i<K.r.length;i++){var r=K.r[i];if(r.p!==p)continue;
  if(/^(المركز|CENTER)\s*\d/.test(r.t)){
   var ls=r.t.split('\n').map(function(x){return x.trim()}).filter(Boolean);
   if(ls.length<2)continue;
   var nm=ls[1],ds=ls.slice(2).join(' ').replace(/\s*\d+\+?$/,'').trim();
   out.push([nm,ds])}}
 return out}
function centHtml(list){
 var h=(EN?'<p>The university has three specialized research centers:</p>':'<p>الجامعة فيها ثلاثة مراكز بحثية متخصصة:</p>');
 h+='<ul class="uv-ul">'+list.map(function(x){return '<li><b>'+esc(x[0])+'</b>'+(x[1]?' — '+esc(x[1]):'')+'</li>'}).join('')+'</ul>';
 return h+sysCite(['research.html'])}

function kbPage(path){var KB=window.UV_KB,tt='';
 for(var i=0;i<KB.p.length;i++)if(KB.p[i][0]===path)tt=KB.p[i][1];
 return {t:tt,h:EN?path.replace(/^en\//,''):path};
}
function kbCut(t,n){if(t.length<=n)return t;var c=t.slice(0,n),p=c.lastIndexOf(' ');return (p>60?c.slice(0,p):c)+'…'}
function kbShow(t,max){var ls=String(t).split('\n'),out=[],n=0,i,l;
 for(i=0;i<ls.length;i++){l=ls[i].replace(/\s+$/,'');if(!l)continue;
  if(out.length&&n+l.length>max)break;out.push(l);n+=l.length+1}
 if(!out.length)return esc(kbCut(t,max));
 var h=out.map(function(x){return esc(x).replace(/([A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,})/g,'<span class="uv-em">$1</span>')}).join('<br>');
 if(out.length<ls.length)h+=' …';
 return h}
function kbAnswer(q,tk,mode,pre,pgOnly){
 var h=pre||kbFind(q,tk,pgOnly);if(!h)return null;
 var strict=mode==='strict';
 var minS=strict?0.80:0.35,minC=strict?0.50:0.60,minM=strict?2:1;
 if(h.score<minS||h.cov<minC||h.m<minM)return null;
 var K=KBX,rec=K.r[h.i],pg=kbPage(rec.p);
 var same=[];
 for(var ri in h.all)if(K.r[+ri].p===rec.p)same.push([+ri,h.all[ri],h.hit?h.hit[+ri]:1,K.r[+ri].ord]);
 same.sort(function(a,b){return (b[2]-a[2])||(b[1]-a[1])||(a[3]-b[3])});
 if(same.length>1){var bm=same[0][2],bs2=same[0][1],pk=same[0];
  for(var si=1;si<same.length;si++){if(same[si][2]<bm)break;if(same[si][1]<bs2*0.85)continue;if(same[si][3]<pk[3])pk=same[si]}
  same=[pk].concat(same.filter(function(x){return x!==pk}))}
 var html='',shown={},n=0,tot=0,bs0=(same[0]?same[0][1]:0);
 for(var i=0;i<same.length&&n<2;i++){
  var rr=K.r[same[i][0]];
  if(shown[rr.t])continue;shown[rr.t]=1;n++;
  if(n===2&&(tot>120||same[i][1]<bs0*0.75))break;
  tot+=rr.t.length;
  html+='<p>'+kbShow(rr.t,320)+'</p>';
 }
 if(!html)html='<p>'+kbShow(rec.t,320)+'</p>';
 var others=[],seenp={};seenp[rec.p]=1;
 var order=Object.keys(h.all).sort(function(a,b){return h.all[b]-h.all[a]});
 for(var k=0;k<order.length&&others.length<2;k++){
  if(h.all[+order[k]]<h.score*0.72)break;
  var rk=K.r[+order[k]];if(seenp[rk.p])continue;seenp[rk.p]=1;others.push(rk.p);
 }
 var pl='<p class="uv-rel">'+(EN?'From ':'من صفحة ')+'<a href="'+pg.h+'"><b>'+esc(pg.t||rec.p)+'</b></a>';
 others.forEach(function(pp){var g=kbPage(pp);pl+=' · <a href="'+g.h+'">'+esc(g.t||pp)+'</a>'});
 pl+='</p>';
 return {h:html+pl,ch:[],fb:false};
}
function anyIntentExcept(f,k){return Object.keys(f).some(function(x){return f[x]&&x!==k&&x!=='hi'&&x!=='thanks'&&x!=='bye'})}
window.UV_ASSIST=function(q){var r=reply(q,{});return r.hi?'<p>'+T.hi('')+'</p>':r.h};
window.UV_ASSIST_SESSION=function(){var c={};return function(q){var r=reply(q,c);return r.flow?'[flow:'+r.flow+']':(r.hi?'<p>'+T.hi('')+'</p>':r.h)}};

function opts(q,list){return {h:'<p>'+q+'</p><div class="uv-opts">'+list.map(function(o){return '<button type="button" class="uv-opt" data-act="'+o.act+'">'+o.t+'</button>'}).join('')+'</div>',ch:[]}}
function actRun(s,ctx){
 var p=s.split(':'),k=p[0];
 if(s==='flow:fee'){ctx.flow={id:'fee'};return opts(T.flowFeeQ,D.progs.map(function(x){return {act:'fp:'+x[0],t:nm(x)}}))}
 if(k==='fp'){ctx.flow={id:'fee',p:p[1]};ctx.prog=p[1];return opts(T.flowHrsQ,[12,15,18,21].map(function(h){return {act:'fh:'+h,t:h+(EN?' hours':' ساعة')}}))}
 if(k==='fh'){var pr=progById(ctx.flow&&ctx.flow.p||ctx.prog||'cs'),h=parseInt(p[1],10);ctx.flow=null;ctx.topic='fees';
  return {h:'<div class="uv-card"><p>'+T.flowFeeR(pr,h)+'</p></div><p class="uv-rel">'+T.related+a('fees')+'</p>',ch:[{q:EN?'Scholarships':'المنح'},{act:'flow:plan',t:T.flows[1]}]}}
 if(s==='flow:plan'){ctx.flow={id:'plan'};return opts(T.flowLvlQ,[1,2,3,4].map(function(l){return {act:'pl:'+l,t:T.lvl+' '+l}}))}
 if(k==='pl'){var l=parseInt(p[1],10),L=C.filter(function(c){return c.lv===l&&c.open&&(c.cap-c.se)>0}),hh=0;L.forEach(function(c){hh+=c.h});ctx.flow=null;
  return {h:'<p>'+T.flowLvlR(l,L.length,hh,money(hh*RATE+SVC))+'</p>'+(L.length?'<ul class="uv-ul">'+L.map(function(c){return '<li><b class="latin">'+c.c+'</b> '+cname(c)+' <small>'+c.h+T.ch+(c.pre?' · '+(EN?'after ':'بعد ')+c.pre[0]:'')+'</small></li>'}).join('')+'</ul>':'')+'<p class="uv-rel">'+T.related+a('plan')+' · '+a('crs')+'</p>',ch:[{q:EN?'My plan':'خطتي'},{act:'flow:fee',t:T.flows[0]}]}}
 if(s==='flow:apply'||k==='ap'){var i=k==='ap'?parseInt(p[1],10):0,st=STEPS[i];ctx.flow={id:'apply'};
  var more=i<STEPS.length-1;if(!more)ctx.flow=null;
  return {h:'<div class="uv-card"><span class="uv-step">'+T.stepOf(i+1,STEPS.length)+'</span><h4>'+st[0]+'</h4><p>'+st[1]+'</p></div>'+(more?'<div class="uv-opts"><button type="button" class="uv-opt" data-act="ap:'+(i+1)+'">'+T.next+'</button></div>':'<p>'+T.done+'</p><p class="uv-rel">'+T.related+a('apply')+' · '+a('adm')+'</p>'),ch:more?[]:[{q:EN?'Documents':'المستندات'},{q:EN?'Application fee':'رسوم التقديم'}]}}
 return null}

function init(){
 var box=document.getElementById('uvChat');if(!box)return;
 var brandImg=document.querySelector('header .brand img,.mast .brand img');
 var MARK=(brandImg&&brandImg.getAttribute('src'))||'assets/logo.png';
 var MARKH='<img class="mk" src="'+MARK+'" alt="" loading="eager">';
 var KEY='uv_chat_'+(EN?'en':'ar'),ctx={},hist=[],qs=[],qi=0;
 try{hist=JSON.parse(sessionStorage.getItem(KEY)||'[]')}catch(e){}
 try{ctx=JSON.parse(sessionStorage.getItem(KEY+'x')||'{}')}catch(e){}
 var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 box.innerHTML='<div class="uv-top"><span class="uv-av" aria-hidden="true">'+MARKH+'</span><div class="uv-ht"><b>'+T.title+'</b><small><i class="uv-live" aria-hidden="true"></i>'+T.stat+'</small></div>'+
   '<button type="button" class="uv-clr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>'+T.clear+'</span></button></div>'+
  '<div class="uv-log" role="log" aria-live="polite" aria-label="'+T.chat+'" tabindex="0"></div>'+
  '<div class="uv-composer">'+
   '<div class="uv-chips" role="group" aria-label="'+(EN?'Quick actions':'أسئلة سريعة')+'"></div>'+
   '<form class="uv-form" autocomplete="off"><input type="text" enterkeyhint="send" aria-label="'+(EN?'Your question':'سؤالك')+'"><button class="uv-send" type="submit" aria-label="'+T.send+'"><span>'+T.send+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button></form>'+
   '<p class="uv-foot">'+(EN?'Assistant: fixed rules, runs in this browser. Your questions are not sent anywhere.':'مساعد يعمل بقواعد ثابتة داخل متصفحك، ولا تُرسل أسئلتك إلى أي جهة.')+'</p>'+
  '</div>';
 var rail=document.getElementById('uvRailInfo');
 if(rail)rail.innerHTML='<span class="uv-rk">'+(EN?'How it works':'كيف يعمل')+'</span><h4>'+T.title+'</h4><div class="uv-note">'+T.note+'</div><details class="uv-about"><summary>'+T.about+'</summary><div>'+T.abt+'</div></details>';
 var log=box.querySelector('.uv-log'),form=box.querySelector('form'),inp=box.querySelector('input'),chips=box.querySelector('.uv-chips');
 inp.placeholder=T.ph;
 function save(){try{sessionStorage.setItem(KEY,JSON.stringify(hist.slice(-40)));sessionStorage.setItem(KEY+'x',JSON.stringify(ctx))}catch(e){}}
 function chipHtml(c){if(typeof c==='string')c={q:c};return c.act?'<button type="button" class="uv-fl" data-act="'+c.act+'">'+c.t+'</button>':'<button type="button" data-ask="'+esc(c.q)+'">'+esc(c.q)+'</button>'}
 function add(cls,html,keep){var d=document.createElement('div');d.className='uv-msg '+cls;
  if(cls.indexOf('bot')===0){d.innerHTML='<span class="uv-av sm" aria-hidden="true">'+MARKH+'</span><div class="uv-b">'+html+'</div>'}else{d.innerHTML=html}
  log.appendChild(d);log.scrollTop=log.scrollHeight;if(keep){hist.push({c:cls,h:html});save()}return d}
 function clearEmpty(){var e=log.querySelector('.uv-empty');if(e)e.remove()}
 function userName(){var d=ls('uv_dash');return d&&d.name?esc(d.name):''}
 function show(r){
  if(r.flow)r=actRun('flow:'+r.flow,ctx);
  var h=r.hi?'<p>'+T.hi(userName())+'</p>':r.h;
  var ch=r.ch||[];
  if(r.fb){h+='<p>'+T.fb2+'</p>';ch=T.qa.slice(0,4)}
  if(ch.length)h+='<div class="uv-fu">'+ch.map(chipHtml).join('')+'</div>';
  add('bot',h,true)}
 function respond(fn){
  var tp=add('bot typing','<span class="uv-dots" role="status" aria-label="'+T.typing+'"><i></i><i></i><i></i></span>',false);
  setTimeout(function(){var r;try{r=fn()}catch(e){r={h:'<p>'+T.fb+'</p>',fb:true}}tp.remove();show(r);save()},rm?0:480)}
 function send(t){t=t.trim();if(!t)return;clearEmpty();
  var u=add('me','',false);u.textContent=t;hist.push({c:'me',t:t});qs.push(t);qi=qs.length;
  respond(function(){
   if(ctx.flow&&ctx.flow.id==='fee'&&ctx.flow.p&&/^\s*\d{1,2}\s*$/.test(norm(t))){var n=parseInt(norm(t),10);if(n>=6&&n<=24)return actRun('fh:'+n,ctx)}
   ctx.flow=null;return reply(t,ctx)})}
 function doAct(s,label){clearEmpty();var u=add('me','',false);u.textContent=label;hist.push({c:'me',t:label});respond(function(){return actRun(s,ctx)})}
 function greet(){var e=document.createElement('div');e.className='uv-empty';
  e.innerHTML='<span class="uv-mark" aria-hidden="true">'+MARKH+'</span>'+
   '<h3>'+(EN?'How can I help today?':'كيف أقدر أساعدك؟')+'</h3>'+
   '<p>'+(EN?'Ask in your own words, or start with one of these.':'اسأل بطريقتك، أو ابدأ بأحد هذه الأسئلة.')+'</p>'+
   '<div class="uv-sugs">'+T.sug.map(function(x){return '<button type="button" class="uv-sug" data-ask="'+esc(x[2])+'"><b>'+x[0]+'</b><small>'+x[1]+'</small></button>'}).join('')+'</div>'+
   '<div class="uv-flows">'+T.flows.map(function(t,i){return '<button type="button" class="uv-fl" data-act="'+['flow:fee','flow:plan','flow:apply'][i]+'">'+t+'</button>'}).join('')+'</div>';
  log.appendChild(e);log.scrollTop=0}
 if(hist.length){hist.forEach(function(m){if(m.c==='me'){var u=add('me','',false);u.textContent=m.t}else add(m.c,m.h,false)})}else greet();
 chips.innerHTML=T.qa.map(chipHtml).join('');
 box.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-ask],[data-act],.uv-clr');if(!b||!box.contains(b))return;
  if(b.classList.contains('uv-clr')){hist=[];ctx={};qs=[];log.innerHTML='';save();greet();inp.focus();return}
  if(b.dataset.ask)send(b.dataset.ask);else doAct(b.dataset.act,b.textContent)});
 form.addEventListener('submit',function(e){e.preventDefault();var v=inp.value;inp.value='';send(v);inp.focus()});
 inp.addEventListener('keydown',function(e){
  if(e.key==='ArrowUp'&&qs.length){e.preventDefault();qi=Math.max(0,qi-1);inp.value=qs[qi]||''}
  else if(e.key==='ArrowDown'&&qs.length){e.preventDefault();qi=Math.min(qs.length,qi+1);inp.value=qs[qi]||''}
  else if(e.key==='Escape')inp.value=''});
 log.scrollTop=log.scrollHeight;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
