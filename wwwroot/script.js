'use strict';

/* ---------- Translations ---------- */
const I18N = {
  en: {
    dark_mode:'Dark mode', nav_timings:'Namaz timings', directions:'Directions', language:'Language',
    next_prayer:'Next namaz', cd_unit:'hours : minutes : seconds left', timings:'Namaz timings',
    sample_note:'These are sample times. Please confirm with the masjid.',
    fajr:'Fajr', zuhr:'Zuhr', asr:'Asr', maghrib:'Maghrib', isha:'Isha', jumuah:'Jumuah',
    eid_ramzan:'Eid and Ramzan', sehri:'Sehri', iftar:'Iftar', taraweeh:'Taraweeh', eid:'Eid namaz',
    tba:'To be announced', dua_hadith:'Dua and Hadith of the day', dua:'Dua', hadith:'Hadith',
    announcements:'Announcements', no_ann:'No announcements right now.',
    qibla:'Qibla direction', qibla_btn:'Start compass',
    qibla_info:'Qibla is about {deg}° from North.',
    qibla_no_sensor:'No compass found on this device. Open this page on a phone.',
    qibla_denied:'Compass permission was not given.',
    gallery:'Gallery', photo:'Photo', donate:'Donate', upi_id:'UPI ID', copy:'Copy', copied:'Copied',
    pay_upi:'Pay with UPI', account_name:'Account name', bank:'Bank', account:'Account number', ifsc:'IFSC',
    location:'Location', feedback:'Feedback and suggestions', name_opt:'Name (optional)', message:'Your message',
    send:'Send', sending:'Sending...', sent:'Thank you! Your message has been sent.',
    fb_error:'Could not send the message. Please try again.', fb_empty:'Please write a message.',
    share:'Share', link_copied:'Link copied', add_home:'Add to Home Screen',
    install_help:'In your browser menu (⋮ or Share), choose "Add to Home Screen".',
    contact:'Contact', imam:'Imam', phone:'Phone', email:'Email', close:'Close'
  },
  ur: {
    dark_mode:'ڈارک موڈ', nav_timings:'نماز کے اوقات', directions:'راستہ', language:'زبان',
    next_prayer:'اگلی نماز', cd_unit:'گھنٹے : منٹ : سیکنڈ باقی', timings:'نماز کے اوقات',
    sample_note:'یہ نمونے کے اوقات ہیں۔ براہ کرم مسجد سے تصدیق کریں۔',
    fajr:'فجر', zuhr:'ظہر', asr:'عصر', maghrib:'مغرب', isha:'عشاء', jumuah:'جمعہ',
    eid_ramzan:'عید اور رمضان', sehri:'سحری', iftar:'افطار', taraweeh:'تراویح', eid:'عید کی نماز',
    tba:'جلد اعلان کیا جائے گا', dua_hadith:'آج کی دعا اور حدیث', dua:'دعا', hadith:'حدیث',
    announcements:'اعلانات', no_ann:'ابھی کوئی اعلان نہیں۔',
    qibla:'قبلہ کی سمت', qibla_btn:'کمپاس شروع کریں',
    qibla_info:'قبلہ شمال سے تقریباً {deg}° پر ہے۔',
    qibla_no_sensor:'اس ڈیوائس میں کمپاس نہیں ملا۔ موبائل پر کھولیں۔',
    qibla_denied:'کمپاس کی اجازت نہیں ملی۔',
    gallery:'گیلری', photo:'تصویر', donate:'عطیات', upi_id:'UPI آئی ڈی', copy:'کاپی', copied:'کاپی ہو گیا',
    pay_upi:'UPI سے ادا کریں', account_name:'اکاؤنٹ کا نام', bank:'بینک', account:'اکاؤنٹ نمبر', ifsc:'IFSC',
    location:'مقام', feedback:'رائے اور تجاویز', name_opt:'نام (اختیاری)', message:'آپ کا پیغام',
    send:'بھیجیں', sending:'بھیجا جا رہا ہے...', sent:'شکریہ! آپ کا پیغام بھیج دیا گیا۔',
    fb_error:'پیغام نہیں بھیجا جا سکا۔ دوبارہ کوشش کریں۔', fb_empty:'براہ کرم پیغام لکھیں۔',
    share:'شیئر کریں', link_copied:'لنک کاپی ہو گیا', add_home:'ہوم اسکرین پر شامل کریں',
    install_help:'براؤزر مینو (⋮ یا شیئر) میں "Add to Home Screen" چنیں۔',
    contact:'رابطہ', imam:'امام', phone:'فون', email:'ای میل', close:'بند کریں'
  },
  hi: {
    dark_mode:'डार्क मोड', nav_timings:'नमाज़ के समय', directions:'रास्ता', language:'भाषा',
    next_prayer:'अगली नमाज़', cd_unit:'घंटे : मिनट : सेकंड बाकी', timings:'नमाज़ के समय',
    sample_note:'ये नमूने के समय हैं। कृपया मस्जिद से पुष्टि करें।',
    fajr:'फ़ज्र', zuhr:'ज़ुहर', asr:'अस्र', maghrib:'मग़रिब', isha:'इशा', jumuah:'जुमा',
    eid_ramzan:'ईद और रमज़ान', sehri:'सहरी', iftar:'इफ़्तार', taraweeh:'तरावीह', eid:'ईद की नमाज़',
    tba:'जल्द घोषणा होगी', dua_hadith:'आज की दुआ और हदीस', dua:'दुआ', hadith:'हदीस',
    announcements:'घोषणाएँ', no_ann:'अभी कोई घोषणा नहीं।',
    qibla:'क़िब्ला की दिशा', qibla_btn:'कंपास शुरू करें',
    qibla_info:'क़िब्ला उत्तर से लगभग {deg}° पर है।',
    qibla_no_sensor:'इस डिवाइस में कंपास नहीं मिला। फ़ोन पर खोलें।',
    qibla_denied:'कंपास की अनुमति नहीं मिली।',
    gallery:'गैलरी', photo:'फ़ोटो', donate:'चंदा / दान', upi_id:'UPI आईडी', copy:'कॉपी', copied:'कॉपी हो गया',
    pay_upi:'UPI से भुगतान करें', account_name:'खाते का नाम', bank:'बैंक', account:'खाता नंबर', ifsc:'IFSC',
    location:'लोकेशन', feedback:'राय और सुझाव', name_opt:'नाम (वैकल्पिक)', message:'आपका संदेश',
    send:'भेजें', sending:'भेजा जा रहा है...', sent:'शुक्रिया! आपका संदेश भेज दिया गया।',
    fb_error:'संदेश नहीं भेजा जा सका। दोबारा कोशिश करें।', fb_empty:'कृपया संदेश लिखें।',
    share:'शेयर करें', link_copied:'लिंक कॉपी हो गया', add_home:'होम स्क्रीन पर जोड़ें',
    install_help:'ब्राउज़र मेनू (⋮ या शेयर) में "Add to Home Screen" चुनें।',
    contact:'संपर्क', imam:'इमाम', phone:'फ़ोन', email:'ईमेल', close:'बंद करें'
  },
  te: {
    dark_mode:'డార్క్ మోడ్', nav_timings:'నమాజ్ సమయాలు', directions:'దారి', language:'భాష',
    next_prayer:'తదుపరి నమాజ్', cd_unit:'గంటలు : నిమిషాలు : సెకన్లు మిగిలాయి', timings:'నమాజ్ సమయాలు',
    sample_note:'ఇవి నమూనా సమయాలు. దయచేసి మస్జిద్‌ను సంప్రదించి నిర్ధారించుకోండి.',
    fajr:'ఫజ్ర్', zuhr:'జుహ్ర్', asr:'అస్ర్', maghrib:'మగ్రిబ్', isha:'ఇషా', jumuah:'జుమా',
    eid_ramzan:'ఈద్ మరియు రమజాన్', sehri:'సహరీ', iftar:'ఇఫ్తార్', taraweeh:'తరావీహ్', eid:'ఈద్ నమాజ్',
    tba:'త్వరలో ప్రకటిస్తాము', dua_hadith:'ఈ రోజు దువా మరియు హదీసు', dua:'దువా', hadith:'హదీసు',
    announcements:'ప్రకటనలు', no_ann:'ప్రస్తుతం ప్రకటనలు లేవు.',
    qibla:'ఖిబ్లా దిశ', qibla_btn:'దిక్సూచి ప్రారంభించు',
    qibla_info:'ఖిబ్లా ఉత్తరం నుండి సుమారు {deg}° వద్ద ఉంది.',
    qibla_no_sensor:'ఈ పరికరంలో దిక్సూచి లేదు. ఫోన్‌లో తెరవండి.',
    qibla_denied:'దిక్సూచి అనుమతి లభించలేదు.',
    gallery:'గ్యాలరీ', photo:'ఫోటో', donate:'విరాళం', upi_id:'UPI ID', copy:'కాపీ', copied:'కాపీ అయింది',
    pay_upi:'UPI తో చెల్లించండి', account_name:'ఖాతా పేరు', bank:'బ్యాంక్', account:'ఖాతా నంబర్', ifsc:'IFSC',
    location:'స్థానం', feedback:'అభిప్రాయం మరియు సూచనలు', name_opt:'పేరు (ఐచ్ఛికం)', message:'మీ సందేశం',
    send:'పంపండి', sending:'పంపుతున్నాము...', sent:'ధన్యవాదాలు! మీ సందేశం పంపబడింది.',
    fb_error:'సందేశం పంపడం కాలేదు. మళ్లీ ప్రయత్నించండి.', fb_empty:'దయచేసి సందేశం రాయండి.',
    share:'షేర్ చేయండి', link_copied:'లింక్ కాపీ అయింది', add_home:'హోమ్ స్క్రీన్‌కు జోడించండి',
    install_help:'బ్రౌజర్ మెనూ (⋮ లేదా షేర్) లో "Add to Home Screen" ఎంచుకోండి.',
    contact:'సంప్రదించండి', imam:'ఇమామ్', phone:'ఫోన్', email:'ఇమెయిల్', close:'మూసివేయి'
  },
  ar: {
    dark_mode:'الوضع الداكن', nav_timings:'مواقيت الصلاة', directions:'الاتجاهات', language:'اللغة',
    next_prayer:'الصلاة القادمة', cd_unit:'ساعات : دقائق : ثوانٍ متبقية', timings:'مواقيت الصلاة',
    sample_note:'هذه أوقات تجريبية. يرجى التأكد من المسجد.',
    fajr:'الفجر', zuhr:'الظهر', asr:'العصر', maghrib:'المغرب', isha:'العشاء', jumuah:'الجمعة',
    eid_ramzan:'العيد ورمضان', sehri:'السحور', iftar:'الإفطار', taraweeh:'التراويح', eid:'صلاة العيد',
    tba:'سيُعلن قريبًا', dua_hadith:'دعاء وحديث اليوم', dua:'دعاء', hadith:'حديث',
    announcements:'الإعلانات', no_ann:'لا توجد إعلانات حاليًا.',
    qibla:'اتجاه القبلة', qibla_btn:'تشغيل البوصلة',
    qibla_info:'القبلة على بعد حوالي {deg}° من الشمال.',
    qibla_no_sensor:'لا توجد بوصلة في هذا الجهاز. افتح الموقع على الهاتف.',
    qibla_denied:'لم يتم السماح باستخدام البوصلة.',
    gallery:'المعرض', photo:'صورة', donate:'التبرع', upi_id:'معرّف UPI', copy:'نسخ', copied:'تم النسخ',
    pay_upi:'ادفع عبر UPI', account_name:'اسم الحساب', bank:'البنك', account:'رقم الحساب', ifsc:'IFSC',
    location:'الموقع', feedback:'الملاحظات والاقتراحات', name_opt:'الاسم (اختياري)', message:'رسالتك',
    send:'إرسال', sending:'جارٍ الإرسال...', sent:'شكرًا! تم إرسال رسالتك.',
    fb_error:'تعذّر إرسال الرسالة. حاول مرة أخرى.', fb_empty:'يرجى كتابة رسالة.',
    share:'مشاركة', link_copied:'تم نسخ الرابط', add_home:'أضف إلى الشاشة الرئيسية',
    install_help:'من قائمة المتصفح (⋮ أو مشاركة) اختر "Add to Home Screen".',
    contact:'اتصل بنا', imam:'الإمام', phone:'الهاتف', email:'البريد', close:'إغلاق'
  }
};

