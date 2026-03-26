"use client";
import { useState, useEffect } from "react";

const LANG = {
  uz: {
    siteName: "Biznes Qo'llab-quvvatlash",
    ministry: "IQTISODIYOT VA MOLIYA VAZIRLIGI",
    gov: "O'zbekiston Respublikasi — Hukumat portali",
    hero: "Biznesingiz uchun hamma narsa — bir joyda",
    heroSub: "Davlat qo'llab-quvvatlash choralarini toping, ariza bering va holatini onlayn kuzating",
    searchPlaceholder: "Qidiring: «imtiyozli kredit», «eksport», «o'qitish»...",
    searchBtn: "Qidirish",
    login: "OneID orqali kirish",
    categories: "Yo'nalishlar",
    categoriesSub: "Qo'llab-quvvatlash choralarini topish uchun yo'nalish tanlang",
    popular: "Eng mashhur xizmatlar",
    popularSub: "Eng ko'p so'ralgan qo'llab-quvvatlash choralari",
    stats: "Raqamlarda",
    statsSub: "O'zbekiston kichik va o'rta biznesi",
    adviser: "e-Maslahatchi",
    adviserDesc: "Biznesingizga mos qo'llab-quvvatlash choralarini toping",
    footer: "Kichik biznes va tadbirkorlikni qo'llab-quvvatlash yagona platformasi",
    svcService: "Xizmat", svcOrg: "Tashkilot", svcStatus: "Holat", svcTime: "Muddat",
    online: "Onlayn", accepting: "Qabul",
    services: "xizmat",
    howTo: "Ariza berish", faq: "Ko'p beriladigan savollar", contacts: "Aloqa", feedback: "Fikr-mulohaza",
    related: "Bog'liq tizimlar", useful: "Foydali",
    tags: ["Imtiyozli kredit", "Biznes ro'yxati", "Subsidiyalar", "Eksport"],
    results: "Tavsiya etilgan qo'llab-quvvatlash choralari", resultsSub: "Profilingiz asosida",
    apply: "Ariza berish", startOver: "Qayta", match: "mos",
    step: (c, t) => `${c}-qadam (${t} dan)`,
    copyright: "O'zbekiston Respublikasi Iqtisodiyot va moliya vazirligi"
  },
  ru: {
    siteName: "Поддержка бизнеса",
    ministry: "МИНИСТЕРСТВО ЭКОНОМИКИ И ФИНАНСОВ",
    gov: "Республика Узбекистан — Правительственный портал",
    hero: "Всё для вашего бизнеса — в одном месте",
    heroSub: "Найдите меры поддержки, подайте заявку и отслеживайте статус онлайн",
    searchPlaceholder: "Поиск: «льготный кредит», «экспорт», «обучение»...",
    searchBtn: "Найти",
    login: "Войти через OneID",
    categories: "Направления",
    categoriesSub: "Выберите направление для поиска мер поддержки",
    popular: "Популярные услуги",
    popularSub: "Наиболее востребованные меры поддержки",
    stats: "В цифрах",
    statsSub: "Малый и средний бизнес Узбекистана",
    adviser: "e-Советник",
    adviserDesc: "Найдите подходящие меры поддержки для вашего бизнеса",
    footer: "Единая платформа поддержки малого и среднего бизнеса",
    svcService: "Услуга", svcOrg: "Организация", svcStatus: "Статус", svcTime: "Срок",
    online: "Онлайн", accepting: "Приём заявок",
    services: "услуг",
    howTo: "Как подать заявку", faq: "Часто задаваемые вопросы", contacts: "Контакты", feedback: "Обратная связь",
    related: "Связанные системы", useful: "Полезное",
    tags: ["Льготный кредит", "Регистрация бизнеса", "Субсидии", "Экспорт"],
    results: "Рекомендуемые меры поддержки", resultsSub: "На основе вашего профиля",
    apply: "Подать заявку", startOver: "Заново", match: "совпадение",
    step: (c, t) => `Шаг ${c} из ${t}`,
    copyright: "Министерство экономики и финансов Республики Узбекистан"
  },
  en: {
    siteName: "Business Support",
    ministry: "MINISTRY OF ECONOMY AND FINANCE",
    gov: "Republic of Uzbekistan — Government Portal",
    hero: "Everything for your business — in one place",
    heroSub: "Find support measures, apply online and track your application status",
    searchPlaceholder: "Search: «concessional loan», «export», «training»...",
    searchBtn: "Search",
    login: "Sign in via OneID",
    categories: "Categories",
    categoriesSub: "Choose a category to find support measures",
    popular: "Popular Services",
    popularSub: "Most popular support measures",
    stats: "In Numbers",
    statsSub: "SMEs of Uzbekistan",
    adviser: "e-Adviser",
    adviserDesc: "Find the right support measures for your business",
    footer: "Unified platform for SME support",
    svcService: "Service", svcOrg: "Organization", svcStatus: "Status", svcTime: "Timeline",
    online: "Online", accepting: "Accepting",
    services: "services",
    howTo: "How to apply", faq: "FAQ", contacts: "Contacts", feedback: "Feedback",
    related: "Related Systems", useful: "Useful",
    tags: ["Concessional loan", "Business registration", "Subsidies", "Export"],
    results: "Recommended Support Measures", resultsSub: "Based on your profile",
    apply: "Apply", startOver: "Start over", match: "match",
    step: (c, t) => `Step ${c} of ${t}`,
    copyright: "Ministry of Economy and Finance of the Republic of Uzbekistan"
  }
};

