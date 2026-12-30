/* features.js - Sun times, Madrasa and classes, Ramzan special, Eid card, Get the app, About and committee.
   Also removes "Pay with UPI" buttons and the Location (map) section.
   Everything is filled and switched on/off from the Google Sheet tabs:
   Switches, Classes, Ramzan Chart, Eid, Committee.
   Load it AFTER script.js and extras.js. */
'use strict';

/* ---------- 1. Words in 5 languages ---------- */
Object.assign(I18N.en, { sun_times: 'Sun times', sunrise: 'Sunrise', zawal: 'Zawal', sunset: 'Sunset', classes_title: 'Madrasa and classes', admission: 'Admission', call: 'Call', approx: 'approx', ramzan_title: 'Ramzan', ramzan_starts_in: 'starts in', days_word: 'days', iftar_in: 'Iftar in', sehri_ends_in: 'Sehri ends in', roza: 'Roza', chart_btn: 'View 30-day chart', date_word: 'Date', eid_namaz_1: 'Eid namaz (1st)', eid_namaz_2: 'Eid namaz (2nd)', place: 'Place', fitra: 'Fitra', committee_title: 'About and committee', get_app: 'Get the app', get_app_text: 'Namaz timings and more, right on your phone', download_apk: 'Download Android app', iphone_steps: 'iPhone: Safari, Share, Add to Home Screen' });
Object.assign(I18N.ur, { sun_times: 'سورج کے اوقات', sunrise: 'طلوع آفتاب', zawal: 'زوال', sunset: 'غروب آفتاب', classes_title: 'مدرسہ اور کلاسیں', admission: 'داخلہ', call: 'کال کریں', approx: 'تقریباً', ramzan_title: 'رمضان', ramzan_starts_in: 'شروع ہونے میں', days_word: 'دن', iftar_in: 'افطار میں باقی', sehri_ends_in: 'سحری ختم ہونے میں', roza: 'روزہ', chart_btn: 'تیس دن کا چارٹ دیکھیں', date_word: 'تاریخ', eid_namaz_1: 'عید نماز (پہلی)', eid_namaz_2: 'عید نماز (دوسری)', place: 'جگہ', fitra: 'فطرہ', committee_title: 'ہمارے بارے میں اور کمیٹی', get_app: 'ایپ حاصل کریں', get_app_text: 'نماز کے اوقات اور بہت کچھ آپ کے فون پر', download_apk: 'اینڈرائیڈ ایپ ڈاؤن لوڈ کریں', iphone_steps: 'آئی فون: سفاری میں شیئر، پھر ہوم اسکرین میں شامل کریں' });
Object.assign(I18N.hi, { sun_times: 'सूर्य के समय', sunrise: 'सूर्योदय', zawal: 'ज़वाल', sunset: 'सूर्यास्त', classes_title: 'मदरसा और कक्षाएँ', admission: 'प्रवेश', call: 'कॉल करें', approx: 'लगभग', ramzan_title: 'रमज़ान', ramzan_starts_in: 'शुरू होने में', days_word: 'दिन', iftar_in: 'इफ़्तार में बाकी', sehri_ends_in: 'सहरी ख़त्म होने में', roza: 'रोज़ा', chart_btn: '30 दिन का चार्ट देखें', date_word: 'तारीख़', eid_namaz_1: 'ईद की नमाज़ (पहली)', eid_namaz_2: 'ईद की नमाज़ (दूसरी)', place: 'जगह', fitra: 'फ़ितरा', committee_title: 'हमारे बारे में और कमेटी', get_app: 'ऐप पाएँ', get_app_text: 'नमाज़ के समय और बहुत कुछ आपके फ़ोन पर', download_apk: 'एंड्रॉइड ऐप डाउनलोड करें', iphone_steps: 'आईफ़ोन: सफ़ारी में शेयर, फिर होम स्क्रीन पर जोड़ें' });
Object.assign(I18N.te, { sun_times: 'సూర్య సమయాలు', sunrise: 'సూర్యోదయం', zawal: 'జవాల్', sunset: 'సూర్యాస్తమయం', classes_title: 'మదరసా మరియు తరగతులు', admission: 'ప్రవేశం', call: 'కాల్ చేయండి', approx: 'సుమారు', ramzan_title: 'రమజాన్', ramzan_starts_in: 'ప్రారంభానికి', days_word: 'రోజులు', iftar_in: 'ఇఫ్తార్‌కు మిగిలింది', sehri_ends_in: 'సహరీ ముగియడానికి', roza: 'ఉపవాసం', chart_btn: '30 రోజుల చార్ట్ చూడండి', date_word: 'తేదీ', eid_namaz_1: 'ఈద్ నమాజ్ (మొదటి)', eid_namaz_2: 'ఈద్ నమాజ్ (రెండవ)', place: 'స్థలం', fitra: 'ఫిత్రా', committee_title: 'మా గురించి మరియు కమిటీ', get_app: 'యాప్ పొందండి', get_app_text: 'నమాజ్ సమయాలు మరియు మరిన్ని మీ ఫోన్‌లో', download_apk: 'ఆండ్రాయిడ్ యాప్ డౌన్‌లోడ్ చేయండి', iphone_steps: 'ఐఫోన్: సఫారిలో షేర్, ఆపై హోమ్ స్క్రీన్‌కు జోడించండి' });
Object.assign(I18N.ar, { sun_times: 'أوقات الشمس', sunrise: 'الشروق', zawal: 'الزوال', sunset: 'الغروب', classes_title: 'المدرسة والدروس', admission: 'التسجيل', call: 'اتصال', approx: 'تقريبًا', ramzan_title: 'رمضان', ramzan_starts_in: 'يبدأ بعد', days_word: 'أيام', iftar_in: 'المتبقي للإفطار', sehri_ends_in: 'المتبقي لانتهاء السحور', roza: 'الصيام', chart_btn: 'عرض جدول 30 يومًا', date_word: 'التاريخ', eid_namaz_1: 'صلاة العيد (الأولى)', eid_namaz_2: 'صلاة العيد (الثانية)', place: 'المكان', fitra: 'الفطرة', committee_title: 'عنا واللجنة', get_app: 'حمّل التطبيق', get_app_text: 'مواقيت الصلاة والمزيد على هاتفك', download_apk: 'تنزيل تطبيق أندرويد', iphone_steps: 'آيفون: في سفاري اضغط مشاركة ثم إضافة إلى الشاشة الرئيسية' });

