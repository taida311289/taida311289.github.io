/* 台金大門 闖關帳號 — 共用：選校區・年級・名字＋4 位數密碼登入、錯題本回報（要先載入 api.js） */
(function () {
  const plain = s => String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().slice(0, 300);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CAMPUS = ['金城', '金湖'], GRADES = ['7', '8', '9'];
  const css = '.accw label{display:block;font-weight:700;margin:12px 0 6px;text-align:left}.accw .accp{display:flex;gap:8px}'
    + '.accw .accp button{flex:1;padding:10px 4px;border-radius:12px;border:2px solid #eadccf;background:#fff;color:#2b2522;font:inherit;font-weight:700;font-size:16px;cursor:pointer}'
    + '.accw .accp button.on{background:#ff7a45;border-color:#ff7a45;color:#fff}'
    + '.accw select,.accw input{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:2px solid #eadccf;background:#fff;color:#2b2522;font:inherit;font-size:18px}'
    + '.accw input{letter-spacing:.4em;font-weight:700;text-align:center}.accw .hint{font-size:13px;color:#8a7d73;margin-top:6px;text-align:left}'
    + '.accw .accfg{text-align:right;margin-top:4px}.accw .accfgb{background:none;border:0;padding:2px 0;font-size:13px;color:#8a7d73;text-decoration:underline;cursor:pointer}'
    + '.accw .accfgm{margin-top:4px;padding:8px 10px;border-radius:10px;background:#fff3c4;color:#7a5a00;font-size:14px;font-weight:700;text-align:center}';
  const rosters = {};
  const load = () => { try { return JSON.parse(localStorage.getItem('accUser') || 'null'); } catch (e) { return null; } };
  const G = window.accGame = {
    subj: '', cred: null, wset: new Set(), ready: false, onchange: null,
    wantWrong: /[?&]wrong=1/.test(location.search),
    saved: load,
    /* 把登入欄位畫進 el：校區、年級、名字（從報名名單選）、4 位數密碼 */
    mountLogin(el, opt) {
      opt = opt || {};
      if (!document.getElementById('accwCss')) { const st = document.createElement('style'); st.id = 'accwCss'; st.textContent = css; document.head.appendChild(st); }
      const sv = load() || {}, pick = { campus: sv.campus || '', grade: sv.grade || opt.grade || '' };
      el.innerHTML = '<div class="accw"><label>你的校區</label><div class="accp" data-k="campus">' + CAMPUS.map(c => '<button type="button" data-v="' + c + '">' + c + '</button>').join('') + '</div>'
        + '<label>你的年級</label><div class="accp" data-k="grade">' + GRADES.map(g => '<button type="button" data-v="' + g + '">' + g + ' 年級</button>').join('') + '</div>'
        + '<label for="accName">你的名字</label><select id="accName"><option value="">先選校區和年級</option></select>'
        + '<label for="accPwIn">你的密碼（4 位數字）</label><input type="tel" id="accPwIn" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••">'
        + '<div class="accfg"><button type="button" class="accfgb">忘記密碼？</button><div class="accfgm" hidden>🙋 請找班導或老師查詢</div></div>'
        + '<div class="hint">名單裡沒有你？要先<a href="' + (opt.join || '../join/') + '" style="color:inherit;font-weight:700">報名拿密碼</a></div></div>';
      const sel = el.querySelector('#accName'), pwI = el.querySelector('#accPwIn');
      el.querySelector('.accfgb').onclick = () => { const m = el.querySelector('.accfgm'); m.hidden = !m.hidden; };
      const paint = () => el.querySelectorAll('.accp').forEach(p => p.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === pick[p.dataset.k])));
      const fill = async keep => {
        paint();
        if (!pick.campus || !pick.grade) { sel.innerHTML = '<option value="">先選校區和年級</option>'; return; }
        const k = pick.campus + pick.grade; sel.innerHTML = '<option value="">名單載入中…</option>';
        try {
          if (!rosters[k]) rosters[k] = (await window.accCall('roster', { campus: pick.campus, grade: pick.grade })).names;
          if (pick.campus + pick.grade !== k) return;   // 中途又換了校區或年級，用比較新的那次
          const ns = rosters[k];
          sel.innerHTML = ns.length ? '<option value="">選你的名字</option>' + ns.map(n => '<option>' + esc(n) + '</option>').join('') : '<option value="">這個年級還沒有人報名</option>';
          if (keep && ns.indexOf(keep) >= 0) sel.value = keep;
        } catch (e) { if (pick.campus + pick.grade === k) sel.innerHTML = '<option value="">名單載入失敗，請再點一次年級</option>'; }
      };
      el.querySelectorAll('.accp').forEach(p => p.onclick = e => { const b = e.target.closest('button'); if (!b) return; pick[p.dataset.k] = b.dataset.v; fill(''); });
      pwI.oninput = () => { pwI.value = pwI.value.replace(/\D/g, '').slice(0, 4); };
      if (opt.onEnter) pwI.onkeydown = e => { if (e.key === 'Enter') opt.onEnter(); };
      G.readLogin = () => {
        if (!pick.campus || !pick.grade) throw new Error('請先選校區和年級');
        if (!sel.value) throw new Error('請選你的名字');
        const pw = pwI.value.replace(/\D/g, '');
        if (pw.length !== 4) throw new Error('密碼是 4 位數字喔');
        return { campus: pick.campus, grade: pick.grade, name: sel.value, pw: pw };
      };
      if (sv.name && sv.campus === pick.campus && sv.grade === pick.grade) pwI.value = sv.pw || '';
      return fill(sv.name || '');
    },
    readLogin() { throw new Error('請先選校區和年級'); },
    async login(subj, cred) {
      const d = await window.accCall('login', Object.assign({ subj: subj }, cred));
      G.subj = subj; G.cred = cred; try { localStorage.setItem('accUser', JSON.stringify(cred)); } catch (e) {}
      G.loadWrong(); return d;
    },
    /* 已登入過（重新整理頁面）：背景再確認一次，同時留下進入紀錄 */
    resume(subj, cred, onReject) {
      G.subj = subj; G.cred = cred;
      window.accCall('login', Object.assign({ subj: subj }, cred)).then(() => G.loadWrong()).catch(e => {
        if (/停用|不對|開放|4 位|太多次|選你的名字/.test(e.message)) { G.logout(); if (onReject) onReject(e.message); }
        else G.loadWrong();
      });
    },
    logout() { G.cred = null; G.wset = new Set(); G.ready = false; try { localStorage.removeItem('accUser'); } catch (e) {} },
    async loadWrong() {
      try {
        const d = await window.accCall('wrongList', Object.assign({ subj: G.subj }, G.cred));
        G.wset = new Set(d.list.filter(x => x.st === '待練').map(x => String(x.qid)));
      } catch (e) {}
      G.ready = true; if (G.onchange) G.onchange();
    },
    /* 每答一題呼叫：答錯一定記；答對只回報錯題本裡的題目（隔天以後再答對才算記牢） */
    record(lesson, q, ok) {
      if (!G.cred || !q || !q.id) return;
      const id = String(q.id);
      if (ok && !G.wset.has(id)) return;
      if (!ok) G.wset.add(id);
      window.accCall('record', Object.assign({ subj: G.subj, lesson: lesson, qid: id, q: (q.f && String(q.f).slice(0, 2) !== 'e:' ? '【看圖題】' : '') + plain(q.q), a: plain(q.a), ok: !!ok }, G.cred))
        .then(r => { if (r && r.st === '記牢') G.wset.delete(id); }).catch(() => {});
    },
    pick(all) { return all.filter(q => G.wset.has(String(q.id))); }
  };
})();