const categories = [
  { icon: "💰", title: { uz: "Moliyaviy qo'llab-quvvatlash", ru: "Финансовая поддержка", en: "Financial Support" }, desc: { uz: "Imtiyozli kreditlar, subsidiyalar, kompensatsiyalar, kafolatlar, grantlar", ru: "Льготные кредиты, субсидии, компенсации, поручительства, гранты", en: "Concessional loans, subsidies, compensations, guarantees, grants" }, count: 24, color: "#2E7D32" },
  { icon: "🎓", title: { uz: "O'qitish va konsalting", ru: "Обучение и консалтинг", en: "Training & Consulting" }, desc: { uz: "O'quv dasturlar, mentorlik, biznes-inkubatorlar, IT-parklar", ru: "Программы обучения, менторство, бизнес-инкубаторы, IT-парки", en: "Training programs, mentorship, business incubators, IT parks" }, count: 18, color: "#1565C0" },
  { icon: "🌍", title: { uz: "Eksport va savdo", ru: "Экспорт и торговля", en: "Export & Trade" }, desc: { uz: "Tashqi bozorlarga chiqishni qo'llab-quvvatlash, sertifikatsiya, logistika", ru: "Поддержка выхода на внешние рынки, сертификация, логистика", en: "Support for entering foreign markets, certification, logistics" }, count: 12, color: "#E65100" },
  { icon: "📋", title: { uz: "Ro'yxatdan o'tish va litsenziyalar", ru: "Регистрация и лицензии", en: "Registration & Licenses" }, desc: { uz: "Biznesni ro'yxatdan o'tkazish, litsenziyalar, ruxsatnomalar, davlat xizmatlari", ru: "Регистрация бизнеса, лицензии, разрешения, госуслуги", en: "Business registration, licenses, permits, government services" }, count: 31, color: "#6A1B9A" },
  { icon: "🏗️", title: { uz: "Mulk va yer", ru: "Имущество и земля", en: "Property & Land" }, desc: { uz: "Ijara, sotib olish, tadbirkorlar uchun yer uchastkalar", ru: "Аренда, выкуп, земельные участки для предпринимателей", en: "Rent, purchase, land plots for entrepreneurs" }, count: 9, color: "#00695C" },
  { icon: "📊", title: { uz: "Tahlil va ma'lumotlar", ru: "Аналитика и данные", en: "Analytics & Data" }, desc: { uz: "Biznes statistikasi, bozor ma'lumotlari, geoanalitika", ru: "Бизнес-статистика, рыночные данные, геоаналитика", en: "Business statistics, market data, geoanalytics" }, count: 7, color: "#37474F" }
];

