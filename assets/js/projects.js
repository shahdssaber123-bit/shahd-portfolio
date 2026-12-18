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
    shot: "assets/img/projects/gigz.jpg",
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
    shot: "assets/img/projects/live-smallpro-768.webp",
    shotFull: "assets/img/projects/smallpro-full.jpg",
    responsive: "assets/img/projects/live-smallpro",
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
    shot: "assets/img/projects/live-tripfit-768.webp",
    responsive: "assets/img/projects/live-tripfit",
    url: "https://shahdssaber123-bit.github.io/shahd-portfolio/tripfit/"
  },
  {
    name: "Tafseelk",
    nameAr: "تفصيلك",
    domain: "Clothing store",
    domainAr: "متجر ملابس",
    problem: "Small clothing brands sell through DMs and lose orders in the thread.",
    problemAr: "براندات الملابس الصغيرة بتبيع في الرسايل والطلبات بتضيع في المحادثة.",
    built: "A Laravel storefront with a catalogue, sizes and variants, a cart, and checkout with recorded orders.",
    builtAr: "متجر بـ Laravel: كتالوج ومقاسات وألوان، وسلة، ودفع مع تسجيل للطلبات.",
    outcome: "A customer browses, picks a size and orders without a conversation, and the owner sees every order in one place.",
    outcomeAr: "العميل يتفرّج ويختار مقاسه ويطلب من غير محادثة، وصاحب المتجر يشوف كل الطلبات في مكان واحد.",
    stack: ["Laravel", "MySQL", "JavaScript"],
    shot: "assets/img/projects/tafseelk.jpg",
    url: ""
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
    shot: "assets/img/projects/live-waste-768.webp",
    responsive: "assets/img/projects/live-waste",
    url: "https://shahdssaber123-bit.github.io/shahd-portfolio/wastetovalue/"
  },
  {
    name: "Dental Clinic",
    nameAr: "عيادة أسنان",
    domain: "Clinic system",
    domainAr: "نظام عيادة",
    problem: "A clinic day lives in an appointment book: double bookings, no history at the chair, and no record of what was done.",
    problemAr: "يوم العيادة كله في دفتر مواعيد: حجوزات متكررة، ومفيش تاريخ للمريض على الكرسي، ومفيش سجل للي اتعمل.",
    built: "A PHP and MySQL system for appointments, patient records and treatment history, with a reception view and a chair-side view.",
    builtAr: "نظام PHP و MySQL للمواعيد وسجلات المرضى وتاريخ العلاج، بشاشة للاستقبال وشاشة جنب الكرسي.",
    outcome: "Reception books against real availability, and the dentist opens the patient's history in the chair.",
    outcomeAr: "الاستقبال يحجز على المتاح فعلًا، والدكتور يفتح تاريخ المريض وهو على الكرسي.",
    stack: ["PHP", "MySQL", "JavaScript"],
    shot: "assets/img/projects/dental.jpg",
    url: ""
  },
  {
    name: "Restaurant System",
    nameAr: "نظام مطعم",
    domain: "Restaurant system",
    domainAr: "نظام مطعم",
    problem: "Orders pass from the table to the kitchen on paper and get lost in the noise.",
    problemAr: "الطلبات بتمشي من الطاولة للمطبخ على ورق وبتضيع في الزحمة.",
    built: "A PHP and MySQL system covering the menu, orders and tables, with a front-of-house view and a kitchen view.",
    builtAr: "نظام PHP و MySQL للمنيو والطلبات والطاولات، بشاشة للصالة وشاشة للمطبخ.",
    outcome: "An order taken at the table reaches the kitchen once, with the table attached.",
    outcomeAr: "الطلب اللي بيتاخد على الطاولة يوصل المطبخ مرة واحدة، ومربوط برقم الطاولة.",
    stack: ["PHP", "MySQL", "JavaScript"],
    shot: "assets/img/projects/restaurant.jpg",
    url: ""
  },
];
