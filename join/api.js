/* 台金大門 闖關帳號中心 — 前端共用（報名頁、後台、各遊戲都可用） */
window.ACC_API = 'https://script.google.com/macros/s/AKfycbw4zcJ-BVaxeMGRfrmUQafKK5TgLCVjMinRKdgnLYJz45-9-DrynPVpubtdmRwZCf2bgQ/exec';
window.ACC_DEMO = (function () {   /* 網址加 ?demo=1 就是預覽模式（假資料），同一個分頁裡換頁也維持 */
  try { if (/[?&]demo=1/.test(location.search)) sessionStorage.setItem('accDemo', '1'); return sessionStorage.getItem('accDemo') === '1'; }
  catch (e) { return /[?&]demo=1/.test(location.search); }
})();
window.ACC_TEST = '陳刀';   /* 老師的測試帳號（規則在這個檔案最後面；密碼只在後台核對） */
window.accCall = async function (fn, arg) {
  if (window.ACC_DEMO) return window.accDemo(fn, arg);
  const r = await fetch(window.ACC_API, { method: 'POST', body: JSON.stringify({ fn: fn, arg: arg }) });
  const j = await r.json(); if (!j.ok) throw new Error(j.error || '連線失敗'); return j.data;
};
/* ===== 打一個姓就跳出同姓同學，點一下就選好（報名頁、登入畫面共用） =====
 * accPick(輸入框, 名單容器, 取得 {campus, grade}, { onpick(item), login }) → { item(), set(name), refresh(), clear() }
 * item＝{ n 帳號用的名字, t 顯示的名字, r 是否已報名 } */
