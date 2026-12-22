// Lecture 8 labs: spot-and-fix SQL / Java database code (type the corrected line, then check)
(function () {
  function norm(s, ci) {
    s = String(s).replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'");
    s = s.replace(/\s+/g, ' ').trim();
    s = s.replace(/\s*([+,()=;\[\]{}*<>])\s*/g, '$1');
    s = s.replace(/;+$/, '');
    if (ci) s = s.toLowerCase();
    s = s.replace(/^string sql=/i, '');
    return s;
  }
  function make(title, bank) {
    return function (el, u) {
      var cur = -1, order = u.shuffle(bank.map(function (_, i) { return i; })), pos = 0;
      function next() { cur = order[pos % order.length]; pos++; paint('', false); }
      function paint(msg, show) {
        var it = bank[cur];
        el.innerHTML = '<div class="lab-title">🛠️ ' + title + ' (' + (pos) + '/' + bank.length + ')</div>' +
          '<div><b>' + it.task + '</b></div>' +
          '<pre><code>' + u.esc(it.bad) + '</code></pre>' +
          '<div class="lab-row"><textarea rows="2" style="width:100%" data-k="in" placeholder="Type the corrected line here"></textarea></div>' +
          '<div class="lab-row"><button class="btn small primary" data-a="c">Check</button><button class="btn small" data-a="s">Show fix</button><button class="btn small" data-a="n">Next item</button></div>' +
          '<div class="lab-out">' + (msg || '') + (show ? '<div><b>Fix:</b></div><pre><code>' + u.esc(it.fix) + '</code></pre><div>' + it.why + '</div>' : '') + '</div>';
        el.querySelector('[data-a="c"]').onclick = check;
        el.querySelector('[data-a="s"]').onclick = function () { var v = el.querySelector('[data-k="in"]').value; paint('', true); el.querySelector('[data-k="in"]').value = v; };
        el.querySelector('[data-a="n"]').onclick = next;
      }
      function check() {
        var it = bank[cur], v = el.querySelector('[data-k="in"]').value;
        if (!v.trim()) return;
        var ci = it.ci !== false;
        var ok = it.ans.concat([it.fix]).some(function (a) { return norm(a, ci) === norm(v, ci); });
        var msg = ok ? '<div class="ok-msg">✅ Correct! (spacing around commas, brackets and = is ignored)</div>'
          : '<div class="bad-msg">❌ Not quite. Re-read the clause order, keywords, commas and quotes, or press "Show fix".</div>';
        paint(msg, ok);
        el.querySelector('[data-k="in"]').value = v;
      }
      next();
    };
  }
  var SQL = [
    { task: 'Correct this SQL statement:', bad: "INSERT student VALUES ('5', 'Sara', '91');", fix: "INSERT INTO student VALUES ('5', 'Sara', '91');", ans: [], why: 'INSERT always needs <code>INTO</code>.' },
    { task: 'Correct this SQL statement:', bad: "INSERT INTO student VALUE ('5', 'Sara', '91');", fix: "INSERT INTO student VALUES ('5', 'Sara', '91');", ans: [], why: 'The keyword is <code>VALUES</code> (plural).' },
    { task: 'Correct this SQL statement (name is a text column):', bad: "INSERT INTO student (rollno, name, marks) VALUES ('5', Sara, '91');", fix: "INSERT INTO student (rollno, name, marks) VALUES ('5', 'Sara', '91');", ans: [], why: 'Text values must be in single quotes, otherwise SQL treats Sara as a column name.' },
    { task: 'Table student has 3 columns (rollno, name, marks). Correct it so only rollno and name are inserted:', bad: "INSERT INTO student VALUES ('5', 'Sara');", fix: "INSERT INTO student (rollno, name) VALUES ('5', 'Sara');", ans: [], why: 'Without a column list a value is needed for every column; list the columns you fill.' },
    { task: 'Correct this SQL statement:', bad: "UPDATE student marks = '95' WHERE rollno = '5';", fix: "UPDATE student SET marks = '95' WHERE rollno = '5';", ans: [], why: 'UPDATE table <code>SET</code> col = value.' },
    { task: 'Correct this SQL statement:', bad: "UPDATE TABLE student SET marks = '95' WHERE rollno = '5';", fix: "UPDATE student SET marks = '95' WHERE rollno = '5';", ans: [], why: 'There is no TABLE keyword in UPDATE.' },
    { task: 'Correct this SQL statement:', bad: "UPDATE student SET marks = '95' name = 'Sara' WHERE rollno = '5';", fix: "UPDATE student SET marks = '95', name = 'Sara' WHERE rollno = '5';", ans: [], why: 'Several assignments in SET are separated by commas.' },
    { task: 'Correct this SQL statement:', bad: "UPDATE student SET marks = '95', WHERE rollno = '5';", fix: "UPDATE student SET marks = '95' WHERE rollno = '5';", ans: [], why: 'No comma after the last assignment.' },
    { task: 'Correct this SQL statement:', bad: "UPDATE student WHERE rollno = '5' SET marks = '95';", fix: "UPDATE student SET marks = '95' WHERE rollno = '5';", ans: [], why: 'SET comes before WHERE.' },
    { task: 'Correct this SQL statement:', bad: "SELECT * student WHERE rollno = '5';", fix: "SELECT * FROM student WHERE rollno = '5';", ans: [], why: 'SELECT needs FROM before the table name.' },
    { task: 'Correct this SQL statement:', bad: 'SELECT name, marks, FROM student;', fix: 'SELECT name, marks FROM student;', ans: [], why: 'No comma after the last selected column.' },
    { task: 'Correct this SQL statement:', bad: 'SELECT * FROM student WHERE name = Sara;', fix: "SELECT * FROM student WHERE name = 'Sara';", ans: [], why: 'Compare a text column with a quoted text value.' },
    { task: 'Correct this SQL statement:', bad: 'SELECT * FROM student ORDER marks;', fix: 'SELECT * FROM student ORDER BY marks;', ans: [], why: 'Sorting is written ORDER BY.' },
    { task: 'Correct this SQL statement:', bad: 'SELECT * WHERE marks > 80 FROM student;', fix: 'SELECT * FROM student WHERE marks > 80;', ans: [], why: 'Clause order: SELECT … FROM … WHERE …' },
    { task: 'Correct this SQL statement:', bad: "DELETE * FROM student WHERE rollno = '5';", fix: "DELETE FROM student WHERE rollno = '5';", ans: [], why: 'DELETE removes whole rows, so no * or column list.' },
    { task: 'Correct this SQL statement:', bad: "DELETE student WHERE rollno = '5';", fix: "DELETE FROM student WHERE rollno = '5';", ans: [], why: 'It is DELETE FROM table.' },
    { task: 'Correct this SQL statement:', bad: 'CREATE TABLE IF NOT EXIST student (rollno VARCHAR, name VARCHAR);', fix: 'CREATE TABLE IF NOT EXISTS student (rollno VARCHAR, name VARCHAR);', ans: [], why: 'The clause is IF NOT EXISTS.' },
    { task: 'Correct this SQL statement:', bad: 'CREATE TABLE student (rollno VARCHAR, name VARCHAR, marks VARCHAR,);', fix: 'CREATE TABLE student (rollno VARCHAR, name VARCHAR, marks VARCHAR);', ans: [], why: 'No comma before the closing bracket.' },
    { task: 'Write the Java String for this SQL. r is a String variable holding 7:  SELECT * FROM student WHERE rollno = \'7\'', bad: "SELECT * FROM student WHERE rollno = '7'", fix: "\"SELECT * FROM student WHERE rollno = '\" + r + \"'\"", ans: [], why: 'Close the Java string where the value goes, add <code>+ r +</code>, and keep the single quotes inside the literals.' },
    { task: 'Write the Java String. r, n, m are String variables:  INSERT INTO student VALUES (\'7\', \'Omar\', \'88\')', bad: "INSERT INTO student VALUES ('7', 'Omar', '88')", fix: "\"INSERT INTO student VALUES ('\" + r + \"', '\" + n + \"', '\" + m + \"')\"", ans: [], why: 'Pattern from p. 41: <code>"…VALUES(\'" + a + "\',\'" + b + "\')"</code>.' },
    { task: 'Write the Java String. m and r are String variables:  UPDATE student SET marks = \'95\' WHERE rollno = \'7\'', bad: "UPDATE student SET marks = '95' WHERE rollno = '7'", fix: "\"UPDATE student SET marks = '\" + m + \"' WHERE rollno = '\" + r + \"'\"", ans: [], why: 'Two variables → the string is cut twice; note the space before WHERE.' },
    { task: 'Write the Java String. id is a long variable (number, no quotes):  DELETE FROM employee WHERE id = 3', bad: 'DELETE FROM employee WHERE id = 3', fix: '"DELETE FROM employee WHERE id = " + id', ans: [], why: 'Numbers need no single quotes (same style as <code>EmpId + "=" + id</code> on p. 70).' },
    { task: 'Fix the Java line (TABLE holds "student", id is a number):', bad: 'String sql = "SELECT * FROM" + TABLE + "WHERE id = " + id;', fix: 'String sql = "SELECT * FROM " + TABLE + " WHERE id = " + id;', ans: [], why: 'Missing spaces gave <code>FROMstudentWHERE</code>.' },
    { task: 'Fix the Java line (r and n are text values):', bad: 'db.execSQL("INSERT INTO student VALUES(" + r + "," + n + ")");', fix: "db.execSQL(\"INSERT INTO student VALUES('\" + r + \"','\" + n + \"')\");", ans: [], why: 'Text values need single quotes inside the SQL.' },
    { task: 'Fix the Java line:', bad: 'Cursor c = db.execSQL("SELECT * FROM student");', fix: 'Cursor c = db.rawQuery("SELECT * FROM student", null);', ans: [], why: 'execSQL returns void and is for non-selection SQL; a SELECT uses rawQuery (or query).' },
    { task: 'Write the query() call for:  SELECT * FROM books', bad: 'SELECT * FROM books', fix: 'db.query("books", null, null, null, null, null, null);', ans: [], why: 'Table first, then null for all columns and for every unused clause.' },
    { task: 'Write the query() call for:  SELECT * FROM books WHERE id = 5', bad: 'SELECT * FROM books WHERE id = 5', fix: 'db.query("books", null, "id=?", new String[]{"5"}, null, null, null);', ans: [], why: 'WHERE with a ? placeholder, and the value in a String array (p. 48).' },
    { task: 'Write the query() call for:  SELECT title, id FROM books ORDER BY title', bad: 'SELECT title, id FROM books ORDER BY title', fix: 'db.query("books", new String[]{"title", "id"}, null, null, null, null, "title");', ans: [], why: 'Columns array 2nd, ORDER BY is the 7th parameter.' }
  ];
  var HELPER = [
    { task: 'Fix the constructor header:', bad: 'Public mySQLiteHelper(Context context) {', fix: 'public mySQLiteHelper(Context context) {', ans: [], ci: false, why: 'Java keywords are lowercase.' },
    { task: 'Fix the line inside the constructor:', bad: 'Super(context, name, factory, version);', fix: 'super(context, name, factory, version);', ans: [], ci: false, why: '<code>super</code> is lowercase and calls the SQLiteOpenHelper constructor.' },
    { task: 'Fix the parameter list:', bad: 'public mySQLiteHelper(Context context, String name, CursorFactor factory, int version) {', fix: 'public mySQLiteHelper(Context context, String name, SQLiteDatabase.CursorFactory factory, int version) {', ans: ['public mySQLiteHelper(Context context, String name, CursorFactory factory, int version) {'], ci: false, why: 'The type is <code>SQLiteDatabase.CursorFactory</code>.' },
    { task: 'Fix the class header:', bad: 'public class EmployeeHelper implements SQLiteOpenHelper {', fix: 'public class EmployeeHelper extends SQLiteOpenHelper {', ans: [], ci: false, why: 'SQLiteOpenHelper is an abstract class: you extend it.' },
    { task: 'Fix the last piece of the onCreate SQL string:', bad: 'COL_GRADE + " text not null ");";', fix: 'COL_GRADE + " text not null);";', ans: ['COL_GRADE + " text not null );";'], ci: false, why: 'The SQL closing bracket must be inside the Java string.' },
    { task: 'Fix the line inside onCreate:', bad: 'db.rawQuery(sql_grade, null);', fix: 'db.execSQL(sql_grade);', ans: [], ci: false, why: 'CREATE TABLE is non-selection SQL → execSQL.' },
    { task: 'Fix the line in connect():', bad: 'database = dbHelper.getWriteableDatabase();', fix: 'database = dbHelper.getWritableDatabase();', ans: [], ci: false, why: 'The method is getWritableDatabase().' },
    { task: 'Fix the return line of deleteEmployee(long id):', bad: 'return database.delete(tablename, cv, EmpId + "=" + id) > 0;', fix: 'return database.delete(tablename, EmpId + "=" + id, null) > 0;', ans: [], ci: false, why: 'delete(table, whereClause, whereArgs): no ContentValues.' },
    { task: 'Fix the return line of updateEmployee (it must return a boolean):', bad: 'return database.update(tablename, cvalues, EmpId + "=" + id, null);', fix: 'return database.update(tablename, cvalues, EmpId + "=" + id, null) > 0;', ans: [], ci: false, why: 'update returns an int row count; compare with &gt; 0 to get a boolean.' },
    { task: 'Fix the insert line (table, nullColumnHack, values):', bad: 'return database.insert(cv, null, tablename);', fix: 'return database.insert(tablename, null, cv);', ans: [], ci: false, why: 'insert(String table, String nullColumnHack, ContentValues values).' },
    { task: 'Fix the line that stores the salary:', bad: 'cv.add(EmpSal, empsal);', fix: 'cv.put(EmpSal, empsal);', ans: [], ci: false, why: 'ContentValues uses put(key, value).' },
    { task: 'Fix the line that opens the database:', bad: 'db = openOrCreateDatabase("StudentDB", null, Context.MODE_PRIVATE);', fix: 'db = openOrCreateDatabase("StudentDB", Context.MODE_PRIVATE, null);', ans: [], ci: false, why: 'Order: name, mode, factory.' },
    { task: 'Fix the Shared Preferences write so the data is actually saved:', bad: 'myEdit.putString("name", n);  // (no further call)', fix: 'myEdit.putString("name", n); myEdit.apply();', ans: ['myEdit.putString("name", n);myEdit.apply();'], ci: false, why: 'Editor changes are only saved after apply().' }
  ];
  labs.sqlfix = make('Spot &amp; fix: SQL statements, SQL → Java, query()', SQL);
  labs.helperfix = make('Fix the SQLiteOpenHelper / database code', HELPER);
})();

