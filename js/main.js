/* =========================================================
   Devio — main script
   ========================================================= */

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const staggerStep = 70;
// the Laravel app behind the work slider and the booking calendar; the one place its address lives
const apiBase = document.querySelector('meta[name="api-base"]').content;
const api = (path, init = {}) => fetch(apiBase + path, { ...init, headers: { Accept: "application/json", ...init.headers }, signal: AbortSignal.timeout(15000) });

/* ---------------------------------------------------------
   1. LANGUAGE
   English lives in index.html. Arabic lives here, under the same
   data-i18n keys. To change a line, edit both places.
   --------------------------------------------------------- */
const ar = {
  skip: "تخطَّ إلى المحتوى",
  brandLabel: "ديفيو سوليوشنز",
  navLabel: "القائمة الرئيسية",
  navServices: "خدماتنا",
  navProcess: "كيف نعمل",
  navWork: "أعمالنا",
  navWhy: "لماذا ديفيو سوليوشنز",
  cta: "احجز استشارة مجانية",

  heroTitle: "برمجيات <em>يعتمد عليها</em> عملك.",
  heroLead: "مواقع وتطبيقات جوال وأنظمة أعمال، يصمّمها ويبنيها فريق واحد، من الفكرة الأولى إلى يوم الإطلاق.",
  heroWork: "شاهد أعمالنا",
  strip1T: "الويب",
  strip1P: "مواقع وتطبيقات ويب",
  strip2T: "الجوال",
  strip2P: "آيفون وأندرويد",
  strip3T: "التصميم",
  strip3P: "هوية ومنتجات",
  heroArtLabel: "كيف يتكوّن مشروعك: تخطيط ثم تصميم ثم بناء ثم إطلاق",
  hsPlan: "التخطيط",
  hsDesign: "التصميم",
  hsBuild: "البناء",
  hsLaunch: "الإطلاق",
  statement: "نخطّط ونصمّم ونبني ونطلق. فريق واحد، معك في كل خطوة.",
  g1T: "سعر ثابت وخطة واضحة",
  g1P: "نتّفق عليهما كتابةً قبل أن يبدأ أي عمل.",
  g2T: "توافق على كل شاشة",
  g2P: "ترى التصميم وتعتمده قبل أن نبدأ البناء.",
  g3T: "بالعربية والإنجليزية، للجوال والكمبيوتر",
  g3P: "مبني على الطريقة التي يستخدمه بها عملاؤك فعلاً.",
  g4T: "كل شيء ملكك",
  g4P: "الكود وملفات التصميم والحسابات باسمك أنت.",
  g5T: "نبقى معك بعد الإطلاق",
  g5P: "إصلاحات وتحديثات متى احتجت إليها.",

  svcTitle: "ماذا نبني لك",
  svcLead: "اختر ما تحتاجه. كل مشروع يصمّمه ويبنيه ويختبره ويطلقه الفريق نفسه.",
  tabSite: "مواقع تجلب لك العملاء",
  tabApp: "طلبات وحجوزات وبوابات إلكترونية",
  tabMobile: "تطبيقات جوال لآيفون وأندرويد",
  tabSoftware: "أنظمة لإدارة أعمالك",
  tabDesign: "تصميم سهل الاستخدام",
  tabBrand: "شعار وهوية بصرية",
  tabAi: "ذكاء اصطناعي في عملك",
  siteH: "موقع يحوّل الزوّار إلى طلبات.",
  siteP: "واضح وسريع ويبعث على الثقة. يفهم الزائر ما تقدّمه خلال ثوانٍ ويعرف كيف يتواصل معك.",
  site1: "صفحات تحدّثها بنفسك دون الحاجة إلى مبرمج",
  site2: "نماذج تواصل وحجز تصل مباشرة إلى بريدك",
  site3: "مهيّأ للظهور في بحث جوجل من اليوم الأول",
  appH: "دع عملاءك يطلبون ويحجزون ويدفعون دون أن يتصلوا بك.",
  appP: "عملك مفتوح بعد ساعات الدوام. العميل يخدم نفسه، وأنت ترى كل الطلبات في مكان واحد.",
  app1: "طلب وحجز ودفع إلكتروني",
  app2: "حسابات للعملاء فيها سجلّهم وحالة طلباتهم",
  app3: "لوحة إدارة بسيطة لفريقك",
  mobileH: "عملك في جيب عميلك.",
  mobileP: "تطبيق يفتحه عملاؤك ليطلبوا ويحجزوا ويدفعوا ويتابعوا، مع إشعارات تعيدهم إليك.",
  mobile1: "تطبيق واحد لآيفون وأندرويد",
  mobile2: "إشعارات تعيد عملاءك إليك",
  mobile3: "ننشره لك على متجر آبل ومتجر جوجل",
  softH: "استبدل جداول الإكسل والأوراق بنظام واحد بسيط.",
  softP: "نظام مبني على طريقة عملك الحالية: المخزون والفواتير والمدفوعات والتقارير في مكان واحد.",
  soft1: "نسخ أقل بين الملفات وأخطاء أقل",
  soft2: "تقارير جاهزة وقت حاجتك",
  soft3: "دخول لكل فريقك، كلٌّ بصلاحياته",
  designH: "منتج يبدو فاخراً واستخدامه سهل.",
  designP: "نصمّم كل شاشة أولاً وندعك تجرّبها، ليفهمها عملاؤك دون شرح.",
  design1: "تصميم تفاعلي تجرّبه قبل بناء أي شيء",
  design2: "مهيّأ للجوال والتابلت والحاسوب",
  design3: "مظهر واحد متناسق في كل الصفحات",
  brandH: "علامة يعرفها الناس من نظرة.",
  brandP: "شعار وألوان وخطوط وقواعد استخدامها، ليبدو كل ما تنشره شبيهاً بك.",
  brand1: "شعار بكل الصيغ التي ستحتاجها",
  brand2: "ألوان وخطوط تميّزك عن غيرك",
  brand3: "دليل هوية وقوالب للتواصل الاجتماعي والمطبوعات",
  aiH: "دع الذكاء الاصطناعي يتولّى العمل المتكرّر.",
  aiP: "مساعدون يردّون على عملائك ويقرؤون مستنداتك ويكتبون تقاريرك، داخل موقعك أو الأنظمة التي تستخدمها أصلاً.",
  ai1: "مساعد يردّ على موقعك وواتساب، بالعربية والإنجليزية",
  ai2: "فواتير وإيصالات ونماذج تُقرأ وتُحفظ لك",
  ai3: "ملخصات يومية، وإجابات عن بياناتك أنت",

  procKicker: "طريقة العمل",
  procTitle: "أربع خطوات من الفكرة إلى الإطلاق",
  procLead: "تعرف دائماً أين وصل مشروعك وما التالي.",
  step1H: "أخبرنا بفكرتك",
  step1P: "مكالمة قصيرة عن أهدافك وعملائك. لا تحتاج إلى أي معرفة تقنية.",
  step1G: "تحصل على خطة واضحة للنسخة الأولى",
  step2H: "جرّب منتجك قبل أن يُبنى",
  step2P: "نحوّل الخطة إلى نموذج أولي تفاعلي يحاكي منتجك كما سيبدو فعلاً، تتصفحه وتعدّل عليه قبل أن تبدأ البرمجة.",
  step2G: "تحصل على نموذج أولي تعتمده قبل البرمجة",
  step3H: "تابع بناءها",
  step3P: "عرض قصير كل أسبوع، لتوجّه العمل مبكراً ودون مفاجآت.",
  step3G: "تحصل على تقدّم فعلي كل أسبوع",
  step4H: "أطلق وتوسّع",
  step4P: "ننشره ونراقب كيف يستخدمه الناس ونواصل تطويره معك.",
  step4G: "تحصل على منتج يعمل ودعم مستمر",

  workKicker: "أعمالنا",
  workTitle: "منتجات صمّمناها وبنيناها وأطلقناها",
  caseName: "تحصيلي",
  latest: "الأحدث",
  caseGo: "زُر تحصيلي",
  altDashboard: "لوحة المالك في تحصيلي: نسبة التحصيل والمستحقات ومخطط المفوتر مقابل المحصَّل",
  caseMeta: "برمجيات تحصيل · الإمارات",
  caseText: "منتج باشتراك يساعد الشركات على تحصيل مستحقاتها في موعدها. يستورد الفواتير مباشرة من إكسل، ويذكّر كل عميل بالبريد وواتساب قبل موعد الاستحقاق وبعده، ويعرض للمالك المستحق والمتأخر والمحصَّل في شاشة واحدة.",
  case1: "التذكيرات تُرسل تلقائياً كل صباح",
  case2: "تسجيل الدفعة يُغلق الفاتورة",
  case3: "للمالك والمدير والموظف واجهة خاصة بكلٍّ منهم",
  caseFilm: "شاهد الفيلم (دقيقة)",
  moreVisit: "زُر الموقع",
  more1H: "متجر سيفا",
  more1M: "متجر أزياء إلكتروني · مصر",
  more1P: "متجر إلكتروني متكامل لعلامة أزياء في القاهرة تبيع العبايات والملابس النسائية والإكسسوارات. يتصفح العملاء أحدث المجموعات، ويختارون اللون والمقاس، ويدفعون بالطريقة التي تناسبهم، ويتابعون طلبهم حتى باب المنزل.",
  more1G1: "الدفع عند الاستلام وفودافون كاش وإنستاباي",
  more1G2: "المخزون والمقاسات المنتهية تتحدّث مع كل طلب",
  more1G3: "توصيل لكل المحافظات مع تتبّع الطلب لحظة بلحظة",
  more1Go: "زُر متجر سيفا",
  more2H: "كلادفلو",
  more2M: "نظام مبيعات وإدارة عملاء · دبي",
  more2P: "مساحة عمل لفريق تطوير أعمال في دبي. ينتقل كل عميل محتمل عبر مسار مبيعات مرئي، وتتحوّل الاجتماعات إلى محاضر بقراراتها ومهامها، وتظهر المتابعات على تقويم مشترك فلا يضيع شيء.",
  more2G1: "مسار مبيعات بالسحب والإفلات من أول تواصل حتى العميل الفعلي، مع توقّع قيمة الصفقات",
  more2G2: "محاضر اجتماعات بقراراتها ومهامها تُصاغ من نص المكالمة",
  more2G3: "المهام وتتبّع الوقت والفواتير ودردشة الفريق في مكان واحد",
  more2Go: "زُر كلادفلو",
  altSeva: "الصفحة الرئيسية لمتجر سيفا للأزياء",
  altCladflo: "الصفحة الرئيسية لكلادفلو مع لوحة العملاء",

  whyTitle: "الفريق الذي تتعاقد معه هو من يبني مشروعك.",
  whyLead: "ديفيو سوليوشنز استوديو متخصص، لا وكالة متعددة الطبقات. يخطط منتجك ويصمّمه ويبنيه فريق خبير، ويبقى مسؤولاً عنه بعد الإطلاق بوقت طويل.",
  why1H: "سريع وآمن وجاهز للنمو",
  why1P: "نبني كل منتج على أسس متينة: سريع في التحميل، ومحميّ بالكامل، وجاهز ليتوسّع مع نمو عملك دون أن تبدأ من جديد.",
  why2H: "تواصل مباشر مع أصحاب الخبرة",
  why2P: "تعمل مع المصمّم والمطوّر اللذين يبنيان منتجك. قرارات أسرع، وإجابات أوضح، ولا شيء يضيع بين الوسطاء.",
  why3H: "نطاق واضح ومراحل متفق عليها",
  why3P: "تعرف ما سيُسلَّم ومتى قبل أن نبدأ، وترى تقدماً فعلياً كل أسبوع. لا مفاجآت في التكلفة أو المواعيد.",
  why4H: "رعاية مستمرة بعد الإطلاق",
  why4P: "نراقب منتجك ونصونه ونطوّره مع نمو عملك، ليبقى أداؤه قوياً بعد يوم الإطلاق بوقت طويل.",

  contactKicker: "تواصل معنا",
  contactTitle: "لنتحدث عن مشروعك.",
  contactLead: "احجز استشارة مجانية أو أخبرنا بما تريد بناءه. نردّ خلال 24 ساعة لنحدد موعداً أو نشاركك خطة أولية، مجاناً.",
  presHqT: "المقرّ الرئيسي",
  presHq: "دبي، الإمارات العربية المتحدة",
  contactWa: "واتساب",
  fName: "اسمك",
  fEmail: "البريد الإلكتروني أو رقم الجوال",
  fNeed: "ماذا تحتاج؟",
  c0: "استشارة مجانية",
  c1: "موقع",
  c2: "تطبيق جوال",
  c3: "نظام أعمال",
  c4: "تصميم أو هوية",
  c5: "لست متأكداً بعد",
  fMsg: "كيف يمكننا مساعدتك؟",

  footStudio: "الاستوديو",
  fs1: "مواقع",
  fs2: "الطلب والحجز",
  fs3: "تطبيقات جوال",
  fs4: "أنظمة أعمال",
  fs5: "تصميم المنتجات",
  fs6: "هوية بصرية",
  footPlace: "دبي، الإمارات العربية المتحدة",
  footRights: "ديفيو سوليوشنز. جميع الحقوق محفوظة.",
  footTime: "توقيت الإمارات",
  footLegal: "مواقع وتطبيقات وأنظمة للشركات الطموحة.",
  footTop: "العودة للأعلى",
  filmLabel: "فيلم إطلاق تحصيلي",
  close: "إغلاق",

  wkLabel: "أعمالنا",
  wkPrev: "المشروع السابق",
  wkNextP: "المشروع التالي",
  wkUp: "التالي",
  wkScrub: "المشروع",

  ctFormH: "أخبرنا عن مشروعك",
  ctMsgOpt: "(اختياري)",
  ctNext: "تابع لاختيار الموعد",
  ctEmail: "البريد الإلكتروني",
  ctChat: "محادثة",
  ctCall: "اتصال",
  ctCopy: "نسخ",

  bkKicker: "استشارة مجانية · 30 دقيقة",
  bkTitle: "اختر اليوم والوقت",
  bkClose: "إغلاق",
  bkPrev: "الشهر السابق",
  bkNext: "الشهر التالي",
  bkStep0: "بياناتك",
  bkStep1: "اليوم والوقت",
  bkStep2: "تأكيد",
  bkOpen: "متاح",
  bkFew: "مواعيد قليلة متبقية",
  bkFull: "محجوز بالكامل",
  bkTz: "المواعيد بتوقيت دبي.",
  bkTz2: "بتوقيت دبي · 30 دقيقة",
  bkWhen: "الموعد",
  bkWho: "بياناتك",
  bkNeed: "ما تحتاجه",
  bkMsg: "رسالتك",
  bkChange: "تغيير",
  bkEdit: "تعديل",
  bkConfirm: "تأكيد الحجز",
  bkDoneH: "تم حجز موعدك",
  bkDoneBtn: "تم",
  bkMineH: "لديك استشارة محجوزة بالفعل",
  bkMineP: "يمكنك حجز استشارة أخرى بعد انتهاء هذه. لتغيير الموعد، راسلنا:",
  bkDownH: "تعذّر الوصول إلى تقويم الحجز",
  bkDownP: "راسلنا وسنجد معك وقتًا مناسبًا:",
};

