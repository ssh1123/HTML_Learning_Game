/* =========================================================
   common.js — 每一頁都會載入的共用程式
   ========================================================= */
var TT = (function () {
  var KEY = 'tagtown-progress';
  var PKEY = 'tagtown-player';
  var TOTAL_DAYS = 10;

  function safeGet(k, def) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; }
  }
  function safeSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* Script 1：讀寫學習進度 */
  function getProgress() {
    var p = safeGet(KEY, null) || {};
    p.done = p.done || {};
    p.delivered = p.delivered || 0;
    p.demo = !!p.demo;
    return p;
  }
  function saveProgress(p) { safeSet(KEY, p); }
  function completeDay(day, stats) {
    var p = getProgress();
    if (!p.done[day]) p.done[day] = { at: new Date().toISOString(), crates: stats.crates, seconds: stats.seconds };
    saveProgress(p);
  }
  function addDelivered() { var p = getProgress(); p.delivered++; saveProgress(p); }
  function isUnlocked(day) {
    var p = getProgress();
    return day === 1 || p.demo || !!p.done[day - 1];
  }
  function doneCount() { return Object.keys(getProgress().done).length; }
  function nextDay() {
    var p = getProgress();
    for (var d = 1; d <= TOTAL_DAYS; d++) if (!p.done[d]) return d;
    return TOTAL_DAYS;
  }

  /* 玩家資料（由 register.html 表單寫入） */
  function getPlayer() { return safeGet(PKEY, null); }
  function savePlayer(pl) { safeSet(PKEY, pl); }

  /* Script 2：導覽列標示目前頁面 + 手機版選單 */
  function highlightNav() {
    var here = location.pathname.split('/').pop() || 'index.html';
    var isDay = /^day\d+\.html$/.test(here);
    document.querySelectorAll('.site-nav a').forEach(function (a) {
      var href = a.getAttribute('href');
      if (href === here || (isDay && href === 'curriculum.html')) a.classList.add('active');
    });
    var btn = document.querySelector('.nav-toggle');
    if (btn) btn.addEventListener('click', function () {
      document.querySelector('.site-nav').classList.toggle('open');
    });
  }

  /* Script 3：頁尾日期與小鎮時鐘 */
  function startClock() {
    var el = document.getElementById('footer-date');
    if (!el) return;
    var days = ['日', '一', '二', '三', '四', '五', '六'];
    function tick() {
      var d = new Date();
      var hh = String(d.getHours()).padStart(2, '0'), mm = String(d.getMinutes()).padStart(2, '0');
      el.textContent = d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日（星期' + days[d.getDay()] + '） ' + hh + ':' + mm;
    }
    tick();
    setInterval(tick, 30000);
  }

  /* Script 4：右上角玩家徽章 */
  function playerBadge() {
    var el = document.getElementById('player-chip');
    if (!el) return;
    var pl = getPlayer();
    var n = doneCount();
    if (pl) {
      el.innerHTML = '<span class="chip-avatar" style="background-image:url(images/avatar-' + pl.color + '.png)"></span>' +
        '<span>' + escapeHtml(pl.name) + '</span><span class="chip-score">' + n + '/10</span>';
      el.href = 'progress.html';
    } else {
      el.innerHTML = '<span>👤 訪客</span>';
      el.href = 'register.html';
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    highlightNav();
    startClock();
    playerBadge();
  });

  return {
    TOTAL_DAYS: TOTAL_DAYS, getProgress: getProgress, saveProgress: saveProgress, completeDay: completeDay,
    addDelivered: addDelivered, isUnlocked: isUnlocked, doneCount: doneCount, nextDay: nextDay,
    getPlayer: getPlayer, savePlayer: savePlayer, escapeHtml: escapeHtml
  };
})();
