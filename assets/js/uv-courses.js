/* Course catalogue shared by the assistant and the study planner (same data as courses.html). */
window.UV_DEPTS={
 CS:'علوم الحاسبات',SE:'هندسة البرمجيات',CE:'هندسة الحاسبات',MTH:'الرياضيات',
 HUM:'متطلبات الجامعة العامة',
 };
window.UV_COURSES=[
 {c:'CS101',ar:'أساسيات الحاسب والمعلومات',en:'Intro to Computing',h:3,d:'CS',lv:1,pre:null,se:45,cap:60,open:true},
 {c:'CS102',ar:'مقدمة في البرمجة',en:'Intro to Programming',h:3,d:'CS',lv:1,pre:['CS101','D'],se:38,cap:60,open:true},
 {c:'CS201',ar:'هياكل البيانات والخوارزميات',en:'Data Structures & Algorithms',h:3,d:'CS',lv:2,pre:['CS102','C'],se:22,cap:50,open:true},
 {c:'CS305',ar:'قواعد البيانات',en:'Database Systems',h:3,d:'CS',lv:3,pre:['CS201','C'],se:12,cap:40,open:true},
 {c:'CS315',ar:'نظم التشغيل',en:'Operating Systems',h:3,d:'CS',lv:3,pre:['CS201','D'],se:18,cap:40,open:true},
 {c:'CS322',ar:'شبكات الحاسب',en:'Computer Networks',h:3,d:'CS',lv:3,pre:['CS201','D'],se:0,cap:35,open:false},
 {c:'CS401',ar:'الذكاء الاصطناعي',en:'Artificial Intelligence',h:3,d:'CS',lv:4,pre:['CS305','C'],se:9,cap:30,open:true},
 {c:'CS410',ar:'تعلم الآلة',en:'Machine Learning',h:3,d:'CS',lv:4,pre:['CS401','C'],se:25,cap:30,open:true},
 {c:'SE210',ar:'تحليل وتصميم النظم',en:'Systems Analysis & Design',h:3,d:'SE',lv:2,pre:['CS102','D'],se:30,cap:50,open:true},
 {c:'SE320',ar:'هندسة المتطلبات',en:'Requirements Engineering',h:3,d:'SE',lv:3,pre:['SE210','C'],se:14,cap:40,open:true},
 {c:'SE430',ar:'تطوير تطبيقات الويب',en:'Web Applications',h:3,d:'SE',lv:4,pre:['SE210','C'],se:6,cap:35,open:true},
 {c:'CE202',ar:'مبادئ الهندسة الكهربية',en:'Electrical Eng. Fundamentals',h:3,d:'CE',lv:2,pre:null,se:40,cap:60,open:true},
 {c:'CE240',ar:'الدوائر الرقمية',en:'Digital Circuits',h:3,d:'CE',lv:2,pre:['CE202','D'],se:33,cap:50,open:true},
 {c:'CE330',ar:'المعالجات الدقيقة',en:'Microprocessors',h:3,d:'CE',lv:3,pre:['CE240','C'],se:16,cap:40,open:true},
 {c:'MTH110',ar:'تفاضل وتكامل (1)',en:'Calculus I',h:3,d:'MTH',lv:1,pre:null,se:55,cap:80,open:true},
 {c:'MTH210',ar:'الاحتمالات والإحصاء',en:'Probability & Statistics',h:3,d:'MTH',lv:2,pre:['MTH110','D'],se:41,cap:70,open:true},
 {c:'MTH310',ar:'الجبر الخطي',en:'Linear Algebra',h:3,d:'MTH',lv:3,pre:['MTH110','D'],se:20,cap:60,open:true},
 {c:'HUM302',ar:'مهارات الاتصال والعرض',en:'Communication Skills',h:2,d:'HUM',lv:3,pre:null,se:28,cap:60,open:true},
];
