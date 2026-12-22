// Lecture 13 lab: what new LatLng(lat, lng) actually stores (latitude clamped, longitude normalized to [-180, 180))
labs.latlng = function (el, u) {
  var st;
  function norm(x) { var r = ((x + 180) % 360 + 360) % 360 - 180; return r; }
  function fresh() {
    var lat = u.rand(-130, 130, 5);
    var lng = u.rand(-400, 520, 10);
    st = { lat: lat, lng: lng, sl: Math.min(90, Math.max(-90, lat)), sg: norm(lng) };
    paint(false, '');
  }
  function steps() {
    var latStep = st.lat > 90 ? '$' + st.lat + ' &gt; 90$ → clamp to $90$' :
      (st.lat < -90 ? '$' + st.lat + ' &lt; -90$ → clamp to $-90$' : '$-90 \\le ' + st.lat + ' \\le 90$ → unchanged');
    var k = Math.round((st.lng - st.sg) / 360);
    var lngStep = k === 0 ? '$-180 \\le ' + st.lng + ' &lt; 180$ → unchanged' :
      '$' + st.lng + (k > 0 ? ' - ' : ' + ') + Math.abs(k) + ' \\times 360 = ' + st.sg + '$ (now inside $[-180, 180)$)';
    return '<ol class="steps"><li><b>Given:</b> <code>new LatLng(' + st.lat + ', ' + st.lng + ')</code></li>' +
      '<li><b>Latitude (clamp to [−90, 90]):</b> ' + latStep + '</li>' +
      '<li><b>Longitude (wrap by 360 into [−180, 180)):</b> ' + lngStep + '</li>' +
      '<li><b>Answer:</b> stored point $(' + st.sl + ',\\ ' + st.sg + ')$</li></ol>';
  }
  function paint(show, msg) {
    el.innerHTML = '<div class="lab-title">🧮 Practice: what does LatLng store?</div>' +
      '<div>The code calls <code>new LatLng(' + st.lat + ', ' + st.lng + ')</code>. What latitude and longitude does the object hold?</div>' +
      '<div class="lab-row">latitude <input type="number" step="any" data-k="lat"> longitude <input type="number" step="any" data-k="lng"></div>' +
      '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show steps</button><button class="btn small" data-a="n">New numbers</button></div>' +
      '<div class="lab-out">' + (msg || '') + (show ? steps() : '') + '</div>';
    u.tex(el);
    el.querySelector('[data-a="c"]').onclick = check;
    el.querySelector('[data-a="s"]').onclick = function () { paint(true, ''); };
    el.querySelector('[data-a="n"]').onclick = fresh;
  }
  function check() {
    var a = el.querySelector('[data-k="lat"]').value.trim(), b = el.querySelector('[data-k="lng"]').value.trim();
    var ok = a !== '' && b !== '' && Math.abs(parseFloat(a) - st.sl) < 1e-6 && Math.abs(parseFloat(b) - st.sg) < 1e-6;
    var msg = ok ? '<div class="ok-msg">✅ Correct!</div>' :
      '<div class="bad-msg">❌ Not quite: latitude is clamped to [−90, 90]; longitude wraps by ±360 into [−180, 180) (180 itself becomes −180).</div>';
    paint(false, msg);
    el.querySelector('[data-k="lat"]').value = a; el.querySelector('[data-k="lng"]').value = b;
  }
  fresh();
};