/* 名單裡找不到名字 → 跳出視窗：非班內生不能玩（同一個名字只跳一次） */
window.accNotMember = function (key) {
  if (window._accNmLast === key || document.querySelector('.accnm-bg')) return; window._accNmLast = key;
  if (!document.getElementById('accnmCss')) { const st = document.createElement('style'); st.id = 'accnmCss'; st.textContent = '.accnm-bg{position:fixed;inset:0;z-index:99999;background:rgba(30,20,15,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}.accnm{width:100%;max-width:380px;background:#fff;color:#2b2522;border-radius:22px;padding:24px 20px 18px;text-align:center;box-shadow:0 20px 50px -20px rgba(0,0,0,.5)}.accnm .i{font-size:52px;line-height:1}.accnm h3{margin:8px 0 8px;font-size:22px;font-weight:900;color:#c0392b}.accnm p{margin:0 0 16px;font-size:16px;line-height:1.65;color:#5a4e46}.accnm button{width:100%;min-height:50px;border:0;border-radius:16px;background:linear-gradient(135deg,#f39a3d,#e8604c);color:#fff;font:inherit;font-size:18px;font-weight:900;cursor:pointer}'; document.head.appendChild(st); }
  const bg = document.createElement('div'); bg.className = 'accnm-bg';
  bg.innerHTML = '<div class="accnm" role="alertdialog" aria-label="非班內生不能玩"><div class="i">🙅</div><h3>非班內生不能玩</h3><p>這是台金大門班內學生專屬的闖關遊戲，名單裡找不到你的名字就不能玩喔！<br>如果你是班內生，請確認校區、年級有沒有選對，或找班導幫忙。</p><button type="button">我知道了</button></div>';
  bg.querySelector('button').onclick = () => bg.remove(); bg.onclick = e => { if (e.target === bg) bg.remove(); };
  document.body.appendChild(bg);
};
window.accPick = function (inp, box, where, opt) {
  opt = opt || {};
  if (!document.getElementById('accpkCss')) {
    const st = document.createElement('style'); st.id = 'accpkCss';
    st.textContent = '.accpk{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;text-align:left}.accpk:empty{display:none}.accpk p{flex:1 0 100%;margin:0;font-size:15px;font-weight:700;color:#7a6e66;line-height:1.5}'
      + '.accpk button{border:2px solid #f39a3d;background:#fff;color:#2b2522;border-radius:12px;min-height:46px;padding:4px 14px;font:inherit;font-size:18px;font-weight:800;cursor:pointer}.accpk button.no{border-color:#e3d8ce;color:#7a6e66}.accpk button small{font-size:13px;font-weight:700;margin-left:5px;color:#1f9d55}.accpk button.no small{color:#a0703a}';
    document.head.appendChild(st);
  }
  const cache = {}; let cur = null, seq = 0;
  const val = function () { return inp.value.replace(/\s/g, '').replace(/\(/g, '（').replace(/\)/g, '）'); };
  const list = function (w, c) { const k = w.campus + w.grade + c; return cache[k] || (cache[k] = window.accCall('find', { campus: w.campus, grade: w.grade, q: c }).then(function (r) { return r.list; }).catch(function (e) { delete cache[k]; throw e; })); };
  const say = function (t) { box.innerHTML = ''; if (t) { const p = document.createElement('p'); p.textContent = t; box.appendChild(p); } };
  const choose = function (x, quiet) { cur = x; inp.value = x.t; say(''); if (opt.onpick && !quiet) opt.onpick(x); };
  const refresh = async function (saved) {
    const n = val(), w = where(), my = ++seq; cur = null; if (opt.onpick) opt.onpick(null);
    if (!n) return say('');
    if (!/[\u3400-\u9fff]/.test(n[0])) return say('');
    if (!w.campus || !w.grade) return say('先選校區和年級，就會跳出你的名字');
    if (n === window.ACC_TEST) return choose({ n: n, t: n, r: true });   /* 老師的測試帳號：要打完整名字才會出現，不在學生名單裡 */
    if (!box.children.length) say('找名字中…');
    let L; try { L = await list(w, n[0]); } catch (e) { if (my === seq) say(''); return; }
    if (my !== seq) return;
    const me = typeof saved === 'string' && L.find(function (x) { return x.n === saved; }); if (me) return choose(me);
    const m = L.filter(function (x) { return x.t.indexOf(n) === 0 || x.n.indexOf(n) === 0; });
    if (m.length === 1 && (m[0].t === n || m[0].n === n)) return choose(m[0]);
    if (!m.length && n[0] === window.ACC_TEST[0] && saved && saved.isComposing) return say('');   /* 字還在選，先不跳視窗 */
    if (!m.length) { window.accNotMember(w.campus + w.grade + n); return say('名單裡找不到這個名字：非班內生不能玩喔！校區、年級選對了嗎？'); }
    say(opt.login ? '點你的名字' : '點你的名字');
    m.forEach(function (x) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = x.t;
      const tag = opt.login ? (x.r ? '' : '還沒報名') : (x.r ? '已報名' : '');
      if (tag) { const s = document.createElement('small'); s.textContent = tag; b.appendChild(s); }
      if (opt.login ? !x.r : x.r) b.className = 'no';
      b.onclick = function () { choose(x); }; box.appendChild(b);
    });
  };
  inp.addEventListener('input', refresh);
  inp.addEventListener('compositionend', function () { if (!cur && val()[0] === window.ACC_TEST[0]) refresh(); });
  return { item: function () { return cur; }, refresh: refresh, val: val, many: function () { return box.querySelectorAll('button').length; }, forget: function () { for (const k in cache) delete cache[k]; } };
};
/* ===== 預覽用假資料（不會寫進任何試算表） ===== */
(function () {
  const now = Date.now(), H = 3600e3, D = 24 * H;
  const acc = [
    ['王小明', '金城', '7', '國文、社會、自然', '4829', '啟用', now - 2 * H],
    ['林語晴', '金城', '7', '社會、自然', '7302', '啟用', now - 5 * H],
    ['陳柏宇', '金湖', '7', '自然', '6158', '啟用', 0],
    ['黃于恩', '金城', '8', '國文、社會', '2084', '啟用', now - D],
    ['張家豪', '金湖', '8', '社會', '9341', '停用', now - 3 * D],
    ['李欣妤', '金城', '9', '國文、社會、自然', '5719', '啟用', now - 30 * 60e3]
  ].map(function (r, i) { return { t: now - (10 - i) * D, name: r[0], campus: r[1], grade: r[2], subs: r[3], pw: r[4], st: r[5], last: r[6], rv: (r[0] === '林語晴' || r[0] === '黃于恩') ? 10 : 0 }; });
  const revs = [
    { t: now - 3 * H, name: '林語晴', campus: '金城', grade: '7', subj: '自然', text: '阿米寶很可愛，一邊養寵物一邊答題，不知不覺就把神經系統背起來了。最難的是內分泌那關，錯了好幾次，不過錯題本會一直讓我再練，段考前很有用。希望可以加更多關卡！', n: 0 },
    { t: now - D, name: '黃于恩', campus: '金城', grade: '8', subj: '社會', text: '歷史的題目有時候太長，看到後面忘記前面。可是打完一關可以看到排名，會想要再玩一次。建議地理可以多一點地圖題，比較好記。', n: 0 }
  ];
  revs.forEach(function (v) { v.n = v.text.replace(/\s/g, '').length; });
  const g = function (n, r, w, lv, top, ago) { return { n: n, r: r, w: w, lv: lv, top: top, last: now - ago }; };
  const data = {
    acc: acc,
    logs: { '王小明|金城|7|國文': 3, '王小明|金城|7|社會': 6, '王小明|金城|7|自然': 4, '林語晴|金城|7|社會': 2, '林語晴|金城|7|自然': 7, '黃于恩|金城|8|國文': 1, '黃于恩|金城|8|社會': 3, '張家豪|金湖|8|社會': 1, '李欣妤|金城|9|社會': 2 },
    games: {
      '國文': { title: '蘇軾圈', rows: { '金城7年級國文|王小明': g(5, 98, 22, 3, 2650, 2 * H), '金城8年級國文|黃于恩': g(1, 15, 9, 1, 520, D) } },
      '社會': { title: '史帝寶 Steve 養成日記', rows: { '金城7年級社會|王小明': g(12, 230, 41, 6, 7420, 3 * H), '金城7年級社會|林語晴': g(4, 70, 30, 2, 1880, 5 * H), '金城8年級社會|黃于恩': g(6, 120, 25, 4, 4100, D), '金湖8年級社會|張家豪': g(1, 8, 14, 1, 300, 3 * D), '金城9年級社會|李欣妤': g(3, 61, 9, 3, 2900, H) } },
      '自然': { title: '阿米寶 Amy 養成日記', rows: { '金城7年級自然|王小明': g(8, 160, 33, 5, 5600, 4 * H), '金城7年級自然|林語晴': g(15, 301, 19, 7, 9050, 6 * H) } }
    },
    errs: {}, open: { '國文': ['7', '8', '9'], '社會': ['7', '8', '9'], '自然': ['7', '金城8', '金城9'] }
  };
  /* 錯題假資料：[科目, 姓名, 校區, 年級, 課, 題目ID, 題目, 正解, 錯幾次, 幾天前, 狀態] */
  const W = function (sj, nm, c, gr, les, id, q, a, n, ago, st) { return { subj: sj, name: nm, campus: c, grade: gr, lesson: les, qid: id, q: q, a: a, n: n, last: now - ago * D, st: st }; };
  const wr = [
    W('自然', '王小明', '金城', '7', '神經系統 4-1', '99gvyq', '哪個部位又叫「生命中樞」？', '腦幹', 2, 1, '待練'),
    W('自然', '王小明', '金城', '7', '內分泌系統 4-2', '17r88rn', '胰島會分泌哪兩種激素？', '胰島素和升糖素', 1, 2, '待練'),
    W('自然', '王小明', '金城', '7', '呼吸與氣體 5-2', '4a0e7r', '吸氣時，橫膈會往哪裡動？', '下降', 1, 3, '記牢'),
    W('自然', '林語晴', '金城', '7', '神經系統 4-1', '99gvyq', '哪個部位又叫「生命中樞」？', '腦幹', 1, 0, '待練'),
    W('自然', '林語晴', '金城', '7', '血糖的恆定 5-3', '1pfukt5', '哪一種激素會讓血糖「下降」？', '胰島素', 3, 1, '待練'),
    W('自然', '陳柏宇', '金湖', '7', '神經系統 4-1', '99gvyq', '哪個部位又叫「生命中樞」？', '腦幹', 1, 4, '待練'),
    W('社會', '王小明', '金城', '7', '臺灣的氣候 地理 第5課', '1p5fsia', '「臺北冬季常溼冷多雨」屬於？', '氣候', 2, 1, '待練'),
    W('社會', '王小明', '金城', '7', '清代的農商發展 歷史 第5課', 'w0ktzw', '八堡圳位於今天哪裡？', '彰化', 1, 5, '記牢'),
    W('社會', '林語晴', '金城', '7', '臺灣的氣候 地理 第5課', '1p5fsia', '「臺北冬季常溼冷多雨」屬於？', '氣候', 1, 0, '待練'),
    W('社會', '黃于恩', '金城', '8', '西力衝擊與晚清變革 歷史 第5課', '64yjd4', '鴉片戰爭前，清廷只開放哪個港口與西方通商？', '廣州', 2, 2, '待練')
  ];
  window.accDemo = async function (fn, a) {
    await new Promise(function (r) { setTimeout(r, 350); });
    if (fn === 'register') {
      const name = String(a.name || '').trim();
      if (name.length < 2) throw new Error('請填你的真實姓名');
      const ok = (await window.accDemo('find', { campus: a.campus, grade: a.grade, q: name })).list.some(function (x) { return x.n === name; });
      if (!ok) throw new Error('補習班名單裡找不到「' + name + '」（' + a.campus + ' ' + a.grade + ' 年級）。請確認名字、校區、年級有沒有選對；還是找不到，請問班導。');
      if (data.acc.some(function (x) { return x.name === name && x.campus === a.campus && x.grade === a.grade; })) throw new Error('「' + name + '」已經報名過了。忘記密碼請問刀哥或班導；如果是同名的不同人，請在名字後面加上座號（例如 ' + name + '2）');
      let pw; do { pw = String(1000 + Math.floor(Math.random() * 9000)); } while (data.acc.some(function (u) { return u.pw === pw; }));
      data.acc.push({ t: Date.now(), name: name, campus: a.campus, grade: a.grade, subs: a.subjects.join('、'), pw: pw, st: '啟用', last: 0 });
      return { name: name, campus: a.campus, grade: a.grade, subjects: a.subjects, pw: pw };
    }
    const me = function () {
      if (!a.name) throw new Error('請先選你的名字');
      if (String(a.pw || '').length !== 4) throw new Error('密碼是 4 位數字喔');
      const x = data.acc.find(function (u) { return u.name === a.name && u.campus === a.campus && u.grade === a.grade && u.pw === String(a.pw); });
      if (!x) throw new Error('名字或密碼不對，請再看一次（忘記密碼請問刀哥或班導）');
      if (x.st !== '啟用') throw new Error('這組密碼已停用，請問刀哥或班導');
      return x;
    };
    if (fn === 'find') {
      const more = { '金城7': ['王大同', '林小美'], '金城9': ['林品均（沙）', '林品均（烈）', '李大華'] }[a.campus + a.grade] || [];
      const reg = data.acc.filter(function (u) { return u.campus === a.campus && u.grade === a.grade; }).map(function (u) { return u.name; });
      return { list: reg.concat(more.filter(function (x) { return reg.indexOf(x) < 0; })).filter(function (x) { return x[0] === a.q[0]; }).map(function (x) { return { n: x, t: x, r: reg.indexOf(x) >= 0 }; }) };
    }
    if (fn === 'roster') return { names: data.acc.filter(function (u) { return u.campus === a.campus && u.grade === a.grade && u.st === '啟用'; }).map(function (u) { return u.name; }).sort(function (x, y) { return x.localeCompare(y, 'zh-Hant'); }) };
    if (fn === 'login') {
      const x = me();
      if (data.open[a.subj].indexOf(x.grade) < 0 && data.open[a.subj].indexOf(x.campus + x.grade) < 0) throw new Error(x.campus + x.grade + ' 年級的' + a.subj + '闖關還沒開放，先玩別科吧！');
      return { name: x.name, campus: x.campus, grade: x.grade, cls: x.campus + x.grade + '年級' + a.subj, rv: x.rv, ask: !x.rv };   /* 預覽：還沒寫心得就當作以前玩過，直接邀請 */
    }
    if (fn === 'wrongList' || fn === 'record') {
      const u = me();
      const mine = function (w) { return w.name === u.name && w.campus === u.campus && w.grade === u.grade; };
      if (fn === 'wrongList') return { name: u.name, campus: u.campus, grade: u.grade, open: data.open, rv: u.rv, list: wr.filter(function (w) { return mine(w) && (!a.subj || w.subj === a.subj); }).map(function (w) { return Object.assign({}, w); }) };
      const w = wr.find(function (x) { return mine(x) && x.subj === a.subj && x.qid === a.qid; });
      if (!a.ok) { if (w) { w.n++; w.st = '待練'; w.last = Date.now(); } else wr.push(W(a.subj, u.name, u.campus, u.grade, a.lesson || '', a.qid, a.q || '', a.a || '', 1, 0, '待練')); return { st: '待練' }; }
      if (w && w.st === '待練' && new Date(w.last).toDateString() !== new Date().toDateString()) { w.st = '記牢'; return { st: '記牢' }; }
      return { st: w ? w.st : '', same: !!w && w.st === '待練' };
    }
    if (fn === 'review') {
      const text = String(a.text || '').replace(/\s+/g, ' ').trim(), n = text.replace(/\s/g, '').length;
      if (n < 50) throw new Error('還差 ' + (50 - n) + ' 個字才滿 50 字喔');
      if (new Set(text.replace(/\s/g, '').split('')).size < 10) throw new Error('請寫真的心得，不要重複同樣的字喔');
      const u = me(); if (u.rv) throw new Error('你已經寫過心得了，10 天免費已經記在你的帳號囉！');
      u.rv = 10; revs.unshift({ t: Date.now(), name: u.name, campus: u.campus, grade: u.grade, subj: a.subj || '', text: text, n: n });
      return { days: 10 };
    }
    if (String(a.pw) !== '1234') throw new Error('密碼錯誤');
    if (fn === 'adminData') {
      const o = JSON.parse(JSON.stringify(data)), top = {}; o.wr = {}; o.revs = JSON.parse(JSON.stringify(revs)); o.revDays = 10;
      wr.forEach(function (r) {
        const k = r.name + '|' + r.campus + '|' + r.grade, todo = r.st === '待練', p = ((o.wr[k] = o.wr[k] || {})[r.subj] = o.wr[k][r.subj] || { todo: 0, done: 0, les: {} });
        todo ? p.todo++ : p.done++; p.les[r.lesson] = (p.les[r.lesson] || 0) + r.n;
        const t = (top[r.subj + '|' + r.qid] = top[r.subj + '|' + r.qid] || { subj: r.subj, lesson: r.lesson, q: r.q, a: r.a, who: 0, n: 0, todo: 0, grades: {} });
        t.who++; t.n += r.n; if (todo) t.todo++; t.grades[r.grade] = 1;
      });
      o.tops = Object.keys(top).map(function (k) { const t = top[k]; t.grades = Object.keys(t.grades).sort().join('、'); return t; }).sort(function (x, y) { return y.who - x.who || y.n - x.n; });
      return o;
    }
    if (fn === 'adminSet') {
      const x = data.acc.find(function (u) { return u.pw === a.key; });
      if (a.act === 'toggle') { x.st = x.st === '啟用' ? '停用' : '啟用'; return { st: x.st }; }
      x.pw = String(1000 + Math.floor(Math.random() * 9000)); return { pw: x.pw };
    }
  };
})();
/* ===== 老師的測試帳號「陳刀」：國文・社會・自然・英文都能試玩 =====
 * 密碼在後台核對，這裡沒有密碼。只有名字是陳刀的資料會被攔下來：成績、進度都不送到各科後台，所以不進排行榜、老師後台和寶寶展示。學生的資料原封不動照送。 */
