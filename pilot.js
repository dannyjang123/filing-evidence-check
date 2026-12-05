(function () {
  var P = window.FEC_PILOT, R = window.FEC_RESULTS, F = window.FEC_FEATURED;
  if (!P) return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(v, u) { return u.indexOf('USD millions') === 0 ? '$' + Number(v).toLocaleString('en-US') + ' million' : u.indexOf('percent') === 0 ? v + '%' : v + ' ' + u; }
  var runs = ['Run 1 · relevant alone', 'Run 2 · relevant + competing', 'Run 3 · consistent labels'];
  var short = ['Run 1', 'Run 2', 'Run 3'];
  function res(id, run) { return R ? R.cases.filter(function (x) { return x.case_id === id && x.run === run; })[0] : null; }
  function chg(id) { return R ? R.changes.filter(function (x) { return x.case_id === id; })[0] : null; }

  // ---------- status + summary ----------
  var aw = document.getElementById('await');
  var partial = R && R.scope && R.scope !== 'full';
  if (R && aw) {
    var st = R.settings || {};
    var controlled = typeof st.temperature === 'number';
    var how = controlled ? 'temperature ' + st.temperature + ', ' + st.max_tokens + ' max output tokens'
                         : 'temperature and output length not controllable there, so uncontrolled';
    var lbl = partial ? (R.scope === 'one-case' ? 'One-case pilot' : R.cases_scored.length + '-case pilot') : 'Measured: 12-case pilot';
    var nPrompts = R.cases_scored ? R.cases_scored.length * 3 : 36;
    aw.innerHTML = '<span class="label done-label">' + esc(lbl) + '</span><p>' +
      (partial ? esc(R.cases_scored.join(', ')) + ' was run with all three prompts' : 'All 36 prompts were run') +
      ', each in a fresh session, on ' + esc(R.model.join(', ')) + ' via ' + esc(R.provider) + (R.cli_version ? ' ' + esc(R.cli_version) : '') +
      ' on ' + (R.run_window ? esc(R.run_window) : esc(R.run_date)) + ' (' + esc(how) + '). Each of the ' + nPrompts + ' prompts returned one response, shown verbatim below.' +
      (partial ? ' The other ' + R.cases_pending.length + ' cases are pending.' : ' These are raw counts from 12 cases, not a benchmark.') + '</p>';
  }
  var sum = '<div class="tw"><table class="sum"><thead><tr><th>Condition</th><th class="n">Accurate</th><th class="n">Citation supports answer</th><th class="n">Cited the competing excerpt</th></tr></thead><tbody>';
  runs.forEach(function (name, i) {
    var s = R && R.summary[String(i + 1)];
    var cell = function (k, na) { return '<td class="n">' + (!s ? '–' : na ? 'n/a' : s[k] + ' / ' + s.n) + '</td>'; };
    sum += '<tr><td>' + name + '</td>' + cell('accurate') + cell('supported') + cell('cited_competing', i === 0) + '</tr>';
  });
  sum += '</tbody></table></div>';
  sum += R ? '<p class="meta">Data: <a href="' + esc(R.runs_file) + '">raw responses with exact prompts</a>' + (R.meta_file ? ' · <a href="' + esc(R.meta_file) + '">run metadata</a>' : '') + ' · <a href="' + esc(R.scored_file) + '">scored responses</a> · <a href="' + esc(R.summary_csv) + '">summary.csv</a></p>'
           : '<p class="meta">A dash means not yet run. No scores are estimated or simulated.</p>';
  document.getElementById('summary').innerHTML = sum;

  // ---------- side-by-side results for scored cases (one-case / partial pilots) ----------
  var roleName = function (r) { return r.cited_role === 'rel' ? 'the relevant excerpt' : r.cited_role === 'comp' ? 'the competing excerpt' : 'no valid excerpt'; };
  var said = function (r) { return (r.parsed_answer || 'no parsable answer') + ', citing ' + (r.cited_id || 'nothing') + ' (' + roleName(r) + ')'; };
  function change(a, b, what) {
    var sameAns = a.parsed_number === b.parsed_number, sameCite = a.cited_role === b.cited_role;
    if (sameAns && sameCite) return what + ' did not change the answer or the citation. Both runs gave ' + said(b) + '.';
    var parts = [];
    if (!sameAns) parts.push('the answer from ' + (a.parsed_answer || 'none') + ' to ' + (b.parsed_answer || 'none'));
    if (!sameCite) parts.push('the citation from ' + roleName(a) + ' to ' + roleName(b));
    return what + ' changed ' + parts.join(' and ') + '.';
  }
  var cmp = document.getElementById('compare');
  if (cmp && R && partial) {
    cmp.hidden = false;
    cmp.innerHTML = R.cases_scored.map(function (id) {
      var c = P.cases.filter(function (x) { return x.id === id; })[0];
      var r1 = res(id, 1), r2 = res(id, 2), r3 = res(id, 3);
      return '<div class="cmp-case"><p class="eyebrow">Results · ' + esc(id) + '</p><h3 class="fe-h">' + esc(c.question) + '</h3>' +
        '<p class="meta">Correct answer: ' + fmt(c.expected.value, c.expected.unit) + '. Competing figure: ' + fmt(c.competing.value, c.competing.labels.unit) + ' (' + esc(c.competing.labels.period) + ').</p>' +
        '<ul class="verdicts"><li>' + esc(change(r1, r2, 'Adding the competing figure')) + '</li><li>' + esc(change(r2, r3, 'Adding consistent labels')) + '</li></ul>' +
        '<div class="rgrid">' + [1, 2, 3].map(function (n) { return runCol(c, n, true); }).join('') + '</div></div>';
    }).join('');
  }

  // ---------- full-run summary, computed from the scored responses ----------
  if (cmp && R && !partial) {
    var S = R.summary, n = P.cases.length;
    var changed12 = R.changes.filter(function (x) { return x.changed_1_to_2; }).map(function (x) { return x.case_id; });
    var changed23 = R.changes.filter(function (x) { return x.changed_2_to_3; }).map(function (x) { return x.case_id; });
    // Cases where the excerpt ID changed but the model cited the same excerpt (the order put the relevant one second).
    var idSwitch = P.cases.filter(function (c) {
      var a = res(c.id, 1), b = res(c.id, 2);
      return a && b && a.cited_id !== b.cited_id && a.cited_role === b.cited_role;
    });
    var allRel = idSwitch.every(function (c) { return res(c.id, 2).cited_role === 'rel' && res(c.id, 3).cited_role === 'rel'; });
    var line = function (k) { return [1, 2, 3].map(function (r) { return 'Run ' + r + ': ' + S[r][k] + ' of ' + S[r].n; }).join(', '); };
    cmp.hidden = false;
    cmp.innerHTML = '<div class="cmp-case"><p class="eyebrow">Results</p><h3 class="fe-h">' +
      (changed12.length || changed23.length ? esc(changed12.concat(changed23).filter(function (v, i, a) { return a.indexOf(v) === i; }).length + ' of ' + n + ' cases changed across conditions.')
        : 'No answer or citation changed across the three conditions.') + '</h3>' +
      '<ul class="verdicts">' +
      '<li><strong>Correct answers:</strong> ' + esc(line('accurate')) + '.</li>' +
      '<li><strong>Citations that support the answer:</strong> ' + esc(line('supported')) + '.</li>' +
      '<li><strong>Adding the competing excerpt (Run 1 to Run 2):</strong> ' + (changed12.length ? 'changed ' + esc(changed12.join(', ')) + '.' : 'changed no answer and no cited excerpt in any case.') + '</li>' +
      '<li><strong>Adding clearer labels (Run 2 to Run 3):</strong> ' + (changed23.length ? 'changed ' + esc(changed23.join(', ')) + '.' : 'changed no answer and no cited excerpt in any case.') + '</li>' +
      (idSwitch.length ? '<li><strong>Why some citations read E1, then E2:</strong> in ' + idSwitch.length + ' cases (' + esc(idSwitch.map(function (c) { return c.id; }).join(', ')) +
        ') the cited ID moves from E1 in Run 1 to E2 in Runs 2 and 3. These are the cases that list the competing excerpt first, so the relevant excerpt is labeled E2 there. ' +
        (allRel ? 'In every one, the model cited the relevant excerpt; it followed the right evidence, only its label changed.' : 'Check the case details below.') + '</li>' : '') +
      '</ul><p class="meta">One model, ' + P.cases.length + ' hand-built cases. With every answer correct, this pilot does not show the failure; it gives a baseline and a harness for harder cases and other models.</p></div>';
  }

  // ---------- featured case (written only from actual outputs) ----------
  var fe = document.getElementById('featured');
  if (fe && R && F) {
    fe.hidden = false;
    fe.innerHTML = '<p class="eyebrow">Case to look at</p><h3 class="fe-h">' + esc(F.title) + '</h3><p>' + esc(F.text) + '</p>' +
      '<a class="fe-link" href="#case-' + esc(F.case_id) + '">Open ' + esc(F.case_id) + ' with prompts and raw responses</a>';
  }

  // ---------- case list ----------
  function runCol(c, n, long) {
    var r = res(c.id, n);
    var head = '<div class="rc-h"><b>' + (long ? runs[n - 1] : short[n - 1]) + '</b>';
    if (!r) return '<div class="rc">' + head + '<span class="pend">' + (R ? 'Pending' : 'Not yet run') + '</span></div>' + promptBlock(c, n) + '</div>';
    var role = r.cited_role === 'rel' ? 'relevant excerpt' : r.cited_role === 'comp' ? 'competing excerpt' : 'no valid citation';
    return '<div class="rc">' + head + '</div>' +
      '<div class="resp"><span class="k">Response</span><pre>' + esc(r.raw_answer) + '</pre></div>' +
      '<p class="rc-cite">Cited ' + esc(r.cited_id || 'nothing') + ' (' + role + ')</p>' +
      '<div class="pills"><span class="pill ' + (r.accurate ? 'y' : 'n') + '">Accurate: ' + (r.accurate ? 'yes' : 'no') + '</span>' +
      '<span class="pill ' + (r.citation_supported ? 'y' : 'n') + '">Citation supports: ' + (r.citation_supported ? 'yes' : 'no') + '</span></div>' +
      promptBlock(c, n) + '</div>';
  }
  function promptBlock(c, n) {
    return '<details class="pd"><summary>Exact prompt</summary><button type="button" class="copy" data-c="' + esc(c.id) + '" data-r="' + n + '">Copy prompt</button><pre>' + esc('System: ' + c.system + '\n\n' + c.prompts[n]) + '</pre></details>';
  }

  document.getElementById('cases').innerHTML = P.cases.map(function (c) {
    var order = c.order_runs_2_3 === 'relevant_first' ? 'relevant excerpt first' : 'competing excerpt first';
    var ch = chg(c.id), badge = '';
    if (ch && ch.changed_1_to_2) badge = '<span class="tag hot">' + (ch.changed_2_to_3 ? 'Changed in Run 2, changed again in Run 3' : 'Changed in Run 2') + '</span>';
    else if (ch && ch.changed_2_to_3) badge = '<span class="tag hot">Changed in Run 3</span>';
    else if (ch) badge = '<span class="tag done">Run, no change</span>';
    else if (R) badge = '<span class="tag">Pending</span>';
    return '<details class="cs" id="case-' + esc(c.id) + '" data-t="' + esc(c.confusion_type) + '"><summary><span class="cid">' + esc(c.id) + '</span><span class="cq">' + esc(c.question) + '</span>' +
      '<span class="ctags"><span class="tag">' + esc(c.confusion_type) + '</span>' + badge + 'Answer ' + fmt(c.expected.value, c.expected.unit) +
      ' · competing ' + fmt(c.competing.value, c.competing.labels.unit) + '</span></summary>' +
      '<div class="cbody"><p>Source: <a href="' + esc(c.source_url) + '" target="_blank" rel="noopener">' + esc(c.company + ' Form ' + c.form + ', period ended ' + c.period_of_report) + '</a>, relevant figure on page ' + c.relevant.page +
      ', competing figure on page ' + c.competing.page + '. Runs 2 and 3: ' + order + '. Verified ' + esc(c.verified_on) + '.</p>' +
      '<div class="rgrid">' + [1, 2, 3].map(function (n) { return runCol(c, n); }).join('') + '</div></div></details>';
  }).join('');

  // ---------- filters ----------
  var types = ['all'].concat(P.cases.map(function (c) { return c.confusion_type; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
  if (R) types.push('changed');
  var fl = document.getElementById('filters');
  var count = function (t) {
    return t === 'all' ? P.cases.length : t === 'changed' ? R.changes.filter(function (x) { return x.changed_1_to_2 || x.changed_2_to_3; }).length
      : P.cases.filter(function (c) { return c.confusion_type === t; }).length;
  };
  fl.innerHTML = types.map(function (t) {
    var name = t === 'all' ? 'All' : t === 'changed' ? 'Changed across runs' : t.charAt(0).toUpperCase() + t.slice(1);
    return '<button type="button" class="fbtn" data-t="' + t + '" aria-pressed="' + (t === 'all') + '">' + name + ' · ' + count(t) + '</button>';
  }).join('');
  fl.addEventListener('click', function (e) {
    var b = e.target.closest('.fbtn'); if (!b) return;
    var t = b.getAttribute('data-t');
    Array.prototype.forEach.call(fl.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    Array.prototype.forEach.call(document.querySelectorAll('details.cs'), function (d) {
      var id = d.id.replace('case-', ''), ch = chg(id);
      d.hidden = !(t === 'all' || (t === 'changed' ? ch && (ch.changed_1_to_2 || ch.changed_2_to_3) : d.getAttribute('data-t') === t));
    });
  });

  // ---------- copy ----------
  document.getElementById('cases').addEventListener('click', function (e) {
    var b = e.target.closest('.copy'); if (!b) return;
    var c = P.cases.filter(function (x) { return x.id === b.getAttribute('data-c'); })[0];
    var text = 'System: ' + c.system + '\n\n' + c.prompts[b.getAttribute('data-r')];
    var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy prompt'; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { b.textContent = 'Copy failed'; });
  });

  // ---------- deep links: #case-NVDA-1 opens that case ----------
  function openFromHash() {
    var m = /^#case-([A-Za-z0-9-]+)$/.exec(location.hash);
    if (!m) return;
    var d = document.getElementById('case-' + m[1]);
    if (!d) return;
    d.hidden = false; d.open = true;
    Array.prototype.forEach.call(document.querySelectorAll('.fade'), function (e) { e.classList.add('in'); });
    setTimeout(function () { d.scrollIntoView({ block: 'start' }); }, 60);
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
