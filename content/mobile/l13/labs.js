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
