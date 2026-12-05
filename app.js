(function () {
  var still = document.documentElement.classList.contains('still');
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  // ---------- interactive case ----------
  var cases = window.FEC_CASES || [];
  var root = document.getElementById('case');
  if (cases.length && root) {
    var c = cases[0], t = c.table;
    var grid = '<div class="ftable"><div class="cap">' + esc(t.caption) + '</div><div class="fscroll"><div class="fgrid" id="fgrid"><span class="h rl"></span>' +
      t.columns.map(function (h) { return '<span class="h">' + esc(h) + '</span>'; }).join('') +
      '<span class="rl">' + esc(t.row) + '</span>' +
      t.values.map(function (v, i) { return '<span data-col="' + i + '">' + esc(v) + '</span>'; }).join('') +
      '</div></div></div>';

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
          '<span class="verdict" aria-hidden="true"></span></button>';
      }).join('') + '</div>' +
      '<div class="result" id="result" hidden>' +
        '<p class="answer" id="answer"></p><p class="why" id="why"></p>' +
        '<p class="take">' + esc(c.takeaway) + '</p>' + grid +
        '<p class="cite">Both figures sit in this row of the filing. Highlighted: the column you picked and the one the question asks for.</p>' +
        '<button type="button" class="reset" id="reset">Reset example</button>' +
      '</div>' +
      '<p class="cite">Source: <a id="srcLink" href="' + esc(c.source.url) + '" target="_blank" rel="noopener">' +
        esc(c.source.title) + '</a>, ' + esc(c.source.page) + '.</p>';

    var btns = Array.prototype.slice.call(root.querySelectorAll('.opt'));
    var result = document.getElementById('result');
    var cells = function () { return Array.prototype.slice.call(root.querySelectorAll('#fgrid [data-col]')); };

    var choose = function (i) {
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
      cells().forEach(function (s) {
        var col = +s.getAttribute('data-col');
        s.className = '';
        c.options.forEach(function (opt, k) {
          if (t.optionColumns[k] === col && (opt.correct || k === i)) s.className = opt.correct ? 'hl-right' : 'hl-wrong';
        });
      });
      result.hidden = false;
      document.getElementById('reset').focus({ preventScroll: true });
    };
    var reset = function () {
      btns.forEach(function (b) {
        b.disabled = false; b.setAttribute('aria-pressed', 'false');
        b.classList.remove('picked', 'right', 'wrong');
        b.querySelector('.verdict').textContent = '';
      });
      cells().forEach(function (s) { s.className = ''; });
      result.hidden = true;
      btns[0].focus({ preventScroll: true });
    };
    btns.forEach(function (b) { b.addEventListener('click', function () { choose(+b.getAttribute('data-i')); }); });
    document.getElementById('reset').addEventListener('click', reset);
  }

  // ---------- scroll effects (no libraries) ----------
  // Split the statement into words that light up as it crosses the screen.
  var rw = document.querySelector('.reveal-words');
  var words = [];
  if (rw && !still) {
    rw.innerHTML = rw.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + esc(w) + '</span>'; }).join(' ');
    words = Array.prototype.slice.call(rw.querySelectorAll('.w'));
  }

  var story = document.getElementById('story');
  var steps = Array.prototype.slice.call(document.querySelectorAll('.sstep'));
  var mock = document.querySelector('.mock');
  var mdoc = document.getElementById('mdoc');
  var mrow = document.getElementById('mrow');

  function setStory(i) {
    steps.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    if (!mock) return;
    mock.className = 'mock s' + (i + 1);
    mdoc.classList.toggle('found', i >= 1);
    var right = mrow.querySelector('[data-c="0"]'), wrong = mrow.querySelector('[data-c="2"]');
    wrong.classList.toggle('pick-wrong', i >= 2);
    right.classList.toggle('pick-right', i >= 3);
  }

  var ticking = false;
  function onScroll() {
    ticking = false;
    var vh = window.innerHeight;
    if (words.length) {
      var r = rw.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      var n = Math.round(p * words.length);
      words.forEach(function (w, k) { w.classList.toggle('lit', k < n); });
    }
    if (story && !still) {
      var sr = story.getBoundingClientRect();
      var total = sr.height - vh;
      var sp = total > 0 ? Math.min(0.999, Math.max(0, -sr.top / total)) : 0;
      setStory(Math.floor(sp * steps.length));
    }
  }
  if (!still) {
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  } else {
    setStory(3);
  }

  // Fade-ins, count-ups, and Run 3 label lines.
  var counted = false;
  function countUp() {
    if (counted) return; counted = true;
    Array.prototype.slice.call(document.querySelectorAll('.count')).forEach(function (el) {
      var to = +el.getAttribute('data-to'), t0 = null;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / 1100);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  var targets = document.querySelectorAll('.fade, .run');
  if (still || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(targets, function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        if (e.target.classList.contains('stat')) countUp();
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    Array.prototype.forEach.call(targets, function (el) { io.observe(el); });
  }
})();