var LOC_F = {
    ur: { days: ['پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ', 'اتوار'], to: function (a, b) { return a + ' سے ' + b + ' تک'; }, after: function (p) { return p + ' کے بعد'; }, before: function (p) { return p + ' سے پہلے'; } },
    hi: { days: ['सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार', 'रविवार'], to: function (a, b) { return a + ' से ' + b + ' तक'; }, after: function (p) { return p + ' के बाद'; }, before: function (p) { return p + ' से पहले'; } },
    te: { days: ['సోమవారం', 'మంగళవారం', 'బుధవారం', 'గురువారం', 'శుక్రవారం', 'శనివారం', 'ఆదివారం'], to: function (a, b) { return a + ' నుండి ' + b + ' వరకు'; }, after: function (p) { return p + ' తర్వాత'; }, before: function (p) { return p + ' ముందు'; } },
    ar: { days: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'], to: function (a, b) { return 'من ' + a + ' إلى ' + b; }, after: function (p) { return 'بعد ' + p; }, before: function (p) { return 'قبل ' + p; } }
};
var EID_NAMES_F = {
    'eid ul-fitr': { ur: 'عید الفطر', hi: 'ईद उल-फ़ित्र', te: 'ఈద్ ఉల్ ఫిత్ర్', ar: 'عيد الفطر' },
    'eid ul-adha': { ur: 'عید الاضحیٰ', hi: 'ईद उल-अज़हा', te: 'ఈద్ ఉల్ అజ్హా', ar: 'عيد الأضحى' }
};
function wordF(w) {
    var k = String(w).toLowerCase();
    var di = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].indexOf(k);
    if (di >= 0 && LOC_F[lang]) return LOC_F[lang].days[di];
    if (['fajr', 'zuhr', 'asr', 'maghrib', 'isha', 'jumuah'].indexOf(k) >= 0) return t(k);
    return w;
}
function phraseF(text) {                       // "Monday to Saturday", "Asr to Maghrib", "After Fajr"
    text = String(text || '').trim();
    if (!text || lang === 'en' || !LOC_F[lang]) return text;
    var m = /^(\w+)\s+to\s+(\w+)$/i.exec(text); if (m) return LOC_F[lang].to(wordF(m[1]), wordF(m[2]));
    m = /^after\s+(\w+)$/i.exec(text); if (m) return LOC_F[lang].after(wordF(m[1]));
    m = /^before\s+(\w+)$/i.exec(text); if (m) return LOC_F[lang].before(wordF(m[1]));
    return text;
}

/* ---------- 2. Read the new sheet tabs ---------- */
TABS.push(['switches', 'Switches', 10], ['classes', 'Classes', 6], ['ramzanChart', 'Ramzan Chart', 7], ['eid', 'Eid', 8], ['committee', 'Committee', 9]);

function dayNumF(d) { return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; }
function sheetDayF(v) {                        // "2027-03-10" or "10/03/2027"
    v = String(v || '').trim();
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(v); if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5;
    m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/.exec(v); if (m) return Date.UTC(+m[3], +m[2] - 1, +m[1]) / 864e5;
    return null;
}
function dateFromDayF(n) { var d = new Date(n * 864e5); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); }

