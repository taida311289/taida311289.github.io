/** @OnlyCurrentDoc */
/** 代數證明拆招戰（九年級 上學期第三次段考 D 關）— Google Apps Script 後端 */
const GAME_TITLE = '代數證明拆招戰';
const PASSWORD = '';                       // ★ 後台密碼（空白＝後台關著，誰都進不去）
const CLASSES = ['金城9年級'];   // ★ 要和 Index.html 一字不差
const ITEMS = 8;                               // 8 種題型
const LEVELS = {                               // 關卡代號：名稱、每輪題數上限、分數上限
  s1: { name: '一', q: 10, score: 4000 },
  s2: { name: '二', q: 10, score: 4000 }
};
const SHEET_NAME = '成績';
const TZ = 'Asia/Taipei';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle(GAME_TITLE + '｜台金大門陳刀數學')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['時間', '班級', '姓名', '關卡', '答對', '答錯', '分數', '各題對錯', '星星', '徽章']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function saveRound(p) {
  if (!p || CLASSES.indexOf(p.cls) < 0) throw new Error('班級不正確');
  let name = String(p.name || '').trim().slice(0, 12);
  if (!name) throw new Error('沒有姓名');
  if (/^[=+\-@]/.test(name)) name = "'" + name;   // 防試算表公式注入
  const lv = LEVELS[p.mode];
  if (!lv) throw new Error('關卡不正確');
  const n = (v, max) => Math.max(0, Math.min(max, Math.floor(Number(v) || 0)));
  const r = n(p.r, lv.q), w = n(p.w, lv.q);
  if (r + w > lv.q) throw new Error('題數不正確');
  const items = Array.isArray(p.tri) && p.tri.length === ITEMS
    ? p.tri.map(x => [n(x && x[0], lv.q), n(x && x[1], lv.q)]) : [];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow([new Date(), p.cls, name, lv.name, r, w, n(p.score, lv.score),
      JSON.stringify(items), n(p.stars, ITEMS * 5), n(p.badges, 10)]);
  } finally { lock.releaseLock(); }
  CacheService.getScriptCache().remove('lb');
  return true;
}

function getLeaderboard() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('lb');
  if (hit) return JSON.parse(hit);
  const sh = sheet_(), last = sh.getLastRow(), now = new Date();
  const dow = Number(Utilities.formatDate(now, TZ, 'u'));
  const weekStart = Utilities.formatDate(new Date(now.getTime() - (dow - 1) * 86400000), TZ, 'yyyy-MM-dd');
  const byName = {};
  Object.keys(LEVELS).forEach(k => byName[LEVELS[k].name] = k);
  const map = {};
  if (last >= 2) sh.getRange(2, 1, last - 1, 10).getValues().forEach(row => {
    const t = row[0] instanceof Date ? row[0] : new Date(row[0]);
    if (isNaN(t)) return;
    const cls = String(row[1]), name = String(row[2]).replace(/^'/, '');
    const key = cls + '|' + name, right = Number(row[4]) || 0, score = Number(row[6]) || 0;
    const a = map[key] || (map[key] = { name, cls, r: 0, wr: 0, stars: 0, badges: 0, last: 0 });
    a.r += right;
    if (Utilities.formatDate(t, TZ, 'yyyy-MM-dd') >= weekStart) a.wr += right;
    const lk = byName[String(row[3])];
    if (lk) a[lk] = Math.max(a[lk] || 0, score);
    if (t.getTime() >= a.last) { a.last = t.getTime(); a.stars = Number(row[8]) || 0; a.badges = Number(row[9]) || 0; }
  });
  const out = { rows: Object.keys(map).map(k => map[k]), at: Date.now() };
  try { cache.put('lb', JSON.stringify(out), 60); } catch (e) {}
  return out;
}

/** 補算過關用：這個學生自己每一小關最好的一輪答對率（答對÷(答對＋答錯)），只讀不寫 */
function getBest(p) {
  const out = {};
  if (!p || CLASSES.indexOf(p.cls) < 0) return out;
  const norm = s => String(s || '').replace(/^'/, '').replace(/\s/g, '');
  const name = norm(p.name);
  const sh = sheet_(), last = sh.getLastRow();
  if (!name || last < 2) return out;
  const byName = {};
  Object.keys(LEVELS).forEach(k => byName[LEVELS[k].name] = k);
  sh.getRange(2, 1, last - 1, 6).getValues().forEach(row => {
    const k = byName[String(row[3])], r = Number(row[4]) || 0, w = Number(row[5]) || 0;
    if (!k || r + w <= 0 || String(row[1]) !== p.cls || norm(row[2]) !== name) return;
    out[k] = Math.max(out[k] || 0, r / (r + w));
  });
  return out;
}

function getData(pw) {
  if (!PASSWORD || pw !== PASSWORD) throw new Error('密碼錯誤');
  const sh = sheet_(), last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, 10).getValues().map(r => [
    r[0] instanceof Date ? r[0].getTime() : (new Date(r[0]).getTime() || 0),
    String(r[1]), String(r[2]).replace(/^'/, ''), String(r[3]),
    Number(r[4]) || 0, Number(r[5]) || 0, Number(r[6]) || 0,
    String(r[7] || '[]'), Number(r[8]) || 0, Number(r[9]) || 0
  ]);
}
