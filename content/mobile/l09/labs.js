// Lecture 9 lab: run URIs through the provider's UriMatcher, then predict what getType() returns
labs.urimatch = function (el, u) {
  var A = 'content://com.paad.skeletondatabaseprovider';
  var DIR = 'vnd.android.cursor.dir/vnd.paad.elemental', ITEM = 'vnd.android.cursor.item/vnd.paad.elemental', ERR = 'throws IllegalArgumentException';
  var BANK = [
    { uri: A + '/elements', m: 'ALLROWS', why: 'the path is exactly <code>elements</code>, the pattern registered as ALLROWS (1): a request for <b>all rows</b>.' },
    { uri: A + '/elements/5', m: 'SINGLE_ROW', id: '5', why: '<code>elements/</code> followed by a number matches <code>"elements/#"</code> (SINGLE_ROW = 2): a <b>single record</b>.' },
    { uri: A + '/elements/42', m: 'SINGLE_ROW', id: '42', why: '<code>#</code> means any number, so 42 matches <code>"elements/#"</code> just like 5.' },
    { uri: A + '/elements/abc', m: 'NO_MATCH', why: '<code>#</code> only matches a <b>number</b>; <code>abc</code> is text, so neither pattern matches and the default <code>UriMatcher.NO_MATCH</code> is returned.' },
    { uri: A + '/items', m: 'NO_MATCH', why: 'only <code>elements</code> and <code>elements/#</code> were registered with <code>addURI</code>; <code>items</code> is unknown.' },
    { uri: A + '/elements/5/7', m: 'NO_MATCH', why: '<code>"elements/#"</code> has exactly one number after <code>elements/</code>; an extra segment does not fit either pattern.' },
    { uri: A, m: 'NO_MATCH', why: 'there is no path at all; both registered patterns need at least <code>elements</code>.' }
  ];
  var TYPE = { ALLROWS: DIR, SINGLE_ROW: ITEM, NO_MATCH: ERR };
  var order, pos, stage, msg, score;
  function fresh() { order = u.shuffle(BANK.map(function (_, i) { return i; })); pos = 0; score = 0; load(); }
  function load() { stage = 1; msg = ''; paint(); }
  function it() { return BANK[order[pos]]; }
  function extra(x) {
    if (x.m === 'SINGLE_ROW') return '<li>In <code>query()</code>: <code>uri.getPathSegments()</code> = ["elements", "' + x.id + '"], so <code>get(1)</code> = "' + x.id + '" and the builder appends <code>WHERE KEY_ID=' + x.id + '</code>: one row.</li>';
    if (x.m === 'ALLROWS') return '<li>In <code>query()</code>: no WHERE is appended, so the Cursor covers all rows (unless the caller passes a selection).</li>';
    return '<li>In <code>getType()</code>: the switch reaches <code>default</code> and throws <code>new IllegalArgumentException("Unsupported URI: " + uri)</code>.</li>';
  }
  function paint() {
    var x = it();
    var opts = stage === 1 ? ['ALLROWS', 'SINGLE_ROW', 'NO_MATCH'] : [DIR, ITEM, ERR];
    el.innerHTML = '<div class="lab-title">\ud83d\udd0e Predict: what does the UriMatcher return? (' + (pos + 1) + '/' + BANK.length + ', score ' + score + ')</div>' +
      '<div>Use the provider code above: <code>addURI(authority, "elements", ALLROWS)</code> and <code>addURI(authority, "elements/#", SINGLE_ROW)</code>.</div>' +
      '<pre><code style="white-space:pre-wrap;word-break:break-all">' + u.esc('uriMatcher.match(Uri.parse("' + x.uri + '"))') + '</code></pre>' +
      '<div class="lab-row"><b>' + (stage === 1 ? 'Step 1: match(uri) returns' : 'Step 2: getType(uri)') + '</b></div>' +
      '<div class="lab-row">' + opts.map(function (o) { return '<button class="btn small" data-o="' + u.esc(o) + '" style="font-family:var(--mono);white-space:normal;word-break:break-all;text-align:left">' + u.esc(o) + '</button>'; }).join('') + '</div>' +
      '<div class="lab-row"><button class="btn small" data-a="s">Show answer</button><button class="btn small primary" data-a="n">Next URI</button><button class="btn small" data-a="r">Reset</button></div>' +
      '<div class="lab-out">' + msg + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-o]'), function (b) { b.onclick = function () { pick(b.getAttribute('data-o')); }; });
    el.querySelector('[data-a="s"]').onclick = function () { stage = 3; msg = full(x); paint(); };
    el.querySelector('[data-a="n"]').onclick = function () { pos = (pos + 1) % BANK.length; load(); };
    el.querySelector('[data-a="r"]').onclick = fresh;
  }
  function full(x) {
    return '<ol class="steps"><li><b>match(uri)</b> = <code>' + x.m + '</code>: ' + x.why + '</li><li><b>getType(uri)</b> = <code>' + u.esc(TYPE[x.m]) + '</code>' +
      (x.m === 'ALLROWS' ? ' (<b>dir</b> = many rows)' : x.m === 'SINGLE_ROW' ? ' (<b>item</b> = one row)' : '') + '</li>' + extra(x) + '</ol>';
  }
  function pick(o) {
    var x = it();
    if (stage === 1) {
      if (o === x.m) { stage = 2; msg = '<div class="ok-msg">\u2705 ' + x.m + ': ' + x.why + '</div><div>Now: what does <code>getType()</code> return for this URI?</div>'; }
      else msg = '<div class="bad-msg">\u274c Not ' + o + '.</div><div>Compare the path after the authority with the two <code>addURI</code> patterns. <code>#</code> stands for one number.</div>';
    } else if (stage === 2) {
      if (o === TYPE[x.m]) { stage = 3; score++; msg = '<div class="ok-msg">\u2705 Correct!</div>' + full(x); }
      else msg = '<div class="bad-msg">\u274c Not that one.</div><div>getType switches on the match: ALLROWS \u2192 <b>dir</b> (all items), SINGLE_ROW \u2192 <b>item</b> (single item), anything else \u2192 <code>default</code> throws.</div>';
    } else msg = '<div>Done with this URI: press "Next URI".</div>' + full(x);
    paint();
  }
  fresh();
};
