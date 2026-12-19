/* ============================================================
   PROJECT DATA — the only file to edit when a site goes live.
   url:      "" until the site is deployed; then paste the live URL.
   shot:     path to the card image.
   problem / built / outcome: the three lines of the case card.
   ============================================================ */

window.PROJECTS = [
  {
    name: "GigZ",
    nameAr: "GigZ",
    domain: "Learning platform",
    domainAr: "منصة تعليمية",
    problem: "Private tutors and small learning centres run enrolment, sessions and payments across WhatsApp, paper and a spreadsheet.",
    problemAr: "الدروس الخصوصية والمراكز الصغيرة بتدير التسجيل والحصص والمدفوعات بين واتساب وورق وإكسل.",
    built: "A Laravel platform with four roles (student, teacher, parent, admin), course and session management, an assistant that answers from the platform's own data, courses, sessions, grades and prices, never from the curriculum, and a MySQL schema behind all of it.",
    builtAr: "منصة بـ Laravel فيها أربع أدوار (طالب، معلّم، ولي أمر، إدارة)، وإدارة للكورسات والحصص، ومساعد ذكاء اصطناعي يجاوب من بيانات المنصة نفسها: الكورسات والحصص والدرجات والأسعار، ومش بيقرأ المنهج، وقاعدة MySQL ورا كل ده.",
    outcome: "Every role signs into the same system: a parent sees attendance and payment status without calling the centre, and the teacher runs the day from one dashboard.",
    outcomeAr: "كل دور بيدخل نفس النظام: ولي الأمر يشوف الحضور وحالة الدفع من غير ما يتصل بالمركز، والمعلّم يدير يومه من لوحة واحدة.",
    stack: ["Laravel", "MySQL", "JavaScript"],
    shot: "assets/img/projects/card-gigz.webp",
    shotFull: "assets/img/projects/gigz-full.jpg",
    url: "https://shahdssaber123-bit.github.io/shahd-portfolio/gigz/"
  },
  {
    name: "Small Pro ERP",
    nameAr: "Small Pro ERP",
    domain: "Business management",
    domainAr: "إدارة أعمال",
    problem: "An office-equipment distributor in Cairo runs quotations, invoices, stock and collections across notebooks, spreadsheets and a WhatsApp thread.",
    problemAr: "موزّع معدات مكتبية في القاهرة بيدير عروض الأسعار والفواتير والمخزون والتحصيل بين دفاتر وإكسل ومحادثة واتساب.",
    built: "An ERP built as a real product: quotations that become tax invoices, stock that moves with every sale and receipt, receivables ageing, a VAT summary, purchase orders, team and plan switching, a working Arabic and English switch, and an AI studio that answers from the app's own data.",
    builtAr: "نظام ERP اتبنى كمنتج حقيقي: عروض أسعار بتتحوّل لفواتير ضريبية، ومخزون بيتحرك مع كل بيعة وكل تحصيل، وأعمار مديونية، وملخّص ضريبة القيمة المضافة، وأوامر شراء، وإدارة للفريق والخطة، وتبديل شغّال بين العربي والإنجليزي، واستوديو ذكاء اصطناعي بيجاوب من بيانات التطبيق نفسه.",
    outcome: "Sign in and the distributor's whole day is there, from a quotation to a collected invoice.",
    outcomeAr: "تدخل تلاقي يوم الموزّع كامل، من عرض السعر للفاتورة المحصّلة.",
    stack: ["Laravel", "MySQL", "JavaScript"],
    shot: "assets/img/projects/card-smallpro.webp",
    shotFull: "assets/img/projects/smallpro-full.jpg",
    url: "https://shahdssaber123-bit.github.io/shahd-portfolio/smallpro/"
  },
  {
    name: "TripFit",
    nameAr: "TripFit",
    domain: "Travel booking",
    domainAr: "حجز رحلات",
    problem: "Booking a trip means a dozen agency tabs, and no way to compare what a package actually includes.",
    problemAr: "حجز الرحلة يعني تابات كتير لأكتر من وكالة، ومن غير طريقة تقارن بيها الباكدج بتشمل إيه فعلًا.",
    built: "A travel booking platform: search and filter trips by budget, duration and travellers, compare packages side by side, book, and an agency side that manages the listings.",
    builtAr: "منصة حجز رحلات: بحث وفلترة حسب الميزانية والمدة وعدد المسافرين، ومقارنة باكدجات جنب بعض، وحجز، وجانب للوكالة بيدير الرحلات المعروضة.",
    outcome: "One search, a side-by-side comparison and a booking, instead of a dozen tabs.",
    outcomeAr: "بحث واحد ومقارنة جنب بعض وحجز، بدل عشر تابات.",
    stack: ["React", "JavaScript"],
    shot: "assets/img/projects/card-tripfit.webp",
    url: "https://shahdssaber123-bit.github.io/shahd-portfolio/tripfit/"
  },
  {
    name: "Waste to Value",
    nameAr: "Waste to Value",
    domain: "Graduation project",
    domainAr: "مشروع التخرج",
    problem: "Recyclable waste has value, but there is no route from the household that produces it to the workshop that can use it.",
    problemAr: "المخلفات القابلة لإعادة التدوير ليها قيمة، بس مفيش طريق من البيت اللي بينتجها للورشة اللي تستفيد بها.",
    built: "A platform for listing, collecting and reusing waste, with accounts for households, collectors and workshops.",
    builtAr: "منصة لعرض المخلفات وجمعها وإعادة استخدامها، بحسابات للأسر والجمّاعين والورش.",
    outcome: "A household lists what it has, a collector claims the pickup, and the material reaches a workshop.",
    outcomeAr: "الأسرة تعرض اللي عندها، والجمّاع يستلم الطلب، والمادة توصل ورشة.",
    stack: ["PHP", "MySQL", "HTML & CSS"],
    shot: "assets/img/projects/card-waste.webp",
    url: "https://shahdssaber123-bit.github.io/shahd-portfolio/wastetovalue/"
  },
  {
    name: "Tafseelk",
    nameAr: "تفصيلك",
    domain: "Online store",
    domainAr: "متجر إلكتروني",
    problem: "Buying clothes online in Egypt means jumping between Instagram pages, WhatsApp and a workshop's phone number, and still not knowing what will arrive or whether it comes in your size.",
    problemAr: "شراء الهدوم أونلاين في مصر معناه تنقّل بين صفحات إنستجرام وواتساب وتليفون الورشة، وفي الآخر ما تعرفش هيوصلك إيه ولا إذا كان فيه مقاسك.",
    built: "A full store, not a catalogue page: more than 250 styles across men, women, kids, bags and accessories, Arabic and English, real fabric notes and sizes on every piece, a wishlist, a cart and a checkout with cash on delivery, order tracking, and an admin dashboard that runs the catalogue, the orders and the offers.",
    builtAr: "متجر كامل مش صفحة كتالوج: أكتر من 250 موديل رجالي ونسائي وأطفال وشنط وإكسسوارات، بالعربي والإنجليزي، وخامات ومقاسات حقيقية على كل قطعة، ومفضلة وسلة ودفع عند الاستلام، وتتبع للطلب، ولوحة تحكم بتدير الكتالوج والطلبات والعروض.",
    outcome: "One catalogue and one checkout for the whole shop, delivery to all 27 governorates, and the shop runs its day from a dashboard instead of a WhatsApp thread.",
    outcomeAr: "كتالوج واحد وتشيك أوت واحد للمحل كله، وشحن لكل الـ27 محافظة، والمحل بيدير يومه من لوحة تحكم بدل محادثة واتساب.",
    stack: ["PHP", "MySQL", "HTML & CSS", "JavaScript"],
    shot: "assets/img/projects/card-tafseelk.webp",
    url: "https://shahdssaber123-bit.github.io/tafseelk/"
  },
  {
    name: "Nile Dental",
    nameAr: "عيادة النيل",
    domain: "Dental clinic",
    domainAr: "عيادة أسنان",
    problem: "A clinic in Mohandessin takes every booking over the phone and WhatsApp, so the receptionist answers the same questions about treatments, prices and opening hours all day, and writes the same answers out again for every patient.",
    problemAr: "عيادة في المهندسين بتستقبل كل الحجوزات بالتليفون والواتساب، فموظفة الاستقبال بترد على نفس الأسئلة عن الخدمات والأسعار والمواعيد طول اليوم، وبتكتب نفس الردود لكل مريض من الأول.",
    built: "A bilingual clinic site, Arabic first and right to left, with a full English mode: the treatments and what each one covers, the doctors, the clinic gallery, patient reviews with a rating block, an FAQ, the opening hours and the address, and calling or WhatsApp in one tap, all driven from a single data file with 91 translated strings.",
    builtAr: "موقع عيادة بالعربي أولاً وباتجاه RTL، مع وضع إنجليزي كامل: الخدمات وكل واحدة بتشمل إيه، والأطباء، وجاليري العيادة، وتقييمات المرضى، وأسئلة شائعة، والمواعيد والعنوان، واتصال أو واتساب بضغطة، كله متغذي من ملف بيانات واحد بـ91 نص مترجم.",
    outcome: "The page answers what the clinic was answering one call at a time, in the patient's own language, and every call or message starts from a page that already showed the treatment, the doctors and the hours.",
    outcomeAr: "الصفحة بترد على اللي العيادة كانت بترد عليه مكالمة ورا مكالمة، بلغة المريض، وكل مكالمة أو رسالة بتبدأ من صفحة عرضت الخدمة والأطباء والمواعيد.",
    stack: ["HTML & CSS", "JavaScript", "RTL", "Bilingual"],
    shot: "assets/img/projects/card-nile.webp",
    url: "https://shahdssaber123-bit.github.io/nile-dental/"
  },

];