Object.assign(I18N.en, { fb_email_app:'Send it through your email app instead', azaan:'Azaan', salah:'Salah', qibla_help:'On iPhone: Settings > Safari > Motion & Orientation Access, then try again. The site must be opened with https.' });
Object.assign(I18N.ur, { azaan:'اذان', salah:'جماعت' });
Object.assign(I18N.hi, { azaan:'अज़ान', salah:'जमात' });
Object.assign(I18N.te, { azaan:'అజాన్', salah:'జమాత్' });
Object.assign(I18N.ar, { azaan:'الأذان', salah:'الإقامة' });
Object.assign(I18N.en, { in_progress:'Namaz in progress', current_prayer:'Current namaz', until_azaan:'left for Azaan', until_salah:'left for Salah' });
Object.assign(I18N.ur, { in_progress:'نماز جاری ہے', current_prayer:'موجودہ نماز', until_azaan:'اذان میں باقی', until_salah:'جماعت میں باقی' });
Object.assign(I18N.hi, { in_progress:'नमाज़ जारी है', current_prayer:'मौजूदा नमाज़', until_azaan:'अज़ान में बाकी', until_salah:'जमात में बाकी' });
Object.assign(I18N.te, { in_progress:'నమాజ్ జరుగుతోంది', current_prayer:'ప్రస్తుత నమాజ్', until_azaan:'అజాన్‌కు మిగిలింది', until_salah:'జమాత్‌కు మిగిలింది' });
Object.assign(I18N.ar, { in_progress: 'الصلاة جارية', current_prayer: 'الصلاة الحالية', until_azaan: 'المتبقي للأذان', until_salah: 'المتبقي للإقامة' });

