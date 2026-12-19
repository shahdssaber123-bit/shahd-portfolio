/* GigZ bilingual layer: Arabic (default) <-> English, live DOM swap. */
(function () {
  var D = {

    "تقارير":"Reports","تقاريري":"My reports","تفوق":"Excel","حقق":"Build","مرحبا":"Welcome","محتاج مساعدة؟":"Need help?","تواصل معنا":"Talk to us",
    "نظرة كاملة على المنصة":"A full view of the platform","تعلم":"Learn","حقق":"Build","تونق":"Launch",
    "تسجيلات":"enrollments","اشتراك نشط":"active","المواد":"Subjects","كل الكورسات":"All courses",
    "ابحث عن مدرس أو كورس أو مادة...":"Search a teacher, course or subject...","ابحث":"Search",
    "الملف الشخصي":"Profile","تسجيل الخروج":"Sign out","خروج":"Sign out","تعديل":"Edit","حذف":"Delete",
    "إضافة":"Add","جديد":"New","موافق":"OK","تم":"Done","حفظ":"Save","رجوع":"Back","التالي":"Next",
    "السابق":"Previous","الأسعار":"Pricing","الخطط":"Plans","الخطة":"Plan","شهري":"Monthly","سنوي":"Yearly",
    "المجموع":"Total","السعر":"Price","تفاصيل":"Details","الاسم الكامل":"Full name","كلمة المرور":"Password",
    "تأكيد كلمة المرور":"Confirm password","نسيت كلمة المرور؟":"Forgot password?","لديك حساب؟":"Have an account?",
    "ماعندكش حساب؟":"No account?","تسجيل الدخول بحسابك":"Sign in to your account","دخول سريع":"Quick sign in",
    "لوحة":"Dashboard","ابدأ محادثة":"Start a chat","لسه مفيش محادثات":"No chats yet",
    "اختار محادثة من القائمة":"Pick a chat from the list","ابدأ المحادثة بأول رسالة":"Start with the first message",
    "اكتب رسالتك…":"Type your message…","امتحاناتي":"My exams","الامتحانات":"Exams","كورساتي":"Courses",
    "لوحتي":"My board","متابعة الأبناء":"Track children","تقارير":"Reports","متابعة":"Tracking",
    "الكورسات":"Courses","الاشتراك":"Subscription","واجباتي":"Assignments","المدرسين":"Teachers",
    "كلامك مع المدرسين وأولياء الأمور في مكان واحد":"Your talks with teachers and parents in one place",
    "نظرة كاملة على المنصة":"A full view of the platform","إجمالي المستخدمين":"Total users",
    "إيرادات الاشتراكات":"Subscription revenue","نمو التسجيلات":"Enrollment growth","أعلى الكورسات":"Top courses",
    "الرئيسية":"Home","الكورسات":"Courses","كورسات":"Courses","كورساتي":"Courses","المدرسين":"Teachers","مدرسين":"Teachers",
    "المدرس":"Teacher","مدرس":"Teacher","الطلاب":"Students","طلاب":"Students","طالب":"Student","ولي أمر":"Parent","أولياء أمور":"Parents",
    "أدمن":"Admin","الإدارة":"Admin","لوحة الإدارة":"Admin dashboard","إدارة المحتوى":"Content","المحادثات":"Chats","محادثات":"Chats",
    "الحصص المباشرة":"Live classes","حصص مباشرة":"Live classes","الحصص":"Sessions","الواجبات":"Assignments","واجباتي":"Assignments",
    "الامتحانات":"Exams","امتحاناتي":"My exams","درجاتي":"My grades","الدرجات":"Grades","درجة":"Grade","الدرجة":"Grade","المعدل":"Average",
    "ملفي":"Profile","ملفي الشخصي":"Profile","الإعدادات":"Settings","الإشعارات":"Notifications","المستخدمون":"Users","المزيد":"More",
    "تسجيل الدخول":"Sign in","دخول":"Sign in","إنشاء الحساب":"Create account","حساب جديد":"New account","تسجيل":"Sign up",
    "الاسم":"Name","البريد":"Email","البريد الإلكتروني":"Email","رقم الموبايل":"Phone number","نوع الحساب":"Account type",
    "حفظ التعديلات":"Save changes","تعديل البيانات":"Edit details","إلغاء":"Cancel","إرسال":"Send","تسليم":"Submit","حفظ":"Save",
    "التفاصيل":"Details","الحالة":"Status","الكل":"All","من":"From","يوم":"day","ساعة":"hr","دقيقة":"min","درجة":"pts","باقي":"left",
    "مجاني":"Free","ج.م":"EGP","اشترك":"Subscribe","الاشتراك":"Subscription","اشتراك نشط":"Active subscription","الأكثر اختيارًا":"Most popular",
    "اختار الخطة اللي تناسبك":"Pick the plan that fits you","ابدأ الآن":"Start now","اعمللي خطة مذاكرة":"Build my study plan",
    "خطة المذاكرة":"Study plan","اختبر نفسك":"Test yourself","اسأل شعلة":"Ask Sha3la","شعلة":"Sha3la","سؤال":"Question",
    "شوف الكورسات":"Browse courses","كورس":"Course","الكورس":"Course","كورس جديد":"New course","كورس متاح":"Course available",
    "المادة":"Subject","كل المواد":"All subjects","الرياضيات":"Math","الثانوية العامة":"Thanaweya Amma","الصف":"Grade level",
    "الحصص القادمة":"Upcoming classes","حصصك القادمة":"Your upcoming classes","عرض الكل":"View all","السوق التعليمي":"Marketplace",
    "ربط ولي الأمر":"Link parent","ربط طالب بكود":"Link student by code","متابعة الأبناء":"Track children","متابعة":"View",
    "سجل الحضور":"Attendance","غاب":"Absent","تأخر":"Late","متاح الآن":"Available now","قادم":"Upcoming","قادمة":"Upcoming",
    "تقييم":"Rating","منشور":"Published","إيقاف":"Suspend","تنشيط":"Activate","نشط":"Active","موقوف":"Suspended","مستخدم":"user",
    "ابحث بالاسم أو الإيميل":"Search by name or email","الإيرادات":"Revenue","توزيع الأدوار":"Role split","أحدث المستخدمين":"Newest users",
    "أعلى الكورسات":"Top courses","الوضع الليلي":"Dark mode","امتحان جديد":"New exam","تم تسليم الواجب":"Assignment submitted",
    "مفيش واجبات":"No assignments","لسه مفيش درجات":"No grades yet","نتيجتك":"Your result","لوحتي":"My board","خلصت":"Finished",
    "أهلًا بيك تاني في":"Welcome back to","شكوى متكررة":"Frequent issue","درس":"Lesson",
    "آخر الواجبات":"Recent assignments","إجمالي الامتحانات":"Total exams","إدارة كورساتي":"Manage my courses",
    "إضافة المدرس":"Add teacher","إعلان جديد":"New announcement","إنشاء المستخدم":"Create user",
    "إيرادات الشهر":"Revenue this month","ابدأ الامتحان":"Start exam","ارجع للرئيسية":"Back to home",
    "اقترح خطة":"Suggest a plan","الأكثر مبيعًا":"Best sellers","التسليم بعد (يوم)":"Due in (days)",
    "الصفحة دي مش لحسابك":"This page isn't for your account","الوصف":"Description","انتهى":"Ended",
    "بانتظار التصحيح":"Awaiting grading","تسجيلات آخر شهور":"Signups, recent months",
    "تسليمات بانتظار التصحيح":"Submissions awaiting grading","تصحيح":"Grading","تم تسليمه":"Submitted",
    "شوف النتيجة":"See result","طالب مسجل":"Enrolled student","عنوان الإعلان":"Announcement title",
    "عنوان الواجب":"Assignment title","كلمة المرور (8 حروف+)":"Password (8+ characters)",
    "كلمة المرور (٨ حروف+)":"Password (8+ characters)","كورسات نشطة":"Active courses",
    "لا تملك صلاحية لهذا الإجراء":"You don't have permission for this","مدرس جديد":"New teacher",
    "مستخدم جديد":"New user","مهمة جديدة":"New task","نبذة":"Bio","نشر الإعلان":"Publish announcement",
    "نشر الواجب":"Publish assignment","نص الإعلان":"Announcement body","واجب جديد":"New assignment",
    "سلّموا:":"Submitted:","المحادثات":"Chats","إدارة":"Manage","الدور":"Role","جامعي":"University",
    "حصصي":"My sessions","برمجة":"Programming","لغات":"Languages","متوسط:":"Average:",
    "إعدادي":"Prep school","تعلم • حقق • تفوق":"Learn • Achieve • Excel",
    "الأحد":"Sunday","الاثنين":"Monday","الثلاثاء":"Tuesday","الأربعاء":"Wednesday","الخميس":"Thursday",
    "الجمعة":"Friday","السبت":"Saturday","ديسمبر":"December","نوفمبر":"November","يناير":"January",
    "اشتراك نشط":"active subscriptions","مكتمل":"complete","تسجيل":"enrolled","طالب":"students",
    "مدرس":"teachers","مستخدم":"users","كورس":"courses","سؤال":"questions","واجب":"assignments",
    "مهمة":"tasks","دقيقة":"min","درجة":"pts"

  };
  var D3 = {
    "أول ما تشترك أو تشتري كورس، الإيصال يظهر هنا.":"Your first subscription or course purchase will show a receipt here.",
    "اشترك في خطة عشان تفتح كل الكورسات والحصص المباشرة.":"Subscribe to a plan to unlock every course and live session.",
    "كل مدفوعاتك وإيصالاتك في مكان واحد":"All your payments and receipts in one place",
    "اضغط PDF لتحميل الإيصال":"Tap PDF to download a receipt",
    "مفيش اشتراك فعّال":"No active subscription",
    "الفواتير والاشتراك":"Billing and subscription",
    "اختار مادة من فوق عشان نبدأ 5 أسئلة":"Pick a subject above to start 5 questions",
    "/شهر":"/mo",
    "اشتراك خطة أساسية":"Basic plan subscription",
    "بطاقة بنكية":"Bank card",
    "مدفوع السنة دي":"Paid this year",
    "إيصال متاح":"receipts available",
    "مفيش فواتير لسه":"No receipts yet",
    "آخر عملية":"Last payment",
    "ترقية أو تجديد":"Upgrade or renew"
  };
  var D4 = {
    /* subject taxonomy */
    "الفيزياء":"Physics","الكيمياء":"Chemistry","الأحياء":"Biology","اللغة العربية":"Arabic",
    "اللغة الإنجليزية":"English","الدراسات الاجتماعية":"Social studies","اللغة الفرنسية":"French",
    "الحاسب الآلي":"Computer Science","الرياضيات":"Math","العلوم":"Science","الجغرافيا":"Geography",
    "التاريخ":"History","الفلسفة":"Philosophy","الاقتصاد":"Economics","علم النفس":"Psychology",
    /* grade / stage taxonomy */
    "الصف الأول الثانوي":"Grade 10","الصف الثاني الثانوي":"Grade 11","الصف الثالث الثانوي":"Grade 12",
    "الصف الثالث الإعدادي":"Grade 9","الثانوية العامة":"Thanaweya Amma","الثالث الثانوي":"Grade 12",
    "الثالث الثانوي — علمي":"Grade 12 — Science","الثالث الثانوي — أدبي":"Grade 12 — Arts",
    "كل المراحل":"All stages","المرحلة الإعدادية":"Preparatory","المرحلة الثانوية":"Secondary",
    "جامعي":"University","جامعي — سنة أولى":"University — Year 1","جامعي — سنة ثانية":"University — Year 2",
    "لغات":"Languages","إعدادي":"Prep school","برمجة":"Programming","الثانية الثانوي":"Grade 11",
    "أولى ثانوي":"Grade 10","ثانية ثانوي":"Grade 11","ثالثة ثانوي":"Grade 12","أولى إعدادي":"Grade 7",
    "تانية إعدادي":"Grade 8","تالتة إعدادي":"Grade 9","ابتدائي":"Primary",
    /* terms and units */
    "اختبار خلصته":"Quizzes taken","متوسط نتيجتك":"Your average","مادة فيها أسئلة":"Subjects with questions","آخر محاولاتك":"Your last attempts","اختبار":"Quiz",
"كورسات مشترك":"Enrolled courses","حصص جاية":"Upcoming sessions","واجبات مستحقة":"Assignments due","امتحانات مستحقة":"Exams due",
"كورساتي":"My courses","طلابي":"My students","امتحانات نزّلتها":"Exams created","التقييم":"Rating",
"أبناء متابعين":"Children followed","مواد متابعة":"Subjects tracked","محادثات":"Chats",
"مستخدمون":"Users","كورسات":"Courses","امتحانات":"Exams","اشتراكات نشطة":"Active subscriptions",
"كل الكورسات":"All courses and subjects","الجاية والفاتت":"Upcoming and past","المطلوب وتسليمك":"What is due and your submission",
"المواعيد والنتايج":"Dates and results","كلامك مع المدرسين":"Your chats with teachers","مهامك اليومية":"Your daily tasks",
"أسئلة سريعة":"Quick questions, instant marking","حضورك في الحصص":"Your attendance in every session",
"نتايجك بكل مادة":"Your marks per subject","اختار مدرسك":"Pick your teacher","كود لولي أمرك":"A short code for your parent",
"الخطط والأسعار":"Plans and prices","مدفوعاتك":"Your payments and receipts","بياناتك وحسابك":"Your details and account",
"التنبيهات وكلمة السر":"Notifications and password","ملخص يومك":"Your day at a glance","اللي بتنزلها":"The courses you publish",
"اللي نزّلتها":"The exams you created","تسليم الطلبة":"Assignments and student submissions",
"إضافة المحتوى":"Add content","كلامك مع الطلبة":"Your chats with students","كل الكورسات":"All courses",
"حضور ودرجات":"Attendance, marks and tasks","كورسات تناسب ابنك":"Courses that fit your child",
"درجات ابنك":"Your child's marks in detail","أرقام المنصة":"Platform numbers","الحسابات والأدوار":"All accounts and roles",
"إدارة الكورسات":"Manage courses","إضافة وتعديل":"Add and edit","كل المحادثات":"All chats","امتحانات المنصة":"All platform exams",
"واجهة السوق":"Storefront view",
    "الترم الأول":"Term 1","الترم الثاني":"Term 2","الوحدة الأولى":"Unit 1","الوحدة الثانية":"Unit 2",
    /* status + UI leftovers */
    "مسودة":"Draft","ادخل":"Enter","تغيير كلمة السر":"Change password","كلمة السر الحالية":"Current password",
    "بياناتك وحسابك":"Your details and account","مشروع":"Project","تقرير":"Report","تجربة":"Experiment",
    "EGP / شهر":"EGP / month","ج.م / شهر":"EGP / month","شهريًا":"monthly","سنويًا":"yearly",
    "امتحان":"Exam","محاكاة":"Mock","مراجعة":"Revision","مراجعة نهائية":"Final revision",
    "مراجعة شاملة":"Full revision","ليلة الامتحان":"Exam-eve","تأسيس":"Foundations",
    "محادثة":"Conversation","استعداد كامل":"Full prep","من الصفر":"From scratch",
    "تحليل البيانات":"Data analysis","قواعد":"Grammar","نحو وإعراب":"Grammar and parsing",
    "الخلية والأنسجة":"Cells and tissues","العضوية":"Organic","الحديثة":"Modern","العامة":"General",
    "الفراغية":"Solid","الجبر":"Algebra","الهندسة":"Geometry","التفاضل والتكامل":"Calculus",
    "الاشتقاق":"Differentiation","قواعد الاشتقاق":"Differentiation rules","نيوتن":"Newton",
    "مستوى":"Level","الصف":"Grade","الحصة":"Session","حصة":"Session"
  };
  var D5 = {
    "الكورس غير موجود":"Course not found","الكورس ده مش بتاعك":"This course isn't yours",
    "المستخدم غير موجود":"User not found","الامتحان غير موجود":"Exam not found",
    "الامتحان مش متاح لحسابك":"This exam isn't available for your account",
    "ملف المدرس غير موجود":"Teacher profile not found","غير موجودة":"Not found",
    "البريد ده مستخدم بالفعل":"This email is already in use",
    "الاسم والبريد وكلمة مرور ٨ حروف مطلوبين":"Name, email and a password of at least 8 characters are required",
    "ضيف سؤال واحد على الأقل":"Add at least one question",
    "حصل خطأ، جرّب تاني":"Something went wrong, try again","تم الحفظ":"Saved",
    "تم تسجيلك في الكورس":"You're enrolled in the course","لم يُسلّم":"Not submitted",
    "لم يحدد":"Not set","جيد جدًا":"Very good","حصة مباشرة":"Live session",
    "عنوان الكورس":"Course title","عنوان الواجب":"Assignment title","عنوان الإعلان":"Announcement title",
    "حلّك هنا…":"Your answer here…","هنكمل من":"We'll continue from","حفظ الشغل":"Save work",
    "بطاقة بنكية":"Bank card","خطة مميزة":"Premium plan","خطة سنوية":"Annual plan",
    "كورسات متنوعة":"Various courses","اشتراك في":"Subscription to","مدرس جديد على GigZ":"New teacher on GigZ",
    "حل مسائل":"Solve problems","تنظيم وقت":"Time management","نظم وقت":"Organise your time",
    "كمّل من حيث ما وقفت":"Pick up where you left off","ابدأ أول كورس ليك":"Start your first course",
    "حصتك القادمة":"Your next session","متاح دلوقتي":"Available now","يفتح قريب":"Opens soon",
    "بدون موعد":"No date set","فات الموعد":"Overdue","باقي أقل من يوم":"Less than a day left",
    "مفيش حصص لسه":"No sessions yet","نتايجك بكل مادة":"Your results by subject",
    "مستواك عالي جدًا":"You're doing very well","مستواك كويس":"You're doing well",
    "امتحانات بيحددها المدرس بنفسه — وتصحح فورًا":"Exams your teacher sets himself - graded instantly","كل الامتحانات اللي المدرسين نزّلوها على المنصة":"Every exam teachers have published on the platform",
    "لسه في فرصة تطلع":"There's still room to improve","الترم الحالي":"Current term",
    "شغالة دلوقتي":"Running now","كل حصة قادمة أو شغالة دلوقتي":"Every upcoming or running session",
    "مفيش امتحانات لسه":"No exams yet","مفيش كورسات لسه":"No courses yet",
    "مفيش رسائل لسه":"No messages yet","اختار من القائمة":"Pick from the list",
    "لسه مفيش إشعارات":"No notifications yet","مفيش بيانات":"No data yet",
    "تم النسخ":"Copied","انسخ":"Copy","الكود":"Code","كود الكورس":"Course code",
    "بياناتك وحسابك":"Your details and account","تغيير كلمة السر":"Change password",
    "كلمة السر الحالية":"Current password","كلمة السر الجديدة":"New password",
    "تأكيد كلمة السر الجديدة":"Confirm new password","تم تحديث البيانات":"Details updated",
    "الوضع الليلي":"Dark mode","الوضع النهاري":"Light mode","اللغة":"Language",
    "احفظ":"Save","أرسل":"Send","ارسل":"Send","أضف":"Add","اضف":"Add","عدّل":"Edit","احذف":"Delete",
    "سجّل الحضور":"Mark attendance","حضور":"Present","غياب":"Absent","تأخير":"Late",
    "صحّح":"Grade","سلّم":"Submit","راجع":"Review","شوف":"View","افتح":"Open","اقفل":"Close",
    "لوحة التحكم":"Dashboard","الإدارة العامة":"Administration","إدارة المنصة":"Platform admin",
    "التقارير والإحصاءات":"Reports and analytics","آخر تحديث":"Last updated",
    "قريبًا":"Soon","جديد":"New","محدّث":"Updated","مهم":"Important","اختياري":"Optional",
    "مطلوب":"Required","اختر":"Choose","اختار":"Choose","ابحث هنا":"Search here",
    "من الأحدث":"Newest first","من الأقدم":"Oldest first","الأعلى سعرًا":"Highest price",
    "الأقل سعرًا":"Lowest price","ترتيب حسب":"Sort by","عدد النتائج":"Results count",
    "لا يوجد":"None","نعم":"Yes","لأ":"No","تمام":"OK","حسنًا":"OK"
  };
  var D6 = {
    "كورسات من مدرسين معتمدين — اختار تصنيف أو دوّر على اللي محتاجه":"Courses from verified teachers — pick a category or search for what you need",
    "دروس مرتبة، تقدّم محفوظ، وتقييمات من طلاب حقيقيين.":"Structured lessons, saved progress, and reviews from real students.",
    "كل حاجة عن كورساتك وحصصك وواجباتك في مكان واحد":"Everything about your courses, sessions and assignments in one place",
    "تابع تقدمك":"Track your progress","مستقبلك يبدأ من هنا":"Your future starts here",
    "شوف كل حاجة عن حسابك":"Everything about your account",
    "اختار الكورس اللي يناسبك وابدأ":"Pick the course that fits you and start",
    "امتحن نفسك في أي وقت":"Test yourself any time","راجع درجاتك وحضورك":"Review your grades and attendance",
    "خطة مذاكرة على قد وقتك":"A study plan that fits your time",
    "كل المحادثات مع المدرسين وأولياء الأمور":"All your conversations with teachers and parents"
  };
  var D7 = {
    "ابحث عن مدرس أو كورس أو مادة…":"Search a teacher, course or subject…",
    "فلترة النتائج بالاسم…":"Filter by name…","اكتب رسالتك…":"Type your message…",
    "ابحث…":"Search…","بحث…":"Search…","اكتب هنا…":"Type here…","عنوان…":"Title…",
    "اكتب سؤالك…":"Type your question…","اسم الكورس…":"Course name…",
    "ابحث بالاسم أو الإيميل…":"Search by name or email…"
  };
  var D8 = {
    "أنت اللي بتحدد الأسئلة والطلاب والموعد":"You set the questions, the students and the time",
    "كل حاجة تضيفها هنا بتتحفظ في الداتابيز وتظهر فورًا لكل المستخدمين":"Everything you add here is saved to the database and shows up for every user right away",
    "امتحان سابق":"previous exam","حل تدريبات":"Practise exercises",
    "اكتب تقريرًا":"Write a report","برنامج يحسب":"A program that calculates",
    "من مذكرة المراجعة":"from the revision notes","وارفع الحل كصورة أو PDF":"and upload your work as an image or PDF",
    "مع كتابة خطوات الحل":"showing your working","مع الملاحظات والاستنتاج":"with observations and conclusions"
  };
  var D9 = {
    "المستوى":"Level","المستوى الدراسي":"Academic level","المستوى العام":"Overall level",
    "نسبة الحضور":"Attendance rate","الحضور":"Attendance","حضور":"Attendance",
    "ساعة مذاكرة":"study hour","مذاكرة الأسبوع":"This week's study","الكورسات والتقدم":"Courses and progress",
    "الحصص الجاية":"Upcoming sessions","كلّم المدرس":"Message the teacher","مُسلّم":"Submitted",
    "ممتاز":"Excellent","جيد":"Good","مقبول":"Fair","ضعيف":"Weak",
    "المشترك":"subscribed","حصة جاية":"upcoming session","متابعة لحظية":"live tracking",
    "الصف / المستوى":"Grade / level","ملاحظة المدرس":"Teacher's note",
    "لوحة ولي الأمر":"Parent dashboard","لوحة المدرس":"Teacher dashboard",
    "ابحث بالاسم أو المدرس…":"Search by name or teacher…","تقرير أسبوعي":"Weekly report",
    "خطة مذاكرة على قد وقتك":"A study plan that fits your time",
    "الكورسات":"Courses","الحصص":"Sessions","الواجبات":"Assignments","الامتحانات":"Exams"
  };
  var D10 = {
    "إظهار بالباسورد":"Show password","إخفاء":"Hide","نسخ":"Copy","تم":"Done",
    "لوحة الطالب":"Student dashboard","كل الطلاب":"All students","كل المدرسين":"All teachers",
    "إجمالي الطلاب":"Total students","إجمالي المدرسين":"Total teachers","إجمالي الكورسات":"Total courses",
    "آخر تسجيلات":"Recent signups","بحث عن مستخدم":"Search for a user"
  };
  var D11 = {
    "الأب":"Father","الأم":"Mother","حدث":"events","آخر النشاط":"Recent activity",
    "امتحانات قريبة ونتايج":"Upcoming exams and results","درجات":"Grades",
    "كل حركة بتظهر هنا أول بأول":"Every action shows up here as it happens",
    "نظرة سريعة على مستوى ابنك":"A quick look at how your child is doing"
  };
  var D12 = {
    "خطة أساسية":"Basic plan","كورسان في نفس الوقت":"Two courses at once",
    "حصص مباشرة أسبوعية":"Weekly live sessions","واجبات وتصحيح":"Assignments and grading",
    "دعم فني بالواتساب":"WhatsApp support","كورسات غير محدودة":"Unlimited courses",
    "حصص مباشرة يومية":"Daily live sessions","مساعد ذكي بلا حدود":"Unlimited AI assistant",
    "تقارير لولي الأمر":"Parent reports","دعم فني أولوية":"Priority support","EGP / سنة":"EGP / year",
    "كل مزايا الخطة المميزة":"Every Premium feature","توفير 33% مقارنة بالشهري":"Save 33% compared with monthly",
    "حصص فردية شهريًا":"Monthly one-to-one sessions","تغيير":"Change",
    "تحكم في حسابك وتجربتك":"Control your account and experience",
    "واجبات جديدة":"New assignments","تنبيه أول ما ينزل واجبات":"Alert as soon as an assignment drops",
    "تنبيه قبل الامتحان":"Reminder before the exam","تنبيه قبل الحصة":"Reminder before the session",
    "أخبار المنصة":"Platform news","سلّم الحل":"Submit your answer","عدّل الحل":"Edit your answer",
    "اتسلّم":"Submitted","جاية":"upcoming","مكتملة":"completed",
    "كل الرياضيات":"All Mathematics","كل الفيزياء":"All Physics","كل الكيمياء":"All Chemistry",
    "كل الأحياء":"All Biology","كل الحاسب الآلي":"All Computer Science","كل اللغات":"All languages",
    "محتاج تركيز أكتر في الوحدات.":"Needs more focus on the units.",
    "حل ممتاز ومنظم, استمر.":"Excellent, well-organised work. Keep going.",
    "6 مادة مسجلة. ركّز على أضعف مادة الأول وهتلاقي فرق كبير.":"6 subjects enrolled. Focus on your weakest subject first and you will see a real difference.",
    "حصص مباشرة":"live sessions","مساعد ذكي":"AI assistant","تقارير":"reports"
  };
  var D13 = {
    /* الدفعة الأخيرة: الشاشات اللي كان فيها عربي فاضل */
    "كورسات جديدة وعروض":"New courses and offers","الحساب":"Account","عن المنصة":"About",
    "الإصدار":"Version","الدعم":"Support","خروج من الحساب":"Sign out","تسجيل الخروج":"Sign out",
    "مراجعة سريعة لكل المواد":"Quick revision of all subjects",
    "اختار مادة عشان نبدأ":"Pick a subject to start",
    "الكود بتاعك":"Your code","كود جديد":"New code","المتابعين الحاليين":"Current followers",
    "كل الصفحات":"All pages","وصول سريع لكل حاجة في حسابك":"Quick access to everything in your account",
    "ابعت الكود ده لولي أمرك, وهو يدخله من صفحة «متابعة الأبناء» عنده, وبكده يشوف حضورك ودرجاتك":"Send this code to your parent. They enter it on their Track children page and can then see your attendance and grades.",
    "شكرًا جزيلاً, هتابع معاه البيت.":"Thank you, I will follow up with him at home.",
    "شكرًا يا أستاذ, السؤال الرابع كانت فيه إشارة سالبة نسيتها.":"Thanks sir. Question four had a negative sign I missed.",
    "بالظبط. حطّيتلك ملاحظة في التصحيح, وراجع الفيديو من الدقيقة ١٢.":"Exactly. I left you a note in the marking, and watch the video from minute 12.",
    "لسه فاضل سؤالين وبخلصهم قبل النوم.":"Two questions left, I will finish them before bed.",
    "أنت: لسه فاضل سؤالين وبخلصهم قبل النوم.":"You: Two questions left, I will finish them before bed.",
    "أنت: تمام يا أستاذ, هحل الأسئلة اللي في آخر الدرس الأول.":"You: Sure sir, I will do the questions at the end of lesson one.",
    "أنت: أكيد, هضيف موعد يوم الخميس الساعة ٧ مساءً.":"You: Sure, I will add a slot on Thursday at 7 PM.",
    "أنت: تسليمك اتأخر, محتاج أستلمه قبل الخميس.":"You: Your submission is late, I need it before Thursday.",
    "أكيد, هضيف موعد يوم الخميس الساعة ٧ مساءً.":"Sure, I will add a slot on Thursday at 7 PM.",
    "تمام, هبدأ فيه النهاردة. ممكن حصة إضافية قبل الامتحان؟":"Sure, I will start today. Can we have an extra session before the exam?",
    "Hi سارة, شفت تسليمك للواجب — الحل صح بس محتاج تراجع السؤال الرابع.":"Hi Sara, I saw your assignment. The answer is right but check question four again.",
    "خلّصت 80%":"80% done","خلصتها":"done","حصة مباشرة":"live session",
    "عام":"General","حصة مسجلة":"recorded session","عام • 45 min":"General · 45 min",
    "1 November 2026 · GZ-2026-100001 · بطاقة بنكية":"1 November 2026 · GZ-2026-100001 · Bank card",
    "بطاقة بنكية":"Bank card","محفظة إلكترونية":"E-wallet","تحويل بنكي":"Bank transfer",
    "5 courses مشترك · 4 حصة جاية · متابعة لحظية":"5 courses enrolled · 4 upcoming sessions · live tracking",
    "Manage الاشتراك":"Manage subscription","يفتح قريب":"Opens soon",
    "شراء courses: Programming from Scratch - Python":"Course purchase: Programming from Scratch - Python",
    "A short code يخلي ولي أمرك يتابع مستواك":"A short code that lets your parent follow your progress",
    "5 Quick questions على أي مادة, وتصحيح فوري مع الشرح.":"5 quick questions on any subject, graded instantly with an explanation.",
    "7 tasks • 6 ساعة • 2 مكتملة":"7 tasks · 6 hours · 2 done",
    "مراجعة Arabic — كان وأخواتها":"Arabic revision — Kana and its sisters",
    "Listening + مفردات":"Listening + vocabulary","امتحان محاكاة Mathematics":"Mathematics mock exam",
    "مراجعة Calculus — Differentiation Rules":"Calculus revision — Differentiation Rules",
    "حل 20 مسألة Physics":"Solve 20 Physics problems","قراءة باب Organic Chemistry":"Read the Organic Chemistry chapter",
    "Mathematics - Exam Night Review · تسليم Wednesday, 23 December · 2 تسليم":"Mathematics - Exam Night Review · due Wednesday, 23 December · 2 submissions",
    "Mathematics - Full Revision · تسليم Sunday, 20 December · 2 تسليم":"Mathematics - Full Revision · due Sunday, 20 December · 2 submissions",
    "المدرسين فتحوا امتحانات الشهر — ادخل «امتحاناتي» وشوف اللي متاح لحسابك. · شهد صابر":"Teachers opened this month's exams — open My exams and see what is available to you. · Shahd Saber",
    "Hend Abdullah Fathy · حصة مباشرة":"Hend Abdullah Fathy · live session",
    "Mohamed Salah Abdel Hamid · Mathematics · خلّصت 80%":"Mohamed Salah Abdel Hamid · Mathematics · 80% done",
    "مراجعة نهائية":"Final revision","حصة إضافية":"Extra session","سؤالين":"two questions",
    "حل 20 مسألة فيزياء":"Solve 20 Physics problems","قراءة باب الكيمياء العضوية":"Read the Organic Chemistry chapter",
    "أهلاً سارة، شفت تسليمك للواجب — الحل صح بس محتاج تراجع السؤال الرابع.":"Hi Sara, I saw your assignment. The answer is right but check question four again.",
    "تنبيه أول ما ينزل واجبات":"Alert me as soon as an assignment drops",
    "5 أسئلة سريعة على أي مادة, وتصحيح فوري مع الشرح.":"5 quick questions on any subject, graded instantly with an explanation.",
    "الامتحانات الشهرية بيحددها المدرس بنفسه — وتصحح فورًا":"Monthly exams set by the teacher — graded instantly",
    "مفيش امتحانات شهرية متاحة لحسابك دلوقتي":"No monthly exams available on your account right now",
    "خطة المذاكرة بتتظبط على قد وقتك":"A study plan that fits your time",
    "ربط ولي الأمر":"Link a parent",
    "كود بسيط يخلي ولي أمرك يتابع مستواك":"A short code that lets your parent follow your progress",
    "ابعت الكود ده لولي أمرك، وهو يدخله من صفحة «متابعة الأبناء» عنده، وبكده يشوف حضورك ودرجاتك وواجباتك.":"Send this code to your parent. They enter it on their Track children page, and then they can see your attendance, grades and assignments.",
    "نتايجك بكل مادة":"Your results by subject",
    "لسه مفيش درجات":"No grades yet",
    "أول ما تخلص امتحان أو واجب وتتصحح، الدرجة هتظهر هنا على طول.":"As soon as you finish an exam or an assignment and it is marked, the grade shows up here.",
    "مفيش امتحانات متاحة لحسابك دلوقتي":"No exams available on your account right now",
    "مفيش امتحانات شهرية متاحة لحسابك دلوقتي":"No monthly exams available on your account right now",
    "اتفرج على الكورسات":"Browse the courses"
  };
  Object.keys(D13).forEach(function (k) { D[k] = D13[k]; });
  Object.keys(D12).forEach(function (k) { if (!D[k]) D[k] = D12[k]; });
  Object.keys(D11).forEach(function (k) { if (!D[k]) D[k] = D11[k]; });
  Object.keys(D10).forEach(function (k) { if (!D[k]) D[k] = D10[k]; });
  Object.keys(D9).forEach(function (k) { if (!D[k]) D[k] = D9[k]; });
  Object.keys(D8).forEach(function (k) { if (!D[k]) D[k] = D8[k]; });
  Object.keys(D7).forEach(function (k) { if (!D[k]) D[k] = D7[k]; });
  Object.keys(D6).forEach(function (k) { if (!D[k]) D[k] = D6[k]; });
  Object.keys(D5).forEach(function (k) { if (!D[k]) D[k] = D5[k]; });
  Object.keys(D4).forEach(function (k) { if (!D[k]) D[k] = D4[k]; });
  Object.keys(D3).forEach(function (k) { D[k] = D3[k]; });

  var D2 = {
    "يرد خلال":"Replies in","بيرد خلال":"Replies in","خلال":"within","ساعات":"h","ساعة":"h","دقيقة":"min","درجة":"pts","دقائق":"min",
    "يوم":"day","أيام":"days","أسبوع":"week","شهر":"month","أشهر":"months","سنة":"year","سنوات":"years",
    "طالب":"students","كورس":"course","درس":"lesson","امتحان":"exam","واجب":"assignment","حصة":"session",
    "طالب":"students","طلاب":"students","سنة خبرة":"yrs exp","سنين خبرة":"yrs exp",
    "الالتزام بالحصص":"Attendance","كورساته":"Courses","المادة":"Subject","كل المواد":"All subjects",
    "الأكثر شعبية":"Most popular","كل الأسعار":"All prices","نتيجة":"results","مسح الفلاتر":"Clear filters",
    "فلترة النتائج بالاسم…":"Filter by name…","السوق التعليمي":"Marketplace","كورس متاح":"courses available",
    "مجاني":"Free","مدفوع":"Paid","متابعة":"Continue","اشترك":"Enroll","درس":"lessons","تقييم":"rating",
    "حصة":"session","حصص":"sessions","الحصص المباشرة":"Live classes","سجل الحضور":"Attendance log",
    "اختبر نفسك":"Quiz yourself","خطة المذاكرة":"Study plan","ملفي الشخصي":"Profile","التقارير":"Reports",
    "درجاتي":"My grades","متابعة الأبناء":"Track children","لوحة الإدارة":"Admin dashboard",
    "إدارة المحتوى":"Content","المستخدمون":"Users","واجباتي":"Assignments","الامتحانات":"Exams",
    "الفواتير":"Billing","الاشتراك":"Subscription","المحادثات":"Chats","المزيد":"More",
    "مسح":"Clear","فلترة":"Filter","الكل":"All","ج.م":"EGP","ساعة":"hours","ساعات":"hours",
    "أحدث":"Newest","الأحدث":"Newest","الأعلى تقييمًا":"Top rated","الأرخص أولًا":"Cheapest first",
    "الأغلى أولًا":"Priciest first","ابحث عن مدرس أو كورس أو مادة...":"Search a teacher, course or subject...",
    "بحث":"Search","عرض":"View","التفاصيل":"Details","المدرسين":"Teachers","الرئيسية":"Home",
    "لوحتي":"My board","كورساتي":"Courses","امتحاناتي":"My exams","الطلاب":"Students","السوق":"Marketplace",
    "متابعة ابني":"Track my child","ملفي":"Profile","أدمن":"Admin","ولي أمر":"Parent","مدرس":"Teacher"
  };
  for (var dk in D2) { if (!D[dk]) D[dk] = D2[dk]; }

  var P = [
    [/^(\d+)\s*أسئلة$/, "$1 questions"],
    [/^(\d+)\s*سؤال$/, "$1 question"],
    [/^(\d+)\s*درجات$/, "$1 marks"],
    [/^(\d+)\s*درجة$/, "$1 marks"],
    [/^(\d+)\s*طالبًا$/, "$1 students"],
    [/^(\d+)\s*طالب$/, "$1 students"],
    [/^(\d+)\s*دقيقة$/, "$1 min"],
    [/^متوسط نتايجك:\s*(.+)$/, "Your average: $1"],
    [/^تم التسليم · (.+)$/, "Submitted · $1"],
    [/^(\d+)\s*حصة مسجلة\.?$/, "$1 recorded session"],
    [/^يفتح بعد (.+)$/, "Opens in $1"],
    [/^(.*?) · تسليم (.+?) · (\d+) تسليم$/, "$1 · due $2 · $3 submissions"],
    [/^درجات (.+)$/, "Grades for $1"],
    [/^(\d+) امتحان$/, "$1 exams"],
    [/^(\d+) حدث$/, "$1 events"],
    [/^(\d+) من (\d+) tasks مكتملة$/, "$1 of $2 tasks done"],
    [/^assignments لسه$/, "no assignments yet"],
    [/^مفيش Monthly متاحة لحسابك دلوقتي$/, "No monthly exams available on your account right now"],
    [/^Monthly بيحددها المدرس بنفسه — وتصحح فورًا$/, "Monthly exams set by the teacher — graded instantly"],
    [/^Monthly exams بيحددها المدرس بنفسه — وتصحح فورًا$/, "Monthly exams set by the teacher — graded instantly"],
    [/^Level · ممتاز$/, "Level · Excellent"],
    [/^(.*?) · الأب$/, "$1 · Father"],
    [/^Sara, خلصت assignments الرياضيات\?$/, "Sara, have you finished the Maths assignments?"],
    [/^أول ما تخلص امتحان أو assignments وتتصحح, الدرجة هتظهر هنا على طول\.$/, "As soon as you finish an exam or an assignment and it is marked, the grade shows up here."],
    [/^اتفرج على الكورسات$/, "Browse the courses"],
    [/^تنبيه أول ما ينزل assignments$/, "Alert me when a new assignment drops"],
    [/^أنت: (.*)$/, "You: $1"],
    [/^مراجعة (.*?) — (.*)$/, "Revision — $2"],
    [/^امتحان محاكاة (.*)$/, "Mock exam — $1"],
    [/^5 Quick questions على أي مادة, وتصحيح فوري مع الشرح\.$/, "5 quick questions on any subject, graded instantly with an explanation."],
    [/^A short code يخلي ولي أمرك يتابع مستواك$/, "A short code that lets your parent follow your progress"],
    [/^شراء courses: (.*)$/, "Course purchase: $1"],
    [/^Hi (.+?), شفت تسليمك للواجب — الحل صح بس محتاج تراجع السؤال الرابع\.$/, "Hi $1, I saw your assignment — the answer is right but check question four again."],
    [/^يفتح قريب · (\d+) questions$/, "Opens soon · $1 questions"],
    [/^(\d+) حصة مسجلة\.$/, "$1 recorded session"],
    [/^(\d[\d.,]*\s*[KkMm]?)\s*طالب$/, "$1 students"],
    [/^(\d[\d.,]*\s*[KkMm]?)\s*كورسات$/, "$1 courses"],
    [/^(\d[\d.,]*\s*[KkMm]?)\s*درس$/, "$1 lessons"],
    [/^(\d[\d.,]*\s*[KkMm]?)\s*سنة خبرة$/, "$1 yrs exp"],
    [/^(\d[\d.,]*)\s*نتيجة$/, "$1 results"],
    [/^يرد خلال (.+)$/, "Replies in $1"],
    [/^بيرد خلال (\d+) ساعات?$/, "Replies in $1h"],
    [/^بيرد خلال (\d+) ساعات? · (\d+)\/(\d+) حصة اتعملت$/, "Replies in $1h · $2/$3 sessions done"],
    [/^(\d+)\s*ساعات?$/, "$1h"],
    [/^كل الكورسات \((\d+)\)$/, "All courses ($1)"],
    [/^مرحبا يا (.+)$/, "Hi $1"],
    [/^(\d+)\s*مدرس على المنصة$/, "$1 teachers on the platform"],
    [/^(\d+)\s*كورس على المنصة$/, "$1 courses on the platform"],
    [/^(\d+)\s*كورس متاح$/, "$1 courses available"],
    [/^كل الكورسات$/, "All courses"],
    [/^الالتزام بالحصص$/, "Attendance"],
    [/^(.*•\s*)(\d+)\s*درس$/, "$1$2 lessons"],
    [/^(\d+)\s*تسليم$/, "$1 submissions"],
    [/^درس$/, "lesson"],
    [/^تسليم$/, "submission"],
    [/^باقي أقل من يوم$/, "Less than a day left"],
    [/^باقي (\d+) يوم$/, "$1 days left"],
    [/^باقي (\d+) يوم · بيتجدد في (.+)$/, "$1 days left · renews $2"],
    [/^يوم باقي$/, "days left"],
    [/^انتهى في (.+)$/, "Ended $1"],
    [/^(.*•\s*)(\d+)\s*د$/, "$1$2 min"],
    [/^(\d+)\s*ساعة$/, "$1h"],
    [/^(\d+)\s*مكتملة$/, "$1 complete"],
    [/^لم يُسلّم$/, "Not submitted"],
    [/^حضور (\d+%)$/, "Attendance $1"],
    [/^المستوى · (.+)$/, "Level · $1"],
    [/^(\d+) من (\d+) مهام مكتملة$/, "$1 of $2 tasks complete"],
    [/^(\d+) كورسات مشترك · (\d+) حصة جاية · متابعة لحظية$/, "$1 courses · $2 upcoming sessions · live tracking"],
    [/^(\d+) مهام لسه$/, "$1 tasks left"],
    [/^(\d+) من (\d+)$/, "$1 of $2"],
    [/^إجمالي (\d+)$/, "Total $1"],
    [/^[·\s]*عندك واجب مستحق$/, "· you have 1 assignment due"],
    [/^[·\s]*عندك واجبين مستحقين$/, "· you have 2 assignments due"],
    [/^[·\s]*عندك (\d+) واجبات مستحقة$/, "· you have $1 assignments due"],
    [/^[·\s]*عندك (\d+) واجب مستحق$/, "· you have $1 assignments due"],
    [/^[●·\s]*(\d+) يوم متواصل$/, "$1-day streak"],
    [/^(\d+) مادة • المعدل (\d+%)$/, "$1 subjects • Average $2"],
    [/^مادة واحدة • المعدل (\d+%)$/, "1 subject • Average $1"],
    [/^مادتين • المعدل (\d+%)$/, "2 subjects • Average $1"],
    [/^(\d+) مواد • المعدل (\d+%)$/, "$1 subjects • Average $2"],
    [/^(\d+) مواد مسجلة\. ركّز على أضعف مادة الأول وهتلاقي فرق كبير\.$/, "$1 subjects enrolled. Focus on your weakest subject first and you will see a real difference."],
    [/^(مادة واحدة|مادتين) مسجلة\. ركّز على أضعف مادة الأول وهتلاقي فرق كبير\.$/, "Focus on your weakest subject first and you will see a real difference."],
    [/^.+ مسجلة\. أضعف مادة هي اللي محتاجة شغل الأول\.$/, "Weakest subject needs work first."],
    [/^مستوى (.+) عالي جدًا$/, "$1's average is very high"],
    [/^مستوى (.+) كويس$/, "$1's average is good"],
    [/^مستوى (.+) محتاج تركيز شوية$/, "$1 needs a bit more focus"],
    [/^(\d+) مادة مسجلة$/, "$1 subjects enrolled"],
    [/^(\d+) مادة$/, "$1 subjects"],
    [/^(.+?) · (GZ-[^·]+) · بطاقة بنكية$/, "$1 · $2 · Bank card"]
  ];

  var TRL = {"\u0627":"A","\u0623":"A","\u0625":"E","\u0622":"A","\u0628":"B","\u062a":"T","\u062b":"Th","\u062c":"J","\u062d":"H","\u062e":"Kh","\u062f":"D","\u0630":"Dh","\u0631":"R","\u0632":"Z","\u0633":"S","\u0634":"Sh","\u0635":"S","\u0636":"D","\u0637":"T","\u0638":"Z","\u0639":"A","\u063a":"Gh","\u0641":"F","\u0642":"Q","\u0643":"K","\u0644":"L","\u0645":"M","\u0646":"N","\u0647":"H","\u0648":"W","\u064a":"Y","\u0649":"A","\u0629":"A","\u0626":"E","\u0624":"O"};
  var MON = {"يناير":"January","فبراير":"February","مارس":"March","أبريل":"April","مايو":"May","يونيو":"June",
    "يوليو":"July","أغسطس":"August","سبتمبر":"September","أكتوبر":"October","نوفمبر":"November","ديسمبر":"December"};
  var ROLE = {"مدرس أول":"Senior teacher","مدرس":"Teacher","مدرسة":"Teacher"};
  var SUBJ = {"رياضيات":"Math","لغة عربية":"Arabic","حاسب آلي":"Computer Science","فيزياء":"Physics",
    "أحياء":"Biology","كيمياء":"Chemistry","لغة فرنسية":"French","لغة إنجليزية":"English",
    "برمجة":"Programming","علوم":"Science","دراسات":"Social studies","لغة ألمانية":"German"};
  var STAGE = {"الثانوية العامة":"General secondary","أولى وتانية ثانوي":"Grades 10-11",
    "جميع المراحل":"All stages","المرحلة الإعدادية":"Preparatory","المرحلة الثانوية":"Secondary"};
  function trPhrase(t) {
    var m = t.match(/^(مدرس أول|مدرس|مدرسة)\s+(.+?)(?:\s*—\s*(.+))?$/);
    if (m) {
      var sub = SUBJ[m[2].trim()];
      if (sub) {
        var out = ROLE[m[1]] + " · " + sub;
        if (m[3] && STAGE[m[3].trim()]) out += " — " + STAGE[m[3].trim()];
        return out;
      }
    }
    var m2 = t.match(/^(.+?)\s*—\s*(.+)$/);
    if (m2) {
      var a = SUBJ[m2[1].trim()] || D[m2[1].trim()];
      var b = STAGE[m2[2].trim()] || D[m2[2].trim()];
      if (a && b) return a + " — " + b;
    }
    return null;
  }
  function tr(t, map) {
    if (map[t]) return map[t];
    if (map !== D) return null;
    for (var i = 0; i < P.length; i++) {
      var m = t.match(P[i][0]);
      if (m) {
        var out = t.replace(P[i][0], P[i][1]);
        out = out.replace(/(\d+)\s*ساعات/g, "$1h").replace(/(\d+)\s*ساعة/g, "$1h")
                 .replace(/(\d+)\s*أيام/g, "$1d").replace(/(\d+)\s*يوم/g, "$1d")
                 .replace(/(\d+)\s*دقيقة/g, "$1m").replace(/ج\.م/g, "EGP");
        return out;
      }
    }
    var ph = trPhrase(t);
    if (ph) return ph;
    return null;
  }

  var mo = new MutationObserver(function () {
    if (mode !== "en") return;
    clearTimeout(mo._t);
    mo._t = setTimeout(function () { swap(D); }, 70);
  });
  function startObserver() {
    if (document.body) mo.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", startObserver);
  else startObserver();
  var AR = {}; Object.keys(D).forEach(function (k) { AR[D[k]] = k; });
  var mode = localStorage.getItem("gz-lang") || "ar";

  function swap(map) {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n, todo = [];
    while ((n = w.nextNode())) {
      var t = n.nodeValue.trim();
      if (t) { var r = tr(t, map); if (r && r !== t) todo.push([n, n.nodeValue.replace(t, r)]); }
    }
    todo.forEach(function (p) { p[0].nodeValue = p[1]; });
    if (map === D) {
      var w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), m2, t2 = [];
      while ((m2 = w2.nextNode())) {
        var v2 = m2.nodeValue;
        if (!v2 || !/[\u0600-\u06FF]/.test(v2)) continue;
        if (/^[\u0600-\u06FF]{1,3}$/.test(v2.trim()) && TRL[v2.trim().charAt(0)]) {
          t2.push([m2, TRL[v2.trim().charAt(0)]]); continue;
        }
        var r2 = v2.replace(/\u062c\.\u0645/g, "EGP");
        Object.keys(MON).forEach(function (k) { if (r2.indexOf(k) >= 0) r2 = r2.split(k).join(MON[k]); });
        r2 = r2.replace(/\u060c/g, ",")
               .replace(/(\d{1,2}:\d{2})\s*\u0635(?![\u0600-\u06FF])/g, "$1 AM")
               .replace(/(\d{1,2}:\d{2})\s*\u0645(?![\u0600-\u06FF])/g, "$1 PM");
        if (r2 !== v2) t2.push([m2, r2]);
      }
      t2.forEach(function (q) { q[0].nodeValue = q[1]; });
      /* جمع إنجليزي بعد الترجمة: "2 assignment due" -> "2 assignments due" */
      var w3 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n3;
      while ((n3 = w3.nextNode())) {
        var v3 = n3.nodeValue;
        if (!v3 || !/\d/.test(v3)) continue;
        var r3 = v3.replace(/\b(\d+)\s+(assignment|exam|course|session|student|subject|chat)s?\s+(due|enrolled|upcoming|followed|tracked|created)\b/g,
          function (m, n, noun, verb) { return n === "1" ? n + " " + noun + " " + verb : n + " " + noun + "s " + verb; });
        if (r3 !== v3) n3.nodeValue = r3;
      }
    }
    document.querySelectorAll("[placeholder],[title],[aria-label]").forEach(function (el) {
      ["placeholder", "title", "aria-label"].forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && map[v.trim()]) el.setAttribute(a, v.replace(v.trim(), map[v.trim()]));
      });
    });
  }
  function apply(lang, silent) {
    mode = lang; localStorage.setItem("gz-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    if (!silent) swap(lang === "en" ? D : AR);
    var b = document.getElementById("langBtn");
    if (b) b.textContent = lang === "ar" ? "EN" : "ع";
  }
  window.gzLang = function () { apply(mode === "ar" ? "en" : "ar"); };
  window.gzIsEn = function () { return (localStorage.getItem('gz-lang') || 'ar') === 'en'; };
  window.gzApplyLang = apply;

  function mount() {
    var bar = document.querySelector('.topbar');
    if (!bar || document.getElementById('langBtn')) return;
    var b = document.createElement('button');
    b.id = 'langBtn';
    b.className = 'icon-btn lang-btn';
    b.setAttribute('aria-label', 'Language');
    b.textContent = mode === 'ar' ? 'EN' : '\u0639';
    b.addEventListener('click', function () { window.gzLang(); });
    var t = document.getElementById('themeBtn');
    if (t && t.parentNode) t.parentNode.insertBefore(b, t.nextSibling);
    else bar.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setInterval(mount, 1200);
  document.addEventListener("DOMContentLoaded", function () {
    if (mode === "en") setTimeout(function () { apply("en"); }, 60);
  });

  /* content dictionary from the server: course titles, teacher names,
     subjects, announcements - authored in the seed, not translated live */
  function loadContent() {
    fetch('/api/i18n', { credentials: 'same-origin' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.pairs) return;
        var dyn = {};
        Object.keys(d.pairs).forEach(function (k) {
          var v = d.pairs[k];
          dyn[k] = v;
          if (!D[k]) D[k] = v;
          var norm = k.replace(/\u060c/g, ',').replace(/\u061b/g, ';');
          if (norm !== k) { dyn[norm] = v; if (!D[norm]) D[norm] = v; }
          var parts = k.split(/\s+/);
          if (parts.length > 1 && parts[0].length > 2) {
            var first = parts[0], firstEn = String(v).split(/\s+/)[0];
            if (!dyn[first] && !D[first]) { dyn[first] = firstEn; D[first] = firstEn; }
          }
        });
        window.gzDyn = dyn;
        if (mode === 'en') setTimeout(function () {
          apply('en', false);
          if (window.gzExtraLang) { try { window.gzExtraLang(); } catch (e) {} }
        }, 30);
      })
      .catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadContent);
  else loadContent();
})();