(function () {
  const T = window.ACC_TEST, OPEN = true;   /* OPEN＝true：每一關都能直接進 */
  const _f = window.fetch;
  const J = function (o) { return new Response(JSON.stringify(o), { status: 200, headers: { 'Content-Type': 'application/json' } }); };
  const saved = function () { try { const c = JSON.parse(localStorage.getItem('accUser') || 'null'); return c && c.name === T && c.pw ? c.pw : ''; } catch (e) { return ''; } };
  window.fetch = function (u, o) {
    if (!o || typeof o.body !== 'string' || String(u) === window.ACC_API || o.body.indexOf(T) < 0 || !/^https:\/\/script\.google\.com\//.test(String(u))) return _f.apply(this, arguments);
    let b = null; try { b = JSON.parse(o.body); } catch (e) {}
    if (!b || !b.arg || b.arg.name !== T) return _f.apply(this, arguments);
    if (b.fn === 'check') return check(b.arg).then(function (d) { return J({ ok: true, data: d }); }, function (e) { return J({ ok: false, error: e.message || '連線失敗' }); });
    if (b.fn === 'saveRound') setTimeout(function () { const s = document.getElementById('upst'); if (s) s.textContent = '測試帳號：這次分數不會記錄'; }, 300);
    return Promise.resolve(J({ ok: true, data: b.fn === 'saveRound' || b.fn === 'saveProg' ? true : null }));
  };
  /* 英文平常不用密碼，所以陳刀登入英文時另外問一次 */
  async function check(a) {
    const go = async function (pw) { const c = { campus: a.campus, grade: a.grade, name: T, pw: pw }, d = await window.accCall('login', Object.assign({ subj: '英文' }, c)); try { localStorage.setItem('accUser', JSON.stringify(c)); } catch (e) {} return { name: d.name, campus: d.campus, grade: d.grade }; };
    const p = saved(); if (p) { try { return await go(p); } catch (e) { if (!/不對|4 位/.test(e.message)) throw e; } }
    return new Promise(function (ok, no) {
      const bg = document.createElement('div'); bg.className = 'acctp';
      bg.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(30,20,15,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';
      bg.innerHTML = '<form style="width:100%;max-width:340px;background:#fff;color:#2b2522;border-radius:22px;padding:22px 20px;text-align:center"><b style="font-size:21px">測試帳號密碼</b><input type="tel" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="密碼 4 個數字" placeholder="••••" style="display:block;width:100%;box-sizing:border-box;margin:14px 0 6px;padding:12px;border:2px solid #eadccf;border-radius:14px;font:inherit;font-size:24px;font-weight:900;letter-spacing:.4em;text-align:center;color:#2b2522;background:#fff"><p style="min-height:1.4em;margin:0 0 8px;color:#c0392b;font-weight:800;font-size:15px"></p><button type="submit" style="width:100%;min-height:50px;border:0;border-radius:16px;background:linear-gradient(135deg,#f39a3d,#e8604c);color:#fff;font:inherit;font-size:18px;font-weight:900">登入</button><button type="button" style="margin-top:10px;border:0;background:none;color:#8a7d73;font:inherit;font-size:15px;text-decoration:underline">取消</button></form>';
      const f = bg.querySelector('form'), i = bg.querySelector('input'), m = bg.querySelector('p'), B = bg.querySelectorAll('button');
      i.oninput = function () { i.value = i.value.replace(/\D/g, '').slice(0, 4); };
      B[1].onclick = function () { bg.remove(); no(new Error('已取消登入')); };
      f.onsubmit = async function (e) { e.preventDefault(); if (i.value.length !== 4) { m.textContent = '密碼是 4 位數字喔'; return; } B[0].disabled = true; m.textContent = '登入中…'; try { const d = await go(i.value); bg.remove(); ok(d); } catch (x) { m.textContent = x.message || '連線失敗，請再試一次'; i.value = ''; B[0].disabled = false; } };
      document.body.appendChild(bg); i.focus();
    });
  }
  /* 每一關都打開（只有陳刀） */
  if (OPEN) document.addEventListener('DOMContentLoaded', function () {
    const me = function () { try { return !!USER && USER.name === T; } catch (e) { return false; } };
    const up = function () { try { if (me() && REC && REC.lv) REC.lv.cleared = NL; } catch (e) {} };
    if (typeof window.loadRec === 'function') { const l = window.loadRec; window.loadRec = function () { const r = l.apply(this, arguments); up(); return r; }; }
    if (typeof window.unitOpen === 'function') { const n = window.unitOpen; window.unitOpen = function () { return me() || n.apply(this, arguments); }; }
    if (me()) { up(); const m = document.getElementById('map'); try { if (m && m.classList.contains('on') && REC && REC.lv) goMap(); } catch (e) {} }
  });
})();