/* lines that only exist in script: captions, form messages, button labels */
const ui = {
  en: {
    title: document.title,
    description: document.querySelector('meta[name="description"]').content,
    langLabel: "AR",
    langAria: "View this page in Arabic",
    themeLabel: "Light theme",
    capPlan: "First we map what your business needs.",
    capDesign: "Then every screen is designed for you to try.",
    capBuild: "We build it and show you progress every week.",
    capLaunch: "It goes live, and we stay to keep improving it.",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    wkMore: "View more",
    wkLess: "View less",
    wkPause: "Pause the slideshow",
    wkPlay: "Play the slideshow",
    visit: "Visit the site",
    film: "Watch the film (1 min)",
    errName: "Please enter your name.",
    errContact: "Enter a valid email or mobile number.",
    errNeed: "Choose what you need.",
    loading: "Loading times…",
    taken: "This time was just taken. Please pick another.",
    tooMany: "Too many tries, please wait a bit and try again.",
    busy: "Booking…",
    booked: "Booked",
    your: "Your time",
    closed: "Closed",
    full: "Fully booked",
    free: (n) => `${n} times free`,
    mine: "Your consultation:",
    held: "Time you picked:",
    copy: "Copy",
    copied: "Copied",
    done: (contact, when) => `We will send the meeting link to ${contact} before ${when}.`,
    at: (when) => `${when}, Dubai time`,
  },
  ar: {
    title: "ديفيو سوليوشنز · مواقع وتطبيقات وبرمجيات يعتمد عليها عملك",
    description: "ديفيو سوليوشنز تصمّم وتبني وتطلق المواقع وتطبيقات الجوال وأنظمة الأعمال من دبي للشركات في دول الخليج ومصر وسوريا.",
    langLabel: "EN",
    langAria: "عرض الصفحة بالإنجليزية",
    themeLabel: "المظهر الفاتح",
    capPlan: "نبدأ برسم ما يحتاجه عملك.",
    capDesign: "ثم نصمّم كل شاشة لتجرّبها.",
    capBuild: "نبنيه ونريك التقدّم كل أسبوع.",
    capLaunch: "ينطلق، ونبقى معك لنطوّره.",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    wkMore: "عرض المزيد",
    wkLess: "عرض أقل",
    wkPause: "إيقاف العرض التلقائي",
    wkPlay: "تشغيل العرض التلقائي",
    visit: "زُر الموقع",
    film: "شاهد الفيلم (دقيقة)",
    errName: "يرجى كتابة اسمك.",
    errContact: "اكتب بريدًا إلكترونيًا أو رقم جوال صحيحًا.",
    errNeed: "اختر ما تحتاجه.",
    loading: "جارٍ تحميل المواعيد…",
    taken: "تم حجز هذا الموعد للتو. يرجى اختيار موعد آخر.",
    tooMany: "محاولات كثيرة، يرجى الانتظار قليلًا ثم المحاولة مرة أخرى.",
    busy: "جارٍ الحجز…",
    booked: "محجوز",
    your: "بتوقيتك",
    closed: "مغلق",
    full: "محجوز بالكامل",
    free: (n) => `${n} مواعيد متاحة`,
    mine: "استشارتك:",
    held: "الموعد الذي اخترته:",
    copy: "نسخ",
    copied: "تم النسخ",
    done: (contact, when) => `سنرسل رابط الاجتماع إلى ${contact} قبل ${when}.`,
    at: (when) => `${when} بتوقيت دبي`,
  },
};

