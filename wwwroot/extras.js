/* extras.js - Donate photos + removes Dua/Hadith and Announcements.
   Load it AFTER script.js and update.js. */
'use strict';

/* 1. Dua/Hadith and Announcements are removed from the page, so these do nothing now */
function renderDuaHadith() { }
function renderAnnouncements() { }

/* 2. Donate: the existing look stays exactly as it is, a photo strip is added under it */
function addDonatePhotos() {
    const card = document.querySelector('#donateCard');
    if (!card || typeof D === 'undefined' || !D) return;
    const old = card.querySelector('.donate-photos');
    if (old) old.remove();

    const list = ((D.donate || {}).photos || []).slice(0, 6);      // maximum 6 photos
    if (!list.length) return;

    const box = document.createElement('div');
    box.className = 'donate-photos';
    list.forEach(function (p) {
        const src = typeof p === 'string' ? p : (p && (p.image || p.src));
        const alt = (p && p.alt) || 'Donate photo';
        if (!src) return;
        const img = document.createElement('img');
        img.src = src; img.alt = alt; img.loading = 'lazy';
        img.addEventListener('error', function () { img.remove(); });   // photo not uploaded yet: hide it
        img.addEventListener('click', function () {                     // tap to open big
            const lb = document.querySelector('#lightbox'), li = document.querySelector('#lightboxImg');
            if (!lb || !li) return;
            li.src = src; li.alt = alt;
            if (lb.showModal) lb.showModal();
        });
        box.appendChild(img);
    });
    card.appendChild(box);
}

(function () {
    const baseRenderDonate = renderDonate;        // keep the donate code you already have
    renderDonate = function () {
        baseRenderDonate();
        addDonatePhotos();
    };
})();


/* 3. HIJRI DATE FOR INDIA (moon sighting)
   - The first day of each Islamic month comes from the Google Sheet tab "Hijri"
     (columns: year, month, month_name, starts_on).
   - The Islamic day changes at Maghrib.
   - If the sheet has no month for today, the Umm al-Qura calendar + hijriOffset (data.json) is used. */
var HIJRI_NAMES_U = {
  en: ['Muharram','Safar',"Rabi' al-Awwal","Rabi' al-Thani",'Jumada al-Awwal','Jumada al-Thani','Rajab',"Sha'ban",'Ramadan','Shawwal',"Dhu al-Qi'dah",'Dhu al-Hijjah'],
  ur: ['محرم','صفر','ربیع الاول','ربیع الثانی','جمادی الاول','جمادی الثانی','رجب','شعبان','رمضان','شوال','ذیقعدہ','ذوالحجہ'],
  hi: ['मुहर्रम','सफ़र','रबी-उल-अव्वल','रबी-उस-सानी','जमादी-उल-अव्वल','जमादी-उस-सानी','रजब','शाबान','रमज़ान','शव्वाल','ज़ुल-क़ादा','ज़ुल-हिज्जा'],
  te: ['ముహర్రం','సఫర్','రబీ ఉల్ అవ్వల్','రబీ ఉస్ సానీ','జమాదిల్ అవ్వల్','జమాదిస్ సానీ','రజబ్','షాబాన్','రమజాన్','షవ్వాల్','జిల్‌ఖాదా','జిల్‌హిజ్జా'],
  ar: ['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة']
};
var HIJRI_SUFFIX_U = { en:'AH', ur:'ھ', hi:'हिजरी', te:'హిజ్రీ', ar:'هـ' };

function parseDayU(v){                       // "2027-01-09" or "09/01/2027" -> day number
  v = String(v || '').trim();
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(v);
  if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5;
  m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/.exec(v);
  if (m) return Date.UTC(+m[3], +m[2] - 1, +m[1]) / 864e5;
  return null;
}
var HIJRI_DEFAULT_U = [{ year:1448, month:7, start: parseDayU('2026-12-11') }];   // Rajab 1448 began on 11 Dec 2026 in India

/* the sheet tab "Hijri" is read together with the other tabs; Announcements and Dua_Hadith are no longer needed */
for (let i = TABS.length - 1; i >= 0; i--){ if (TABS[i][0] === 'announcements' || TABS[i][0] === 'duaHadith') TABS.splice(i, 1); }
TABS.push(['hijriTable', 'Hijri', 5]);

