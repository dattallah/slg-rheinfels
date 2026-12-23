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

  /* ---------- Termine 2027 (Quelle: GMX-Kalender der SLG, Stand 23.12.2026) ---------- */
  var YEAR = 2027;
  var TYPES = {
    pesch:   { title: 'Pesch',                  time: '19:00–22:00 Uhr', place: 'Köln-Pesch · Kurzwaffe 25 m Präzision' },
    peschSa: { title: 'Pesch Samstag',          time: '15:00–18:00 Uhr', place: 'Köln-Pesch · Mehrdistanz', cat: 'pesch' },
    ald:     { title: 'Aldenhoven',             time: '19:00–21:00 Uhr', place: 'Schieß Sport Centrum Aldenhoven · Mehrdistanz' },
    aldLw:   { title: 'Aldenhoven + Langwaffe', time: '19:00–21:00 Uhr', place: 'Aldenhoven · Mehrdistanz und Langwaffe 100 m', cat: 'ald' },
    flinte:  { title: 'Flinte',                 time: '',                place: 'Ahrweiler (Tontaube)' },
    verein:  { title: '',                       time: '',                place: '' }
  };
  // [Monat, Tag, Typ, optional: Uhrzeit/Titel]
  var RAW = [
    [1,9,'peschSa'],[1,11,'pesch'],[1,13,'ald'],[1,18,'pesch'],[1,25,'pesch'],[1,27,'aldLw'],
    [2,1,'pesch'],[2,8,'pesch'],[2,10,'ald'],[2,13,'peschSa'],[2,22,'pesch'],[2,24,'aldLw'],
    [3,8,'pesch'],[3,10,'ald'],[3,13,'peschSa'],[3,22,'pesch'],[3,24,'aldLw'],[3,27,'flinte','09:00–13:00 Uhr'],
    [4,3,'peschSa','12:00–15:00 Uhr'],[4,12,'pesch'],[4,14,'ald'],[4,19,'pesch'],[4,26,'pesch'],[4,28,'aldLw'],
    [5,8,'peschSa'],[5,10,'pesch'],[5,12,'ald'],[5,24,'pesch'],[5,26,'aldLw'],
    [6,5,'flinte','09:00–13:00 Uhr'],[6,7,'pesch'],[6,9,'ald'],[6,12,'verein','Sommerfest'],[6,12,'peschSa'],[6,21,'pesch'],[6,23,'aldLw'],
    [7,5,'pesch'],[7,10,'peschSa'],[7,19,'pesch'],[7,24,'flinte','14:00–18:00 Uhr'],[7,28,'aldLw'],
    [8,9,'pesch'],[8,14,'peschSa'],[8,23,'pesch'],[8,25,'aldLw'],[8,28,'flinte','09:00–13:00 Uhr'],
    [9,11,'flinte','14:00–18:00 Uhr'],[9,13,'pesch'],[9,15,'ald'],[9,25,'peschSa','14:00–17:00 Uhr'],[9,27,'pesch'],[9,29,'aldLw'],
    [10,4,'pesch'],[10,9,'peschSa'],[10,13,'ald'],[10,16,'peschSa','14:00–18:00 Uhr'],[10,18,'pesch'],[10,27,'aldLw'],
    [11,8,'pesch'],[11,10,'ald'],[11,13,'peschSa'],[11,22,'pesch'],[11,24,'aldLw'],
    [12,8,'aldLw'],[12,11,'verein','Weihnachtsfeier'],[12,11,'peschSa'],[12,13,'pesch'],[12,27,'pesch']
  ];
  var MONTHS = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  var WD = ['So','Mo','Di','Mi','Do','Fr','Sa'];
  var WD_LONG = ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];

  var events = RAW.map(function (r) {
    var t = TYPES[r[2]];
    var isVerein = r[2] === 'verein';
    return {
      date: new Date(YEAR, r[0] - 1, r[1]),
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
      cal.appendChild(el('p', 'empty', past ? 'Keine Termine in dieser Kategorie.' : 'Für ' + YEAR + ' stehen in dieser Kategorie keine weiteren Termine an. Der Kalender ' + (YEAR + 1) + ' folgt.'));
      return;
    }
    var currentMonth = -1, ul = null;
    list.forEach(function (e) {
      if (e.date.getMonth() !== currentMonth) {
        currentMonth = e.date.getMonth();
        var wrap = el('div', 'month');
        wrap.appendChild(el('h3', null, MONTHS[currentMonth] + ' ' + YEAR));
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