(function () {
    var baseParseTab = parseTab;
    parseTab = function (name, rows) {
        if (name === 'timings') {                                  // sunrise / zawal / sunset typed in the sheet
            var tOut = baseParseTab(name, rows), man = {};
            rows.forEach(function (r) {
                var k = cell(r, 0).toLowerCase();
                if (k === 'sunrise' || k === 'zawal' || k === 'sunset') { var v = normTime(cell(r, 1)); if (v) man[k] = v; }
            });
            S.sunManual = man;
            return tOut;
        }
        if (name === 'switches' || name === 'eid') return kvMap(rows);
        if (name === 'classes') {
            var list = [], phone = '';
            rows.forEach(function (r, i) {
                var nm = cell(r, 0);
                if (i === 0 && nm.toLowerCase() === 'class') return;
                if (nm.toLowerCase() === 'phone') { phone = cell(r, 1); return; }
                if (nm) list.push({ name: nm, days: cell(r, 1), time: cell(r, 2) });
            });
            return { rows: list, phone: phone };
        }
        if (name === 'ramzanChart') {
            var chart = {};
            rows.forEach(function (r) {
                var n = parseInt(cell(r, 0), 10);
                if (n >= 1 && n <= 30) chart[n] = { date: cell(r, 1), sehri: normTime(cell(r, 2)) || '', iftar: normTime(cell(r, 3)) || '' };
            });
            return chart;
        }
        if (name === 'committee') {
            var out = [];
            rows.forEach(function (r, i) {
                if (i === 0 && cell(r, 0).toLowerCase() === 'name') return;
                if (cell(r, 0)) out.push({ name: cell(r, 0), role: cell(r, 1), phone: cell(r, 2) });
            });
            return out;
        }
        return baseParseTab(name, rows);
    };
})();

function swF(key, def) { var v = (S.switches || {})[key]; return (v === undefined || v === '') ? def : v; }
function yesF(v) { return /^(yes|y|true|1|haan|ha)$/i.test(String(v || '').trim()); }

/* ---------- 3. Sun times (Hyderabad) ---------- */
function sunF(date) {
    var lat = D.lat || 17.4, lng = D.lng || 78.41, rad = Math.PI / 180, deg = 180 / Math.PI;
    var y = date.getFullYear(), mo = date.getMonth(), d = date.getDate();
    var jd = Date.UTC(y, mo, d) / 864e5 + 2440587.5 + 0.5 - lng / 360, T = (jd - 2451545) / 36525;
    var L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360, M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    var e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    var C = Math.sin(M * rad) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * rad) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * rad) * 0.000289;
    var om = 125.04 - 1934.136 * T, lam = L0 + C - 0.00569 - 0.00478 * Math.sin(om * rad);
    var sec = 21.448 - T * (46.815 + T * (0.00059 - T * 0.001813));
    var eps = 23 + (26 + sec / 60) / 60 + 0.00256 * Math.cos(om * rad);
    var decl = Math.asin(Math.sin(eps * rad) * Math.sin(lam * rad)), yy = Math.tan(eps * rad / 2) ** 2;
    var eq = 4 * deg * (yy * Math.sin(2 * L0 * rad) - 2 * e * Math.sin(M * rad) + 4 * e * yy * Math.sin(M * rad) * Math.cos(2 * L0 * rad) - 0.5 * yy * yy * Math.sin(4 * L0 * rad) - 1.25 * e * e * Math.sin(2 * M * rad));
    var cosH = Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) - Math.tan(lat * rad) * Math.tan(decl);
    if (cosH < -1 || cosH > 1) return null;
    var ha = Math.acos(cosH) * deg, noon = 720 - 4 * lng - eq, base = Date.UTC(y, mo, d);
    function hm(mins) {
        var parts = new Intl.DateTimeFormat('en-GB', { timeZone: D.timeZone || 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date(base + mins * 60000));
        var g = function (k) { return (parts.find(function (p) { return p.type === k; }) || {}).value || '00'; };
        return (g('hour') === '24' ? '00' : g('hour')) + ':' + g('minute');
    }
    return { rise: hm(noon - 4 * ha), noon: hm(noon), set: hm(noon + 4 * ha) };
}