(function(){
  const baseParseTab = parseTab;
  parseTab = function(name, rows){
    if (name !== 'hijriTable') return baseParseTab(name, rows);
    const out = [];
    rows.forEach(function(r, i){
      if (i === 0 && isNaN(parseInt(cell(r,0), 10))) return;                  // header row
      const year = parseInt(cell(r,0), 10), month = parseInt(cell(r,1), 10), start = parseDayU(cell(r,3));
      if (year && month >= 1 && month <= 12 && start != null) out.push({ year: year, month: month, start: start });
    });
    out.sort(function(a, b){ return a.start - b.start; });
    return out;
  };

  function dayNumberU(d){ return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; }
  function afterMaghribU(now){
    const mg = tmFor(now).maghrib;
    const t0 = mg && at(now, mg.azaan);
    return !!t0 && now >= t0;
  }

  function hijriIndiaU(now){
    const plus = afterMaghribU(now) ? 1 : 0;                                   // Islamic day starts at Maghrib
    const eff = dayNumberU(now) + plus;
    const table = (S.hijriTable && S.hijriTable.length) ? S.hijriTable : HIJRI_DEFAULT_U;
    let cur = null;
    table.forEach(function(e){ if (e.start <= eff) cur = e; });
    if (cur){
      const day = eff - cur.start + 1;
      if (day >= 1 && day <= 30) return { day: day, month: cur.month, year: cur.year };
    }
    // no month entered for today: Umm al-Qura calendar with hijriOffset
    try {
      const h = new Date(now.getTime() + ((D.hijriOffset || 0) + plus) * 864e5);
      const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day:'numeric', month:'numeric', year:'numeric' }).formatToParts(h);
      const get = function(t){ return parts.find(function(p){ return p.type === t; }).value; };
      return { day: Number(get('day')), month: Number(get('month')), year: get('year') };
    } catch(e){ return null; }
  }

  const baseRenderDates = renderDates;
  renderDates = function(){
    baseRenderDates();
    if (!D) return;
    const box = document.querySelector('#hijriDate');
    const h = box && hijriIndiaU(new Date());
    if (!h) return;
    const names = HIJRI_NAMES_U[lang] || HIJRI_NAMES_U.en;
    box.textContent = h.day + ' ' + names[h.month - 1] + ' ' + h.year + ' ' + (HIJRI_SUFFIX_U[lang] || 'AH');
  };

  const baseLoadSheet = loadSheet;                                             // redraw the date after the sheet loads
  loadSheet = async function(){ const r = await baseLoadSheet.apply(this, arguments); renderDates(); return r; };

  setInterval(function(){ if (D) renderDates(); }, 60000);                     // check every minute (for Maghrib)
})();

/* 4. LIVE CLOCK in the top banner (12-hour, with seconds) */