// Additional translations for all 5 languages
Object.assign(I18N.en, {
  taraweeh_ground: 'Taraweeh – Ground Floor',
  taraweeh_second: 'Taraweeh – 2nd Floor',
  bank_branch: 'Branch',
  fb_email_app: 'Send it through your email app instead',
  qibla_help: 'On iPhone: Settings > Safari > Motion & Orientation Access, then try again. The site must be opened with https.',
  get_app: 'Get the app',
  get_app_text: 'Namaz timings and more, right on your phone',
  download_apk: 'Download Android app',
  iphone_steps: 'iPhone: Safari, Share, Add to Home Screen',
  last_updated: 'Last Updated'
});

Object.assign(I18N.ur, {
  taraweeh_ground: 'تراویح – گراؤنڈ فلور',
  taraweeh_second: 'تراویح – دوسری منزل',
  bank_branch: 'برانچ',
  fb_email_app: 'اس کے بجائے اپنی ای میل ایپ سے بھیجیں',
  qibla_help: 'آئی فون میں Settings > Safari > Motion & Orientation Access کھولیں اور دوبارہ کوشش کریں۔ ویب سائٹ HTTPS پر کھولیں۔',
  get_app: 'ایپ حاصل کریں',
  get_app_text: 'نماز کے اوقات اور مزید معلومات اپنے فون پر',
  download_apk: 'اینڈرائیڈ ایپ ڈاؤن لوڈ کریں',
  iphone_steps: 'آئی فون: Safari کھولیں، Share دبائیں، Add to Home Screen منتخب کریں',
  last_updated: 'آخری بار اپ ڈیٹ'
});

Object.assign(I18N.hi, {
  taraweeh_ground: 'तरावीह – ग्राउंड फ़्लोर',
  taraweeh_second: 'तरावीह – दूसरी मंज़िल',
  bank_branch: 'शाखा',
  fb_email_app: 'इसके बजाय अपने ईमेल ऐप से भेजें',
  qibla_help: 'iPhone में Settings > Safari > Motion & Orientation Access खोलें और फिर कोशिश करें। वेबसाइट HTTPS पर खोलें।',
  get_app: 'ऐप प्राप्त करें',
  get_app_text: 'नमाज़ के समय और अधिक जानकारी अपने फ़ोन पर',
  download_apk: 'Android ऐप डाउनलोड करें',
  iphone_steps: 'iPhone: Safari खोलें, Share दबाएँ और Add to Home Screen चुनें',
  last_updated: 'आखिरी अपडेट'
});

Object.assign(I18N.te, {
  taraweeh_ground: 'తరావీహ్ – గ్రౌండ్ ఫ్లోర్',
  taraweeh_second: 'తరావీహ్ – రెండవ అంతస్తు',
  bank_branch: 'శాఖ',
  fb_email_app: 'దీనికి బదులుగా మీ ఇమెయిల్ యాప్ ద్వారా పంపండి',
  qibla_help: 'iPhoneలో Settings > Safari > Motion & Orientation Access తెరిచి మళ్లీ ప్రయత్నించండి. వెబ్‌సైట్‌ను HTTPSలో తెరవండి.',
  get_app: 'యాప్ పొందండి',
  get_app_text: 'నమాజ్ సమయాలు మరియు మరిన్ని వివరాలు మీ ఫోన్‌లో',
  download_apk: 'Android యాప్ డౌన్‌లోడ్ చేయండి',
  iphone_steps: 'iPhone: Safari తెరిచి Share నొక్కి Add to Home Screen ఎంచుకోండి',
  last_updated: 'చివరిగా నవీకరించబడింది'
});

Object.assign(I18N.ar, {
  taraweeh_ground: 'التراويح – الطابق الأرضي',
  taraweeh_second: 'التراويح – الطابق الثاني',
  bank_branch: 'الفرع',
  fb_email_app: 'أرسلها باستخدام تطبيق البريد الإلكتروني بدلًا من ذلك',
  qibla_help: 'على iPhone: افتح Settings > Safari > Motion & Orientation Access ثم حاول مرة أخرى. يجب فتح الموقع باستخدام HTTPS.',
  get_app: 'احصل على التطبيق',
  get_app_text: 'مواقيت الصلاة والمزيد على هاتفك',
  download_apk: 'تحميل تطبيق Android',
  iphone_steps: 'iPhone: افتح Safari، ثم Share، ثم اختر Add to Home Screen',
  last_updated: 'آخر تحديث'
});

const LANGS = [['en','English'],['ur','اردو'],['hi','हिन्दी'],['te','తెలుగు'],['ar','العربية']];
const LOCALES = { en:'en-IN', ur:'ur-IN', hi:'hi-IN', te:'te-IN', ar:'ar' };
const RTL = ['ur','ar'];
const PRAYERS = ['fajr','zuhr','asr','maghrib','isha'];
const KAABA = { lat:21.4225, lng:39.8262 };

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};
let D = null, lang = 'en', deferredPrompt = null, currentNext = null, qiblaDeg = 0;
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

function el(tag, cls, text){
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function toast(msg){
  const x = $('#toast');
  x.textContent = msg; x.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => x.classList.remove('show'), 2400);
}
function parseHM(s){
  const m = /^(\d{1,2}):(\d{2})$/.exec(s || '');
  return m ? { h:+m[1], m:+m[2] } : null;
}
function fmt12(s){
  const p = parseHM(s); if (!p) return '--';
  const ap = p.h >= 12 ? 'PM' : 'AM';
  return `${(p.h % 12) || 12}:${String(p.m).padStart(2,'0')} ${ap}`;
}
function at(base, s){
  const p = parseHM(s); if (!p) return null;
  const d = new Date(base); d.setHours(p.h, p.m, 0, 0); return d;
}