// 8.5 lab: drive a Cursor over the p. 49 result set and predict each return value
labs.cursornav = function (el, u) {
  var ROWS = [[1, 'Ali', '555-01'], [2, 'Mona', '555-02'], [3, 'Omar', '555-03']];
  var COLS = ['recID', 'name', 'phone'], N = ROWS.length;
  var CALLS = [
    { c: 'moveToFirst()', g: 'Record navigation', k: 'nav', to: function () { return 0; } },
    { c: 'moveToLast()', g: 'Record navigation', k: 'nav', to: function () { return N - 1; } },
    { c: 'moveToNext()', g: 'Record navigation', k: 'nav', to: function (p) { return p + 1; } },
    { c: 'moveToPrevious()', g: 'Record navigation', k: 'nav', to: function (p) { return p - 1; } },
    { c: 'move(2)', g: 'Record navigation', k: 'nav', to: function (p) { return p + 2; } },
    { c: 'isFirst()', g: 'Positional awareness', k: 'bool', f: function (p) { return p === 0; } },
    { c: 'isLast()', g: 'Positional awareness', k: 'bool', f: function (p) { return p === N - 1; } },
    { c: 'isBeforeFirst()', g: 'Positional awareness', k: 'bool', f: function (p) { return p === -1; } },
    { c: 'isAfterLast()', g: 'Positional awareness', k: 'bool', f: function (p) { return p === N; } },
    { c: 'getString(nameCol)', g: 'Field extraction', k: 'field', col: 1 },
    { c: 'getInt(idCol)', g: 'Field extraction', k: 'field', col: 0 },
    { c: 'getColumnIndex("phone")', g: 'Schema inspection', k: 'val', f: function () { return 2; }, why: '"phone" is the 3rd column of the projection, so its index is 2.' },
    { c: 'getCount()', g: 'Schema inspection', k: 'val', f: function () { return N; }, why: 'getCount() = number of rows in the result set.' }
  ];
  var pos, log, pend;
  function fresh() { pos = -1; log = []; pend = null; paint(''); }
  function where(p) { return p === -1 ? 'before the first row' : (p === N ? 'after the last row' : 'ROW ' + p); }
  function result(cl) {
    if (cl.k === 'nav') {
      var t = cl.to(pos), np = Math.max(-1, Math.min(N, t)), ok = t >= 0 && t < N;
      return { v: ok ? 'true' : 'false', np: np, why: ok ? 'there is a row at position ' + t + ', so the cursor moves there and returns true.' : 'there is no row there, so the move is impossible: it returns false and the cursor is now ' + where(np) + '.' };
    }
    if (cl.k === 'bool') { var b = cl.f(pos); return { v: b ? 'true' : 'false', np: pos, why: 'the cursor is ' + where(pos) + '.' }; }
    if (cl.k === 'field') {
      if (pos < 0 || pos >= N) return { v: 'error', np: pos, why: 'the cursor is ' + where(pos) + ', not on a row, so there is no field to read (Android throws an exception). Move onto a row first.' };
      var x = ROWS[pos][cl.col]; return { v: cl.col === 0 ? String(x) : '"' + x + '"', np: pos, why: 'reads column ' + cl.col + ' (' + COLS[cl.col] + ') of ROW ' + pos + '.' };
    }
    return { v: String(cl.f()), np: pos, why: cl.why };
  }
  function choices(cl, r) {
    if (cl.k === 'nav' || cl.k === 'bool') return ['true', 'false'];
    if (cl.k === 'field') {
      var o = cl.col === 0 ? ROWS.map(function (x) { return String(x[0]); }) : ROWS.map(function (x) { return '"' + x[1] + '"'; });
      return o.concat(['error']);
    }
    return u.shuffle([r.v, String(+r.v + 1), String(Math.max(0, +r.v - 1))].filter(function (x, i, a) { return a.indexOf(x) === i; }));
  }
  function table() {
    var tr = function (label, cells, here) { return '<tr><td>' + (here ? '\u25b6' : '') + '</td><td>' + label + '</td>' + cells + '</tr>'; };
    var s = '<table class="data"><thead><tr><th></th><th>position</th>' + COLS.map(function (c, i) { return '<th>' + c + ' (' + i + ')</th>'; }).join('') + '</tr></thead><tbody>';
    s += tr('before first (\u22121)', '<td colspan="3"></td>', pos === -1);
    ROWS.forEach(function (r, i) { s += tr('ROW ' + i, r.map(function (x) { return '<td>' + x + '</td>'; }).join(''), pos === i); });
    s += tr('after last (' + N + ')', '<td colspan="3"></td>', pos === N);
    return s + '</tbody></table>';
  }
  function paint(msg) {
    el.innerHTML = '<div class="lab-title">\ud83c\udfae Simulate: move a Cursor and predict what each call returns</div>' +
      '<div><code>Cursor myCur = db.query("tblcustomer", columns, null, null, null, null, null);</code> with <code>columns = {"recID", "name", "phone"}</code> (so <code>idCol = 0</code>, <code>nameCol = 1</code>). Tap a call, predict its return value, then see where the cursor goes.</div>' +
      table() +
      '<div class="lab-row">' + CALLS.map(function (cl, i) { return '<button class="btn small" data-c="' + i + '">' + u.esc(cl.c) + '</button>'; }).join('') + '</div>' +
      (pend ? '<div class="lab-row"><b>myCur.' + u.esc(pend.cl.c) + '</b> returns: ' + pend.ch.map(function (c) { return '<button class="btn small primary" data-p="' + u.esc(c) + '">' + u.esc(c) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="lab-row"><button class="btn small" data-a="r">Reset cursor</button></div>' +
      '<div class="lab-out">' + (msg || '') + (log.length ? '<details class="reveal"><summary>Call history (' + log.length + ')</summary><div><ol class="steps">' + log.join('') + '</ol></div></details>' : '') + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-c]'), function (b) {
      b.onclick = function () { var cl = CALLS[+b.getAttribute('data-c')], r = result(cl); pend = { cl: cl, r: r, ch: choices(cl, r) }; paint('<div>Predict first: what does <code>' + u.esc(cl.c) + '</code> return right now?</div>'); };
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-p]'), function (b) {
      b.onclick = function () {
        var g = b.getAttribute('data-p'), cl = pend.cl, r = pend.r, ok = g === r.v;
        pos = r.np; pend = null;
        log.push('<li><code>' + u.esc(cl.c) + '</code> \u2192 <b>' + u.esc(r.v) + '</b> (' + cl.g + ')</li>');
        paint((ok ? '<div class="ok-msg">\u2705 Correct: ' + u.esc(r.v) + '</div>' : '<div class="bad-msg">\u274c You said ' + u.esc(g) + '; it returns ' + u.esc(r.v) + '.</div>') +
          '<div><b>Why:</b> ' + r.why + ' <span class="tag">' + cl.g + '</span></div>');
      };
    });
    el.querySelector('[data-a="r"]').onclick = fresh;
  }
  fresh();
};
