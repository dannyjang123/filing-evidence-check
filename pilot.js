(function () {
  var P = window.FEC_PILOT, R = window.FEC_RESULTS;
  if (!P) return;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(v, u) { return u.indexOf('USD millions') === 0 ? '$' + Number(v).toLocaleString('en-US') + ' million' : u.indexOf('percent') === 0 ? v + '%' : v + ' ' + u; }
  var runs = ['Run 1 · relevant alone', 'Run 2 · relevant + competing', 'Run 3 · consistent labels'];

  // Summary: raw counts only from an executed run; dashes otherwise.
  var sum = '<div class="tw"><table class="sum"><thead><tr><th>Run</th><th class="n">Cases</th><th class="n">Accurate</th><th class="n">Cited support</th><th class="n">Both</th></tr></thead><tbody>';
  runs.forEach(function (name, i) {
    var s = R && R.summary && R.summary[i + 1];
    sum += '<tr><td>' + name + '</td><td class="n">' + P.cases.length + '</td>' +
      ['accurate', 'supported', 'both'].map(function (k) { return '<td class="n">' + (s ? s[k] + ' / ' + s.n : '–') + '</td>'; }).join('') + '</tr>';
  });
  sum += '</tbody></table></div>';
  sum += R ? '<p class="meta">Model: ' + esc(R.model) + ' · settings: ' + esc(JSON.stringify(R.settings)) + ' · run date: ' + esc(R.run_date) + ' · raw outputs: <a href="' + esc(R.runs_file) + '" download>' + esc(R.runs_file) + '</a></p>'
           : '<p class="meta">A dash means not yet run. No scores are estimated or simulated.</p>';
  document.getElementById('summary').innerHTML = sum;

  function resFor(id, run) {
    if (!R) return '';
    var r = R.cases.filter(function (x) { return x.case_id === id && x.run === run; })[0];
    if (!r) return '';
    return '<p class="res">Answer: ' + esc(r.parsed_answer || r.raw_answer) + ' · cited ' + esc(r.cited_id || 'none') +
      ' · accurate: ' + (r.accurate ? 'yes' : 'no') + ' · citation supported: ' + (r.citation_supported ? 'yes' : 'no') + '</p>';
  }

  document.getElementById('cases').innerHTML = P.cases.map(function (c) {
    var order = c.order_runs_2_3 === 'relevant_first' ? 'relevant excerpt first' : 'competing excerpt first';
    return '<details class="cs"><summary><span class="cid">' + esc(c.id) + '</span><span class="cq">' + esc(c.question) + '</span>' +
      '<span class="ctags"><span class="tag">' + esc(c.confusion_type) + '</span>Answer ' + fmt(c.expected.value, c.expected.unit) +
      ' · competing ' + fmt(c.competing.value, c.competing.labels.unit) + '</span></summary>' +
      '<div class="cbody"><p>Source: <a href="' + esc(c.source_url) + '" target="_blank" rel="noopener">' + esc(c.company + ' Form ' + c.form + ', period ended ' + c.period_of_report) + '</a>, relevant figure on page ' + c.relevant.page +
      ', competing figure on page ' + c.competing.page + '. Runs 2 and 3: ' + order + '. Verified ' + esc(c.verified_on) + '.</p>' +
      [1, 2, 3].map(function (n) {
        return '<div class="prompt"><b>' + runs[n - 1] + '</b><button type="button" class="copy" data-c="' + esc(c.id) + '" data-r="' + n + '">Copy prompt</button>' +
          '<pre>' + esc(c.prompts[n]) + '</pre>' + resFor(c.id, n) + '</div>';
      }).join('') + '</div></details>';
  }).join('');

  document.getElementById('cases').addEventListener('click', function (e) {
    var b = e.target.closest('.copy'); if (!b) return;
    var c = P.cases.filter(function (x) { return x.id === b.getAttribute('data-c'); })[0];
    var text = 'System: ' + c.system + '\n\n' + c.prompts[b.getAttribute('data-r')];
    var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy prompt'; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { b.textContent = 'Copy failed'; });
  });
})();