/* ---------- 4. Hijri date for India (same rule as extras.js) ---------- */
function afterMaghribF(now) { var mg = tmFor(now).maghrib, t0 = mg && at(now, mg.azaan); return !!t0 && now >= t0; }
function uqF(d) {
    try {
        var p = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(d);
        var g = function (k) { return p.find(function (x) { return x.type === k; }).value; };
        return { day: Number(g('day')), month: Number(g('month')), year: Number(g('year')) };
    } catch (e) { return null; }
}
function hijriF(now) {
    var plus = afterMaghribF(now) ? 1 : 0, eff = dayNumF(now) + plus;
    var tbl = (S.hijriTable && S.hijriTable.length) ? S.hijriTable : (typeof HIJRI_DEFAULT_U !== 'undefined' ? HIJRI_DEFAULT_U : []);
    var cur = null; tbl.forEach(function (e) { if (e.start <= eff) cur = e; });
    if (cur) { var day = eff - cur.start + 1; if (day >= 1 && day <= 30) return { day: day, month: cur.month, year: cur.year }; }
    return uqF(new Date(now.getTime() + ((D.hijriOffset || 0) + plus) * 864e5));
}
function ramzanStartF(now) {
    var today = dayNumF(now), best = null;
    (S.hijriTable || []).forEach(function (e) { if (e.month === 9 && e.start + 30 > today && (best === null || e.start < best)) best = e.start; });
    if (best !== null) return best;
    for (var i = 0; i < 420; i++) {
        var g = new Date(now.getTime() + i * 864e5), u = uqF(new Date(g.getTime() + (D.hijriOffset || 0) * 864e5));
        if (u && u.month === 9 && u.day === 1) return dayNumF(g);
    }
    return null;
}

/* ---------- 5. Page sections ---------- */
(function () {
    var css = document.createElement('style');
    css.textContent =
        '.fx-row{padding:10px 14px;border-bottom:1px solid var(--line)}.fx-row.alt{background:var(--cream)}' +
        '.fx-line{display:flex;justify-content:space-between;gap:8px}' +
        '.fx-bar{background:var(--green);color:#fff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px}' +
        '.fx-rz{background:var(--green);color:#fff;border-radius:16px;padding:16px;text-align:center}' +
        '.fx-rz small{color:#cfe3d9}.fx-rz .big{font-size:30px;font-weight:600;font-variant-numeric:tabular-nums;direction:ltr}' +
        '.fx-rz .gold{color:var(--gold);font-weight:600}' +
        '[data-theme="dark"] .fx-rz{background:#000;border:1px solid var(--gold)}[data-theme="dark"] .fx-rz small{color:var(--sub)}' +
        '.fx-chart{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}' +
        '.fx-chart th,.fx-chart td{padding:6px 8px;text-align:center;border-bottom:1px solid var(--line)}' +
        '.fx-chart tr.today{background:var(--gold);color:var(--on-gold);font-weight:700}' +
        '.fx-details summary{cursor:pointer;font-weight:600;padding:10px 0 4px;color:var(--ink)}' +
        '.fx-pair{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.fx-pair>div{background:var(--soft);border-radius:10px;padding:8px 10px}' +
        '.fx-committee{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}' +
        '.sun-times-container{width:100%;display:flex;flex-direction:column;align-items:center!important;justify-content:center;margin:0 auto;text-align:center}' +
        '.sun-times-container h2{text-align:center}' +
        '.sun-times-cards{display:flex;flex-direction:row;justify-content:center!important;align-items:stretch;gap:12px;width:100%;margin:0 auto}' +
        '.sun-times-cards .tm{flex:1 1 0;max-width:180px;min-width:0}';
    document.head.appendChild(css);
})();

function ensureSectionsF() {
    if (document.getElementById('sunSection')) return;
    function mk(id) { var s = document.createElement('section'); s.className = 'block'; s.id = id; s.hidden = true; return s; }
    var timings = document.querySelector('#timings');
    var sun = mk('sunSection'), classes = mk('classesSection'), eid = mk('eidSection');
    timings.after(sun); sun.after(classes); classes.after(eid);
    var cd = document.querySelector('.countdown'), cdSec = cd && cd.closest('section');
    var rz = mk('ramzanSpecial'); if (cdSec) cdSec.parentNode.insertBefore(rz, cdSec); else timings.before(rz);
    var two = document.querySelector('section.two');
    var app = mk('appSection'), com = mk('committeeSection');
    if (two) { two.parentNode.insertBefore(app, two); two.after(com); } else { document.querySelector('main').appendChild(app); document.querySelector('main').appendChild(com); }
}

function renderSunF() {
    var sec = document.getElementById('sunSection');

    // Automatic Hyderabad Sun Times
    var auto = sunF(new Date()) || {};

    var vals = [
        ['sunrise', auto.rise],
        ['zawal', auto.noon],
        ['sunset', auto.set]
    ];

    sec.innerHTML = '';

    if (!vals.some(function (v) { return v[1]; })) {
        sec.hidden = true;
        return;
    }

    var wrap = el('div', 'sun-times-container');
    wrap.appendChild(el('h2', '', t('sun_times')));

    var g = el('div', 'sun-times-cards');

    vals.forEach(function (x) {
        if (!x[1]) return;

        var c = el('div', 'tm');
        c.appendChild(document.createTextNode(t(x[0])));

        var b = el('b', '', fmt12(x[1]));
        b.dir = 'ltr';

        c.appendChild(b);
        g.appendChild(c);
    });

    wrap.appendChild(g);
    sec.appendChild(wrap);
    sec.hidden = false;
}