let lang = root.lang === "ar" ? "ar" : "en";
const t = (key) => ui[lang][key];
const isRtl = () => lang === "ar";

// keep the English that shipped in the HTML, so switching back needs no second dictionary
const textNodes = [...document.querySelectorAll("[data-i18n]")].map((el) => ({ el, key: el.dataset.i18n, en: el.innerHTML.trim() }));
const labelNodes = [...document.querySelectorAll("[data-i18n-label]")].map((el) => ({ el, key: el.dataset.i18nLabel, en: el.getAttribute("aria-label") }));
const altNodes = [...document.querySelectorAll("[data-i18n-alt]")].map((el) => ({ el, key: el.dataset.i18nAlt, en: el.alt }));
const pick = (node) => (lang === "ar" && ar[node.key]) || node.en;
// product screenshots: "name-en.webp" in the HTML, the Arabic one is "name.webp"
const shotNodes = [...document.querySelectorAll('img[src$="-en.webp"]')].map((el) => ({ el, en: el.getAttribute("src") }));

const langToggles = [...document.querySelectorAll("[data-lang-toggle]")];
const langLabels = [...document.querySelectorAll("[data-lang-label]")];
const langListeners = []; // parts of the page that hold script-made text re-render through these

function applyLang() {
  root.lang = lang;
  root.dir = isRtl() ? "rtl" : "ltr";
  textNodes.forEach((n) => { n.el.innerHTML = pick(n); });
  shotNodes.forEach((n) => { n.el.src = lang === "ar" ? n.en.replace("-en.webp", ".webp") : n.en; });
  labelNodes.forEach((n) => n.el.setAttribute("aria-label", pick(n)));
  altNodes.forEach((n) => { n.el.alt = pick(n); });
  document.title = t("title");
  document.querySelector('meta[name="description"]').content = t("description");
  // each page names the other language in its own words, so nothing on it is in a second language
  langLabels.forEach((el) => { el.textContent = t("langLabel"); });
  langToggles.forEach((btn) => { if (btn.querySelector("[data-lang-label]")) btn.setAttribute("aria-label", t("langAria")); });
  langListeners.forEach((fn) => fn());
}