/* LIVE CLOCK - Date ke side mein */
(function () {

    Object.assign(I18N.en, { current_time: 'Current Time' });
    Object.assign(I18N.ur, { current_time: 'موجودہ وقت' });
    Object.assign(I18N.hi, { current_time: 'अभी का समय' });
    Object.assign(I18N.te, { current_time: 'ప్రస్తుత సమయం' });
    Object.assign(I18N.ar, { current_time: 'الوقت الآن' });

    const css = document.createElement('style');

    css.textContent = `
        .date-time-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            width: 100%;
            margin: 12px auto;
        }

        .date-time-row .dates {
            min-width: 0;
            margin: 0 !important;
        }

        .live-clock {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            min-width: 0;
            padding: 12px 8px;
            margin: 0;
            border-radius: 12px;
            border: 1px solid var(--line);
            background: var(--soft);
            text-align: center;
        }

        .live-clock .lc-label {
            color: var(--sub);
            font-size: 10px;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .live-clock .lc-time {
            color: var(--ink);
            font-size: 25px;
            font-weight: 700;
            line-height: 1.4;
            white-space: nowrap;
            font-variant-numeric: tabular-nums;
            direction: ltr;
        }

        .live-clock .lc-ap {
            color: var(--ink);
            font-size: 12px;
            font-weight: 600;
        }

        .live-clock .clock-live {
            color: white;
            background: var(--ink);
            font-size: 9px;
            padding: 3px 9px;
            border-radius: 20px;
            margin-top: 3px;
        }

        @media (max-width: 480px) {
            .date-time-row {
                gap: 6px;
            }

            .live-clock {
                padding: 9px 4px;
            }

            .live-clock .lc-time {
                font-size: 17px;
            }

            .live-clock .lc-label {
                font-size: 9px;
            }
        }
    `;

    document.head.appendChild(css);

    const hero = document.querySelector('.hero');
    const dates = hero?.querySelector('.dates');

    if (!hero || !dates) return;

    const row = document.createElement('div');
    row.className = 'date-time-row';

    const clock = document.createElement('div');
    clock.className = 'live-clock';

    clock.innerHTML = `
        <div class="lc-label" id="lcLabel"></div>
        <div class="lc-time">
            <span id="lcTime">--:--:--</span>
            <span class="lc-ap" id="lcAp"></span>
        </div>
        
    `;

    dates.parentNode.insertBefore(row, dates);
    row.appendChild(dates);
    row.appendChild(clock);

    function pad(n) {
        return String(n).padStart(2, '0');
    }

    function tickClock() {

        // Actual time se 1 minute 30 seconds aage
        const d = new Date(Date.now() + 90 * 1000);

        let h = d.getHours();
        const ap = h >= 12 ? 'PM' : 'AM';

        h = h % 12 || 12;

        document.getElementById('lcTime').textContent =
            pad(h) + ':' +
            pad(d.getMinutes()) + ':' +
            pad(d.getSeconds());

        document.getElementById('lcAp').textContent = ap;

        document.getElementById('lcLabel').textContent =
            t('current_time');
    }

    tickClock();
    setInterval(tickClock, 1000);

})();

/* 5. AUTOMATIC REFRESH - the page updates itself, no need to press refresh.
      - sheet data, dates and timings are re-read when you come back to the page, when the internet returns, and every 5 minutes
      - if a new version of the website is published, the page reloads itself (only when you are not typing) */
(function(){
  const FILES = ['index.html', 'script.js', 'extras.js', 'style.css'];
  let signature = null, lastRun = 0, busy = false;

  async function siteSignature(){
    const parts = [];
    for (const f of FILES){
      try {
        const r = await fetch(f + '?_=' + Date.now(), { method:'HEAD', cache:'no-store' });
        parts.push(r.headers.get('etag') || r.headers.get('last-modified') || '');
      } catch(e){ return null; }
    }
    const sig = parts.join('|');
    return /[^|]/.test(sig) ? sig : null;
  }

  function userIsBusy(){
    const msg = document.querySelector('#fbMsg'), nm = document.querySelector('#fbName');
    return !!((msg && msg.value) || (nm && nm.value) || document.querySelector('dialog[open]'));
  }

  async function refreshNow(){
    if (typeof D === 'undefined' || !D || busy) return;
    busy = true; lastRun = Date.now();
    try {
      await loadSheet();
      renderDates(); renderTimings(); renderRamzan(); renderDonate(); tick();
      const sig = await siteSignature();
      if (sig){
        if (signature === null) signature = sig;
        else if (sig !== signature && !userIsBusy()){
          let last = 0; try { last = +sessionStorage.getItem('autoReloadAt') || 0; } catch(e){}
          if (Date.now() - last > 30 * 60 * 1000){            // at most once in 30 minutes
            try { sessionStorage.setItem('autoReloadAt', String(Date.now())); } catch(e){}
            location.reload();
          }
        }
      }
    } catch(e){ console.warn('Auto refresh failed', e); }
    finally { busy = false; }
  }

  document.addEventListener('visibilitychange', function(){ if (!document.hidden && Date.now() - lastRun > 30000) refreshNow(); });
  window.addEventListener('focus', function(){ if (Date.now() - lastRun > 30000) refreshNow(); });
  window.addEventListener('online', refreshNow);
  setInterval(function(){ if (!document.hidden) refreshNow(); }, 5 * 60 * 1000);
  setTimeout(function(){ siteSignature().then(function(s){ if (s && signature === null) signature = s; }); }, 3000);   // remember this version
})();