/* keep English applied after every re-render (router swaps innerHTML constantly) */
(function () {
  function boot() {
    var mo = new MutationObserver(function () {
      if ((localStorage.getItem('gz-lang') || 'ar') !== 'en') return;
      if (window.__gzBusy) return;
      clearTimeout(window.__gzTr);
      window.__gzTr = setTimeout(function () {
        window.__gzBusy = true;
        try { window.gzApplyLang && window.gzApplyLang('en', false); } catch (e) {}
        setTimeout(function () { window.__gzBusy = false; }, 120);
      }, 60);
    });
    if (document.body) mo.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* extra coverage for the v9 home + shell strings (exact-match dictionary was too thin) */
(function () {
  var E = {
    "كمّل الدرس":"Continue lesson","اختار كورس":"Choose a course","خطة اليوم":"Today's plan",
    "المستوى العام":"Overall level","واجبات مستحقة":"Assignments due","امتحانات قادمة":"Upcoming exams",
    "دقة الاختبارات":"Quiz accuracy","كمّل تعلّمك":"Keep learning","كل كورساتي":"All my courses",
    "النهاردة":"Today","اختصر الطريق":"Shortcuts","اختبر نفسك":"Test yourself","أسئلة سريعة":"Quick questions",
    "كلّم مدرسك":"Message your teacher","ربط ولي الأمر":"Link a parent","كود بسيط":"A short code",
    "امتحاناتي":"My exams","قادم":"upcoming","يوم متواصل":"day streak","عندك":"you have",
    "واجب مستحق":"assignment due","كل":"All","خطة اليوم":"Today's plan","المزيد":"More",
    "أحدث الكورسات":"Newest courses","الأكثر مشاهدة":"Most watched","مجاني":"Free","مدفوع":"Paid",
    "سعر":"Price","المدة":"Duration","درس":"lessons","تفاصيل الكورس":"Course details","اشترك الآن":"Enroll now"
,"آخر الواجبات":"Recent assignments","إجمالي الامتحانات":"Total exams","إدارة كورساتي":"Manage my courses","إضافة المدرس":"Add teacher","إعلان جديد":"New announcement","إنشاء المستخدم":"Create user","إيرادات الشهر":"Revenue this month","ابدأ الامتحان":"Start exam","ارجع للرئيسية":"Back to home","اقترح خطة":"Suggest a plan","الأكثر مبيعًا":"Best sellers","التسليم بعد (يوم)":"Due in (days)","الصفحة دي مش لحسابك":"This page isn't for your account","الوصف":"Description","انتهى":"Ended","بانتظار التصحيح":"Awaiting grading","تسجيلات آخر شهور":"Signups, recent months","تسليمات بانتظار التصحيح":"Submissions awaiting grading","تصحيح":"Grading","تم تسليمه":"Submitted","شوف النتيجة":"See result","طالب مسجل":"Enrolled student","عنوان الإعلان":"Announcement title","عنوان الواجب":"Assignment title","كلمة المرور (8 حروف+)":"Password (8+ characters)","كلمة المرور (٨ حروف+)":"Password (8+ characters)","كورسات نشطة":"Active courses","لا تملك صلاحية لهذا الإجراء":"You don't have permission for this","مدرس جديد":"New teacher","مستخدم جديد":"New user","مهمة جديدة":"New task","نبذة":"Bio","نشر الإعلان":"Publish announcement","نشر الواجب":"Publish assignment","نص الإعلان":"Announcement body","واجب جديد":"New assignment","سلّموا:":"Submitted:","المحادثات":"Chats","إدارة":"Manage","الدور":"Role","جامعي":"University","حصصي":"My sessions","برمجة":"Programming","لغات":"Languages","متوسط:":"Average:","إعدادي":"Prep school","تعلم • حقق • تفوق":"Learn • Achieve • Excel","الأحد":"Sunday","الاثنين":"Monday","الثلاثاء":"Tuesday","الأربعاء":"Wednesday","الخميس":"Thursday","الجمعة":"Friday","السبت":"Saturday","ديسمبر":"December","نوفمبر":"November","يناير":"January","اشتراك نشط":"active subscriptions","مكتمل":"complete","تسجيل":"enrolled","طالب":"students","مدرس":"teachers","مستخدم":"users","كورس":"courses","سؤال":"questions","واجب":"assignments","مهمة":"tasks","دقيقة":"min","درجة":"pts",
    "مفيش اشتراك فعّال":"No active subscription",
    "اشترك في خطة عشان تفتح كل الكورسات والحصص المباشرة.":"Subscribe to a plan to unlock every course and live session.",
    "أول ما تشترك أو تشتري كورس، الإيصال يظهر هنا.":"Your first subscription or course purchase will show a receipt here.",
    "اضغط PDF لتحميل الإيصال":"Tap PDF to download a receipt",
    "كل مدفوعاتك وإيصالاتك في مكان واحد":"All your payments and receipts in one place",
    "الفواتير والاشتراك":"Billing and subscription",
    "ترقية أو تجديد":"Upgrade or renew",
    "مفيش فواتير لسه":"No receipts yet",
    "شوف الخطط":"See plans",
    "فعّل من جديد":"Reactivate",
    "مدفوع السنة دي":"Paid this year",
    "إيصال متاح":"receipts available",
    "آخر عملية":"Last payment",
    "الإيصالات":"Receipts",
    "فعّال":"Active",
    "منتهي":"Expired"
  };
  var R = {}; Object.keys(E).forEach(function (k) { R[E[k]] = k; });
  var WORD = /[A-Za-z0-9\u0600-\u06FF]/;
  function tr(t, map) {
    if (map === E && window.gzDyn) {
      var merged = {};
      Object.keys(window.gzDyn).forEach(function (k) { merged[k] = window.gzDyn[k]; });
      Object.keys(E).forEach(function (k) { merged[k] = E[k]; });
      map = merged;
    }
    if (map[t]) return map[t];
    var out = t;
    Object.keys(map).filter(function (k) { return k.length > 3; })
      .sort(function (a, b) { return b.length - a.length; })
      .forEach(function (k) {
        var i = out.indexOf(k);
        while (i !== -1) {
          var before = i > 0 ? out[i - 1] : '';
          var after = out[i + k.length] || '';
          if (!WORD.test(before) && !WORD.test(after)) {
            out = out.slice(0, i) + map[k] + out.slice(i + k.length);
            i = out.indexOf(k, i + map[k].length);
          } else {
            i = out.indexOf(k, i + 1);
          }
        }
      });
    return out;
  }
  function run() {
    var en = (localStorage.getItem('gz-lang') || 'ar') === 'en';
    var map = en ? E : R;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, todo = [];
    while ((n = w.nextNode())) {
      var t = n.nodeValue; if (!t || !t.trim()) continue;
      var r = tr(t, map);
      if (en) r = r.replace(/^أهلًا\s*/, 'Hi ').replace(/^أهلا\s*/, 'Hi ');
      if (r !== t) todo.push([n, r]);
    }
    todo.forEach(function (p) { p[0].nodeValue = p[1]; });
  }
  window.gzExtraLang = run;
  function boot() {
    var mo = new MutationObserver(function () {
      if (window.__gzBusy2) return;
      clearTimeout(window.__gzT2);
      window.__gzT2 = setTimeout(function () {
        window.__gzBusy2 = true; try { run(); } catch (e) {}
        setTimeout(function () { window.__gzBusy2 = false; }, 100);
      }, 80);
    });
    if (document.body) mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(run, 300);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