let langTimer;
function setLang(next) {
  if (next === lang) return;
  lang = next;
  try { localStorage.setItem("devio-lang", lang); } catch (_) {}
  applyLang();
  relayout();
  root.classList.add("lang-switching");
  clearTimeout(langTimer);
  langTimer = setTimeout(() => root.classList.remove("lang-switching"), 500);
}
const toggleLang = () => setLang(isRtl() ? "en" : "ar");
langToggles.forEach((btn) => btn.addEventListener("click", toggleLang));

/* ---------- Theme: dark by default, light on request, remembered ---------- */
const themeToggle = document.getElementById("themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const themeListeners = []; // script-drawn parts (the background canvas) recolour through these
let theme = root.dataset.theme === "light" ? "light" : "dark";

function applyTheme() {
  root.dataset.theme = theme;
  themeMeta.content = theme === "light" ? "#f5f7fc" : "#070b18";
  themeToggle.setAttribute("aria-checked", String(theme === "light"));
  themeToggle.setAttribute("aria-label", t("themeLabel"));
  themeListeners.forEach((fn) => fn());
}
themeToggle.addEventListener("click", () => {
  theme = theme === "light" ? "dark" : "light";
  try { localStorage.setItem("devio-theme", theme); } catch (_) {}
  applyTheme();
});
langListeners.push(applyTheme);

/* ---------- Reveal: content settles in once, siblings in a short stagger ---------- */
const revealObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
            const index = Math.max(0, siblings.indexOf(el));
            el.style.setProperty("--d", `${Math.min(index, 6) * staggerStep}ms`);
            el.classList.add("in");
            revealObserver.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      )
    : null;

