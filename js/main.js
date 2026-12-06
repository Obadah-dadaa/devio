/* =========================================================
   Devio — main script
   ========================================================= */

const contactEmail = "info@deviosolutions.tech";
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const staggerStep = 70;

/* ---------------------------------------------------------
   1. LANGUAGE
   English lives in index.html. Arabic lives here, under the same
   data-i18n keys. To change a line, edit both places.
   --------------------------------------------------------- */
const ar = {
  skip: "تخطَّ إلى المحتوى",
  brandLabel: "ديفيو",
  navLabel: "القائمة الرئيسية",
  navServices: "خدماتنا",
  navProcess: "كيف نعمل",
  navWork: "أعمالنا",
  navWhy: "لماذا ديفيو",
  cta: "احجز استشارة مجانية",

  heroKicker: "استوديو برمجيات · دبي",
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
  tk1: "مواقع",
  tk2: "تطبيقات جوال",
  tk3: "متاجر إلكترونية",
  tk4: "أنظمة حجز",
  tk5: "بوابات عملاء",
  tk6: "لوحات تحكم",
  tk7: "أنظمة أعمال",
  tk8: "هوية بصرية",
  statement: "نخطّط ونصمّم ونبني ونطلق. فريق واحد، معك في كل خطوة.",

  svcTitle: "ماذا نبني لك",
  svcLead: "اختر ما تحتاجه. كل مشروع يصمّمه ويبنيه ويختبره ويطلقه الفريق نفسه.",
  tabSite: "مواقع تجلب لك العملاء",
  tabApp: "طلبات وحجوزات وبوابات إلكترونية",
  tabMobile: "تطبيقات جوال لآيفون وأندرويد",
  tabSoftware: "أنظمة لإدارة أعمالك",
  tabDesign: "تصميم سهل الاستخدام",
  tabBrand: "شعار وهوية بصرية",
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
  caseDidT: "ما قمنا به",
  caseDid: "تخطيط المنتج، تصميم الواجهات، البرمجة، الإطلاق وفيلم الإطلاق",
  caseFilm: "شاهد الفيلم (دقيقة)",
  moreVisit: "زُر الموقع",
  more1H: "متجر سيفا",
  more1M: "متجر أزياء إلكتروني · مصر",
  more1P: "متجر إلكتروني متكامل لعلامة أزياء في القاهرة تبيع العبايات والملابس النسائية والإكسسوارات. يتصفح العملاء أحدث المجموعات، ويختارون اللون والمقاس، ويدفعون بالطريقة التي تناسبهم، ويتابعون طلبهم حتى باب المنزل.",
  more1G1: "الدفع عند الاستلام وفودافون كاش وإنستاباي",
  more1G2: "المخزون والمقاسات المنتهية تتحدّث مع كل طلب",
  more1G3: "توصيل لكل المحافظات مع تتبّع الطلب لحظة بلحظة",
  more1D: "تصميم المتجر، وكتالوج المنتجات، والدفع، وتتبّع الطلبات، والإطلاق",
  more1Go: "زُر متجر سيفا",
  more2H: "كلادفلو",
  more2M: "نظام مبيعات وإدارة عملاء · دبي",
  more2P: "مساحة عمل لفريق تطوير أعمال في دبي. ينتقل كل عميل محتمل عبر مسار مبيعات مرئي، وتتحوّل الاجتماعات إلى محاضر بقراراتها ومهامها، وتظهر المتابعات على تقويم مشترك فلا يضيع شيء.",
  more2G1: "مسار مبيعات بالسحب والإفلات من أول تواصل حتى العميل الفعلي، مع توقّع قيمة الصفقات",
  more2G2: "محاضر اجتماعات بقراراتها ومهامها تُصاغ من نص المكالمة",
  more2G3: "المهام وتتبّع الوقت والفواتير ودردشة الفريق في مكان واحد",
  more2D: "تخطيط المنتج، وتصميم الواجهات، والتطوير، والإطلاق",
  more2Go: "زُر كلادفلو",
  altSeva: "الصفحة الرئيسية لمتجر سيفا للأزياء",
  altCladflo: "الصفحة الرئيسية لكلادفلو مع لوحة العملاء",

  whyTitle: "الفريق الذي تتعاقد معه هو من يبني مشروعك.",
  whyLead: "ديفيو استوديو متخصص، لا وكالة متعددة الطبقات. يخطط منتجك ويصمّمه ويبنيه فريق خبير، ويبقى مسؤولاً عنه بعد الإطلاق بوقت طويل.",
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
  presMarketsT: "عملاؤنا في المنطقة",
  mkGulf: "دول الخليج",
  mkEgypt: "مصر",
  mkSyria: "سوريا",
  contactWa: "واتساب",
  fName: "اسمك",
  fEmail: "البريد الإلكتروني أو رقم الجوال",
  fCountry: "رمز الدولة",
  fNeed: "ماذا تحتاج؟",
  c0: "استشارة مجانية",
  c1: "موقع",
  c2: "تطبيق جوال",
  c3: "نظام أعمال",
  c4: "تصميم أو هوية",
  c5: "لست متأكداً بعد",
  fMsg: "كيف يمكننا مساعدتك؟",
  fHint: "أخبرنا عن عملك وما يدور في ذهنك، أو الوقت المناسب لك للمكالمة.",
  fSend: "أرسل طلبك",

  footKicker: "الخطوة التالية",
  footTitle: "عندك فكرة؟ لنضعها على الشاشة.",
  footStatus: "نستقبل مشاريع جديدة",
  footStudio: "الاستوديو",
  fs1: "مواقع",
  fs2: "الطلب والحجز",
  fs3: "تطبيقات جوال",
  fs4: "أنظمة أعمال",
  fs5: "تصميم المنتجات",
  fs6: "هوية بصرية",
  footPlace: "دبي، الإمارات العربية المتحدة",
  footRights: "ديفيو. جميع الحقوق محفوظة.",
  footTime: "توقيت الإمارات",
  footLegal: "مواقع وتطبيقات وأنظمة للشركات الطموحة.",
  footTop: "العودة للأعلى",
  filmLabel: "فيلم إطلاق تحصيلي",
  close: "إغلاق",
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
    errName: "Please tell us your name.",
    errEmailEmpty: "Please add your email or mobile number so we can reply.",
    errEmail: "Please enter a valid email address or mobile number.",
    errPhone: "Enter a valid {country} mobile number, like {example}.",
    phOr: "or",
    otherCountry: "Other",
    errIntl: "Start with the country code, like +44 7400 123456.",
    errService: 'Pick the closest option, or choose "Not sure yet".',
    errMessage: "A sentence or two helps us reply properly.",
    errForm: "Please fix the highlighted fields.",
    busy: "Sending…",
    sent: "Thank you, your request is on its way. We will reply within 24 hours.",
    failed: "We couldn't send it just now. Please email us at",
  },
  ar: {
    title: "ديفيو · مواقع وتطبيقات وبرمجيات يعتمد عليها عملك",
    description: "ديفيو تصمّم وتبني وتطلق المواقع وتطبيقات الجوال وأنظمة الأعمال من دبي للشركات في دول الخليج ومصر وسوريا.",
    langLabel: "EN",
    langAria: "عرض الصفحة بالإنجليزية",
    themeLabel: "المظهر الفاتح",
    capPlan: "نبدأ برسم ما يحتاجه عملك.",
    capDesign: "ثم نصمّم كل شاشة لتجرّبها.",
    capBuild: "نبنيه ونريك التقدّم كل أسبوع.",
    capLaunch: "ينطلق، ونبقى معك لنطوّره.",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    errName: "من فضلك اكتب اسمك.",
    errEmailEmpty: "أضف بريدك الإلكتروني أو رقم جوالك لنتمكن من الرد.",
    errEmail: "أدخل بريدًا إلكترونيًا أو رقم جوال صحيحًا.",
    errPhone: "أدخل رقم جوال صحيحًا في {country}، مثل {example}.",
    phOr: "أو",
    otherCountry: "دولة أخرى",
    errIntl: "ابدأ برمز الدولة، مثل \u200E+44 7400 123456.",
    errService: "اختر الأقرب لما تحتاجه، أو «لست متأكداً بعد».",
    errMessage: "جملة أو جملتان تساعدنا على الرد كما يجب.",
    errForm: "من فضلك صحّح الحقول المظلّلة.",
    busy: "جارٍ الإرسال…",
    sent: "شكراً لك، وصلنا طلبك. سنرد عليك خلال 24 ساعة.",
    failed: "تعذّر الإرسال الآن. راسلنا مباشرة على",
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

document.getElementById("filmOpen").addEventListener("click", () => {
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

function placeSvcMarker() {
  const tab = svcTabs.find((t) => t.getAttribute("aria-selected") === "true");
  if (!tab || !svcMarker) return;
  svcMarker.style.setProperty("--y", `${tab.offsetTop}px`);
  svcMarker.style.setProperty("--h", tab.offsetHeight / 100);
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

svcTabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectSvc(tab));
  tab.addEventListener("keydown", (e) => {
    const side = isRtl() ? -1 : 1;
    const keys = { ArrowDown: 1, ArrowUp: -1, ArrowRight: side, ArrowLeft: -side };
    let target = null;
    if (e.key in keys) target = svcTabs[(i + keys[e.key] + svcTabs.length) % svcTabs.length];
    if (e.key === "Home") target = svcTabs[0];
    if (e.key === "End") target = svcTabs[svcTabs.length - 1];
    if (target) {
      e.preventDefault();
      selectSvc(target, { focus: true });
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
window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
  placeNavIndicator();
});
langListeners.push(() => setMenu(menuBtn.getAttribute("aria-expanded") === "true"));

/* ---------- Contact form ----------
   No backend yet: after validation the message opens in the visitor's
   email app, addressed to Devio. Swap sendMessage() for a POST to the
   Laravel API (/api/contact) when it exists. */
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
const submitBtn = document.getElementById("submitBtn");
const serviceField = form.querySelector("fieldset.field");
serviceField.setAttribute("aria-describedby", "service-error");

// "Book a free consultation" buttons pre-pick that option, unless the visitor already chose one
document.querySelectorAll('a[href="#contact"]').forEach((a) => {
  if (!a.matches('[data-i18n="cta"]') && !a.querySelector('[data-i18n="cta"]')) return;
  a.addEventListener("click", () => {
    if (!form.querySelector('input[name="service"]:checked')) form.querySelector('input[value="Free consultation"]').checked = true;
  });
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// the markets we serve: dial code, mobile number without the leading 0, and an example in that shape
const countries = [
  { id: "AE", en: "UAE", ar: "الإمارات", code: "971", mobile: /^5\d{8}$/, example: "50 123 4567" },
  { id: "SA", en: "Saudi Arabia", ar: "السعودية", code: "966", mobile: /^5\d{8}$/, example: "50 123 4567" },
  { id: "QA", en: "Qatar", ar: "قطر", code: "974", mobile: /^[3567]\d{7}$/, example: "3312 3456" },
  { id: "KW", en: "Kuwait", ar: "الكويت", code: "965", mobile: /^[4569]\d{7}$/, example: "5012 3456" },
  { id: "BH", en: "Bahrain", ar: "البحرين", code: "973", mobile: /^[36]\d{7}$/, example: "3600 1234" },
  { id: "OM", en: "Oman", ar: "عُمان", code: "968", mobile: /^[79]\d{7}$/, example: "9212 3456" },
  { id: "EG", en: "Egypt", ar: "مصر", code: "20", mobile: /^1[0125]\d{8}$/, example: "100 123 4567" },
  { id: "SY", en: "Syria", ar: "سوريا", code: "963", mobile: /^9\d{8}$/, example: "944 123 456" },
  // anywhere else: the visitor types the full international number
  { id: "XX", code: "", mobile: /^\d{8,15}$/, example: "+44 7400 123456" },
];
const contactInput = form.elements.email;
const countrySelect = form.elements.country;
const countryOf = () => countries.find((c) => c.id === countrySelect.value) || countries[0];
const looksLikePhone = (v) => /^[+\d(]/.test(v) && !v.includes("@");

// "+971 50 123 4567", "00971501234567" or "050 123 4567" -> { country, number: "+971 501234567" } or null
function parsePhone(v) {
  if (!/^\+?[\d\s()-]+$/.test(v)) return null;
  let digits = v.replace(/\D/g, "");
  const international = /^(\+|00)/.test(v);
  if (international) {
    if (v.startsWith("00")) digits = digits.slice(2);
    const known = countries.find((c) => c.code && digits.startsWith(c.code));
    if (known) { countrySelect.value = known.id; digits = digits.slice(known.code.length); }
    else countrySelect.value = "XX";
  }
  const country = countryOf();
  if (country.code) digits = digits.replace(/^0/, ""); // local trunk 0
  else if (!international) return null; // "Other" needs the country code typed in
  return country.mobile.test(digits) ? `+${country.code}${country.code ? " " : ""}${digits}` : null;
}

function syncContact() {
  countrySelect.hidden = !looksLikePhone(contactInput.value.trim());
  contactInput.placeholder = `name@company.com ${t("phOr")} ${countryOf().example}`;
}
// "AE" -> the two regional-indicator letters that draw the UAE flag; "XX" (other) -> a globe
const flagOf = (id) => (id === "XX" ? "\u{1F310}" : String.fromCodePoint(...[...id].map((ch) => 0x1f1a5 + ch.charCodeAt(0))));
function fillCountries() {
  const picked = countrySelect.value || "AE";
  countrySelect.innerHTML = countries
    .map((c) => `<option value="${c.id}">${flagOf(c.id)} ${c.code ? `${c[lang]} \u200E+${c.code}` : t("otherCountry")}</option>`)
    .join("");
  countrySelect.value = picked;
  syncContact();
}
fillCountries();
langListeners.push(fillCountries);
contactInput.addEventListener("input", syncContact);
countrySelect.addEventListener("change", () => { syncContact(); if (contactInput.value.trim()) validate("email"); });

function contactError(v) {
  if (!v) return t("errEmailEmpty");
  if (!looksLikePhone(v)) return emailPattern.test(v) ? "" : t("errEmail");
  if (parsePhone(v)) return "";
  const c = countryOf();
  return c.code
    ? t("errPhone").replace("{country}", c[lang]).replace("{example}", `\u2066${c.example.replace(/ /g, "\u00a0")}\u2069`) // keep the number left-to-right inside Arabic
    : t("errIntl");
}

const rules = {
  name: (v) => (v ? "" : t("errName")),
  email: contactError,
  service: (v) => (v ? "" : t("errService")),
  message: (v) => (v.length >= 10 ? "" : t("errMessage")),
};
const fieldNames = ["name", "email", "service", "message"];
const fieldOf = (name) => (name === "service" ? serviceField : form.elements[name].closest(".field"));

const valueOf = (name) => {
  if (name === "service") return (form.querySelector('input[name="service"]:checked') || {}).value || "";
  return form.elements[name].value.trim();
};

function validate(name) {
  const message = rules[name](valueOf(name));
  fieldOf(name).classList.toggle("has-error", Boolean(message));
  if (name !== "service") form.elements[name].setAttribute("aria-invalid", String(Boolean(message)));
  document.getElementById(`${name}-error`).textContent = message;
  return !message;
}

["name", "email", "message"].forEach((name) => {
  const input = form.elements[name];
  input.addEventListener("blur", () => { if (input.value.trim()) validate(name); });
  input.addEventListener("input", () => { if (input.closest(".field").classList.contains("has-error")) validate(name); });
});
form.querySelectorAll('input[name="service"]').forEach((r) => r.addEventListener("change", () => validate("service")));

function setBusy(busy) {
  form.setAttribute("aria-busy", String(busy));
  submitBtn.disabled = busy;
  submitBtn.setAttribute("aria-busy", String(busy));
  const label = lang === "ar" ? ar.fSend : textNodes.find((n) => n.key === "fSend").en;
  submitBtn.innerHTML = busy
    ? `<span class="spinner" aria-hidden="true"></span><span class="btn-label">${t("busy")}</span>`
    : `<span class="btn-label">${label}</span>`;
  form.querySelectorAll("input, textarea, select").forEach((el) => {
    if (el.type === "radio" || el.tagName === "SELECT") el.disabled = busy;
    else el.readOnly = busy;
  });
}

function shake(field) {
  field.classList.remove("shake");
  void field.offsetWidth; // restart the animation
  field.classList.add("shake");
}

// Formspree form "Devio website" (static site, no backend); it emails each request to the
// owner's inbox and keeps a copy in the Formspree dashboard.
const formEndpoint = "https://formspree.io/f/mbgyjjvz";

async function sendMessage(data) {
  const phone = looksLikePhone(data.email) ? parsePhone(data.email) : null;
  const res = await fetch(formEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(45000), // never leave the button spinning
    body: JSON.stringify({
      _subject: `Devio · New request: ${data.service}`,
      _gotcha: form.elements._gotcha.value,
      name: data.name,
      // "email" is Formspree's reply-to field, so only send it when it is one
      ...(phone ? { phone } : { email: data.email }),
      service: data.service,
      message: data.message,
      language: lang,
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.ok !== true) throw new Error((body.errors && body.errors[0] && body.errors[0].message) || res.status);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (submitBtn.disabled) return;

  const results = fieldNames.map(validate);
  if (results.includes(false)) {
    fieldNames.forEach((name, i) => { if (!results[i]) shake(fieldOf(name)); });
    note.textContent = t("errForm");
    note.className = "form-note is-error";
    const first = fieldNames[results.indexOf(false)];
    (first === "service" ? form.querySelector('input[name="service"]') : form.elements[first]).focus();
    return;
  }

  const data = { name: valueOf("name"), email: valueOf("email"), service: valueOf("service"), message: valueOf("message") };
  note.textContent = "";
  note.className = "form-note";
  setBusy(true);
  try {
    await sendMessage(data);
    form.reset();
    syncContact();
    note.className = "form-note is-success";
    note.innerHTML = `<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>${t("sent")}</span>`;
  } catch (_) {
    // keep what they typed, and give them a direct way to reach us
    note.className = "form-note is-error";
    note.innerHTML = `<span>${t("failed")} <a href="mailto:${contactEmail}" dir="ltr">${contactEmail}</a></span>`;
  } finally {
    setBusy(false);
  }
});

// messages already on screen follow the language
langListeners.push(() => {
  fieldNames.forEach((name) => { if (fieldOf(name).classList.contains("has-error")) validate(name); });
  note.textContent = "";
  note.className = "form-note";
});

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
  a.addEventListener("click", () => selectSvc(document.getElementById(a.dataset.svc)));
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
applyLang();
observeReveal();
playHero();
relayout();
window.addEventListener("resize", relayout);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