const services = [
  { title: { ru: "Компенсация процентной ставки", en: "Interest Rate Compensation", uz: "Foiz stavkasini kompensatsiya qilish" }, org: "edcom.uz", status: "online", time: "5-10 дней" },
  { title: { ru: "Регистрация ИП / ООО", en: "Business Registration (IE/LLC)", uz: "YaTT / MChJ ro'yxatdan o'tkazish" }, org: "birdarcha.uz", status: "online", time: "30 мин" },
  { title: { ru: "Льготный кредит для МСБ", en: "Concessional SME Loan", uz: "KO'B uchun imtiyozli kredit" }, org: "Банки-партнёры", status: "online", time: "3-5 дней" },
  { title: { ru: "Поручительство по кредиту", en: "Loan Guarantee", uz: "Kredit bo'yicha kafolat" }, org: "edcom.uz", status: "online", time: "7-14 дней" },
  { title: { ru: "Конкурс «Молодой предприниматель»", en: "Young Entrepreneur Contest", uz: "«Yosh tadbirkor» tanlovi" }, org: "МЭФ", status: "accepting", time: { ru: "Сезонный", en: "Seasonal", uz: "Mavsumiy" } },
  { title: { ru: "Программа семейного предпринимательства", en: "Family Business Program", uz: "Oilaviy tadbirkorlik dasturi" }, org: "Банки-партнёры", status: "online", time: "5-7 дней" }
];

const statsData = [
  { value: "403,800+", label: { ru: "малых предприятий", en: "small enterprises", uz: "kichik korxonalar" } },
  { value: "54.3%", label: { ru: "доля МСБ в ВВП", en: "SME share of GDP", uz: "YaIMdagi KO'B ulushi" } },
  { value: "$147B", label: { ru: "ВВП Узбекистана", en: "GDP of Uzbekistan", uz: "O'zbekiston YaIM" } },
  { value: "24+", label: { ru: "программ поддержки", en: "support programs", uz: "qo'llab-quvvatlash dasturlari" } }
];

const adviserQuestions = [
  { q: { ru: "Какой у вас тип бизнеса?", en: "What is your business type?", uz: "Biznesingiz turi qanday?" }, options: [
    { ru: "Микробизнес (до 1 млрд сум)", en: "Micro (up to 1B UZS)", uz: "Mikrobiznes (1 mlrd so'mgacha)" },
    { ru: "Малый бизнес (до 10 млрд сум)", en: "Small (up to 10B UZS)", uz: "Kichik biznes (10 mlrd so'mgacha)" },
    { ru: "Средний бизнес (до 100 млрд сум)", en: "Medium (up to 100B UZS)", uz: "O'rta biznes (100 mlrd so'mgacha)" },
    { ru: "Ещё не зарегистрирован", en: "Not yet registered", uz: "Hali ro'yxatdan o'tmagan" }
  ]},
  { q: { ru: "Что вам нужно?", en: "What do you need?", uz: "Sizga nima kerak?" }, options: [
    { ru: "Финансирование (кредит, грант)", en: "Financing (loan, grant)", uz: "Moliyalashtirish (kredit, grant)" },
    { ru: "Обучение и консалтинг", en: "Training & consulting", uz: "O'qitish va konsalting" },
    { ru: "Помощь с экспортом", en: "Export assistance", uz: "Eksportga yordam" },
    { ru: "Регистрация / лицензии", en: "Registration / licenses", uz: "Ro'yxatdan o'tish / litsenziyalar" }
  ]},
  { q: { ru: "В какой отрасли вы работаете?", en: "What industry?", uz: "Qaysi sohada ishlaysiz?" }, options: [
    { ru: "Производство", en: "Manufacturing", uz: "Ishlab chiqarish" },
    { ru: "Торговля и услуги", en: "Trade & services", uz: "Savdo va xizmatlar" },
    { ru: "Сельское хозяйство", en: "Agriculture", uz: "Qishloq xo'jaligi" },
    { ru: "IT и технологии", en: "IT & technology", uz: "IT va texnologiyalar" }
  ]}
];

const adviserResults = [
  { title: { ru: "Компенсация процентной ставки", en: "Interest Rate Compensation", uz: "Foiz stavkasi kompensatsiyasi" }, match: 95, desc: { ru: "Покрытие до 30% процентной ставки по кредитам для МСБ на срок до 3 лет", en: "Coverage of up to 30% interest rate on SME loans for up to 3 years", uz: "KO'B kreditlari bo'yicha foiz stavkasining 30% gacha qoplanishi, 3 yilgacha" } },
  { title: { ru: "Беззалоговый кредит (до 150 млн сум)", en: "Unsecured Loan (up to 150M UZS)", uz: "Garovsiz kredit (150 mln so'mgacha)" }, match: 88, desc: { ru: "В рамках Комплексной программы непрерывной поддержки малого бизнеса", en: "Under the Comprehensive SME Support Program", uz: "Kichik biznesni uzluksiz qo'llab-quvvatlash kompleks dasturi doirasida" } },
  { title: { ru: "Обучение в проектном офисе", en: "Project Office Training", uz: "Loyiha ofisida o'qitish" }, match: 72, desc: { ru: "Бесплатные консультации инженеров, маркетологов, бухгалтеров в 20 районах", en: "Free consultations with engineers, marketers in 20 districts", uz: "20 tumanda muhandislar, marketologlar bepul maslahatlari" } }
];