function observeReveal(scope = document) {
  scope.querySelectorAll(".reveal:not(.in)").forEach((el) => {
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("in");
  });
}

/* ---------- Split text: wrap each word so it can move or light up on its own ----------
   Runs again after every language change, because the text is replaced. */
function splitWords(el) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 1) { walk(child); return; }
      if (child.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(" "); return; }
        const word = document.createElement("span");
        const inner = document.createElement("span");
        word.className = "w";
        inner.textContent = part;
        inner.style.setProperty("--i", i++);
        word.append(inner);
        frag.append(word);
      });
      child.replaceWith(frag);
    });
  };
  walk(el);
}
const splitNodes = [...document.querySelectorAll("[data-split]")];
const statement = document.getElementById("statement");
let statementWords = [];
const promises = [...document.querySelectorAll(".statement [data-g]")];
const promiseList = promises[0].parentElement;
const promiseFill = document.querySelector(".g5-fill");
langListeners.push(() => {
  splitNodes.forEach(splitWords);
  statementWords = [...statement.querySelectorAll(".w")];
});

/* ---------- Hero: one staggered entrance ---------- */
function playHero() {
  requestAnimationFrame(() => document.querySelector(".hero-words").classList.add("in"));
  document.querySelectorAll(".hero-in").forEach((el, i) => {
    el.style.setProperty("--d", `${250 + i * 90}ms`);
    requestAnimationFrame(() => el.classList.add("in"));
  });
}

/* ---------- Stage viewer ----------
   A frame with steps under it that plays through on its own: the hero drawing.
   stages: { key: { time, caption } }, caption being a key in ui. */
function stageViewer(el, stages, onChange) {
  const steps = [...el.querySelectorAll(".demo-step")];
  const caption = el.querySelector(".demo-caption");
  const order = steps.map((s) => s.dataset.key);

  function set(key, { announce = true } = {}) {
    el.dataset.stage = key;
    el.style.setProperty("--stage-time", stages[key].time);
    steps.forEach((s) => {
      const on = s.dataset.key === key;
      s.setAttribute("aria-selected", String(on));
      s.tabIndex = on ? 0 : -1;
    });
    caption.textContent = t(stages[key].caption);
    if (announce) {
      caption.classList.remove("swap");
      void caption.offsetWidth; // restart the caption fade
      caption.classList.add("swap");
    }
    if (onChange) onChange(key);
  }
  const step = (by) => order[(order.indexOf(el.dataset.stage) + by + order.length) % order.length];

  if (reduceMotion.matches) el.classList.add("is-manual");
  reduceMotion.addEventListener("change", (e) => el.classList.toggle("is-manual", e.matches));

  // the progress line over the current step is a CSS animation; when it finishes, move on
  el.addEventListener("animationend", (e) => {
    if (e.animationName !== "fill" || el.classList.contains("is-manual")) return;
    set(step(1));
  });
  const row = el.querySelector(".demo-steps");
  row.addEventListener("click", (e) => {
    const btn = e.target.closest(".demo-step");
    if (btn) set(btn.dataset.key);
  });
  row.addEventListener("keydown", (e) => {
    const forward = isRtl() ? "ArrowLeft" : "ArrowRight";
    const back = isRtl() ? "ArrowRight" : "ArrowLeft";
    const next = e.key === forward ? step(1) : e.key === back ? step(-1) : null;
    if (!next) return;
    e.preventDefault();
    set(next);
    steps[order.indexOf(next)].focus();
  });
  // pause while someone is looking closely or using the keyboard inside it
  const pause = (on) => el.classList.toggle("is-paused", on);
  el.addEventListener("pointerenter", () => pause(true));
  el.addEventListener("pointerleave", () => pause(el.contains(document.activeElement)));
  el.addEventListener("focusin", () => pause(true));
  el.addEventListener("focusout", (e) => { if (!el.contains(e.relatedTarget)) pause(false); });
  // and while it is scrolled out of view
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => el.classList.toggle("is-offscreen", !entry.isIntersecting)).observe(el);
  }
  langListeners.push(() => { caption.textContent = t(stages[el.dataset.stage].caption); });
  set(order[0], { announce: false });
}