function approxF(time) {
    var m = /^(\w+)\s+to\s+(\w+)$/i.exec(String(time || '').trim());
    if (!m) return '';
    var a = m[1].toLowerCase(), b = m[2].toLowerCase(), tm = tmFor(new Date());
    if (!tm[a] || !tm[b]) return '';
    var from = tm[a].salah || tm[a].azaan, to = tm[b].azaan;
    return (from && to) ? t('approx') + ' ' + fmt12(from) + ' - ' + fmt12(to) : '';
}

function renderClassesF() {
    var sec = document.getElementById('classesSection'), data = S.classes || { rows: [], phone: '' };
    var rows = data.rows.filter(function (r) { return r.days || r.time; });
    sec.innerHTML = '';
    if (!rows.length) { sec.hidden = true; return; }
    sec.appendChild(el('h2', '', t('classes_title')));
    var card = el('div', 'card'); card.style.padding = '0'; card.style.overflow = 'hidden';
    rows.forEach(function (r, i) {
        var row = el('div', 'fx-row' + (i % 2 ? ' alt' : ''));
        var l1 = el('div', 'fx-line'); l1.appendChild(el('b', '', r.name)); l1.appendChild(el('b', '', phraseF(r.time))); row.appendChild(l1);
        var l2 = el('div', 'fx-line muted small'); l2.appendChild(el('span', '', phraseF(r.days)));
        var ap = approxF(r.time); if (ap) { var s2 = el('span', '', ap); s2.dir = 'ltr'; l2.appendChild(s2); }
        row.appendChild(l2); card.appendChild(row);
    });
    var tel = String(data.phone || '').replace(/[^\d+]/g, '');
    if (tel) {
        var bar = el('div', 'fx-bar'); var sp = el('span', '', t('admission') + ': '); var ph = el('span', '', data.phone); ph.dir = 'ltr'; sp.appendChild(ph); bar.appendChild(sp);
        var a = el('a', 'btn gold', t('call')); a.href = 'tel:' + tel; a.style.padding = '6px 18px'; bar.appendChild(a); card.appendChild(bar);
    }
    sec.appendChild(card); sec.hidden = false;
}

/* Ramzan special */
var rzTargetF = null;
function minusF(hm, mins) { var p = parseHM(hm); if (!p) return ''; var x = (p.h * 60 + p.m - mins + 1440) % 1440; return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); }
function localeF() { return (typeof LOCALES !== 'undefined' && LOCALES[lang]) || 'en-IN'; }
function shortDateF(d) { try { return d.toLocaleDateString(localeF(), { day: 'numeric', month: 'short' }); } catch (e) { return d.toDateString(); } }