export default function Home() {
  const [lang, setLang] = useState("ru");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("home");
  const [adviserStep, setAdviserStep] = useState(0);
  const [adviserAnswers, setAdviserAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const t = LANG[lang];
  const L = (obj) => obj[lang] || obj.ru;

  const handleAdviserAnswer = (idx) => {
    const a = [...adviserAnswers, idx];
    setAdviserAnswers(a);
    if (adviserStep < adviserQuestions.length - 1) setAdviserStep(adviserStep + 1);
    else setShowResults(true);
  };
  const resetAdviser = () => { setAdviserStep(0); setAdviserAnswers([]); setShowResults(false); setPage("adviser"); };

  return (
    <div style={{ fontFamily: "'Source Sans 3', 'Segoe UI', sans-serif", background: "#f8f9fa", minHeight: "100vh", color: "#1a1a2e" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .ctr { max-width: 1140px; margin: 0 auto; padding: 0 24px; }
        .nav { background: linear-gradient(135deg, #0d2137 0%, #1a3a5c 100%); color: #fff; position: sticky; top: 0; z-index: 100; box-shadow: 0 2px 20px rgba(0,0,0,.3); }
        .nav-top { background: rgba(0,0,0,.2); padding: 4px 0; font-size: 12px; }
        .nav-main { padding: 12px 0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
        .nav-logo { display: flex; align-items: center; gap: 12px; }
        .nav-links { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; }
        .nl { color: rgba(255,255,255,.8); text-decoration: none; font-size: 14px; font-weight: 600; cursor: pointer; padding: 6px 0; border-bottom: 2px solid transparent; transition: .2s; background: none; border-top: none; border-left: none; border-right: none; }
        .nl:hover,.nl.act { color: #fff; border-bottom-color: #f0c040; }
        .lb { padding: 4px 10px; border: 1px solid rgba(255,255,255,.3); border-radius: 4px; background: transparent; color: #fff; cursor: pointer; font-size: 12px; font-weight: 600; transition: .2s; }
        .lb:hover,.lb.act { background: rgba(255,255,255,.15); border-color: #f0c040; color: #f0c040; }
        .login { background: linear-gradient(135deg, #f0c040, #e6a817); color: #0d2137; padding: 8px 20px; border-radius: 6px; font-weight: 700; font-size: 13px; border: none; cursor: pointer; transition: .2s; }
        .login:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(240,192,64,.4); }
        .hero { background: linear-gradient(135deg, #0d2137 0%, #1a4a6e 50%, #2d6a8a 100%); color: #fff; padding: 70px 0 90px; position: relative; overflow: hidden; }
        .hero::before { content: ''; position: absolute; top: -50%; right: -20%; width: 600px; height: 600px; background: radial-gradient(circle, rgba(240,192,64,.08) 0%, transparent 70%); pointer-events: none; }
        .hero::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 80px; background: linear-gradient(transparent, #f8f9fa); pointer-events: none; }
        .hero h1 { font-family: 'Playfair Display', Georgia, serif; font-size: 44px; font-weight: 900; line-height: 1.15; max-width: 700px; margin-bottom: 16px; }
        .hero p { font-size: 18px; opacity: .85; max-width: 550px; line-height: 1.6; margin-bottom: 32px; }
        .sb { display: flex; max-width: 620px; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,.2); }
        .sb input { flex: 1; padding: 16px 20px; border: none; font-size: 15px; color: #1a1a2e; outline: none; font-family: inherit; }
        .sb button { background: #f0c040; border: none; padding: 16px 28px; font-weight: 700; font-size: 15px; color: #0d2137; cursor: pointer; transition: .2s; font-family: inherit; }
        .sb button:hover { background: #e6a817; }
        .tag { background: rgba(255,255,255,.12); padding: 6px 16px; border-radius: 20px; font-size: 13px; cursor: pointer; transition: .2s; border: none; color: #fff; font-family: inherit; }
        .tag:hover { background: rgba(255,255,255,.22); }
        .sec { padding: 60px 0; }
        .sec-t { font-family: 'Playfair Display', Georgia, serif; font-size: 32px; font-weight: 900; margin-bottom: 8px; color: #0d2137; }
        .sec-s { color: #666; font-size: 16px; margin-bottom: 36px; }
        .cg { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
        .cc { background: #fff; border-radius: 16px; padding: 28px; cursor: pointer; transition: .3s; border: 1px solid #eee; position: relative; overflow: hidden; }
        .cc:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(0,0,0,.1); }
        .cc::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; }
        .ci { font-size: 36px; margin-bottom: 14px; display: block; }
        .ct { font-weight: 700; font-size: 17px; margin-bottom: 8px; color: #0d2137; }
        .cd { font-size: 13px; color: #666; line-height: 1.5; margin-bottom: 12px; }
        .cn { font-size: 12px; font-weight: 700; color: #fff; padding: 4px 12px; border-radius: 20px; display: inline-block; }
        .st { background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,.06); }
        .sh { display: grid; grid-template-columns: 2fr 1.2fr .8fr .8fr; padding: 14px 24px; background: #0d2137; color: #fff; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: .5px; }
        .sr { display: grid; grid-template-columns: 2fr 1.2fr .8fr .8fr; padding: 16px 24px; border-bottom: 1px solid #f0f0f0; align-items: center; transition: .2s; cursor: pointer; }
        .sr:hover { background: #f8f9ff; }
        .sr:last-child { border-bottom: none; }
        .sn { font-weight: 600; font-size: 14px; color: #0d2137; }
        .so { font-size: 13px; color: #666; }
        .ss { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 20px; }
        .ss.on { background: #e8f5e9; color: #2e7d32; }
        .ss.ac { background: #fff3e0; color: #e65100; }
        .stm { font-size: 13px; color: #888; }
        .sb2 { background: linear-gradient(135deg,#0d2137,#1a4a6e); border-radius: 20px; padding: 48px 40px; display: grid; grid-template-columns: repeat(4,1fr); gap: 24px; color: #fff; }
        .sv { font-family: 'Playfair Display', Georgia, serif; font-size: 40px; font-weight: 900; color: #f0c040; margin-bottom: 6px; }
        .sl { font-size: 14px; opacity: .8; }
        .as { background: linear-gradient(135deg,#fff9e6,#fff3cc); border-radius: 20px; padding: 48px; border: 2px solid #f0c040; }
        .aq { font-family: 'Playfair Display', Georgia, serif; font-size: 24px; font-weight: 700; margin-bottom: 24px; color: #0d2137; }
        .ao { display: grid; grid-template-columns: repeat(2,1fr); gap: 14px; }
        .aob { background: #fff; border: 2px solid #e0d5b5; border-radius: 12px; padding: 18px 20px; cursor: pointer; font-size: 15px; font-weight: 600; color: #0d2137; transition: .2s; text-align: left; font-family: inherit; width: 100%; }
        .aob:hover { border-color: #f0c040; background: #fffef8; transform: translateY(-2px); box-shadow: 0 4px 16px rgba(240,192,64,.2); }
        .ap { display: flex; gap: 8px; margin-bottom: 24px; }
        .ad { width: 40px; height: 5px; border-radius: 3px; background: #e0d5b5; transition: .3s; }
        .ad.act { background: #f0c040; }
        .ad.dn { background: #2e7d32; }
        .rc { background: #fff; border-radius: 14px; padding: 24px; margin-bottom: 16px; border-left: 5px solid; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 12px rgba(0,0,0,.06); gap: 16px; flex-wrap: wrap; }
        .rm { font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 900; }
        .rt { font-weight: 700; font-size: 17px; margin-bottom: 6px; color: #0d2137; }
        .rd { font-size: 13px; color: #666; line-height: 1.5; }
        .rb { background: #0d2137; color: #fff; border: none; padding: 10px 24px; border-radius: 8px; font-weight: 700; font-size: 13px; cursor: pointer; white-space: nowrap; transition: .2s; font-family: inherit; }
        .rb:hover { background: #1a4a6e; transform: translateY(-1px); }
        .ft { background: #0d2137; color: #fff; padding: 48px 0 24px; margin-top: 60px; }
        .fg { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 40px; }
        .ftt { font-weight: 700; font-size: 14px; margin-bottom: 16px; color: #f0c040; text-transform: uppercase; letter-spacing: 1px; }
        .fl { display: block; color: rgba(255,255,255,.7); font-size: 14px; margin-bottom: 10px; cursor: pointer; transition: .2s; }
        .fl:hover { color: #f0c040; }
        .fb { border-top: 1px solid rgba(255,255,255,.1); padding-top: 20px; display: flex; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,.5); flex-wrap: wrap; gap: 8px; }
        .fi { opacity: 0; transform: translateY(20px); animation: fu .6s ease forwards; }
        @keyframes fu { to { opacity: 1; transform: translateY(0); } }
        .d1 { animation-delay: .1s; } .d2 { animation-delay: .2s; } .d3 { animation-delay: .3s; } .d4 { animation-delay: .4s; }
        @media (max-width: 900px) {
          .cg { grid-template-columns: 1fr 1fr; }
          .sb2 { grid-template-columns: repeat(2,1fr); padding: 32px 24px; }
          .hero h1 { font-size: 30px; }
          .fg { grid-template-columns: 1fr 1fr; }
          .ao { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .cg { grid-template-columns: 1fr; }
          .nav-links { display: none; }
          .hero h1 { font-size: 26px; }
          .sh,.sr { grid-template-columns: 1fr 1fr; }
          .sh>:nth-child(3),.sh>:nth-child(4),.sr>:nth-child(3),.sr>:nth-child(4) { display: none; }
          .fg { grid-template-columns: 1fr; }
          .sb2 { grid-template-columns: 1fr 1fr; }
          .as { padding: 24px; }
          .rc { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-top">
          <div className="ctr" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <span style={{ opacity: .7 }}>🇺🇿 {t.gov}</span>
            <div style={{ display: "flex", gap: 6 }}>
              {["uz","ru","en"].map(l => <button key={l} className={`lb ${lang===l?"act":""}`} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
            </div>
          </div>
        </div>
        <div className="ctr">
          <div className="nav-main">
            <div className="nav-logo">
              <span style={{ fontSize: 28 }}>🇺🇿</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 18, letterSpacing: -.5 }}>{t.siteName}</div>
                <div style={{ fontSize: 10, opacity: .6, letterSpacing: 1 }}>{t.ministry}</div>
              </div>
            </div>
            <div className="nav-links">
              <button className={`nl ${page==="home"?"act":""}`} onClick={() => setPage("home")}>{t.categories}</button>
              <button className={`nl ${page==="services"?"act":""}`} onClick={() => setPage("services")}>{t.popular}</button>
              <button className={`nl ${page==="adviser"?"act":""}`} onClick={resetAdviser}>{t.adviser}</button>
              <button className="login">{t.login}</button>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      {page === "home" && (
        <section className="hero">
          <div className="ctr" style={{ position: "relative", zIndex: 1 }}>
            <div className={mounted?"fi":""}><h1>{t.hero}</h1></div>
            <div className={mounted?"fi d1":""}><p>{t.heroSub}</p></div>
            <div className={`sb ${mounted?"fi d2":""}`}>
              <input placeholder={t.searchPlaceholder} value={search} onChange={e => setSearch(e.target.value)} />
              <button>🔍 {t.searchBtn}</button>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }} className={mounted?"fi d3":""}>
              {t.tags.map((tg,i) => <button key={i} className="tag">{tg}</button>)}
            </div>
          </div>
        </section>
      )}

      <div className="ctr">
        {/* CATEGORIES */}
        {page === "home" && (
          <section className="sec">
            <div className={mounted?"fi":""}><div className="sec-t">{t.categories}</div><div className="sec-s">{t.categoriesSub}</div></div>
            <div className="cg">
              {categories.map((c,i) => (
                <div key={i} className={`cc ${mounted?`fi d${Math.min(i+1,4)}`:""}`} onClick={() => setPage("services")}
                  style={{ "--c": c.color }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: c.color, borderRadius: "16px 16px 0 0" }} />
                  <span className="ci">{c.icon}</span>
                  <div className="ct">{L(c.title)}</div>
                  <div className="cd">{L(c.desc)}</div>
                  <span className="cn" style={{ background: c.color }}>{c.count} {t.services}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SERVICES TABLE */}
        {(page === "home" || page === "services") && (
          <section className="sec">
            <div className="sec-t">{t.popular}</div>
            <div className="sec-s">{t.popularSub}</div>
            <div className="st">
              <div className="sh"><span>{t.svcService}</span><span>{t.svcOrg}</span><span>{t.svcStatus}</span><span>{t.svcTime}</span></div>
              {services.map((s,i) => (
                <div key={i} className="sr">
                  <span className="sn">{L(s.title)}</span>
                  <span className="so">{s.org}</span>
                  <span className={`ss ${s.status==="online"?"on":"ac"}`}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.status==="online"?"#2e7d32":"#e65100", display: "inline-block" }} />
                    {s.status==="online" ? t.online : t.accepting}
                  </span>
                  <span className="stm">{typeof s.time === "object" ? L(s.time) : s.time}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* STATS */}
        {page === "home" && (
          <section className="sec">
            <div className="sec-t">{t.stats}</div>
            <div className="sec-s">{t.statsSub}</div>
            <div className="sb2">
              {statsData.map((s,i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div className="sv">{s.value}</div>
                  <div className="sl">{L(s.label)}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* e-ADVISER */}
        {(page === "home" || page === "adviser") && (
          <section className="sec">
            {page === "home" && <><div className="sec-t">{t.adviser}</div><div className="sec-s">{t.adviserDesc}</div></>}
            <div className="as">
              {!showResults ? (
                <>
                  <div className="ap">
                    {adviserQuestions.map((_,i) => <div key={i} className={`ad ${i===adviserStep?"act":i<adviserStep?"dn":""}`} />)}
                  </div>
                  <div style={{ fontSize: 12, color: "#8a7b5a", marginBottom: 8, fontWeight: 600 }}>{t.step(adviserStep+1, adviserQuestions.length)}</div>
                  <div className="aq">{L(adviserQuestions[adviserStep].q)}</div>
                  <div className="ao">
                    {adviserQuestions[adviserStep].options.map((o,i) => <button key={i} className="aob" onClick={() => handleAdviserAnswer(i)}>{L(o)}</button>)}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
                    <div><div className="aq" style={{ marginBottom: 4 }}>{t.results}</div><div style={{ color: "#8a7b5a", fontSize: 14 }}>{t.resultsSub}</div></div>
                    <button onClick={resetAdviser} className="rb">{t.startOver}</button>
                  </div>
                  {adviserResults.map((r,i) => (
                    <div key={i} className="rc" style={{ borderLeftColor: ["#2e7d32","#1565c0","#e65100"][i] }}>
                      <div style={{ flex: 1 }}>
                        <div className="rt">{L(r.title)}</div>
                        <div className="rd">{L(r.desc)}</div>
                      </div>
                      <div style={{ textAlign: "center", minWidth: 60 }}>
                        <div className="rm" style={{ color: ["#2e7d32","#1565c0","#e65100"][i] }}>{r.match}%</div>
                        <div style={{ fontSize: 11, color: "#999" }}>{t.match}</div>
                      </div>
                      <button className="rb">{t.apply} →</button>
                    </div>
                  ))}
                </>
              )}
            </div>
          </section>
        )}
      </div>

      {/* FOOTER */}
      <footer className="ft">
        <div className="ctr">
          <div className="fg">
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, fontFamily: "'Playfair Display', Georgia, serif" }}>🇺🇿 {t.siteName}</div>
              <div style={{ color: "rgba(255,255,255,.6)", fontSize: 14, lineHeight: 1.7 }}>{t.footer}</div>
              <div style={{ marginTop: 16, fontSize: 12, color: "rgba(255,255,255,.4)" }}>FINGROW (P511700) • World Bank • МЭФ РУз</div>
            </div>
            <div>
              <div className="ftt">{t.categories}</div>
              {categories.slice(0,4).map((c,i) => <span key={i} className="fl">{L(c.title)}</span>)}
            </div>
            <div>
              <div className="ftt">{t.useful}</div>
              <span className="fl">{t.howTo}</span><span className="fl">{t.faq}</span><span className="fl">{t.contacts}</span><span className="fl">{t.feedback}</span>
            </div>
            <div>
              <div className="ftt">{t.related}</div>
              <span className="fl">my.gov.uz (ЕПИГУ)</span><span className="fl">my.soliq.uz</span><span className="fl">edcom.uz</span><span className="fl">invest.gov.uz</span>
            </div>
          </div>
          <div className="fb">
            <span>© 2026 {t.copyright}</span>
            <span>FINGROW • World Bank • IC-06 CONCEPT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
