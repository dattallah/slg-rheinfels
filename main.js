(function () {
  'use strict';

  /* ---------- Mobile Navigation ---------- */
  var body = document.body;
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    };
    toggle.addEventListener('click', function () { setOpen(!body.classList.contains('nav-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  /* ---------- Reveal beim Scrollen ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Termine 2026 (Quelle: SLG-Kalender, Stand 28.01.2026) ---------- */
  var TYPES = {
    pesch:   { title: 'Pesch',                  time: '19:00–22:00 Uhr', place: 'Köln-Pesch · Kurzwaffe 25 m Präzision' },
    peschSa: { title: 'Pesch Samstag',          time: '15:00–18:00 Uhr', place: 'Köln-Pesch · Mehrdistanz', cat: 'pesch' },
    ald:     { title: 'Aldenhoven',             time: '19:00–21:00 Uhr', place: 'Schieß Sport Centrum Aldenhoven' },
    aldLw:   { title: 'Aldenhoven + Langwaffe', time: '19:00–21:00 Uhr', place: 'Aldenhoven · Langwaffe 100 m', cat: 'ald' },
    flinte:  { title: 'Flinte',                 time: '',                place: 'Ahrweiler (Tontaube)' },
    verein:  { title: '',                       time: '',                place: '' }
  };
  // [Monat, Tag, Typ, optional: Uhrzeit/Titel]
  var RAW = [
    [1,14,'aldLw'],[1,19,'pesch'],[1,26,'pesch'],[1,28,'ald'],
    [2,2,'pesch'],[2,7,'peschSa'],[2,11,'aldLw'],[2,16,'pesch'],[2,25,'ald'],
    [3,2,'pesch'],[3,7,'peschSa'],[3,11,'aldLw'],[3,23,'pesch'],[3,25,'ald'],
    [4,4,'flinte','ab 09:00 Uhr'],[4,6,'pesch'],[4,8,'aldLw'],[4,20,'pesch'],[4,22,'ald'],[4,25,'peschSa'],
    [5,4,'pesch'],[5,6,'aldLw'],[5,9,'peschSa'],[5,16,'flinte','ab 14:00 Uhr'],[5,18,'pesch'],[5,20,'ald'],
    [6,1,'pesch'],[6,6,'peschSa'],[6,10,'aldLw'],[6,22,'pesch'],[6,24,'ald'],
    [7,6,'pesch'],[7,8,'aldLw'],[7,11,'peschSa'],[7,18,'flinte','ab 09:00 Uhr'],[7,20,'pesch'],
    [8,3,'pesch'],[8,5,'aldLw'],[8,17,'pesch'],[8,29,'verein','Sommerfest'],
    [9,7,'pesch'],[9,9,'aldLw'],[9,12,'peschSa'],[9,21,'pesch'],[9,23,'ald'],
    [10,5,'pesch'],[10,7,'aldLw'],[10,10,'peschSa'],[10,17,'flinte','ab 14:00 Uhr'],[10,19,'pesch'],[10,21,'ald'],
    [11,2,'pesch'],[11,4,'aldLw'],[11,7,'peschSa'],[11,16,'pesch'],[11,18,'ald'],
    [12,5,'peschSa'],[12,7,'pesch'],[12,9,'aldLw'],[12,12,'verein','Weihnachtsfeier'],[12,21,'pesch']
  ];
  var MONTHS = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  var WD = ['So','Mo','Di','Mi','Do','Fr','Sa'];
  var WD_LONG = ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];

  var events = RAW.map(function (r) {
    var t = TYPES[r[2]];
    var isVerein = r[2] === 'verein';
    return {
      date: new Date(2026, r[0] - 1, r[1]),
      cat: t.cat || r[2],
      title: isVerein ? r[3] : t.title,
      time: isVerein ? '' : (r[3] || t.time),
      place: isVerein ? 'Vereinsveranstaltung' : t.place
    };
  });

  var today = new Date(); today.setHours(0, 0, 0, 0);
  var nextEvent = null;
  for (var i = 0; i < events.length; i++) { if (events[i].date >= today) { nextEvent = events[i]; break; } }

  function fmtDate(d) { return WD_LONG[d.getDay()] + ', ' + d.getDate() + '. ' + MONTHS[d.getMonth()]; }

  // Hero-Karte "Nächster Termin"
  var card = document.getElementById('next-card');
  if (card && nextEvent) {
    document.getElementById('next-what').textContent = nextEvent.title;
    document.getElementById('next-when').textContent = fmtDate(nextEvent.date) + (nextEvent.time ? ' · ' + nextEvent.time : '');
    card.hidden = false;
  }

  var cal = document.getElementById('calendar');
  var showPast = document.getElementById('show-past');
  var chips = document.querySelectorAll('.chip[data-filter]');
  var filter = 'all';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function render() {
    if (!cal) return;
    cal.textContent = '';
    var past = showPast && showPast.checked;
    var list = events.filter(function (e) {
      return (filter === 'all' || e.cat === filter) && (past || e.date >= today);
    });
    if (!list.length) {
      cal.appendChild(el('p', 'empty', past ? 'Keine Termine in dieser Kategorie.' : 'Für 2026 stehen in dieser Kategorie keine weiteren Termine an. Der Kalender 2027 folgt.'));
      return;
    }
    var currentMonth = -1, ul = null;
    list.forEach(function (e) {
      if (e.date.getMonth() !== currentMonth) {
        currentMonth = e.date.getMonth();
        var wrap = el('div', 'month');
        wrap.appendChild(el('h3', null, MONTHS[currentMonth] + ' 2026'));
        ul = el('ul', 'events');
        wrap.appendChild(ul);
        cal.appendChild(wrap);
      }
      var li = el('li', 'event ' + e.cat + (e.date < today ? ' past' : '') + (e === nextEvent ? ' is-next' : ''));
      var d = el('div', 'date');
      d.appendChild(el('b', null, String(e.date.getDate())));
      d.appendChild(el('span', null, WD[e.date.getDay()]));
      var info = el('div');
      var title = el('div', 'title', e.title);
      if (e === nextEvent) title.appendChild(el('span', 'badge-next', 'Als Nächstes'));
      info.appendChild(title);
      info.appendChild(el('div', 'meta', [e.time, e.place].filter(Boolean).join(' · ')));
      li.appendChild(d); li.appendChild(info);
      ul.appendChild(li);
    });
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      filter = c.getAttribute('data-filter');
      chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
      render();
    });
  });
  if (showPast) showPast.addEventListener('change', render);
  render();
})();
