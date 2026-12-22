// Lecture 1 lab: sort statements into web-app vs native-app advantages / disadvantages (1.2)

// Generic "tap the right box" sorter (local to this file).
function l01Sorter(el, u, cfg) {
  var order, i, first, missed, answered, pick;
  function start() { order = u.shuffle(cfg.items); i = 0; first = 0; missed = []; answered = false; pick = null; paint(); }
  function catLabel(k) { for (var j = 0; j < cfg.cats.length; j++) if (cfg.cats[j].k === k) return cfg.cats[j].label; return k; }
  function paint() {
    var h = '<div class="lab-title">' + cfg.title + '</div><div>' + cfg.intro + '</div>';
    if (i >= order.length) {
      h += '<div class="lab-out"><div class="' + (missed.length ? 'bad-msg' : 'ok-msg') + '">Done: ' + first + ' / ' + order.length + ' right on the first try.</div>';
      if (missed.length) {
        h += '<div>Review the ones you missed:</div><ul>' + missed.map(function (it) {
          return '<li>' + it.t + ' → <b>' + catLabel(it.c) + '</b>. ' + it.w + '</li>';
        }).join('') + '</ul>';
      }
      h += '</div><div class="lab-row"><button class="btn primary" data-a="r">Start again (new order)</button></div>';
      el.innerHTML = h; u.tex(el);
      el.querySelector('[data-a="r"]').onclick = start;
      return;
    }
    var it = order[i];
    h += '<div class="lab-row"><span class="tag">Statement ' + (i + 1) + ' of ' + order.length + '</span><span class="tag">First-try correct: ' + first + '</span></div>' +
      '<div class="lab-row"><b>' + it.t + '</b></div><div class="lab-row">' +
      cfg.cats.map(function (c) {
        var mark = '';
        if (answered && c.k === it.c) mark = '✅ ';
        else if (answered && c.k === pick) mark = '❌ ';
        return '<button class="btn' + (answered && c.k === it.c ? ' on' : '') + '" data-c="' + c.k + '">' + mark + c.label + '</button>';
      }).join('') + '</div><div class="lab-out">';
    if (answered) {
      h += (pick === it.c ? '<div class="ok-msg">✅ Correct: ' + catLabel(it.c) + '.</div>' :
        '<div class="bad-msg">❌ ' + (pick ? 'Not ' + catLabel(pick) + '. ' : '') + 'It is: ' + catLabel(it.c) + '.</div>') +
        '<div>Why: ' + it.w + '</div>';
    }
    h += '</div><div class="lab-row">' +
      (answered ? '<button class="btn primary" data-a="n">Next →</button>' : '<button class="btn" data-a="s">Show answer</button>') +
      '<button class="btn" data-a="r">Restart</button></div>';
    el.innerHTML = h; u.tex(el);
    Array.prototype.forEach.call(el.querySelectorAll('[data-c]'), function (b) {
      b.onclick = function () {
        if (answered) return;
        pick = b.getAttribute('data-c'); answered = true;
        if (pick === it.c) first++; else missed.push(it);
        paint();
      };
    });
    var n = el.querySelector('[data-a="n"]'); if (n) n.onclick = function () { i++; answered = false; pick = null; paint(); };
    var s = el.querySelector('[data-a="s"]'); if (s) s.onclick = function () { answered = true; pick = null; missed.push(it); paint(); };
    el.querySelector('[data-a="r"]').onclick = start;
  }
  start();
}

labs.webVsApp = function (el, u) {
  l01Sorter(el, u, {
    title: '🗂️ Practice: web app or native app, advantage or disadvantage?',
    intro: 'Tap the box each statement belongs to. You get the reason straight away; the usual exam mistake is putting a point on the wrong side.',
    cats: [
      { k: 'wa', label: '🌐 Web app: advantage' }, { k: 'wd', label: '🌐 Web app: disadvantage' },
      { k: 'na', label: '📦 Native app: advantage' }, { k: 'nd', label: '📦 Native app: disadvantage' }
    ],
    items: [
      { t: 'Can be opened from PCs, Macs, Linux, Android, iPhone and Blackberry alike.', c: 'wa', w: '<b>Universal access</b>: browsers are everywhere, so the same web content reaches every device.' },
      { t: 'Content comes from the server, so users never run an out-of-date version.', c: 'wa', w: '<b>Automatic "updates"</b> are a web-app advantage: you update once on the server.' },
      { t: 'Well-established tools and methodologies exist in many languages (Java, PHP, .NET, Ruby/Rails, CGI).', c: 'wa', w: 'Listed on the slides as a web-app advantage.' },
      { t: 'No download needed and lower development costs (mobile web site).', c: 'wa', w: 'Slide p. 24 lists "no need to download", "works on all devices" and "lower development costs" as mobile-web advantages.' },
      { t: 'Only a few weak GUI controls; no direct drawing except the HTML5 Canvas.', c: 'wd', w: 'Web apps have text field, button, checkbox, list box… "that\'s it", so this is a web-app <b>disadvantage</b>.' },
      { t: 'Cannot read files, call programs or access devices on the user\'s machine.', c: 'wd', w: 'Web apps <b>cannot interact with local resources</b>; native apps can.' },
      { t: 'Needs many technologies together: Java, HTML, HTTP, CSS, JavaScript, jQuery, XML.', c: 'wd', w: '<b>Hard to write</b> belongs to web apps (many technologies); native apps are "easier to write" (one language).' },
      { t: 'Designed for large displays with a mouse, so it is awkward on small touch screens.', c: 'wd', w: 'A web-app disadvantage; native apps are designed for small touch displays.' },
      { t: 'Offers many GUI controls (date picker, image gallery, dialog box…) comparable to desktop programming.', c: 'na', w: '<b>Many GUI controls</b> is a native-app advantage.' },
      { t: 'Supports direct drawing, so animated games are possible.', c: 'na', w: 'Direct drawing is a native-app advantage (web apps only have the HTML5 Canvas).' },
      { t: 'Can use the contacts list, local database, GPS, microphone and screen orientation.', c: 'na', w: 'Native apps <b>can interact with local resources</b> (better access to phone hardware).' },
      { t: 'Written in one language only (Java/Kotlin for Android, Swift for iPhone).', c: 'na', w: '<b>Easier to write</b>: one language, so this is a native-app advantage.' },
      { t: 'Strong distribution model through app stores, more speed and better offline capabilities.', c: 'na', w: 'Slide p. 24 lists these as the app advantages over mobile web sites.' },
      { t: 'Must be installed one phone at a time, and an Android version cannot run on iPhone, PC or Mac.', c: 'nd', w: '<b>No universal access</b> is the main native-app disadvantage.' },
      { t: 'The user has to step in to get the latest version.', c: 'nd', w: 'Native apps make updates <b>difficult to manage</b>; web apps update automatically.' }
    ]
  });
};