// 13.4 labs: (1) trace the slide's Geocoder search code for different inputs, (2) match each line with its comment
(function () {
  var OUT = {
    ok: 'Marker added and the camera moves there',
    npe: 'Crash in the if condition (NullPointerException)',
    get0: 'Crash at addressList.get(0)',
    skip: 'The if body is skipped: nothing happens'
  };
  function code(loc, op) {
    return ['String location = ' + loc + ';',
      'List<Address> addressList = null;',
      'if (location != null ' + op + ' !location.equals("")) {',
      '    Geocoder geocoder = new Geocoder(this);',
      '    try {',
      '        addressList = geocoder.getFromLocationName(location, 1);',
      '    } catch (IOException e) {',
      '        e.printStackTrace();',
      '    }',
      '    Address address = addressList.get(0);',
      '    LatLng latLng = new LatLng(address.getLatitude(), address.getLongitude());',
      '    mMap.addMarker(new MarkerOptions().position(latLng).title(" Marker"));',
      '    mMap.animateCamera(CameraUpdateFactory.newLatLng(latLng));',
      '}'];
  }
  var L = function (n) { return 'line ' + (n + 1); };
  var BANK = [
    { loc: '"Dammam"', op: '||', env: 'Network available, backend service present.', a: 'ok', stop: 12,
      steps: [L(2) + ': <code>location != null</code> is true, so <code>||</code> is already true (the right side is not evaluated).', L(5) + ': geocoding returns a list with 1 Address for Dammam.', L(9) + '\u2013' + L(10) + ': take the first result and read its latitude/longitude.', L(11) + '\u2013' + L(12) + ': add the marker and animate the camera to it.'] },
    { loc: 'null', op: '||', env: 'Network available.', a: 'npe', stop: 2,
      steps: [L(2) + ': <code>location != null</code> is false, so with <code>||</code> Java must evaluate the right side too.', '<code>location.equals("")</code> is called on <code>null</code> \u2192 <b>NullPointerException</b>. The bug is <code>||</code>: it should be <code>&amp;&amp;</code>.'] },
    { loc: '"Dammam"', op: '||', env: '<b>Network unavailable.</b>', a: 'get0', stop: 9,
      steps: [L(2) + ': condition true, enter the block.', L(5) + ': <code>getFromLocationName</code> throws <b>IOException</b> (network unavailable).', L(6) + '\u2013' + L(7) + ': the catch only prints the stack trace; <code>addressList</code> is <b>still null</b>.', L(9) + ': <code>null.get(0)</code> \u2192 crash. Safer: <code>if (addressList != null &amp;&amp; !addressList.isEmpty())</code>.'] },
    { loc: '"Dammam"', op: '||', env: '<b>No geocoder backend service</b> on the device.', a: 'get0', stop: 9,
      steps: [L(2) + ': condition true, enter the block.', L(5) + ': with no backend service the query returns an <b>empty list</b> (no exception).', L(9) + ': <code>get(0)</code> on an empty list \u2192 crash. Check <code>isPresent()</code> / <code>isEmpty()</code> first.'] },
    { loc: '""', op: '||', env: 'Network available.', a: 'get0', stop: 9,
      steps: [L(2) + ': <code>"" != null</code> is true, so with <code>||</code> the empty string <b>passes</b> the check (bug).', L(5) + ': nothing can match an empty description, so the list is null or empty.', L(9) + ': <code>get(0)</code> \u2192 crash.'] },
    { loc: 'null', op: '&&', env: 'Fixed code (<code>&amp;&amp;</code>).', a: 'skip', stop: 2,
      steps: [L(2) + ': <code>location != null</code> is false, so <code>&amp;&amp;</code> is false without evaluating the right side (no NullPointerException).', 'The block is skipped: no search, no marker, no crash.'] },
    { loc: '""', op: '&&', env: 'Fixed code (<code>&amp;&amp;</code>).', a: 'skip', stop: 2,
      steps: [L(2) + ': left side true, but <code>!"".equals("")</code> is false, so the whole condition is false.', 'The block is skipped.'] },
    { loc: '"Riyadh, Riyadh-KSA"', op: '&&', env: 'Fixed code, network available, backend present.', a: 'ok', stop: 12,
      steps: [L(2) + ': both sides true, enter the block.', L(5) + ': at most 1 Address is returned for "Riyadh, Riyadh-KSA".', L(9) + '\u2013' + L(12) + ': first result \u2192 LatLng \u2192 marker \u2192 animated camera.'] }
  ];
  labs.geotrace = function (el, u) {
    var order, pos, msg, shown, score;
    function fresh() { order = u.shuffle(BANK.map(function (_, i) { return i; })); pos = 0; score = 0; load(); }
    function load() { msg = ''; shown = false; paint(); }
    function paint() {
      var x = BANK[order[pos]], lines = code(x.loc, x.op);
      var pre = lines.map(function (l, i) {
        var mark = shown && i === x.stop ? (x.a === 'ok' ? '\u2705' : x.a === 'skip' ? '\u23ed\ufe0f' : '\ud83d\udca5') : '  ';
        return mark + (i + 1 < 10 ? ' ' : '') + (i + 1) + '  ' + l;
      }).join('\n');
      el.innerHTML = '<div class="lab-title">\ud83d\udd2e Predict: what happens when this code runs? (' + (pos + 1) + '/' + BANK.length + ', score ' + score + ')</div>' +
        '<div><b>Situation:</b> ' + x.env + ' Pick the outcome, then read the trace (the marked line is where it ends: \u2705 done, \ud83d\udca5 crash, \u23ed\ufe0f skipped).</div>' +
        '<pre><code>' + u.esc(pre) + '</code></pre>' +
        '<div class="lab-row">' + Object.keys(OUT).map(function (k) { return '<button class="btn small" data-o="' + k + '" style="white-space:normal;text-align:left">' + OUT[k] + '</button>'; }).join('') + '</div>' +
        '<div class="lab-row"><button class="btn small" data-a="s">Show trace</button><button class="btn small primary" data-a="n">Next situation</button><button class="btn small" data-a="r">Reset</button></div>' +
        '<div class="lab-out">' + msg + '</div>';
      Array.prototype.forEach.call(el.querySelectorAll('[data-o]'), function (b) {
        b.onclick = function () {
          var g = b.getAttribute('data-o'), ok = g === x.a;
          if (ok && !shown) score++;
          shown = true;
          msg = (ok ? '<div class="ok-msg">\u2705 Correct: ' : '<div class="bad-msg">\u274c Not quite. Outcome: ') + OUT[x.a] + '</div>' + trace(x);
          paint();
        };
      });
      el.querySelector('[data-a="s"]').onclick = function () { shown = true; msg = '<div><b>Outcome:</b> ' + OUT[x.a] + '</div>' + trace(x); paint(); };
      el.querySelector('[data-a="n"]').onclick = function () { pos = (pos + 1) % BANK.length; load(); };
      el.querySelector('[data-a="r"]').onclick = fresh;
    }
    function trace(x) { return '<ol class="steps">' + x.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>'; }
    fresh();
  };

  labs.geocomment = function (el, u) {
    var ROWS = [
      ['Geocoder geocoder = new Geocoder(this);', 'Create a Geocoder (needs a Context, the activity) to convert between place names and coordinates.'],
      ['addressList = geocoder.getFromLocationName(location, 1);', 'Geocoding: look up the place name and return a list of at most 1 matching Address.'],
      ['} catch (IOException e) {', 'Handle the case where the network is unavailable or another I/O error occurs.'],
      ['Address address = addressList.get(0);', 'Get the first (best) result from the list.'],
      ['address.getLatitude(), address.getLongitude()', 'Read the latitude and longitude of that address.'],
      ['LatLng latLng = new LatLng(..., ...);', 'Store the coordinates as a LatLng point.'],
      ['mMap.addMarker(new MarkerOptions().position(latLng).title(" Marker"));', 'Add a marker with a title at those coordinates on the map.'],
      ['mMap.animateCamera(CameraUpdateFactory.newLatLng(latLng));', 'Move the camera (animated) so the found place is centered.']
    ];
    var order, pos, opts, msg, right, tries;
    function fresh() { order = u.shuffle(ROWS.map(function (_, i) { return i; })); pos = 0; right = 0; load(); }
    function load() {
      var k = order[pos];
      var others = u.shuffle(ROWS.map(function (_, i) { return i; }).filter(function (i) { return i !== k; })).slice(0, 3);
      opts = u.shuffle(others.concat([k])); msg = ''; tries = 0; paint();
    }
    function paint() {
      var k = order[pos];
      el.innerHTML = '<div class="lab-title">\ud83d\udcdd Practice: write the comment for each line (' + (pos + 1) + '/' + ROWS.length + ', first-try correct ' + right + ')</div>' +
        '<div>The past final printed this code in a table and asked for a comment on each line. Pick the comment that belongs to:</div>' +
        '<pre><code style="white-space:pre-wrap;word-break:break-all">' + u.esc(ROWS[k][0]) + '</code></pre>' +
        '<div class="lab-row" style="flex-direction:column;align-items:stretch">' + opts.map(function (i) { return '<button class="btn small" data-o="' + i + '" style="white-space:normal;text-align:left;justify-content:flex-start">' + u.esc(ROWS[i][1]) + '</button>'; }).join('') + '</div>' +
        '<div class="lab-row"><button class="btn small" data-a="s">Show answer</button><button class="btn small primary" data-a="n">Next line</button><button class="btn small" data-a="r">Reset</button></div>' +
        '<div class="lab-out">' + msg + '</div>';
      Array.prototype.forEach.call(el.querySelectorAll('[data-o]'), function (b) {
        b.onclick = function () {
          var i = +b.getAttribute('data-o'); tries++;
          if (i === k) { if (tries === 1) right++; msg = '<div class="ok-msg">\u2705 Correct.</div><div>Exam-style comment: <i>' + u.esc(ROWS[k][1]) + '</i></div>'; }
          else msg = '<div class="bad-msg">\u274c That comment describes a different line:</div><pre><code style="white-space:pre-wrap;word-break:break-all">' + u.esc(ROWS[i][0]) + '</code></pre><div>Try again.</div>';
          paint();
        };
      });
      el.querySelector('[data-a="s"]').onclick = function () { tries++; msg = '<div>Comment: <i>' + u.esc(ROWS[k][1]) + '</i></div>'; paint(); };
      el.querySelector('[data-a="n"]').onclick = function () { pos = (pos + 1) % ROWS.length; if (pos === 0) right = 0; load(); };
      el.querySelector('[data-a="r"]').onclick = fresh;
    }
    fresh();
  };
})();