/* ---------- Hero: a product comes together, stage by stage ---------- */
const heroArt = document.getElementById("heroArt");
const heroStages = ["plan", "design", "build", "launch"];
stageViewer(
  heroArt,
  {
    plan: { time: "3.6s", caption: "capPlan" },
    design: { time: "3.2s", caption: "capDesign" },
    build: { time: "3.8s", caption: "capBuild" },
    launch: { time: "4.6s", caption: "capLaunch" },
  },
  (key) => {
    // s1, s2, s3 stay on once their stage has passed, so each stage builds on the one before
    const at = heroStages.indexOf(key);
    [1, 2, 3].forEach((n) => heroArt.classList.toggle(`s${n}`, at >= n));
  }
);
// the phone and the task list lean a little towards the pointer
const hero = document.querySelector(".hero");
hero.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || reduceMotion.matches) return;
  const box = hero.getBoundingClientRect();
  heroArt.style.setProperty("--mx", (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
  heroArt.style.setProperty("--my", (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
});
hero.addEventListener("pointerleave", () => {
  heroArt.style.setProperty("--mx", 0);
  heroArt.style.setProperty("--my", 0);
});

/* ---------- Launch film ---------- */
const filmDialog = document.getElementById("filmDialog");
const filmVideo = document.getElementById("filmVideo");

// the button sits in the work slider, which is rebuilt when the API answers, so listen on the document
document.addEventListener("click", (e) => {
  if (!e.target.closest("#filmOpen")) return;
  const src = `assets/work/tahselly/promo-${lang}.mp4`;
  if (filmVideo.getAttribute("src") !== src) {
    filmVideo.poster = `assets/work/tahselly/poster-${lang}.webp`;
    filmVideo.src = src;
  }
  if (!filmDialog.showModal) { window.open(src, "_blank", "noopener"); return; }
  filmDialog.showModal();
  filmVideo.play().catch(() => {}); // if autoplay is refused the controls are right there
});
document.getElementById("filmClose").addEventListener("click", () => { filmVideo.pause(); filmDialog.close(); });
filmDialog.addEventListener("click", (e) => { if (e.target === filmDialog) filmDialog.close(); });
filmDialog.addEventListener("close", () => filmVideo.pause());

/* ---------- Services: pick one, see what you get ---------- */
const svcTabs = [...document.querySelectorAll(".svc-tab")];
const svcMarker = document.querySelector(".svc-marker");

const svcSection = document.getElementById("services");
const svcBox = document.querySelector(".svc");
// wide and tall enough: the list stays in view and scrolling picks each service in turn
const svcPinMq = window.matchMedia("(min-width: 921px) and (min-height: 700px)");
const SVC_AUTO_MS = 4000;
let svcMode = "";      // "pin" (scroll picks), "auto" (a timer picks) or "" (reduced motion: click only)
let svcFill = 1;       // how far the active tab's bar has filled, 0 to 1
let svcStopped = false; // the visitor picked one themselves: no more auto-advance
let svcJump = null;     // scroll target while a click scrolls to its service

function placeSvcMarker() {
  const tab = svcTabs.find((t) => t.getAttribute("aria-selected") === "true");
  if (!tab || !svcMarker) return;
  svcMarker.style.setProperty("--y", `${tab.offsetTop}px`);
  svcMarker.style.setProperty("--h", (tab.offsetHeight / 100) * svcFill);
  svcBox.style.setProperty("--p", svcFill);
}

function selectSvc(tab, { focus = false } = {}) {
  svcTabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute("aria-controls"));
    panel.hidden = !on;
    if (on) {
      panel.classList.remove("swap");
      void panel.offsetWidth;
      panel.classList.add("swap");
    }
  });
  placeSvcMarker();
  if (focus) tab.focus();
  // in the chip layout, bring the chosen chip fully into view without moving the page
  const row = tab.parentElement;
  if (row.scrollWidth > row.clientWidth) {
    const rowBox = row.getBoundingClientRect();
    const tabBox = tab.getBoundingClientRect();
    const by = isRtl() ? tabBox.right - rowBox.right + 16 : tabBox.left - rowBox.left - 16;
    row.scrollBy({ left: by, behavior: reduceMotion.matches ? "auto" : "smooth" });
  }
}

/* a click or key acts like before; on wide screens it also scrolls to that service's stretch of the page */
function pickSvc(tab, opts) {
  selectSvc(tab, opts);
  if (svcMode === "pin") {
    const r = svcSection.getBoundingClientRect();
    const len = r.height - innerHeight;
    svcJump = Math.round(r.top + scrollY + (len * (svcTabs.indexOf(tab) + 0.02)) / svcTabs.length);
    svcFill = 0.02;
    placeSvcMarker();
    window.scrollTo({ top: svcJump, behavior: reduceMotion.matches ? "auto" : "smooth" });
    setTimeout(() => { svcJump = null; onSvcScroll(); }, 1200);
  } else if (svcMode === "auto") {
    svcStopped = true;
    svcBox.classList.remove("is-timing");
    svcFill = 1;
    placeSvcMarker();
  }
}

function onSvcScroll() {
  if (svcMode !== "pin") return;
  if (svcJump !== null) {
    if (Math.abs(scrollY - svcJump) > 2) return;
    svcJump = null;
  }
  const r = svcSection.getBoundingClientRect();
  const at = Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 0.9999) * svcTabs.length;
  const tab = svcTabs[Math.floor(at)];
  if (tab.getAttribute("aria-selected") !== "true") selectSvc(tab);
  svcFill = at - Math.floor(at);
  placeSvcMarker();
}
window.addEventListener("scroll", onSvcScroll, { passive: true });

/* phones, tablets and short screens: while the section is in view, a timer moves to the next service */
let svcSeen = false, svcT = 0, svcLast = 0, svcRaf = 0;
const svcHold = new Set();
function svcTick(now) {
  svcRaf = 0;
  if (svcMode !== "auto" || svcStopped || !svcSeen) return;
  const dt = svcLast ? Math.min(now - svcLast, 100) : 0;
  svcLast = now;
  if (!svcHold.size && !document.hidden) {
    svcT += dt;
    if (svcT >= SVC_AUTO_MS) {
      svcT = 0;
      const i = svcTabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
      selectSvc(svcTabs[(i + 1) % svcTabs.length]);
    }
    svcFill = svcT / SVC_AUTO_MS;
    placeSvcMarker();
  }
  svcRaf = requestAnimationFrame(svcTick);
}
function runSvcAuto() {
  svcLast = 0;
  if (!svcRaf && svcMode === "auto" && !svcStopped && svcSeen) svcRaf = requestAnimationFrame(svcTick);
}
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => { svcSeen = e.isIntersecting; runSvcAuto(); }, { threshold: 0.35 }).observe(svcBox);
}
const holdOn = (why) => () => svcHold.add(why);
const holdOff = (why) => () => { svcHold.delete(why); svcLast = 0; };
svcBox.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") svcHold.add("hover"); });
svcBox.addEventListener("pointerleave", holdOff("hover"));
svcBox.addEventListener("focusin", holdOn("focus"));
svcBox.addEventListener("focusout", (e) => { if (!svcBox.contains(e.relatedTarget)) holdOff("focus")(); });
svcBox.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") svcHold.add("touch"); });
["pointerup", "pointercancel"].forEach((t) => svcBox.addEventListener(t, holdOff("touch")));