/* ---------- Theme ---------- */
function applyTheme(th){
  document.documentElement.setAttribute('data-theme', th);
  document.body.setAttribute('data-theme', th);
  $('#themeColor').setAttribute('content', th === 'dark' ? '#0a2a20' : '#0F3D2E');
}
function initTheme(){
  const saved = store.get('theme');
  const pref = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(saved || pref);
  $('#themeBtn').addEventListener('click', () => {
    const next = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next); store.set('theme', next);
  });
}

/* ---------- Language ---------- */
function buildLangPills(){
  const box = $('#langPills'); box.innerHTML = '';
  LANGS.forEach(([code, label]) => {
    const b = el('button', 'pill', label);
    b.type = 'button'; b.setAttribute('aria-pressed', String(code === lang));
    b.addEventListener('click', () => setLang(code));
    box.appendChild(b);
  });
}
function setLang(code){
  lang = I18N[code] ? code : 'en';
  store.set('lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(n => { n.placeholder = t(n.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-aria]').forEach(n => { n.setAttribute('aria-label', t(n.dataset.i18nAria)); });
  buildLangPills();
  renderDates(); renderTimings(); renderRamzan(); renderDuaHadith();
  renderAnnouncements(); renderGallery(); renderDonate(); renderContact();
  renderQiblaInfo(); tick();
}

/* ---------- Dates ---------- */

/* ---------- Dates ---------- */
function renderDates() {
    const loc = LOCALES[lang] || 'en-IN';
    const now = new Date();

    // Gregorian Date
    try {
        $('#gregDate').textContent = now.toLocaleDateString(loc, {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    } catch (e) {
        $('#gregDate').textContent = now.toDateString();
    }

    // Hijri Islamic Month Names
    const hijriMonths = [
        'Muharram',
        'Safar',
        "Rabi' al-Awwal",
        "Rabi' al-Thani",
        'Jumada al-Awwal',
        'Jumada al-Thani',
        'Rajab',
        "Sha'ban",
        'Ramadan',
        'Shawwal',
        "Dhu al-Qi'dah",
        'Dhu al-Hijjah'
    ];

    const h = new Date(
        now.getTime() + (D.hijriOffset || 0) * 864e5
    );

    try {
        const formatter = new Intl.DateTimeFormat(
            'en-u-ca-islamic-umalqura',
            {
                day: 'numeric',
                month: 'numeric',
                year: 'numeric'
            }
        );

        const parts = formatter.formatToParts(h);

        const day = parts.find(p => p.type === 'day').value;
        const month = Number(parts.find(p => p.type === 'month').value);
        const year = parts.find(p => p.type === 'year').value;

        $('#hijriDate').textContent =
            `${day} ${hijriMonths[month - 1]} ${year} AH`;

    } catch (e) {
        $('#hijriDate').textContent = 'Hijri date unavailable';
    }
}



/* ---------- Google Sheet data (timings, announcements, Ramzan, Dua/Hadith, donate) ---------- */
const TABS = [['timings','Timings',0], ['announcements','Announcements',1], ['ramzan','Ramzan',2], ['duaHadith','Dua_Hadith',3], ['donate','Donate',4]];
let S = { timings:null, offset:null, gap:null, announcements:null, ramzan:null, duas:null, hadith:null, donate:null, ok:false };

function normTime(v){
  const m = /^\s*(\d{1,2})[:.](\d{2})(?::\d{2})?\s*([AaPp][Mm])?\s*$/.exec(String(v || ''));
  if (!m) return null;
  let h = +m[1]; const mi = +m[2], ap = m[3] ? m[3].toLowerCase() : '';
  if (ap === 'pm' && h < 12) h += 12;
  if (ap === 'am' && h === 12) h = 0;
  if (h > 23 || mi > 59) return null;
  return String(h).padStart(2,'0') + ':' + String(mi).padStart(2,'0');
}
/* Proper CSV parser (handles quotes, commas and line breaks inside cells) */
function parseCSV(text){
  const rows = []; let row = [], cur = '', q = false;
  const src = String(text || '').replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++){
    const c = src[i];
    if (q){
      if (c === '"'){ if (src[i+1] === '"'){ cur += '"'; i++; } else q = false; }
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ','){ row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r'){
      if (c === '\r' && src[i+1] === '\n') i++;
      row.push(cur); cur = ''; rows.push(row); row = [];
    } else cur += c;
  }
  if (cur !== '' || row.length){ row.push(cur); rows.push(row); }
  return rows.map(r => r.map(x => x.trim())).filter(r => r.some(x => x !== ''));
}
const cell = (r, i) => (r[i] || '').trim();
function kvMap(rows){ const o = {}; rows.forEach(r => { const k = cell(r,0).toLowerCase(); if (k && k !== 'key') o[k] = cell(r,1); }); return o; }

function parseTab(name, rows){
  if (name === 'timings'){
    const times = {}, out = { times, offset:null, gap:null };
    rows.forEach(r => {
      const k = cell(r,0).toLowerCase();
      if (['fajr','zuhr','asr','maghrib','isha','jumuah'].includes(k)){
        times[k] = { azaan: normTime(cell(r,1)) || '', salah: normTime(cell(r,2)) || '' };
      } else if (k === 'maghrib_offset'){ const n = parseInt(cell(r,1), 10); if (!isNaN(n) && n >= 0 && n <= 30) out.offset = n; }
      else if (k === 'maghrib_gap'){ const n = parseInt(cell(r,1), 10); if (!isNaN(n) && n >= 0 && n <= 30) out.gap = n; }
    });
    return out;
  }
  if (name === 'announcements'){
    return rows.filter(r => cell(r,0).toLowerCase() !== 'title' && (cell(r,0) || cell(r,1)))
               .map(r => ({ title: cell(r,0), text: cell(r,1), date: cell(r,2) }));
  }
  if (name === 'ramzan') return kvMap(rows);
  if (name === 'duaHadith'){
    const out = { dua:[], hadith:[] };
    rows.forEach(r => {
      const type = cell(r,0).toLowerCase();
      if ((type === 'dua' || type === 'hadith') && (cell(r,1) || cell(r,2)))
        out[type].push({ ar: cell(r,1), en: cell(r,2), ref: cell(r,3) });
    });
    return out;
  }
  if (name === 'donate') return kvMap(rows);
  return null;
}
async function fetchTab(sheetName, gid){
  const urls = [];
  if (D.sheetPublishUrl) urls.push(`${D.sheetPublishUrl}?gid=${gid}&single=true&output=csv`);
  if (D.sheetId) urls.push(`https://docs.google.com/spreadsheets/d/${D.sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`);
  for (const u of urls){
    try {
      const res = await fetch(u, { cache:'no-store' });
      if (!res.ok) continue;
      const txt = await res.text();
      if (/^\s*<(!doctype|html)/i.test(txt)) continue;      // login page, not data
      return parseCSV(txt);
    } catch(e){}
  }
  return null;
}
async function loadSheet(){
  const cached = store.get('sheetData');
  if (cached){ try { S = Object.assign(S, JSON.parse(cached), { ok:true }); } catch(e){} }
  if (!D.sheetId && !D.sheetPublishUrl) return;
  const results = await Promise.all(TABS.map(([key, name, gid]) => fetchTab(name, gid)));
  let any = false;
  TABS.forEach(([key], i) => {
    const rows = results[i]; if (!rows) return;
    any = true;
    const p = parseTab(key, rows);
    if (key === 'timings'){ S.timings = p.times; S.offset = p.offset; S.gap = p.gap; }
    else if (key === 'duaHadith'){ S.duas = p.dua; S.hadith = p.hadith; }
    else S[key] = p;
  });
  if (any){ S.ok = true; store.set('sheetData', JSON.stringify(S)); }
  else console.warn('Google Sheet could not be loaded. Is it shared as "Anyone with the link"? Using saved or default data.');
}
function safeUrl(u){
  u = String(u || '').trim(); if (!u) return '';
  const d = /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?[^ ]*?id=)([\w-]+)/.exec(u);
  if (d) return `https://lh3.googleusercontent.com/d/${d[1]}`;
  if (/^https?:\/\//i.test(u) || /^[\w./-]+$/.test(u)) return u;
  return '';
}

/* Sunset (NOAA method). Good to about a minute. */
function sunsetDate(date, lat, lng){
  const rad = Math.PI / 180, deg = 180 / Math.PI;
  const y = date.getFullYear(), mo = date.getMonth(), d = date.getDate();
  const jd = Date.UTC(y, mo, d) / 864e5 + 2440587.5 + 0.5 - lng / 360;
  const T = (jd - 2451545) / 36525;
  const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C = Math.sin(M*rad) * (1.914602 - T*(0.004817 + 0.000014*T)) + Math.sin(2*M*rad) * (0.019993 - 0.000101*T) + Math.sin(3*M*rad) * 0.000289;
  const trueLong = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const lambda = trueLong - 0.00569 - 0.00478 * Math.sin(omega * rad);
  const sec = 21.448 - T * (46.815 + T * (0.00059 - T * 0.001813));
  const eps = 23 + (26 + sec / 60) / 60 + 0.00256 * Math.cos(omega * rad);
  const decl = Math.asin(Math.sin(eps * rad) * Math.sin(lambda * rad));
  const yy = Math.tan(eps * rad / 2) ** 2;
  const eq = 4 * deg * (yy * Math.sin(2*L0*rad) - 2*e*Math.sin(M*rad) + 4*e*yy*Math.sin(M*rad)*Math.cos(2*L0*rad)
            - 0.5*yy*yy*Math.sin(4*L0*rad) - 1.25*e*e*Math.sin(2*M*rad));
  const cosH = Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) - Math.tan(lat * rad) * Math.tan(decl);
  if (cosH < -1 || cosH > 1) return null;
  const ha = Math.acos(cosH) * deg;
  const minsUTC = 720 - 4 * (lng - ha) - eq;
  return new Date(Date.UTC(y, mo, d) + minsUTC * 60000);
}