function renderRamzanF() {
    var sec = document.getElementById('ramzanSpecial'), old = document.querySelector('#ramzanBlock');
    var on = yesF(swF('show_ramzan', 'no'));
    if (old) old.style.display = on ? '' : 'none';
    sec.innerHTML = ''; rzTargetF = null;
    if (!on) { sec.hidden = true; return; }
    var now = new Date(), h = hijriF(now);
    if (!h) { sec.hidden = true; return; }
    var box = el('div', 'fx-rz');

    if (h.month !== 9) {
        var start = (h.month < 9) ? ramzanStartF(now) : null, days = start === null ? 0 : start - dayNumF(now);
        if (days <= 0) { sec.hidden = true; return; }
        box.appendChild(el('small', '', t('ramzan_title') + ' ' + h.year + ' ' + t('ramzan_starts_in')));
        box.appendChild(el('div', 'big gold', days + ' ' + t('days_word')));
        box.appendChild(el('small', '', shortDateF(dateFromDayF(start))));
        sec.appendChild(box); sec.hidden = false; return;
    }

    var after = afterMaghribF(now), dayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (after ? 1 : 0));
    var chart = S.ramzanChart || {}, roza = h.day;
    function times(n, date) {
        var row = chart[n] || {}, tm = tmFor(date);
        var sehriStr = row.sehri || minusF(tm.fajr.azaan, 10), iftarStr = row.iftar || tm.maghrib.azaan;
        return { sehriStr: sehriStr, iftarStr: iftarStr, sehri: at(date, sehriStr), iftar: at(date, iftarStr) };
    }
    var A = times(roza, dayDate), C = times(roza + 1, new Date(dayDate.getTime() + 864e5)), labelKey, target;
    if (A.sehri && now < A.sehri) { labelKey = 'sehri_ends_in'; target = A.sehri; }
    else if (A.iftar && now < A.iftar) { labelKey = 'iftar_in'; target = A.iftar; }
    else { labelKey = 'sehri_ends_in'; target = C.sehri; }
    rzTargetF = target;

    box.appendChild(el('small', '', t('ramzan_title') + ' · ' + t('roza') + ' ' + roza));
    box.appendChild(el('div', '', t(labelKey))).style.color = '#cfe3d9';
    var big = el('div', 'big', '--:--:--'); big.id = 'rzTime'; box.appendChild(big);
    var sub = el('small', '', t('sehri') + ' ' + fmt12(A.sehriStr) + '  ·  ' + t('iftar') + ' ' + fmt12(A.iftarStr)); sub.dir = 'ltr'; box.appendChild(sub);
    sec.appendChild(box);

    var det = el('details', 'fx-details'); det.appendChild(el('summary', '', t('chart_btn')));
    var tb = el('table', 'fx-chart'), hr = el('tr');
    ['roza', 'date_word', 'sehri', 'iftar'].forEach(function (k) { hr.appendChild(el('th', '', t(k))); });
    tb.appendChild(hr);
    for (var n = 1; n <= 30; n++) {
        var d = new Date(dayDate.getTime() + (n - roza) * 864e5), tm = times(n, d), row = chart[n] || {};
        var tr = el('tr', n === roza ? 'today' : '');
        var dateTxt = row.date ? (sheetDayF(row.date) !== null ? shortDateF(dateFromDayF(sheetDayF(row.date))) : row.date) : shortDateF(d);
        [String(n), dateTxt, fmt12(tm.sehriStr), fmt12(tm.iftarStr)].forEach(function (v) { tr.appendChild(el('td', '', v)); });
        tb.appendChild(tr);
    }
    det.appendChild(tb); sec.appendChild(det); sec.hidden = false;
}
setInterval(function () {
    if (!rzTargetF) return;
    var node = document.getElementById('rzTime'); if (!node) return;
    var diff = Math.floor((rzTargetF - new Date()) / 1000);
    if (diff < 0) { renderRamzanF(); return; }
    node.textContent = String(Math.floor(diff / 3600)).padStart(2, '0') + ':' + String(Math.floor(diff % 3600 / 60)).padStart(2, '0') + ':' + String(diff % 60).padStart(2, '0');
}, 1000);

/* Eid card */
function renderEidF() {
    var sec = document.getElementById('eidSection'), e = S.eid || {};
    sec.innerHTML = '';
    if (!yesF(swF('show_eid', 'no'))) { sec.hidden = true; return; }
    var eidDay = sheetDayF(e.date);
    if (eidDay !== null && dayNumF(new Date()) > eidDay) { sec.hidden = true; return; }      // hides the day after Eid
    if (!e.eid_name && !e.date && !e.namaz_1 && !e.namaz_2 && !e.fitra) { sec.hidden = true; return; }
    var card = el('div', 'card');
    var nm = e.eid_name || '', loc = EID_NAMES_F[nm.toLowerCase()];
    var head = el('div', 'fx-line'); head.appendChild(el('b', '', (lang !== 'en' && loc && loc[lang]) ? loc[lang] : nm));
    if (eidDay !== null) {
        var dt; try { dt = dateFromDayF(eidDay).toLocaleDateString(localeF(), { weekday: 'long', day: 'numeric', month: 'long' }); } catch (x) { dt = e.date; }
        head.appendChild(el('span', 'muted small', dt));
    }
    card.appendChild(head);
    var pair = el('div', 'fx-pair');
    [['eid_namaz_1', e.namaz_1], ['eid_namaz_2', e.namaz_2]].forEach(function (x) {
        if (!x[1]) return; var c = el('div'); c.appendChild(el('div', 'muted small', t(x[0]))); var b = el('b', '', x[1]); b.dir = 'ltr'; c.appendChild(b); pair.appendChild(c);
    });
    if (pair.children.length) card.appendChild(pair);
    var info = el('div', 'small'); info.style.marginTop = '8px';
    if (e.place) info.appendChild(el('div', '', t('place') + ': ' + e.place));
    if (e.fitra) info.appendChild(el('div', '', t('fitra') + ': ' + e.fitra));
    if (e.note) info.appendChild(el('div', 'muted', e.note));
    if (info.children.length) card.appendChild(info);
    sec.appendChild(card); sec.hidden = false;
}

