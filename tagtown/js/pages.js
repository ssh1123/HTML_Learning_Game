/* =========================================================
   pages.js — 一般頁面的程式（依照頁面上有沒有對應元素來執行）
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
  todayBox();
  curriculumStatus();
  handbook();
  progressPage();
  registerForm();
  chapterHighlight();
});

/* Script 5：首頁「今天的任務」 */
function todayBox() {
  var el = document.getElementById('today-box');
  if (!el) return;
  var pl = TT.getPlayer(), n = TT.doneCount(), d = TT.nextDay(), L = LEVELS[d - 1];
  var h = new Date().getHours();
  var greet = h < 5 ? '夜深了' : h < 12 ? '早安' : h < 18 ? '午安' : '晚安';
  var who = pl ? TT.escapeHtml(pl.name) : '新居民';
  if (n >= TT.TOTAL_DAYS) {
    el.innerHTML = '🎉 ' + greet + '，' + who + '！你已完成全部 10 天，記得到 <a href="progress.html">學習進度</a> 領取證書。';
  } else {
    el.innerHTML = '📅 ' + greet + '，' + who + '！今天的任務：<b>Day ' + d + '「' + L.title + '」</b>（' + L.map + '）　<a class="btn primary" style="padding:2px 12px;margin-left:6px" href="day' + d + '.html">出發</a>';
  }
}

/* Script 6：課程地圖 — 依進度更新表格狀態與關卡卡片 */
function curriculumStatus() {
  var rows = document.querySelectorAll('#curriculum-table tbody tr');
  if (!rows.length) return;
  var p = TT.getProgress();
  rows.forEach(function (tr) {
    var d = +tr.getAttribute('data-day');
    var cell = tr.querySelector('.status');
    if (p.done[d]) { cell.textContent = '已完成'; cell.className = 'status done'; }
    else if (TT.isUnlocked(d)) { cell.textContent = '可挑戰'; cell.className = 'status open'; }
    else { cell.textContent = '未解鎖'; cell.className = 'status'; }
  });
  var box = document.getElementById('day-cards');
  if (box) {
    var html = '';
    LEVELS.forEach(function (L) {
      var cls = p.done[L.day] ? 'done' : TT.isUnlocked(L.day) ? '' : 'locked';
      html += '<a class="day-card ' + cls + '" href="day' + L.day + '.html"><b>Day ' + L.day + '</b>' + L.map + '<br><span>' + L.title + '</span></a>';
    });
    box.innerHTML = html;
    box.addEventListener('click', function (e) {
      var a = e.target.closest('.day-card.locked');
      if (a) { e.preventDefault(); alert('這一天還沒解鎖喔！請先完成前一天的關卡。'); }
    });
  }
}