function hmTZ(date){
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: D.timeZone || 'Asia/Kolkata', hour:'2-digit', minute:'2-digit', hour12:false }).formatToParts(date);
  const g = k => (parts.find(x => x.type === k) || {}).value || '00';
  return (g('hour') === '24' ? '00' : g('hour')) + ':' + g('minute');
}
function tmFor(date){
  const out = {};
  ['fajr','zuhr','asr','maghrib','isha','jumuah'].forEach(k => {
    const a = (D.timings || {})[k] || {}, b = (S.timings || {})[k] || {};
    out[k] = { azaan: b.azaan || a.azaan || '', salah: b.salah || a.salah || '' };
  });
  const cfg = D.maghrib || {};
  const mg = out.maghrib;
  if (!mg.azaan && cfg.auto){
    const ss = sunsetDate(date, D.lat || 17.4, D.lng || 78.41);
    if (ss){
      const off = S.offset != null ? S.offset : (cfg.offsetMinutes != null ? cfg.offsetMinutes : 3);
      mg.azaan = hmTZ(new Date(ss.getTime() + off * 60000));
    }
  }
  if (mg.azaan && !mg.salah){
    const gap = S.gap != null ? S.gap : (cfg.gapMinutes != null ? cfg.gapMinutes : 5);
    const p = parseHM(mg.azaan), mins = p.h * 60 + p.m + gap;
    mg.salah = String(Math.floor(mins / 60) % 24).padStart(2,'0') + ':' + String(mins % 60).padStart(2,'0');
  }
  return out;
}

/* ---------- Timings ---------- */
function renderTimings(){
  const box = $('#timingsGrid'); box.innerHTML = '';
  const tm = tmFor(new Date());
  const head = el('div', 'tmrow tmhead');
  head.appendChild(el('span', '', '')); head.appendChild(el('span', '', t('azaan'))); head.appendChild(el('span', '', t('salah')));
  box.appendChild(head);
  [...PRAYERS, 'jumuah'].forEach(k => {
    const r = el('div', 'tmrow' + (k === 'jumuah' ? ' jumuah' : '') + (k === currentNext ? ' next' : ''));
    r.appendChild(el('span', 'tmname', t(k)));
    const a = el('b', '', fmt12(tm[k].azaan)); a.dir = 'ltr';
    const s2 = el('b', 'salah', fmt12(tm[k].salah)); s2.dir = 'ltr';
    r.appendChild(a); r.appendChild(s2);
    box.appendChild(r);
  });
  $('#sampleNote').hidden = !D.sampleTimings || S.ok;
}
function prayersFor(base){
  const fri = base.getDay() === 5, tm = tmFor(base);
  const grace = D.nextPrayerAfterMinutes != null ? D.nextPrayerAfterMinutes : 15;
  return PRAYERS.map(k => {
    const key = (k === 'zuhr' && fri) ? 'jumuah' : k;
    const azaanAt = at(base, tm[key].azaan), salahAt = at(base, tm[key].salah);
    const first = azaanAt || salahAt, last = salahAt || azaanAt;
    if (!first) return null;
    return { key, azaan: tm[key].azaan, salah: tm[key].salah, azaanAt, salahAt, first, endAt: new Date(last.getTime() + grace * 60000) };
  }).filter(Boolean);
}

