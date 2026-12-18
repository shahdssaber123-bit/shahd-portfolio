/* GigZ static demo: a teacher can really create an exam, and a student can sit it.
   The exam lives in this browser only (localStorage); nothing leaves the device. */
(function () {
  var BASE = document.currentScript && document.currentScript.src
    ? document.currentScript.src.replace(/js\/demo-exams\.js.*$/, '') : './';
  var KEY = 'gz_exams';
  var prev = window.fetch;

  function all() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }
  function save(a) {
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
  }
  function attemptOf(id) {
    try { return JSON.parse(localStorage.getItem('gz_attempt_' + id) || 'null'); } catch (e) { return null; }
  }
  function json(obj, status) {
    return new Response(JSON.stringify(obj), { status: status || 200, headers: { 'Content-Type': 'application/json' } });
  }
  function rosterFor(grade) {
    var snap = window.__gzSnapshot;
    var list = snap && snap.teacher && snap.teacher['GET /api/teacher/exams'];
    var ex = list && list.body && (list.body.exams || []).filter(function (e) { return e.grade === grade; })[0];
    return ex ? ex.targets : 1;
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    if (url.indexOf('/api/') === -1) return prev.apply(this, arguments);
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    var path = url.replace(location.origin, '').split('?')[0];

    /* teacher publishes a new exam */
    if (method === 'POST' && path === '/api/teacher/exams') {
      var body = {};
      try { body = JSON.parse((init && init.body) || '{}'); } catch (e) {}
      var qs = (body.questions || []).filter(function (q) { return q && String(q.question || '').trim(); });
      var list = all();
      var id = 900 + list.length + 1;
      var hours = Number(body.startInHours) || 0;
      var exam = {
        id: id,
        title: body.title || 'امتحان جديد',
        subject: '', teacher: '',
        grade: body.grade || '',
        course: '',
        startsAt: new Date(Date.now() + hours * 3600000).toISOString(),
        durationMin: Number(body.durationMin) || 30,
        questions: qs.length,
        totalPoints: qs.length * 2,
        instructions: body.instructions || '',
        state: hours === 0 ? 'open' : 'soon',
        targets: rosterFor(body.grade),
        attempts: 0, avg: 0
      };
      list.push({
        exam: exam,
        questions: qs.map(function (q, i) {
          return {
            id: id * 100 + i, n: i + 1, question: q.question,
            choices: (q.choices || []).slice(0, 4),
            points: 2, answerIndex: Number(q.answerIndex) || 0
          };
        })
      });
      save(list);
      return Promise.resolve(json({ id: id, targets: exam.targets, questions: qs.length, demo: true }));
    }

    /* one exam: local ids are served from this browser, everything else from the snapshot */
    var mOne = path.match(/^\/api\/exams\/(\d+)$/);
    if (method === 'GET' && mOne && Number(mOne[1]) >= 900) {
      var mine = all().filter(function (x) { return x.exam.id === Number(mOne[1]); })[0];
      if (mine) {
        var out = JSON.parse(JSON.stringify({ exam: mine.exam, questions: mine.questions }));
        var at = attemptOf(mine.exam.id);
        if (at) {
          out.attempt = { score: at.score, total: at.total, submittedAt: at.at };
          out.exam.state = 'done';
          out.questions.forEach(function (q, i) { q.mine = at.answers[i]; });
        }
        return Promise.resolve(json(out));
      }
    }

    /* a local exam is graded against the teacher's own key */
    var mSub = path.match(/^\/api\/exams\/(\d+)\/submit$/);
    if (method === 'POST' && mSub && Number(mSub[1]) >= 900) {
      var exm = all().filter(function (x) { return x.exam.id === Number(mSub[1]); })[0];
      if (exm) {
        var b2 = {};
        try { b2 = JSON.parse((init && init.body) || '{}'); } catch (e) {}
        var answers = b2.answers || [];
        var score = 0, total = 0, correct = 0;
        exm.questions.forEach(function (q, i) {
          total += q.points || 2;
          if (Number(answers[i]) === Number(q.answerIndex)) { score += q.points || 2; correct++; }
        });
        try {
          localStorage.setItem('gz_attempt_' + exm.exam.id, JSON.stringify({ answers: answers, score: score, total: total, at: new Date().toISOString() }));
        } catch (e) {}
        return Promise.resolve(json({ score: score, total: total, correct: correct, questions: exm.questions.length, demo: true }));
      }
    }

    /* lists: put the exams created on this device on top */
    var isTeacherList = method === 'GET' && path === '/api/teacher/exams';
    var isStudentList = method === 'GET' && path === '/api/exams';
    if (!isTeacherList && !isStudentList) return prev.apply(this, arguments);

    return prev.apply(this, arguments).then(function (res) {
      return res.json().then(function (data) {
        var local = all();
        if (isTeacherList) {
          data.exams = local.map(function (x) { return x.exam; }).concat(data.exams || []);
        } else {
          data.exams = local.map(function (x) {
            var e = JSON.parse(JSON.stringify(x.exam));
            var a = attemptOf(e.id);
            if (a) { e.state = 'done'; e.score = a.score; e.total = a.total; }
            return e;
          }).concat(data.exams || []);
        }
        return json(data, res.status);
      });
    });
  };

  /* the roster size for a grade comes from the recorded teacher data */
  fetch(BASE + 'demo-snapshot.json').then(function (r) { return r.json(); }).then(function (d) {
    window.__gzSnapshot = d;
  }).catch(function () {});
})();
