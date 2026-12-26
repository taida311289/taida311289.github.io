/* 台金大門 闖關帳號 — 共用：選校區・年級・名字＋4 位數密碼登入、錯題本回報（要先載入 api.js） */
(function () {
  const plain = s => String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().slice(0, 300);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CAMPUS = ['金城', '金湖'], GRADES = ['7', '8', '9'];
  const css = '.accw label{display:block;font-weight:700;margin:12px 0 6px;text-align:left}.accw .accp{display:flex;gap:8px}'
    + '.accw .accp button{flex:1;padding:10px 4px;border-radius:12px;border:2px solid #eadccf;background:#fff;color:#2b2522;font:inherit;font-weight:700;font-size:16px;cursor:pointer}'
    + '.accw .accp button.on{background:#ff7a45;border-color:#ff7a45;color:#fff}'
    + '.accw select,.accw input{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:2px solid #eadccf;background:#fff;color:#2b2522;font:inherit;font-size:18px}'
    + '.accw input{letter-spacing:.4em;font-weight:700;text-align:center}.accw input.nm{letter-spacing:0;text-align:left}.accw .accun{margin-top:8px;padding:10px 12px;border-radius:12px;background:#fff3c4;color:#7a5a00;font-weight:800;font-size:16px;text-align:left}.accw .accun[hidden]{display:none}.accw .accun a{color:#c0392b}.accw .hint{font-size:13px;color:#8a7d73;margin-top:6px;text-align:left}'
    + '.accw .accfg{text-align:right;margin-top:4px}.accw .accfgb{background:none;border:0;padding:2px 0;font-size:13px;color:#8a7d73;text-decoration:underline;cursor:pointer}'
    + '.accw .accfgm{margin-top:4px;padding:8px 10px;border-radius:10px;background:#fff3c4;color:#7a5a00;font-size:14px;font-weight:700;text-align:center}';
  const rcss = '.accrv-bg{position:fixed;inset:0;z-index:99999;background:rgba(30,20,15,.55);display:flex;align-items:center;justify-content:center;padding:14px;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}'
    + '.accrv{position:relative;width:100%;max-width:440px;max-height:92vh;overflow:auto;background:#fff;color:#2b2522;border-radius:22px;padding:20px 18px 14px;box-shadow:0 20px 50px -20px rgba(0,0,0,.5);text-align:left}'
    + '.accrv .x{position:absolute;top:8px;right:10px;border:0;background:none;font-size:26px;color:#a99;cursor:pointer;line-height:1}'
    + '.accrv .h{font-size:21px;font-weight:900;line-height:1.35;margin:0 26px 6px 0}.accrv .h b{color:#e8604c}'
    + '.accrv .s{font-size:14.5px;color:#7a6e66;line-height:1.55;margin:0 0 10px}'
    + '.accrv textarea{width:100%;box-sizing:border-box;min-height:130px;border:2px solid #eadccf;border-radius:14px;padding:10px 12px;font:inherit;font-size:16px;line-height:1.55;resize:vertical;color:#2b2522;background:#fff}'
    + '.accrv textarea:focus{outline:none;border-color:#f39a3d}'
    + '.accrv .cnt{font-size:14px;font-weight:800;color:#c0392b;margin:6px 2px 8px}.accrv .cnt.ok{color:#1f9d55}'
    + ''
    + '.accrv .send{width:100%;min-height:52px;border:0;border-radius:16px;background:linear-gradient(135deg,#f39a3d,#e8604c);color:#fff;font:inherit;font-size:18px;font-weight:900;cursor:pointer}.accrv .send:disabled{background:#d9cfc7;cursor:default}'
    + '.accrv .later{display:block;margin:8px auto 0;border:0;background:none;color:#8a7d73;font:inherit;font-size:14px;text-decoration:underline;cursor:pointer}'
    + '.accrv .err{color:#c0392b;font-weight:800;font-size:14px;min-height:1em;margin:8px 0 0;text-align:center}'
    + '.accrv .done{text-align:center;padding:10px 0 4px}.accrv .done div{font-size:54px}.accrv .done p{font-size:16px;line-height:1.6;margin:6px 0 14px}';
  const REV_MIN = 50, today = () => new Date().toDateString();
  const later = () => { const c = G.cred || {}; try { return localStorage.getItem('accRvLater') === today() + '|' + c.campus + c.grade + c.name; } catch (e) { return false; } };
  const setLater = () => { const c = G.cred || {}; try { localStorage.setItem('accRvLater', today() + '|' + c.campus + c.grade + c.name); } catch (e) {} };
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
        + '<label for="accName">你的名字</label><input type="text" id="accName" class="nm" maxlength="12" autocomplete="off" placeholder="打你的姓，再點名字"><div class="accpk" id="accPk" aria-live="polite"></div>'
        + '<label for="accPwIn">你的密碼（4 位數字）</label><input type="tel" id="accPwIn" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••">'
        + '<div class="accun" hidden>你還沒報名喔！先<a href="' + (opt.join || '../join/') + '">報名拿密碼 ➜</a></div><div class="accfg"><button type="button" class="accfgb">忘記密碼？</button><div class="accfgm" hidden>🙋 請找班導或老師查詢</div></div>'
        + '<div class="hint">打你的姓，就會跳出名字給你點。名單裡找不到＝非班內生，不能玩喔</div></div>';
      const nmI = el.querySelector('#accName'), pwI = el.querySelector('#accPwIn');
      const pk = window.accPick(nmI, el.querySelector('#accPk'), () => pick, { login: true, onpick: x => { const m = el.querySelector('.accun'); m.hidden = !x || x.r; pwI.placeholder = x && x.n === window.ACC_TEST ? '不用打' : '••••'; if (x && x.r && !quiet) pwI.focus(); } });
      let quiet = false;
      el.querySelector('.accfgb').onclick = () => { const m = el.querySelector('.accfgm'); m.hidden = !m.hidden; };
      const paint = () => el.querySelectorAll('.accp').forEach(p => p.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === pick[p.dataset.k])));
      el.querySelectorAll('.accp').forEach(p => p.onclick = e => { const b = e.target.closest('button'); if (!b) return; pick[p.dataset.k] = b.dataset.v; paint(); pk.refresh(); });
      pwI.oninput = () => { pwI.value = pwI.value.replace(/\D/g, '').slice(0, 4); };
      if (opt.onEnter) pwI.onkeydown = e => { if (e.key === 'Enter') opt.onEnter(); };
      G.readLogin = () => {
        if (!pick.campus || !pick.grade) throw new Error('請先選校區和年級');
        const it = pk.item(), nm = it ? it.n : pk.val();
        if (!nm) throw new Error('請先打你的姓，再點你的名字');
        if (it && !it.r) throw new Error('「' + it.t + '」還沒報名，請先報名拿密碼');
        if (!it && (nm.length < 2 || pk.many() > 0)) throw new Error('請點選你的名字');
        if (nm === window.ACC_TEST) return { campus: pick.campus, grade: pick.grade, name: nm, pw: '0000' };   /* 老師的測試帳號不用密碼 */
        const pw = pwI.value.replace(/\D/g, '');
        if (pw.length !== 4) throw new Error('密碼是 4 位數字喔');
        return { campus: pick.campus, grade: pick.grade, name: nm, pw: pw };
      };
      paint();
      if (sv.name) { quiet = true; nmI.value = sv.name; if (sv.campus === pick.campus && sv.grade === pick.grade) pwI.value = sv.pw || ''; return pk.refresh(sv.name).then(() => { quiet = false; }, () => { quiet = false; }); }
    },
    readLogin() { throw new Error('請先選校區和年級'); },
    async login(subj, cred) {
      const d = await window.accCall('login', Object.assign({ subj: subj }, cred));
      G.subj = subj; G.cred = cred; try { localStorage.setItem('accUser', JSON.stringify(cred)); } catch (e) {}
      G.gotRv(d); G.loadWrong(); return d;
    },
    /* 已登入過（重新整理頁面）：背景再確認一次，同時留下進入紀錄 */
    resume(subj, cred, onReject) {
      G.subj = subj; G.cred = cred;
      window.accCall('login', Object.assign({ subj: subj }, cred)).then(d => { G.gotRv(d); G.loadWrong(); }).catch(e => {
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
      G.nAns = (G.nAns || 0) + 1;
      if (G.nAns === 15 && G.rv === 0) setTimeout(() => G.askReview(), 2500);   // 這次玩了 15 題，還沒寫心得就邀請
      const id = String(q.id);
      if (ok && !G.wset.has(id)) return;
      if (!ok) G.wset.add(id);
      window.accCall('record', Object.assign({ subj: G.subj, lesson: lesson, qid: id, q: (q.f && String(q.f).slice(0, 2) !== 'e:' ? '【看圖題】' : '') + plain(q.q), a: plain(q.a), ok: !!ok }, G.cred))
        .then(r => { if (r && r.st === '記牢') G.wset.delete(id); }).catch(() => {});
    },
    pick(all) { return all.filter(q => G.wset.has(String(q.id))); },
    /* ===== 心得：寫滿 50 字送 10 天免費（每個帳號一次） ===== */
    gotRv(d) { if (!d || d.rv == null) return; G.rv = +d.rv || 0; if (d.ask) setTimeout(() => G.askReview(), 1500); },
    askReview() { if (G.rv === 0 && !later() && !document.querySelector('.accrv-bg')) G.reviewForm(); },
    reviewForm(onDone) {
      if (!G.cred || document.querySelector('.accrv-bg')) return;
      if (!document.getElementById('accrvCss')) { const st = document.createElement('style'); st.id = 'accrvCss'; st.textContent = rcss; document.head.appendChild(st); }
      const bg = document.createElement('div'); bg.className = 'accrv-bg';
      bg.innerHTML = '<div class="accrv" role="dialog" aria-label="寫心得"><button class="x" type="button" aria-label="關閉">×</button>'
        + '<div class="h">✍️ 寫 ' + REV_MIN + ' 字心得，<b>送你 10 天免費！</b></div>'
        + '<p class="s">國文・社會・自然闖關之後會開始收費，寫滿 ' + REV_MIN + ' 字心得的同學，可以多玩 10 天免費。好玩、難玩、想改哪裡都可以寫，說真話最好！</p>'
        + '<textarea maxlength="800" placeholder="例如：哪一關最好玩？哪裡最難？玩了以後考試有幫助嗎？你希望再加什麼？"></textarea>'
        + '<div class="cnt">已寫 0 字，還差 ' + REV_MIN + ' 字</div>'
        + '<button class="send" type="button" disabled>送出心得，拿 10 天免費</button>'
        + '<button class="later" type="button">之後再寫</button><p class="err"></p></div>';
      document.body.appendChild(bg);
      const box = bg.querySelector('.accrv'), ta = bg.querySelector('textarea'), cnt = bg.querySelector('.cnt'), send = bg.querySelector('.send'), err = bg.querySelector('.err');
      const close = () => { bg.remove(); };
      const skip = () => { setLater(); close(); };
      bg.querySelector('.x').onclick = skip; bg.querySelector('.later').onclick = skip;
      ta.oninput = () => { const n = ta.value.replace(/\s/g, '').length; cnt.textContent = n >= REV_MIN ? '已寫 ' + n + ' 字，可以送出了 👍' : '已寫 ' + n + ' 字，還差 ' + (REV_MIN - n) + ' 字'; cnt.classList.toggle('ok', n >= REV_MIN); send.disabled = n < REV_MIN; };
      send.onclick = async () => {
        err.textContent = ''; send.disabled = true; send.textContent = '送出中…';
        try {
          const r = await window.accCall('review', Object.assign({ subj: G.subj || '', text: ta.value }, G.cred));
          G.rv = r.days || 10;
          box.innerHTML = '<div class="done"><div>🎉</div><b style="font-size:21px">謝謝你的心得！</b><p>' + G.rv + ' 天免費已經記在你的帳號，<br>開始收費以後就能用。</p><button class="send" type="button">繼續闖關 ➜</button></div>';
          box.querySelector('.send').onclick = close; if (onDone) onDone(G.rv);
        } catch (e) {
          err.textContent = e.message || '網路有點問題，請再按一次';
          if (/已經寫過/.test(e.message)) { G.rv = 10; if (onDone) onDone(10); }
          send.disabled = false; send.textContent = '送出心得，拿 10 天免費'; ta.oninput();
        }
      };
      setTimeout(() => { try { ta.focus({ preventScroll: true }); } catch (e) {} }, 50);
    }
  };
})();
