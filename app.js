(function () {
  var cases = window.FEC_CASES || [];
  var root = document.getElementById('case');
  if (!cases.length || !root) return;
  var c = cases[0];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  root.innerHTML =
    '<p class="label">' + esc(c.label) + '</p>' +
    '<h2 class="q">' + esc(c.question) + '</h2>' +
    '<p class="hint">Pick the figure that answers the question. Both are real numbers from the same filing.</p>' +
    '<div class="opts" role="group" aria-label="Evidence options">' +
    c.options.map(function (o, i) {
      return '<button type="button" class="opt" data-i="' + i + '" aria-pressed="false">' +
        '<span class="src">' + esc(c.company) + ' 10-Q · Data Center revenue</span>' +
        '<span class="period">' + esc(o.period) + '</span>' +
        '<span class="val">' + esc(o.value) + '</span>' +
        '<span class="verdict" aria-hidden="true"></span>' +
        '</button>';
    }).join('') +
    '</div>' +
    '<div class="result" id="result" hidden>' +
      '<p class="answer" id="answer"></p>' +
      '<p class="why" id="why"></p>' +
      '<p class="take">' + esc(c.takeaway) + '</p>' +
      '<button type="button" class="reset" id="reset">Reset example</button>' +
    '</div>' +
    '<p class="cite">Source: <a id="srcLink" href="' + esc(c.source.url) + '" target="_blank" rel="noopener">' +
      esc(c.source.title) + '</a>, ' + esc(c.source.page) + '.</p>';

  var btns = Array.prototype.slice.call(root.querySelectorAll('.opt'));
  var result = document.getElementById('result');

  function choose(i) {
    var o = c.options[i];
    btns.forEach(function (b, k) {
      var opt = c.options[k];
      b.disabled = true;
      b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
      b.classList.toggle('picked', k === i);
      b.classList.add(opt.correct ? 'right' : 'wrong');
      b.querySelector('.verdict').textContent = opt.correct ? 'Answers the question' : 'Wrong period';
    });
    document.getElementById('answer').textContent = (o.correct ? 'Right. ' : 'Not quite. ') + 'The answer is ' + c.answer;
    document.getElementById('why').textContent = o.correct ? c.distractorNote : o.note;
    result.hidden = false;
    document.getElementById('reset').focus();
  }

  function reset() {
    btns.forEach(function (b) {
      b.disabled = false;
      b.setAttribute('aria-pressed', 'false');
      b.classList.remove('picked', 'right', 'wrong');
      b.querySelector('.verdict').textContent = '';
    });
    result.hidden = true;
    btns[0].focus();
  }

  btns.forEach(function (b) {
    b.addEventListener('click', function () { choose(+b.getAttribute('data-i')); });
  });
  document.getElementById('reset').addEventListener('click', reset);
})();