/* About and Committee */
function renderCommitteeF() {
    var sec = document.getElementById('committeeSection');
    var list = S.committee || [];

    sec.innerHTML = '';

    // ABOUT MASJID E NADEEMA

    // ABOUT MASJID E NADEEMA - ROYAL ISLAMIC DESIGN

    var about = el('div', 'card about-card');


    const aboutHeadingTranslations = {
        en: {
            kicker: '✦ OUR MASJID ✦',
            title: 'About Masjid e Nadeema',
            subtitle: 'A Place of Worship, Knowledge & Unity'
        },
        ur: {
            kicker: '✦ ہماری مسجد ✦',
            title: 'مسجد ندیمہ کے بارے میں',
            subtitle: 'عبادت، علم اور اتحاد کا مرکز'
        },
        hi: {
            kicker: '✦ हमारी मस्जिद ✦',
            title: 'मस्जिद-ए-नदीमा के बारे में',
            subtitle: 'इबादत, ज्ञान और एकता का केंद्र'
        },
        te: {
            kicker: '✦ మా మస్జిద్ ✦',
            title: 'మస్జిద్-ఎ-నదీమా గురించి',
            subtitle: 'ప్రార్థన, జ్ఞానం మరియు ఐక్యతకు నిలయం'
        },
        ar: {
            kicker: '✦ مسجدنا ✦',
            title: 'عن مسجد نديمة',
            subtitle: 'مكان للعبادة والعلم والوحدة'
        }
    };

    const aboutHeading = aboutHeadingTranslations[lang] || aboutHeadingTranslations.en;

    about.appendChild(el('div', 'about-kicker', aboutHeading.kicker));

    about.appendChild(el('h2', 'about-title', aboutHeading.title));

    about.appendChild(el('div', 'about-divider'));

    about.appendChild(el('h3', 'about-subtitle', aboutHeading.subtitle));


    const aboutTranslations = {
        en: {
            intro: 'Masjid e Nadeema is more than a place of worship. It is a place where faith grows, knowledge is shared and the community comes together.',
            description: 'Through daily prayers, Islamic learning and community activities, we strive to strengthen faith, brotherhood and unity.'
        },
        ur: {
            intro: 'مسجد ندیمہ عبادت کی جگہ سے بڑھ کر ہے۔ یہ وہ مقام ہے جہاں ایمان پروان چڑھتا ہے، علم بانٹا جاتا ہے اور پوری برادری ایک ساتھ جمع ہوتی ہے۔',
            description: 'روزانہ کی نمازوں، اسلامی تعلیم اور اجتماعی سرگرمیوں کے ذریعے ہم ایمان، بھائی چارے اور اتحاد کو مضبوط بنانے کی کوشش کرتے ہیں۔'
        },
        hi: {
            intro: 'मस्जिद-ए-नदीमा केवल इबादत की जगह नहीं है। यह एक ऐसी जगह है जहाँ ईमान बढ़ता है, ज्ञान साझा किया जाता है और समुदाय एक साथ आता है।',
            description: 'रोज़ाना की नमाज़, इस्लामी शिक्षा और सामुदायिक गतिविधियों के ज़रिए हम ईमान, भाईचारे और एकता को मज़बूत करने का प्रयास करते हैं।'
        },
        te: {
            intro: 'మస్జిద్-ఎ-నదీమా కేవలం ప్రార్థనా స్థలం మాత్రమే కాదు. ఇక్కడ విశ్వాసం పెరుగుతుంది, జ్ఞానం పంచబడుతుంది మరియు సమాజం ఒక్కటిగా కలుస్తుంది.',
            description: 'రోజువారీ నమాజులు, ఇస్లామిక్ విద్య మరియు సామాజిక కార్యక్రమాల ద్వారా విశ్వాసం, సోదరభావం మరియు ఐక్యతను బలోపేతం చేయడానికి మేము కృషి చేస్తున్నాము.'
        },
        ar: {
            intro: 'مسجد نديمة ليست مجرد مكان للعبادة، بل هي مكان ينمو فيه الإيمان، ويتبادل فيه الناس العلم، ويجتمع فيه أفراد المجتمع.',
            description: 'من خلال الصلوات اليومية والتعليم الإسلامي والأنشطة المجتمعية، نسعى إلى تعزيز الإيمان والأخوة والوحدة.'
        }
    };

    const aboutText = aboutTranslations[lang] || aboutTranslations.en;

    about.appendChild(el('p', 'about-intro', aboutText.intro));
    about.appendChild(el('p', 'about-description', aboutText.description));


    
const aboutFooterTranslations = {
  en: 'Faith  •  Knowledge  •  Brotherhood',
  ur: 'ایمان  •  علم  •  بھائی چارہ',
  hi: 'ईमान  •  ज्ञान  •  भाईचारा',
  te: 'విశ్వాసం  •  జ్ఞానం  •  సోదరభావం',
  ar: 'الإيمان  •  العلم  •  الأخوة'
};

about.appendChild(el(
  'div',
  'about-footer',
  aboutFooterTranslations[lang] || aboutFooterTranslations.en
));


    sec.appendChild(about);


    // MANAGING COMMITTEE - GOOGLE SHEET
    if (yesF(swF('show_committee', 'no')) && list.length) {

        sec.appendChild(el('h2', '', t('committee_title')));

        list.forEach(function (m) {
            var card = el('div', 'card fx-committee');
            var left = el('div');

            left.appendChild(el('b', '', m.name));

            if (m.role) {
                left.appendChild(el('div', 'muted small', m.role));
            }

            card.appendChild(left);

            var tel = String(m.phone || '').replace(/[^\d+]/g, '');

            if (tel) {
                var a = el('a', 'btn gold', t('call'));
                a.href = 'tel:' + tel;
                a.style.padding = '6px 16px';
                card.appendChild(a);
            }

            sec.appendChild(card);
        });
    }

    sec.hidden = false;
}