function setSvcMode() {
  svcMode = reduceMotion.matches ? "" : svcPinMq.matches ? "pin" : "auto";
  svcSection.classList.toggle("svc-pin", svcMode === "pin");
  svcSection.style.setProperty("--n", svcTabs.length);
  const timing = svcMode === "auto" && !svcStopped;
  svcBox.classList.toggle("is-timing", timing);
  svcFill = timing ? 0 : 1;
  svcT = 0;
  placeSvcMarker();
  onSvcScroll();
  runSvcAuto();
}
svcPinMq.addEventListener("change", setSvcMode);
reduceMotion.addEventListener("change", setSvcMode);

svcTabs.forEach((tab, i) => {
  tab.addEventListener("click", () => pickSvc(tab));
  tab.addEventListener("keydown", (e) => {
    const side = isRtl() ? -1 : 1;
    const keys = { ArrowDown: 1, ArrowUp: -1, ArrowRight: side, ArrowLeft: -side };
    let target = null;
    if (e.key in keys) target = svcTabs[(i + keys[e.key] + svcTabs.length) % svcTabs.length];
    if (e.key === "Home") target = svcTabs[0];
    if (e.key === "End") target = svcTabs[svcTabs.length - 1];
    if (target) {
      e.preventDefault();
      pickSvc(target, { focus: true });
    }
  });
});

/* ---------- Header: border on scroll, hides going down, returns going up ---------- */
const header = document.getElementById("siteHeader");
const navLinks = [...document.querySelectorAll(".site-nav ul a")];
const navIndicator = document.querySelector(".nav-indicator");
const scrollProgress = document.getElementById("scrollProgress");
const menuBtn = document.getElementById("menuBtn");
const siteNav = document.getElementById("siteNav");
let lastY = window.scrollY;

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 8);
  const menuOpen = menuBtn.getAttribute("aria-expanded") === "true";
  if (!menuOpen && y > lastY + 4 && y > 240) header.classList.add("is-hidden");
  if (y < lastY - 4 || y < 240 || menuOpen) header.classList.remove("is-hidden");
  if (Math.abs(y - lastY) > 4) lastY = y;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.setProperty("--p", max > 0 ? Math.min(y / max, 1).toFixed(4) : 0);
  scrollScenes(y);
}

/* ---------- Scroll scenes: three things on the page follow the scroll position ---------- */
const clamp01 = (n) => Math.min(Math.max(n, 0), 1);

function scrollScenes(y) {
  const vh = window.innerHeight;
  const still = reduceMotion.matches;
  // the hero drawing drifts
  heroArt.style.setProperty("--sy", still ? 0 : clamp01(y / vh).toFixed(3));
  // the statement lights up word by word while it crosses the middle of the screen
  const box = statement.getBoundingClientRect();
  const read = still ? 1 : clamp01((vh * 0.82 - box.top) / (vh * 0.42 + box.height));
  const lit = Math.round(read * statementWords.length);
  statementWords.forEach((w, i) => w.classList.toggle("on", i < lit));
  // the promises beside it light in step while the royal line grows down
  const list = promiseList.getBoundingClientRect();
  const p = still ? 1 : clamp01((vh * 0.9 - list.top) / (vh * 0.3 + list.height * 0.6));
  promises.forEach((li, i) => li.classList.toggle("on", p * promises.length > i + 0.4));
  promiseFill.style.setProperty("--p", p.toFixed(3));
}

let scrollQueued = false;
window.addEventListener("scroll", () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => { scrollQueued = false; onScroll(); });
}, { passive: true });
reduceMotion.addEventListener("change", onScroll);
header.addEventListener("focusin", () => header.classList.remove("is-hidden"));

function placeNavIndicator() {
  if (!navIndicator) return;
  const current = navLinks.find((a) => a.getAttribute("aria-current") === "true");
  if (!current) {
    navIndicator.classList.remove("on");
    return;
  }
  const pad = 12; // the link's side padding, so the bar sits under the text only
  const navBox = siteNav.getBoundingClientRect();
  const linkBox = current.getBoundingClientRect();
  navIndicator.style.setProperty("--x", `${linkBox.left - navBox.left + pad}px`);
  navIndicator.style.setProperty("--w", (linkBox.width - pad * 2) / 100);
  navIndicator.classList.add("on");
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          if (a.getAttribute("href") === `#${entry.target.id}`) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
        placeNavIndicator();
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));
}

/* ---------- Mobile menu ---------- */
function setMenu(open) {
  siteNav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
  if (open) header.classList.remove("is-hidden");
}
menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
siteNav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuBtn.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!header.contains(e.target)) setMenu(false);
});
window.matchMedia("(min-width: 1081px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
  placeNavIndicator();
});
langListeners.push(() => setMenu(menuBtn.getAttribute("aria-expanded") === "true"));

/* ---------- Background: signals travelling along the page grid ----------
   The grid itself is CSS (body::before, 64px). This canvas sits on it and sends short
   pulses down its lines; grid points near the pointer light up. Off under reduced motion. */
