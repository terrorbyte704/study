// Lecture 3 lab (3.3): sort components into the layers of the Android software stack

// Generic "tap the right box" sorter (local to this file).
function l03Sorter(el, u, cfg) {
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

labs.stackSort = function (el, u) {
  l03Sorter(el, u, {
    title: '🗂️ Practice: which layer of the Android stack?',
    intro: 'Tap the layer each component lives in. Watch the traps: a name containing "Manager", "Framework" or "Libraries" does not decide the layer.',
    cats: [
      { k: 'app', label: '1. Applications' }, { k: 'fw', label: '2. Application Framework' },
      { k: 'lib', label: '3a. Libraries (C/C++)' }, { k: 'rt', label: '3b. Android Runtime' }, { k: 'k', label: '4. Linux kernel' }
    ],
    items: [
      { t: 'Contacts, Phone, Browser and the Email client', c: 'app', w: 'Core apps shipped with Android sit in the top layer, next to user apps (p. 11).' },
      { t: 'Your own SMS app that replaces the built-in one', c: 'app', w: 'Third-party apps are in the Applications layer too, and they <b>can replace built-in apps</b> (p. 10).' },
      { t: 'Activity Manager', c: 'fw', w: 'A framework manager: starts, stops and resumes apps, manages the lifecycle and the back stack.' },
      { t: 'Package Manager', c: 'fw', w: 'A framework manager: installs/removes apps and keeps track of app packages.' },
      { t: 'Notification Manager', c: 'fw', w: 'A framework manager: lets every app show alerts in the status bar.' },
      { t: 'Content Providers', c: 'fw', w: 'The framework piece that shares data between apps. The database engine underneath (SQLite) is a library.' },
      { t: 'View System', c: 'fw', w: 'Framework component that provides lists, grids, text boxes, buttons and the embedded web browser.' },
      { t: 'Resource Manager', c: 'fw', w: 'Framework component that gives access to non-compiled resources (strings, graphics, layouts).' },
      { t: 'SQLite', c: 'lib', w: 'A lightweight relational database engine written in C: a <b>native library</b>, not part of the framework.' },
      { t: 'WebKit', c: 'lib', w: 'The browser engine (and embeddable web view) is a native C/C++ library.' },
      { t: 'Surface Manager', c: 'lib', w: 'Trap: despite "Manager", it is a <b>native library</b> that composites 2D/3D layers onto the display.' },
      { t: 'Media Framework', c: 'lib', w: 'Trap: despite "Framework", it is the <b>Media Libraries</b> (audio/video playback and recording) in the C/C++ layer.' },
      { t: 'OpenGL|ES and SGL', c: 'lib', w: '3D and 2D graphics engines: native libraries.' },
      { t: 'libc (the "Bionic" System C library)', c: 'lib', w: 'The standard C library tuned for embedded Linux devices: a native library.' },
      { t: 'Core Libraries (java.*, android.*, org.*)', c: 'rt', w: 'Trap: despite "Libraries", the Java core libraries belong to the <b>Android Runtime</b>, together with the Dalvik VM.' },
      { t: 'Dalvik Virtual Machine', c: 'rt', w: 'The virtual machine that runs app code: part of the Android Runtime.' },
      { t: 'WiFi, camera, display and audio drivers', c: 'k', w: 'Device drivers live in the <b>Linux kernel</b>, the abstraction layer between hardware and software.' },
      { t: 'Binder (IPC) driver', c: 'k', w: 'Interprocess communication is a kernel service (driver box in the kernel layer).' },
      { t: 'Memory and process management, network stack, security', c: 'k', w: 'The core system services Android relies on the Linux kernel for (p. 29).' },
      { t: 'Power management', c: 'k', w: 'Listed both as a kernel box and as an advantage of building on Linux (p. 30).' }
    ]
  });
};