/* Script 7：標籤圖鑑 — 產生每天的標籤表格 + 即時搜尋 */
function handbook() {
  var wrap = document.getElementById('handbook');
  if (!wrap) return;
  var p = TT.getProgress(), html = '';
  LEVELS.forEach(function (L) {
    var unlocked = TT.isUnlocked(L.day);
    html += '<section class="hb-section' + (unlocked ? '' : ' locked') + '" data-day="' + L.day + '">' +
      '<h2>Day ' + L.day + '｜' + L.title + ' <small class="lock-note">' + L.chapter + (unlocked ? '' : '　🔒 尚未解鎖') + '</small></h2>' +
      '<table class="data-table"><thead><tr><th style="width:20%">標籤箱</th><th>用途</th><th style="width:36%">插入的程式碼</th><th style="width:96px">教學</th></tr></thead><tbody>';
    Object.keys(TAGS).forEach(function (k) {
      var t = TAGS[k];
      if (t.day !== L.day) return;
      html += '<tr id="tag-' + k + '" data-search="' + TT.escapeHtml((t.label + ' ' + t.desc + ' ' + t.snippet).toLowerCase()) + '"><td><code>' + TT.escapeHtml(t.label) + '</code></td><td>' + t.desc +
        '</td><td><code>' + TT.escapeHtml(t.snippet.replace('|', '').replace(/\n\s*/g, ' ')) + '</code></td>' +
        '<td><button type="button" class="mini hb-demo" data-tag="' + k + '">▶ 範例</button></td></tr>';
    });
    html += '</tbody></table></section>';
  });
  wrap.innerHTML = html;

  var input = document.getElementById('hb-search'), count = document.getElementById('hb-count');
  function filter() {
    var q = input.value.trim().toLowerCase(), shown = 0;
    wrap.querySelectorAll('tbody tr').forEach(function (tr) {
      var hit = !q || tr.getAttribute('data-search').indexOf(q) > -1;
      tr.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    wrap.querySelectorAll('.hb-section').forEach(function (s) {
      s.style.display = s.querySelector('tbody tr:not([style*="none"])') ? '' : 'none';
    });
    count.textContent = '共 ' + shown + ' 個標籤箱';
  }
  input.addEventListener('input', filter);
  filter();

  // 開啟打字機示範 + 閱讀更多
  wrap.addEventListener('click', function (e) {
    var b = e.target.closest('.hb-demo');
    if (b && window.TagPreview) TagPreview.openMore(b.getAttribute('data-tag'));
  });
  // 從遊戲中「在標籤圖鑑查看」連過來時，捲到該列並標亮
  function jump() {
    var m = location.hash.match(/^#tag-(\w+)$/);
    if (!m) return;
    var row = document.getElementById('tag-' + m[1]);
    if (!row) return;
    if (window.TagPreview) TagPreview.closeMore();
    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    row.classList.remove('flash'); void row.offsetWidth; row.classList.add('flash');
  }
  window.addEventListener('hashchange', jump);
  setTimeout(jump, 100);
}

/* Script 8：學習進度頁 — 進度表、徽章、證書、重設與展示模式 */
function progressPage() {
  var table = document.getElementById('progress-table');
  if (!table) return;
  var p = TT.getProgress(), pl = TT.getPlayer(), n = TT.doneCount();

  document.getElementById('pc-name').textContent = pl ? pl.name : '尚未註冊的旅人';
  document.getElementById('pc-meta').textContent = pl ? ('程度：' + pl.level + '　·　每天 ' + pl.minutes + ' 分鐘　·　開始於 ' + pl.start) : '到「註冊居民」建立你的角色吧！';
  document.getElementById('pc-avatar').style.backgroundImage = 'url(images/avatar-' + (pl ? pl.color : 'blue') + '.png)';
  document.getElementById('pc-fill').style.width = (n / TT.TOTAL_DAYS * 100) + '%';
  document.getElementById('pc-count').textContent = n + ' / ' + TT.TOTAL_DAYS + ' 天　·　共搬運 ' + p.delivered + ' 個標籤箱';

  var html = '', totalSec = 0;
  LEVELS.forEach(function (L) {
    var d = p.done[L.day];
    if (d && d.seconds) totalSec += d.seconds;
    html += '<tr><td>Day ' + L.day + '</td><td>' + L.title + '</td><td>' + L.map + '</td>' +
      '<td>' + (d ? '<span class="status done">已完成</span>' : TT.isUnlocked(L.day) ? '<a class="status open" href="day' + L.day + '.html">去挑戰</a>' : '<span class="status">未解鎖</span>') + '</td>' +
      '<td>' + (d ? new Date(d.at).toLocaleDateString('zh-TW') : '—') + '</td>' +
      '<td>' + (d ? d.crates : '—') + '</td></tr>';
  });
  table.querySelector('tbody').innerHTML = html;
  table.querySelector('tfoot td:last-child').textContent = Math.round(totalSec / 60) + ' 分鐘';

  var b = '';
  LEVELS.forEach(function (L) {
    b += '<figure class="' + (p.done[L.day] ? '' : 'locked') + '"><img src="images/badge.png" alt="Day ' + L.day + ' 徽章"><figcaption>' + L.map + '</figcaption></figure>';
  });
  document.getElementById('badges').innerHTML = b;

  if (n >= TT.TOTAL_DAYS) {
    var cert = document.getElementById('certificate');
    cert.classList.add('show');
    document.getElementById('cert-name').textContent = pl ? pl.name : '標籤小鎮居民';
    document.getElementById('cert-date').textContent = new Date().toLocaleDateString('zh-TW');
  }

  document.getElementById('btn-demo').textContent = p.demo ? '關閉展示模式' : '展示模式：解鎖全部關卡';
  document.getElementById('btn-demo').addEventListener('click', function () {
    var q = TT.getProgress(); q.demo = !q.demo; TT.saveProgress(q); location.reload();
  });
  document.getElementById('btn-reset').addEventListener('click', function () {
    if (!confirm('確定要清除所有學習進度與程式碼嗎？這個動作無法復原。')) return;
    Object.keys(localStorage).forEach(function (k) { if (k.indexOf('tagtown-') === 0 && k !== 'tagtown-player') localStorage.removeItem(k); });
    location.reload();
  });
}

/* Script 9：註冊表單 — JavaScript 驗證（不送出，存在瀏覽器） */
function registerForm() {
  var form = document.getElementById('reg-form');
  if (!form) return;

  var range = form.elements.minutes, out = document.getElementById('minutes-out');
  function showRange() { out.textContent = range.value + ' 分鐘'; }
  range.addEventListener('input', showRange); showRange();

  form.elements.start.value = form.elements.start.value || new Date().toISOString().slice(0, 10);

  // 若已註冊過，帶入舊資料
  var old = TT.getPlayer();
  if (old) {
    form.elements.name.value = old.name; form.elements.email.value = old.email;
    form.elements.sid.value = old.sid || ''; form.elements.level.value = old.level;
    form.elements.minutes.value = old.minutes; showRange();
    var r = form.querySelector('input[name=color][value=' + old.color + ']'); if (r) r.checked = true;
  }

  var rules = {
    name: function (v) { v = v.trim(); if (!v) return '請輸入角色名稱'; if (v.length < 2 || v.length > 12) return '名稱長度需為 2～12 個字'; if (/[<>]/.test(v)) return '名稱不能包含 < 或 >（那是標籤的符號！）'; return ''; },
    email: function (v) { if (!v.trim()) return '請輸入電子郵件'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return '電子郵件格式不正確，例如 tag@town.com'; return ''; },
    sid: function (v) { if (!v.trim()) return ''; if (!/^[A-Za-z]\d{8}$/.test(v.trim())) return '學號格式：1 個英文字母 + 8 位數字，例如 R12345678'; return ''; },
    level: function (v) { return v ? '' : '請選擇你的程度'; },
    start: function (v) { if (!v) return '請選擇開始日期'; var d = new Date(v), t = new Date(); t.setHours(0, 0, 0, 0); if (d < new Date(t.getTime() - 86400000 * 30)) return '開始日期不能早於 30 天前'; return ''; },
    goals: function () { return form.querySelectorAll('input[name=goals]:checked').length ? '' : '至少勾選一個學習目標'; },
    agree: function () { return form.elements.agree.checked ? '' : '請同意小鎮公約'; }
  };

  function check(name) {
    var el = form.elements[name], msg = rules[name](el && el.value !== undefined ? el.value : '');
    var err = document.getElementById('err-' + name);
    var field = err.closest('.field');
    err.textContent = msg;
    field.classList.toggle('invalid', !!msg);
    return !msg;
  }
  Object.keys(rules).forEach(function (n) {
    var el = form.elements[n];
    var list = (el && el.length && !el.tagName) ? Array.prototype.slice.call(el) : [el];
    list.forEach(function (x) { if (x) x.addEventListener('change', function () { check(n); }); });
    if (el && el.tagName === 'INPUT' && el.type !== 'checkbox') el.addEventListener('blur', function () { check(n); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true, first = null;
    Object.keys(rules).forEach(function (n) { if (!check(n)) { ok = false; if (!first) first = n; } });
    if (!ok) {
      var el = form.elements[first]; if (el && el.focus) el.focus(); else if (el && el[0]) el[0].focus();
      return;
    }
    var goals = Array.prototype.map.call(form.querySelectorAll('input[name=goals]:checked'), function (c) { return c.value; });
    var pl = {
      name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), sid: form.elements.sid.value.trim(),
      color: form.querySelector('input[name=color]:checked').value, level: form.elements.level.value,
      minutes: form.elements.minutes.value, start: form.elements.start.value, goals: goals, note: form.elements.note.value.trim()
    };
    TT.savePlayer(pl);
    var res = document.getElementById('reg-result');
    res.querySelector('.res-avatar').style.backgroundImage = 'url(images/avatar-' + pl.color + '.png)';
    res.querySelector('.res-name').textContent = pl.name;
    var end = new Date(pl.start); end.setDate(end.getDate() + 9);
    res.querySelector('.res-text').textContent = '每天 ' + pl.minutes + ' 分鐘，預計 ' + end.toLocaleDateString('zh-TW') + ' 完成 10 天課程。學習目標：' + goals.join('、') + '。';
    res.classList.add('show');
    res.scrollIntoView({ behavior: 'smooth', block: 'center' });
    var chip = document.getElementById('player-chip');
    if (chip) chip.innerHTML = '<span class="chip-avatar" style="background-image:url(images/avatar-' + pl.color + '.png)"></span><span>' + TT.escapeHtml(pl.name) + '</span><span class="chip-score">' + TT.doneCount() + '/10</span>';
  });

  form.addEventListener('reset', function () {
    setTimeout(function () {
      form.querySelectorAll('.error').forEach(function (e) { e.textContent = ''; });
      form.querySelectorAll('.invalid').forEach(function (e) { e.classList.remove('invalid'); });
      showRange();
      document.getElementById('reg-result').classList.remove('show');
    });
  });
}

/* Script 10：關於頁 — 點章節列跳到對應關卡 */
function chapterHighlight() {
  var t = document.getElementById('chapter-table');
  if (!t) return;
  t.querySelectorAll('tbody tr').forEach(function (tr) {
    tr.style.cursor = 'pointer';
    tr.title = '點一下前往這一章的第一天';
    tr.addEventListener('click', function () { location.href = 'day' + tr.getAttribute('data-first') + '.html'; });
  });
}