const fx = document.getElementById("fx");
const fxCtx = fx.getContext("2d");
const fxCell = 64;
const fxPointer = { x: -9999, y: -9999 };
let fxW = 0, fxH = 0, fxPulses = [], fxFrame = 0, fxLast = 0;
// signal colours: pale royal on navy, full royal on the light page
let fxRgb = "123, 158, 238", fxHead = "rgba(170, 195, 250, .9)";
themeListeners.push(() => {
  const light = theme === "light";
  fxRgb = light ? "42, 92, 214" : "123, 158, 238";
  fxHead = light ? "rgba(31, 77, 192, .9)" : "rgba(170, 195, 250, .9)";
});

function fxSpawn(p) {
  const cols = Math.ceil(fxW / fxCell), rows = Math.ceil(fxH / fxCell);
  const across = Math.random() < 0.5, forward = Math.random() < 0.5;
  p.dx = across ? (forward ? 1 : -1) : 0;
  p.dy = across ? 0 : forward ? 1 : -1;
  p.x = across ? (forward ? 0 : cols * fxCell) : Math.round(Math.random() * cols) * fxCell;
  p.y = across ? Math.round(Math.random() * rows) * fxCell : forward ? 0 : rows * fxCell;
  p.speed = 60 + Math.random() * 100;
  p.left = fxCell; // distance to the next crossing
  p.trail = [];
  return p;
}

function fxResize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  fxW = window.innerWidth;
  fxH = window.innerHeight;
  fx.width = fxW * dpr;
  fx.height = fxH * dpr;
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(Math.max(Math.round((fxW * fxH) / 90000), 8), 26);
  fxPulses = Array.from({ length: count }, () => fxSpawn({}));
}

function fxDraw(now) {
  fxFrame = requestAnimationFrame(fxDraw);
  const dt = Math.min((now - fxLast) / 1000, 0.05);
  fxLast = now;
  fxCtx.clearRect(0, 0, fxW, fxH);
  fxCtx.lineWidth = 1;
  fxPulses.forEach((p) => {
    let move = p.speed * dt;
    while (move > 0) {
      const stepBy = Math.min(move, p.left);
      p.x += p.dx * stepBy;
      p.y += p.dy * stepBy;
      p.left -= stepBy;
      move -= stepBy;
      if (p.left <= 0) {
        p.left = fxCell;
        if (Math.random() < 0.3) { // turn at the crossing
          const turn = Math.random() < 0.5 ? 1 : -1;
          [p.dx, p.dy] = p.dx ? [0, turn] : [turn, 0];
        }
      }
    }
    p.trail.push(p.x, p.y);
    if (p.trail.length > 80) p.trail.splice(0, 2);
    const n = p.trail.length / 2;
    for (let i = 1; i < n; i++) {
      fxCtx.strokeStyle = `rgba(${fxRgb}, ${((i / n) * 0.5).toFixed(3)})`;
      fxCtx.beginPath();
      fxCtx.moveTo(p.trail[i * 2 - 2] + 0.5, p.trail[i * 2 - 1] + 0.5);
      fxCtx.lineTo(p.trail[i * 2] + 0.5, p.trail[i * 2 + 1] + 0.5);
      fxCtx.stroke();
    }
    fxCtx.fillStyle = fxHead;
    fxCtx.fillRect(p.x - 1, p.y - 1, 3, 3);
    if (p.x < -fxCell || p.y < -fxCell || p.x > fxW + fxCell || p.y > fxH + fxCell) fxSpawn(p);
  });
  // grid points around the pointer
  const reach = 180;
  const x0 = Math.floor((fxPointer.x - reach) / fxCell) * fxCell, y0 = Math.floor((fxPointer.y - reach) / fxCell) * fxCell;
  for (let x = x0; x <= fxPointer.x + reach; x += fxCell) {
    for (let y = y0; y <= fxPointer.y + reach; y += fxCell) {
      const near = 1 - Math.hypot(x - fxPointer.x, y - fxPointer.y) / reach;
      if (near <= 0) continue;
      fxCtx.fillStyle = `rgba(${fxRgb}, ${(near * 0.8).toFixed(3)})`;
      fxCtx.fillRect(x - 1.5, y - 1.5, 4, 4);
    }
  }
}

function fxRun() {
  cancelAnimationFrame(fxFrame);
  fxCtx.clearRect(0, 0, fxW, fxH);
  if (reduceMotion.matches || document.hidden) return;
  fxLast = performance.now();
  fxFrame = requestAnimationFrame(fxDraw);
}
window.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  fxPointer.x = e.clientX;
  fxPointer.y = e.clientY;
}, { passive: true });
document.addEventListener("pointerleave", () => { fxPointer.x = fxPointer.y = -9999; });
document.addEventListener("visibilitychange", fxRun);
reduceMotion.addEventListener("change", fxRun);
window.addEventListener("resize", () => { fxResize(); fxRun(); });
fxResize();
fxRun();

/* ---------- Footer: service links open that service, and the clock shows UAE time ---------- */
document.querySelectorAll("[data-svc]").forEach((a) => {
  a.addEventListener("click", (e) => {
    const tab = document.getElementById(a.dataset.svc);
    if (svcMode === "pin") e.preventDefault();
    pickSvc(tab);
  });
});
const clock = document.getElementById("clock");
const clockFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", hour: "2-digit", minute: "2-digit" });
const tick = () => { clock.textContent = clockFormat.format(new Date()); };
tick();
setInterval(tick, 30000);

/* ---------- Start ---------- */
function relayout() {
  placeNavIndicator();
  placeSvcMarker();
  onScroll();
}
document.getElementById("year").textContent = new Date().getFullYear();
setSvcMode();
applyLang();
observeReveal();
playHero();
relayout();
window.addEventListener("resize", relayout);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