/* A prayer stays "current" until Salah time + 15 minutes. Then the next prayer is shown. */
function nextPrayer(){
  const now = new Date();
  let p = prayersFor(now).find(x => now < x.endAt);
  if (!p){
    const tom = new Date(now); tom.setDate(tom.getDate() + 1);
    p = prayersFor(tom)[0];
  }
  if (!p) return null;
  let phase = 'now', target = null;
  if (now < p.first){ phase = p.azaanAt && now < p.azaanAt ? 'azaan' : 'salah'; target = p.first; }
  else if (p.azaanAt && p.salahAt && now < p.salahAt){ phase = 'salah'; target = p.salahAt; }
  return Object.assign({}, p, { phase, target });
}
function tick(){
  if (!D) return;
  const dk = new Date().toDateString();
  if (dk !== tick.day){ tick.day = dk; renderTimings(); renderDates(); }
  const n = nextPrayer();
  const T = $('#cdTime');
  if (!n){ $('#cdName').textContent = '-'; T.textContent = '--:--:--'; $('#cdSub').textContent = ''; return; }
  if (n.key !== currentNext){ currentNext = n.key; renderTimings(); }
  $('#cdName').textContent = t(n.key);
  $('#cdSub').textContent = `${t('azaan')} ${fmt12(n.azaan)}  ·  ${t('salah')} ${fmt12(n.salah)}`;
  if (n.phase === 'now'){
    $('#cdLabel').textContent = t('current_prayer');
    T.textContent = t('in_progress'); T.classList.add('cd-text');
    $('#cdUnit').textContent = '';
    return;
  }
  T.classList.remove('cd-text');
  $('#cdLabel').textContent = t('next_prayer');
  $('#cdUnit').textContent = n.phase === 'azaan' ? t('until_azaan') : t('until_salah');
  const diff = Math.max(0, Math.floor((n.target - new Date()) / 1000));
  const hh = String(Math.floor(diff / 3600)).padStart(2,'0');
  const mm = String(Math.floor(diff % 3600 / 60)).padStart(2,'0');
  const ss = String(diff % 60).padStart(2,'0');
  T.textContent = `${hh}:${mm}:${ss}`;
}

/* ---------- Eid / Ramzan ---------- */
/* ---------- Eid / Ramzan ---------- */
function renderRamzan() {
    const g = $('#ramzanGrid'); g.innerHTML = '';
    const r = S.ramzan || D.ramzan || {};

    [
        ['sehri', t('sehri'), r.sehri],
        ['iftar', t('iftar'), r.iftar],
        ['taraweeh_ground', 'Taraweeh – Ground Floor', r.taraweeh_ground],
        ['taraweeh_second', 'Taraweeh – 2nd Floor', r.taraweeh_second]
    ].forEach(([k, label, value]) => {
        const c = el('div', 'cream');
        c.appendChild(el('b', '', label));
        c.appendChild(el('span', 'muted small', value ? value : t('tba')));
        g.appendChild(c);
    });
}

/* ---------- Dua and Hadith ---------- */
function dayOfYear(){
  const n = new Date();
  return Math.floor((n - new Date(n.getFullYear(), 0, 0)) / 864e5);
}
function renderDuaHadith(){
  const box = $('#duaHadith'); box.innerHTML = '';
  const doy = dayOfYear();
  const sets = [['dua', S.duas && S.duas.length ? S.duas : D.duas], ['hadith', S.hadith && S.hadith.length ? S.hadith : D.hadith]];
  sets.forEach(([k, list], i) => {
    if (!list || !list.length) return;
    const it = list[doy % list.length];
    const wrap = el('div');
    if (box.children.length) wrap.style.marginTop = '14px';
    const h = el('b', '', t(k)); h.style.color = 'var(--gold)'; wrap.appendChild(h);
    if (it.ar) wrap.appendChild(el('div', 'ar', it.ar));
    if (it.en){ const en = el('div', '', it.en); en.dir = 'ltr'; en.style.textAlign = 'start'; wrap.appendChild(en); }
    if (it.ref){ const rf = el('div', 'muted small', it.ref); rf.dir = 'ltr'; rf.style.textAlign = 'start'; wrap.appendChild(rf); }
    box.appendChild(wrap);
  });
}

/* ---------- Announcements ---------- */
function renderAnnouncements(){
  const box = $('#announcements'); box.innerHTML = '';
  const list = S.announcements != null ? S.announcements : (D.announcements || []);
  if (!list.length){ box.appendChild(el('p', 'muted', t('no_ann'))); return; }
  list.forEach(a => {
    const n = el('div', 'note');
    if (a.title) n.appendChild(el('b', '', a.title));
    if (a.text) n.appendChild(el('span', '', a.text));
    if (a.date) n.appendChild(el('small', '', a.date));
    box.appendChild(n);
  });
}

