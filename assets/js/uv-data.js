(function(){
var D=window.UV_DATA={
 colleges:[
  {ar:'الحاسبات والمعلومات',en:'Computing & Information',min:80},
  {ar:'الهندسة',en:'Engineering',min:80}],
 /* id, college, ar, en, degree ar, degree en, years, credits, internship */
 progs:[
  ['cs',0,'علوم الحاسب','Computer Science','بكالوريوس علوم','BSc',4,132],
  ['se',0,'هندسة البرمجيات','Software Engineering','بكالوريوس هندسة','BEng',4,136],
  ['ai',0,'الذكاء الاصطناعي','Artificial Intelligence','بكالوريوس علوم','BSc',4,134],
  ['cy',0,'هندسة الشبكات والأمن السيبراني','Networks & Cybersecurity Engineering','بكالوريوس هندسة','BEng',4,136],
  ['ar',1,'الهندسة المعمارية','Architecture','بكالوريوس هندسة','BEng',5,165],
  ['ce',1,'الهندسة المدنية','Civil Engineering','بكالوريوس هندسة','BEng',5,162]],
 fees:[[2022,1389],[2023,1609],[2024,1863],[2025,2158],[2026,2500],[2027,2896],[2028,3354],[2029,3885],[2030,4500]],
 svc:3500
};
D.pages={ar:[
 ['الرئيسية','landing.html','الصفحة الرئيسية لجامعة UniVerse - أخبار، أرقام، أنظمة','رئيسية بداية'],
 ['عن الجامعة','about.html','الرؤية والرسالة، ما نبنيه، القيادات، الجودة','رؤية رسالة تاريخ قيادات اعتماد تصنيف'],
  ['الكليات والبرامج','faculties.html','كلية الهندسة والحاسبات وبرامجها الدراسية','كلية برامج هندسة حاسبات معلومات'],
 ['محرك البرامج والمقارنة','programs.html','تصفية البرامج حسب الكلية والمدة ومجموعك وقارن حتى ثلاثة برامج','برامج مقارنة تصفية فلاتر كلية مدة مجموع'],
 ['تقدير تكلفة البرنامج والمنحة','calc.html#progfee','المصروفات التقديرية لكل برنامج مع المنح وخصم السداد المبكر','تكلفة مصروفات منحة منح خصم حاسبة تقدير'],
 ['قائمة متابعة التقديم','admission.html#trackersec','خطوات التقديم والمستندات المطلوبة، محفوظة في متصفحك','تقديم مستندات قائمة متابعة موعد عد تنازلي'],
 ['دليل المقررات','courses.html','كتالوج مقررات الترم مع الشعب والمقاعد المتاحة والمتطلبات السابقة','مقررات مواد كتالوج شعب مقاعد تسجيل متطلب'],
 ['القبول والتسجيل','admission.html','خطوات التقديم، المصروفات والمنح، الأسئلة الشائعة','تقديم قبول تسجيل مصروفات منح التحاق'],
 ['المساعد الذكي','assistant.html','اسأل عن البرامج والمصروفات والمواعيد والمنح ومتطلبات المقررات من بيانات الموقع','مساعد ذكي سؤال برنامج مجموع يناسبني assistant chatbot'],
 ['مخطط الدراسة','planner.html','وزّع المقررات المتبقية على الترمات حسب المتطلبات السابقة وحد الساعات','مخطط دراسة خطة ترم مقررات planner study plan'],
 ['لوحة الطالب','dashboard.html','حالة الطلب والمواعيد والمصروفات والجدول في مكان واحد','لوحة الطالب حالة الطلب جدول dashboard student'],
 ['حاسبات الطالب','calc.html','حاسبة المصروفات والمعدل التراكمي وحد الساعات وحالة الغياب','حاسبة مصروفات معدل GPA ساعات غياب إنذار حرمان'],
 ['التقويم الأكاديمي','calendar.html','مواعيد التسجيل والمهل المالية والامتحانات والفعاليات','تقويم مواعيد امتحانات إجازات تسجيل'],
 ['البحث العلمي','research.html','مراكز الأبحاث والنشر العلمي والتمويل البحثي','بحث علمي مراكز أبحاث نشر تمويل'],
 ['الحياة الجامعية','campus-life.html','الأنشطة الطلابية والأسر والمكتبة والسكن','حياة جامعية أنشطة أسر مكتبة رياضة'],
 ['الأخبار والفعاليات','news.html','آخر أخبار الجامعة والفعاليات القادمة','أخبار فعاليات أحداث'],
 ['اتصل بنا','contact.html','الخط الساخن والبريد والعنوان وخريطة الحرم الجامعي','اتصل تواصل عنوان خريطة هاتف إيميل وظائف'],
 ['دليل أعضاء هيئة التدريس','directory.html','أسماء أعضاء هيئة التدريس وأقسامهم ومكاتبهم وبريدهم','دكاترة أساتذة معيدين مدرسين مكاتب'],
 ['الجولة الافتراضية','tour.html','جولة مصورة في الحرم الجامعي والقاعات والمعامل','جولة حرم صور قاعات معامل'],
 ['UniVerse LMS','lms.html','نظام إدارة التعلم: المحاضرات والواجبات والكويزات','LMS محاضرات واجبات كويز تعلم'],
 ['UniVerse Portal','portal.html','بوابة الطالب: الجدول والنتائج والمصاريف وبطاقة البوابة','بوابة طالب جدول نتائج مصاريف بطاقة'],
 ['UniVerse Paperless','paperless.html','الطلبات والإعفاءات الإلكترونية بدون ورق','طلبات إعفاء أعذار تظلم بلا ورق'],
 ['السياسات والخصوصية','legal.html','شروط الاستخدام وسياسة الخصوصية وإتاحة الوصول','سياسة خصوصية شروط']
],en:[
 ['Home','landing.html','The UniVerse University homepage - news, figures, systems','home start'],
 ['About','about.html','Vision & mission, what we build, leadership, quality','vision mission history leadership accreditation ranking'],
  ['Faculties & Programs','faculties.html','The Faculty of Engineering and Computing and its programs','faculty programs engineering computing information'],
 ['Program Finder & Comparison','programs.html','Filter programs by faculty, length and your score, and compare up to three','programs compare filter finder faculty duration score'],
 ['Program Cost & Scholarship Estimate','calc.html#progfee','Estimated tuition per program with scholarships and the early-payment discount','cost tuition fees scholarship discount calculator estimate'],
 ['Application Checklist','admission.html#trackersec','Application steps and required documents, saved in your browser','application documents checklist deadline countdown tracker'],
 ['Course Catalog','courses.html','The semester course catalog with sections, available seats, and prerequisites','courses catalog sections seats registration prerequisite'],
 ['Admissions','admission.html','How to apply, tuition & scholarships, FAQ','apply admission registration tuition scholarships enrollment'],
 ['Assistant','assistant.html','Ask about programs, fees, dates, scholarships and course prerequisites from the site data','assistant chatbot smart help which program fits score'],
 ['Study planner','planner.html','Spread remaining courses over terms using prerequisites and the hour limit','study planner plan terms courses prerequisites'],
 ['Student dashboard','dashboard.html','Application status, dates, fees and timetable in one place','student dashboard application status fees schedule'],
 ['Student Calculators','calc.html','Fee calculator, GPA, hour limits, and attendance standing','calculator fees gpa hours attendance warning debarment'],
 ['Academic Calendar','calendar.html','Registration dates, financial deadlines, exams, and events','calendar dates exams holidays registration'],
 ['Research','research.html','Research centers, scientific publishing, and research funding','research centers publishing funding'],
 ['Campus Life','campus-life.html','Student activities, clubs, the library, and housing','campus life activities clubs library sports'],
 ['News & Events','news.html','Latest university news and upcoming events','news events'],
 ['Contact Us','contact.html','Hotline, email, address, and campus map','contact address map phone email jobs'],
 ['Faculty Directory','directory.html','Faculty names, departments, offices, and emails','professors lecturers faculty offices'],
 ['Virtual Tour','tour.html','A photo tour of the campus, halls, and labs','tour campus photos halls labs'],
 ['UniVerse LMS','lms.html','The learning management system: lectures, assignments, quizzes','lms lectures assignments quizzes learning'],
 ['UniVerse Portal','portal.html','The Student Portal: schedule, results, fees, and gate card','portal student schedule results fees card'],
 ['UniVerse Paperless','paperless.html','Electronic requests and exemptions without paper','requests exemption excuses appeal paperless'],
 ['Policies & Privacy','legal.html','Terms of use, privacy policy, and accessibility','privacy policy terms']
]};
D.evs={ar:[['معرض التوظيف السنوي - نسخة 2026','3 ديسمبر 2026'],['مؤتمر التعلم الرقمي الثالث: مستقبل الجامعات الذكية','10 ديسمبر 2026'],['مسابقة UniVerse للابتكار التكنولوجي - التصفيات النهائية','17 ديسمبر 2026'],['حفل استقبال الطلبة الجدد للفصل الدراسي الثاني','5 يناير 2027'],['امتحانات نهاية الترم Fall 2026','10–21 يناير 2027'],['التسجيل المبكر لترم Spring 2027','1–20 ديسمبر 2026']],en:[['Annual Career Fair - 2026 Edition','December 3, 2026'],['3rd Digital Learning Conference: The Future of Smart Universities','December 10, 2026'],['UniVerse Tech Innovation Competition - Grand Finale','December 17, 2026'],['New Student Welcome Ceremony - Spring Semester','January 5, 2027'],['Fall 2026 Final Exams','January 10–21, 2027'],['Early Registration - Spring 2027','December 1–20, 2026']]};

/* course catalog and faculty indexes for site search: one source for every page */
D.cs={ar:[["CS101","أساسيات الحاسب والمعلومات"],["CS102","مقدمة في البرمجة"],["CS201","هياكل البيانات والخوارزميات"],["CS305","قواعد البيانات"],["CS315","نظم التشغيل"],["CS322","شبكات الحاسب"],["CS401","الذكاء الاصطناعي"],["CS410","تعلم الآلة"],["SE210","تحليل وتصميم النظم"],["SE320","هندسة المتطلبات"],["SE430","تطوير تطبيقات الويب"],["CE202","مبادئ الهندسة الكهربية"],["CE240","الدوائر الرقمية"],["CE330","المعالجات الدقيقة"],["MTH110","تفاضل وتكامل (1)"],["MTH210","الاحتمالات والإحصاء"],["MTH310","الجبر الخطي"],["HUM302","مهارات الاتصال والعرض"],["FIN310","إدارة الاستثمار"],["ADV210","تصميم الحملات الإعلانية"]],en:[["CS101","Intro to Computing"],["CS102","Intro to Programming"],["CS201","Data Structures & Algorithms"],["CS305","Database Systems"],["CS315","Operating Systems"],["CS322","Computer Networks"],["CS401","Artificial Intelligence"],["CS410","Machine Learning"],["SE210","Systems Analysis & Design"],["SE320","Requirements Engineering"],["SE430","Web Application Development"],["CE202","Principles of Electrical Engineering"],["CE240","Digital Circuits"],["CE330","Microprocessors"],["MTH110","Calculus I"],["MTH210","Probability & Statistics"],["MTH310","Linear Algebra"],["HUM302","Communication & Presentation Skills"],["FIN310","Investment Management"],["ADV210","Ad Campaign Design"]]};
D.staff={ar:["محمود عبد الرحمن","أحمد فؤاد","مريم صلاح","كريم نبيل","نورهان عادل","محمد سامي","سارة الجندي"],en:["Mahmoud Abdelrahman","Ahmed Fouad","Mariam Salah","Karim Nabil","Nourhan Adel","Mohamed Samy","Sara El-Gendy"]};
})();