/* Get the app */
function renderAppF() {
    var sec = document.getElementById('appSection');
    sec.innerHTML = '';
    var inApp = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true || (document.referrer || '').indexOf('android-app://') === 0;
    if (!yesF(swF('show_app_card', 'yes')) || inApp) { sec.hidden = true; return; }
    var ua = navigator.userAgent, android = /Android/i.test(ua), ios = /iPhone|iPad|iPod/i.test(ua);
    var link = '/download-apk';
    sec.appendChild(el('h2', '', t('get_app')));
    var card = el('div', 'card'); card.style.textAlign = 'center';
    card.appendChild(el('b', '', 'Masjid-e-Nadeema'));
    var p = el('p', 'muted small', t('get_app_text')); p.style.margin = '4px 0 10px'; card.appendChild(p);
    if (!ios) {
        var a = el('a', 'btn gold', t('download_apk'));
        a.href = link;
        a.setAttribute('download', 'Masjid-e-Nadeema.apk');
        card.appendChild(a);
    }
    if (!android) { var q = el('p', 'muted small', t('iphone_steps')); q.style.marginTop = '10px'; card.appendChild(q); }
    sec.appendChild(card); sec.hidden = false;
}

/* Add ?debug=1 to the website link to see which sheet tabs loaded */
var SHEET_STATUS_F = {};
function showSheetDebugF() {
    if (!/[?&]debug/.test(location.search)) return;
    var box = document.getElementById('sheetDebugF');
    if (!box) { box = document.createElement('pre'); box.id = 'sheetDebugF'; box.style.cssText = 'font-size:11px;white-space:pre-wrap;margin:12px 16px;padding:8px;background:#fff8;border:1px solid #999;border-radius:8px'; document.body.appendChild(box); }
    var url = (D && D.sheetPublishUrl) ? D.sheetPublishUrl.slice(-30) : '(no publish link)';
    var lines = Object.keys(SHEET_STATUS_F).map(function (k) { return k + ': ' + SHEET_STATUS_F[k]; });
    box.textContent = 'Sheet status ' + new Date().toLocaleTimeString() + '\npublish link ends: ' + url + '\n' + (lines.join('\n') || '(nothing loaded)') + '\nIf FAILED: Share the sheet as "Anyone with the link: Viewer", or use the /pub link in data.json';
}

/* ---------- 6. Put everything together ---------- */
function renderFeaturesF() {
    if (typeof D === 'undefined' || !D) return;
    try {
        ensureSectionsF();
        var map = document.querySelector('#mapFrame'); if (map && map.closest('section')) map.closest('section').style.display = 'none';   // Location removed
        renderSunF(); renderClassesF(); renderRamzanF(); renderEidF();
        renderCommitteeF(); renderAppF();
    } catch (err) { console.warn('features.js', err); }
}
(function () {
    var baseRenderRamzan = renderRamzan;                       // called on every language change and refresh
    renderRamzan = function () { baseRenderRamzan(); renderFeaturesF(); };

    var baseRenderDonate = renderDonate;                       // remove the "Pay with UPI" buttons (UPI ID and Copy stay)
    renderDonate = function () {
        baseRenderDonate();
        document.querySelectorAll('#donateCard a.btn, #donateCard a[href^="upi:"], #donateCard a[href^="intent:"]').forEach(function (a) { a.remove(); });
    };

    var baseFetchTab = fetchTab;                               // remember which sheet tab loaded and which failed
    fetchTab = async function (sheetName, gid) {
        var rows = await baseFetchTab(sheetName, gid);
        SHEET_STATUS_F[sheetName] = rows ? 'ok (' + rows.length + ' rows)' : 'FAILED';
        return rows;
    };

    var baseLoadSheet = loadSheet;
    loadSheet = async function () {
        // a "pubhtml" link (Publish to web > Web page) cannot give data: use the "/pub" link instead
        if (D && D.sheetPublishUrl) D.sheetPublishUrl = String(D.sheetPublishUrl).trim().replace(/\/pub(html)?(\?.*)?$/i, '/pub');
        SHEET_STATUS_F = {};
        var r = await baseLoadSheet.apply(this, arguments);
        renderFeaturesF(); renderDonate(); showSheetDebugF();
        return r;
    };

    setInterval(function () { renderFeaturesF(); }, 60000);
})();