/* ---------- Qibla ---------- */
function qiblaBearing(lat, lng){
  const r = x => x * Math.PI / 180;
  const dl = r(KAABA.lng - lng);
  const y = Math.sin(dl) * Math.cos(r(KAABA.lat));
  const x = Math.cos(r(lat)) * Math.sin(r(KAABA.lat)) - Math.sin(r(lat)) * Math.cos(r(KAABA.lat)) * Math.cos(dl);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
function renderQiblaInfo(msgKey){
  if (!$('#qiblaInfo')) return;
  $('#qiblaInfo').textContent = t('qibla_info').replace('{deg}', Math.round(qiblaDeg));
  const m = $('#qiblaMsg'); if (!m) return;
  m.textContent = msgKey ? t(msgKey) + (msgKey === 'qibla_denied' ? ' ' + t('qibla_help') : '') : '';
}
function rotateNeedle(deg){ $('#needle').style.transform = `rotate(${deg}deg)`; }
let gotHeading = false;
const DBG = /[?&]debug/.test(location.search);
const dbgState = { secure: window.isSecureContext, api: typeof DeviceOrientationEvent, permFn: typeof (window.DeviceOrientationEvent || {}).requestPermission, perm: '-', events: 0, absolute: '-', alpha: '-', heading: '-' };
function onOrient(e){
  dbgState.events++; dbgState.absolute = String(!!(e.absolute || e.type === 'deviceorientationabsolute')); dbgState.alpha = e.alpha == null ? 'null' : Math.round(e.alpha);
  let h = null;
  if (typeof e.webkitCompassHeading === 'number') h = e.webkitCompassHeading;
  else if (e.alpha != null && (e.absolute || e.type === 'deviceorientationabsolute')) h = 360 - e.alpha;
  if (h == null) return;
  gotHeading = true; dbgState.heading = Math.round(h);
  rotateNeedle(qiblaDeg - h);
}
async function startCompass(){
  const DOE = window.DeviceOrientationEvent;
  if (!DOE){ renderQiblaInfo('qibla_no_sensor'); return; }
  const isApple = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) && 'ontouchend' in document;
  if (typeof DOE.requestPermission === 'function'){
    let res = 'denied';
    try { res = await DOE.requestPermission(); } catch(e){ dbgState.perm = 'error: ' + e.name; }
    if (dbgState.perm === '-') dbgState.perm = res;
    if (res !== 'granted'){
      // iPhone: permission refused or not on https. Laptop and others: no compass sensor.
      renderQiblaInfo(isApple ? 'qibla_denied' : 'qibla_no_sensor'); return;
    }
  }
  if (dbgState.perm === '-') dbgState.perm = 'not needed';
  if (DBG) setInterval(() => { const m = $('#qiblaMsg'); m.style.fontFamily = 'monospace'; m.textContent = JSON.stringify(dbgState); }, 500);
  renderQiblaInfo();
  window.addEventListener('deviceorientationabsolute', onOrient, true);
  window.addEventListener('deviceorientation', onOrient, true);
  setTimeout(() => { if (!gotHeading) renderQiblaInfo('qibla_no_sensor'); }, 2500);
}
function initQibla(){
  qiblaDeg = qiblaBearing(D.lat || 17.4, D.lng || 78.41);
  rotateNeedle(qiblaDeg);   // static: shows bearing from North until compass starts
  $('#qiblaBtn').addEventListener('click', startCompass);
}

/* ---------- Gallery ---------- */
function renderGallery(){
  const g = $('#galleryGrid'); g.innerHTML = '';
  const list = D.gallery || [];
  if (!list.length){
    for (let i = 0; i < 4; i++) g.appendChild(el('div', 'ph', t('photo')));
    return;
  }
  list.forEach(p => {
    const b = el('button', 'gal'); b.type = 'button';
    const img = document.createElement('img');
    img.src = p.src; img.alt = p.alt || ''; img.loading = 'lazy';
    b.appendChild(img);
    b.addEventListener('click', () => {
      $('#lightboxImg').src = p.src; $('#lightboxImg').alt = p.alt || '';
      const d = $('#lightbox'); if (d.showModal) d.showModal();
    });
    g.appendChild(b);
  });
}

/* ---------- Donate ---------- */
function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt)
            .then(() => toast(t('copied')), () => toast(txt));
    } else {
        toast(txt);
    }
}

function renderDonate() {
    const c = $('#donateCard');
    c.innerHTML = '';

    const base = D.donate || {};
    const bb = base.bank || {};
    const sd = S.donate || {};

    const d = {
        title: sd.title || base.title || '',
        text: sd.text || base.text || '',
        image: sd.image || base.image || '',
        qr: sd.qr || base.qr || '',
        upi: sd.upi || base.upi || '',
        payee: sd.payee || base.payee || D.name
    };

    const b = {
        accountName: sd.account_name || bb.accountName || '',
        bank: sd.bank || bb.bank || '',
        account: sd.account_number || bb.account || '',
        ifsc: sd.ifsc || bb.ifsc || ''
    };

    const hasBank = b.account || b.bank || b.ifsc || b.accountName;
    const img = safeUrl(d.image);
    const qr = safeUrl(d.qr);

    if (!img && !qr && !d.upi && !hasBank && !d.title && !d.text) {
        c.appendChild(el('p', 'muted', t('tba')));
        return;
    }
    // Images side by side
    const imageRow = el('div', 'donate-images');

    function addDonateImage(src, alt) {
        if (!src) return;

        const i = document.createElement('img');
        i.src = src;
        i.alt = alt;
        i.className = 'donate-img';
        i.loading = 'lazy';

        i.style.width = '100%';
        i.style.height = 'auto';
        i.style.maxWidth = '100%';
        i.style.objectFit = 'contain';
        i.style.objectPosition = 'center center';
        i.style.borderRadius = '14px';
        i.style.display = 'block';
        i.style.justifySelf = 'center';
        i.style.margin = '0';
        i.style.padding = '0';

        i.addEventListener('click', () => {
            $('#lightboxImg').src = src;
            $('#lightboxImg').alt = alt;
            const dialog = $('#lightbox');
            if (dialog.showModal) dialog.showModal();
        });

        imageRow.appendChild(i);
    }

    addDonateImage(img, d.title || 'Donate');
    addDonateImage(qr, 'UPI QR');

    if (imageRow.children.length) {
        c.appendChild(imageRow);
    }

    if (d.title) {
        c.appendChild(el('h3', '', d.title));
    }

    if (d.text) {
        c.appendChild(el('p', 'donate-text', d.text));
    }
    // UPI details


    if (d.upi) {
        const info = el('div', 'donate-info');

        info.appendChild(el('b', '', t('upi_id')));

        const upiRow = el('div', 'upi-row');

        const upiText = el('span', 'upi-text', d.upi);
        upiRow.appendChild(upiText);

        const cp = el('button', 'btn small-btn', t('copy'));
        cp.type = 'button';
        cp.addEventListener('click', () => copyText(d.upi));
        upiRow.appendChild(cp);

        const pay = el('a', 'btn small-btn', t('pay_upi'));

        const params = new URLSearchParams();
        params.set('pa', d.upi.trim());
        params.set('pn', d.payee || 'Masjid-e-Nadeema');
        params.set('cu', 'INR');

        pay.href = 'upi://pay?' + params.toString();
        pay.target = '_self';
        pay.rel = 'noopener';

        upiRow.appendChild(pay);
        info.appendChild(upiRow);
        c.appendChild(info);
    }
    // Bank details
    const bankInfo = el('div', 'bank-info');

    const bankGrid = el('div', 'bank-grid');

    const bankDetails = [
        ['Account Name', b.accountName],
        ['Bank', 'Indian Bank'],
        ['Branch', 'Tolichowki Branch'],
        ['IFSC Code', b.ifsc],
        ['Account Number', b.account]
    ];

    bankDetails.forEach(([label, value]) => {
        if (!value) return;

        const line = el('div', 'kv');
        line.appendChild(el('span', '', label));
        line.appendChild(el('b', '', value));

        if (label === 'Account Number') {
            line.classList.add('account-number');
        }

        bankGrid.appendChild(line);
    });

    bankInfo.appendChild(bankGrid);

    if (bankGrid.children.length) {
        c.appendChild(bankInfo);
    }

    // Donate extra photos (up to 6)
    const photos = base.photos || [];

    if (photos.length) {
        const photoGrid = el('div', 'donate-photos');

        photos.slice(0, 6).forEach(photo => {
            const item = el('div', 'donate-photo-item');

            const image = document.createElement('img');
            image.src = safeUrl(photo.image);
            image.alt = photo.name || 'Masjid Donation';
            image.loading = 'lazy';

            image.addEventListener('click', () => {
                $('#lightboxImg').src = image.src;
                $('#lightboxImg').alt = image.alt;

                const dialog = $('#lightbox');
                if (dialog.showModal) dialog.showModal();
            });

            item.appendChild(image);

            if (photo.name) {
                item.appendChild(
                    el('div', 'donate-photo-name', photo.name)
                );
            }

            if (image.src) {
                photoGrid.appendChild(item);
            }
        });

        if (photoGrid.children.length) {
            c.appendChild(photoGrid);
        }
    }
}
/* ---------- Contact (shown only if filled) ---------- */
function renderContact(){
  const c = D.contact || {}, box = $('#contactCard'); box.innerHTML = '';
  const rows = [['imam', c.imam], ['phone', c.phone], ['email', c.email]].filter(r => r[1]);
  $('#contactBlock').hidden = rows.length === 0;
  rows.forEach(([k, v]) => {
    const line = el('div', 'kv');
    line.appendChild(el('span', '', t(k) + ': '));
    if (k === 'phone'){ const a = el('a', '', v); a.href = 'tel:' + v.replace(/\s+/g, ''); line.appendChild(a); }
    else if (k === 'email'){ const a = el('a', '', v); a.href = 'mailto:' + v; line.appendChild(a); }
    else line.appendChild(document.createTextNode(v));
    box.appendChild(line);
  });
}

/* ---------- Feedback (Fast FormSubmit) ---------- */

/* ---------- Feedback (Optimized Fast Submit) ---------- */

function showMailFallback(box, email, name, message) {
    box.querySelectorAll('.mail-fallback').forEach(n => n.remove());

    const body = `${message}\n\n${name ? '- ' + name : ''}`.trim();

    const a = el('a', 'mail-fallback', t('fb_email_app'));
    a.href = `mailto:${email}?subject=${encodeURIComponent('Masjid-e-Nadeema website feedback')}&body=${encodeURIComponent(body)}`;

    a.style.display = 'inline-block';
    a.style.marginTop = '8px';
    a.style.fontWeight = '600';

    box.appendChild(document.createElement('br'));
    box.appendChild(a);
}

function initFeedback() {
    const form = $('#feedbackForm');
    const status = $('#fbStatus');
    const btn = $('#fbSend');

    if (!form || !status || !btn) return;

    let sending = false;

    const setStatus = (msg, cls) => {
        status.textContent = msg;
        status.className = 'small ' + (cls || '');
    };

    form.addEventListener('submit', async e => {
        e.preventDefault();

        if (sending) return;
        if ($('#fbHoney').value) return;

        const message = $('#fbMsg').value.trim();
        const name = $('#fbName').value.trim();

        if (!message) {
            setStatus(t('fb_empty'), 'err');
            return;
        }

        const email = (D.feedbackEmail || '').trim();

        if (!email || email.startsWith('yourname@')) {
            setStatus(t('fb_error'), 'err');
            return;
        }

        sending = true;
        btn.disabled = true;

        const oldText = btn.textContent;
        btn.textContent = t('sending');
        setStatus(t('sending'));

        const payload = {
            name: name || 'Anonymous',
            message,
            _subject: 'Masjid-e-Nadeema website feedback',
            _template: 'table',
            _captcha: 'false'
        };

        try {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 900000);

            const request = fetch(
                'https://formsubmit.co/ajax/' + encodeURIComponent(email),
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload),
                    signal: controller.signal
                }
            );

            const res = await request;
            clearTimeout(timeout);

            const data = await res.json().catch(() => ({}));

            if (res.ok && (data.success === true || data.success === 'true')) {
                setStatus(t('sent'), 'ok');
                form.reset();
            } else {
                setStatus(t('fb_error'), 'err');
                showMailFallback(status, email, name, message);
            }

        } catch (err) {
            console.error('Feedback error:', err);
            setStatus(t('fb_error'), 'err');
            showMailFallback(status, email, name, message);

        } finally {
            sending = false;
            btn.disabled = false;
            btn.textContent = oldText;
        }
    });
}


/* ---------- Share and install ---------- */
function initShareInstall(){
  $('#shareBtn').addEventListener('click', async () => {
    const data = { title: D.name, text: `${D.name}, ${D.address}`, url: location.href };
    if (navigator.share){ try { await navigator.share(data); } catch(e){} }
    else if (navigator.clipboard){ navigator.clipboard.writeText(location.href).then(() => toast(t('link_copied'))); }
    else toast(location.href);
  });
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; });
  $('#installBtn').addEventListener('click', async () => {
    if (deferredPrompt){ deferredPrompt.prompt(); try { await deferredPrompt.userChoice; } catch(e){} deferredPrompt = null; }
    else toast(t('install_help'));
  });
  if ('serviceWorker' in navigator){ window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {})); }
  $('#lightboxClose').addEventListener('click', () => $('#lightbox').close());
}

/* ---------- Start ---------- */
async function init(){
  initTheme();
  try {
    const res = await fetch('data.json', { cache:'no-cache' });
    D = await res.json();
  } catch(e){
    document.body.insertBefore(el('p', 'block', 'Could not load data.json'), $('main'));
    return;
  }
  document.title = `${D.name} | ${D.address}`;
  $('#brandEn').textContent = D.name; $('#brandUr').textContent = D.nameUr || '';
  $('#heroName').textContent = D.name; $('#heroAddress').textContent = D.address;
  $('#footName').textContent = D.name; $('#footAddr').textContent = D.address;
    const q = encodeURIComponent(D.mapQuery || D.address);

    $('#directionsBtn').href =
        `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=driving`;

    $('#directionsBtn').removeAttribute('target');

  initFeedback(); initShareInstall();
  setLang(store.get('lang') || 'en');
  const refresh = () => { renderTimings(); renderRamzan(); renderDuaHadith(); renderAnnouncements(); renderDonate(); tick(); };
  loadSheet().then(refresh);
  setInterval(() => loadSheet().then(refresh), 15 * 60 * 1000);
  setInterval(tick, 1000);
  setInterval(renderDates, 60000);
}
init();
