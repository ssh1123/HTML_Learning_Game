/* =========================================================
   preview.js — 標籤教學預覽
   左：示範程式碼（打字機動畫 + 語法上色）
   右：該段程式碼的實際執行畫面
   另有「閱讀更多」完整說明視窗
   ========================================================= */
var TagPreview = (function () {
  'use strict';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  /* ---------- 語法上色 ---------- */
  function highlightTag(raw) {
    var h = esc(raw);
    if (/^&lt;!--/.test(h)) return '<span class="hl-com">' + h + '</span>';
    if (/^&lt;!doctype/i.test(h)) return '<span class="hl-doc">' + h + '</span>';
    return h
      .replace(/("[^"]*"?)/g, '\u0001$1\u0002')
      .replace(/(\s)([\w:-]+)(?=[=\s&\u0001]|$)/g, function (m, sp, name) { return sp + '\u0003' + name + '\u0004'; })
      .replace(/^(&lt;\/?)([\w-]*)/, '$1<span class="hl-tag">$2</span>')
      .replace(/\u0003/g, '<span class="hl-attr">').replace(/\u0004/g, '</span>')
      .replace(/\u0001/g, '<span class="hl-str">').replace(/\u0002/g, '</span>');
  }
  function highlightText(raw) {
    var h = esc(raw);
    if (/[{};]/.test(raw)) {
      h = h.replace(/([\w-]+)(\s*:)(?!\/)/g, '<span class="hl-prop">$1</span>$2')
           .replace(/(^|[}\n])(\s*)([^{}\n]+?)(\s*\{)/g, '$1$2<span class="hl-sel">$3</span>$4');
    }
    return h.replace(/&amp;(\w+);/g, '<span class="hl-ent">&amp;$1;</span>');
  }
  function highlight(src) {
    var out = '', re = /(<!--[\s\S]*?(?:-->|$))|(<[^>]*>?)|([^<]+)/g, m;
    while ((m = re.exec(src))) {
      if (m[1]) out += '<span class="hl-com">' + esc(m[1]) + '</span>';
      else if (m[2]) out += highlightTag(m[2]);
      else out += highlightText(m[3]);
      if (m[0] === '') break;
    }
    return out;
  }

  /* ---------- 把片段包成完整文件 ---------- */
  var BASE_CSS = '<style>body{font-family:"Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif;font-size:14px;margin:12px;color:#222;line-height:1.5}' +
    'table{border-collapse:collapse}td,th{padding:3px 8px}img{max-width:100%}</style>';
  function wrapDoc(code) {
    if (/<html[\s>]/i.test(code)) return code.replace(/<head>/i, '<head>' + BASE_CSS);
    return '<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8">' + BASE_CSS + '</head><body>' + code + '</body></html>';
  }
  function titleOf(code) {
    var m = code.match(/<title>([\s\S]*?)(<\/title>|$)/i);
    return m && m[1].trim() ? m[1].trim() : '預覽';
  }

  /* =========================================================
     Player：一組「程式碼 ↔ 執行畫面」
     ========================================================= */
  function Player(root) {
    root.classList.add('tp-player');
    root.innerHTML =
      '<div class="tp-code"><div class="tp-label">示範程式碼</div><pre><code></code><span class="tp-caret"></span></pre></div>' +
      '<div class="tp-run"><div class="tp-label">執行結果</div><div class="tp-browser"><span class="tp-dots"><i></i><i></i><i></i></span><span class="tp-tab">預覽</span></div>' +
      '<iframe sandbox="allow-forms allow-popups" title="範例執行結果"></iframe></div>';
    this.codeEl = root.querySelector('code');
    this.preEl = root.querySelector('pre');
    this.caret = root.querySelector('.tp-caret');
    this.frame = root.querySelector('iframe');
    this.tab = root.querySelector('.tp-tab');
    this.timer = null;
    this.renderTimer = null;
  }
  Player.prototype.stop = function () { clearInterval(this.timer); clearTimeout(this.renderTimer); this.timer = null; };
  Player.prototype.render = function (code) {
    this.frame.srcdoc = wrapDoc(code);
    this.tab.textContent = titleOf(code);
  };
  Player.prototype.play = function (code, instant) {
    var self = this;
    this.stop();
    if (instant) { this.codeEl.innerHTML = highlight(code); this.render(code); this.caret.style.display = 'none'; return; }
    var i = 0, lastRendered = '';
    var step = Math.max(1, Math.ceil(code.length / 90));   // 約 2.5～3 秒打完
    this.caret.style.display = '';
    this.codeEl.innerHTML = '';
    this.render('');
    this.timer = setInterval(function () {
      var prev = i;
      i = Math.min(code.length, i + step);
      var typed = code.slice(0, i);
      self.codeEl.innerHTML = highlight(typed);
      self.preEl.scrollTop = self.preEl.scrollHeight;
      // 每打完一行就更新一次右邊的執行畫面
      if (code.slice(prev, i).indexOf('\n') > -1 || i === code.length) {
        if (typed !== lastRendered) {
          lastRendered = typed;
          clearTimeout(self.renderTimer);
          self.renderTimer = setTimeout(function () { self.render(typed); }, 60);
        }
      }
      if (i >= code.length) { clearInterval(self.timer); self.timer = null; self.caret.classList.add('done'); }
      else self.caret.classList.remove('done');
    }, 30);
  };

  /* =========================================================
     Card：遊戲中的浮動預覽卡
     ========================================================= */
  function Card(container, opts) {
    opts = opts || {};
    var el = document.createElement('div');
    el.className = 'tp-card';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-live', 'polite');
    el.innerHTML =
      '<div class="tp-head"><span class="tp-name"></span><span class="tp-desc"></span>' +
      '<button type="button" class="tp-btn tp-replay" title="重播動畫">↻ 重播</button>' +
      '<button type="button" class="tp-btn tp-close" title="關閉（離開箱子也會自動關閉）">✕</button></div>' +
      '<div class="tp-body"></div>' +
      '<div class="tp-foot"><p class="tp-say"></p><button type="button" class="tp-more">📖 閱讀更多 <kbd>R</kbd></button></div>';
    container.appendChild(el);
    this.el = el;
    this.player = new Player(el.querySelector('.tp-body'));
    this.tag = null;
    this.dismissed = null;
    var self = this;
    el.querySelector('.tp-replay').addEventListener('click', function () { if (self.tag) self.player.play(EXAMPLES[self.tag].ex); });
    el.querySelector('.tp-close').addEventListener('click', function () { self.dismissed = self.tag; self.hide(); });
    el.querySelector('.tp-more').addEventListener('click', function () { if (self.tag) openMore(self.tag, opts.onMoreClose); });
  }
  Card.prototype.show = function (tag, position) {
    if (this.dismissed === tag) return;
    this.el.classList.toggle('at-bottom', position === 'bottom');
    if (this.tag === tag && this.el.classList.contains('show')) return;
    var t = TAGS[tag], e = EXAMPLES[tag];
    this.tag = tag;
    this.el.querySelector('.tp-name').textContent = t.label;
    this.el.querySelector('.tp-desc').textContent = t.desc;
    this.el.querySelector('.tp-say').textContent = e.say;
    this.el.classList.add('show');
    this.player.play(e.ex);
  };
  Card.prototype.hide = function () {
    if (!this.el.classList.contains('show')) return;
    this.el.classList.remove('show');
    this.player.stop();
    this.tag = null;
  };
  Card.prototype.isOpen = function () { return this.el.classList.contains('show'); };
  Card.prototype.forget = function () { this.dismissed = null; };

  /* =========================================================
     閱讀更多：完整說明視窗
     ========================================================= */
  var modal = null, modalPlayer = null, onCloseCb = null;
  function ensureModal() {
    if (modal) return;
    modal = document.createElement('div');
    modal.className = 'tp-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = '<div class="tp-sheet"><button type="button" class="tp-x" aria-label="關閉">✕</button><div class="tp-sheet-body"></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.classList.contains('tp-x') || e.target.hasAttribute('data-tp-close')) closeMore();
      var rel = e.target.closest('[data-tp-rel]');
      if (rel) openMore(rel.getAttribute('data-tp-rel'), onCloseCb);
      if (e.target.closest('.tp-replay2')) modalPlayer.play(EXAMPLES[modal.getAttribute('data-tag')].ex);
      if (e.target.closest('.tp-copy')) copyCode(EXAMPLES[modal.getAttribute('data-tag')].ex, e.target.closest('.tp-copy'));
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isMoreOpen()) { e.stopPropagation(); closeMore(); } }, true);
  }
  function copyCode(text, btn) {
    function done() { btn.textContent = '✔ 已複製'; setTimeout(function () { btn.textContent = '⧉ 複製程式碼'; }, 1500); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    else fallback();
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); }
  }
  function list(arr) { return '<ul>' + arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }

  function openMore(tag, onClose) {
    ensureModal();
    onCloseCb = onClose || null;
    var t = TAGS[tag], e = EXAMPLES[tag], L = LEVELS[t.day - 1];
    var html =
      '<p class="eyebrow">Day ' + t.day + ' · ' + esc(L.title) + ' · ' + esc(L.chapter) + '</p>' +
      '<h2 class="tp-title"><code>' + esc(t.label) + '</code> ' + esc(t.desc) + '</h2>' +
      '<div class="tp-big"></div>' +
      '<div class="tp-tools"><button type="button" class="btn tp-replay2">↻ 重播動畫</button><button type="button" class="btn tp-copy">⧉ 複製程式碼</button></div>' +
      '<h3>💡 這是什麼？</h3><p>' + esc(e.say) + '</p>' +
      '<h3>🧭 什麼時候用？</h3>' + list(e.use);
    if (e.attrs && e.attrs.length) {
      html += '<h3>🔧 常用屬性</h3><table class="data-table tp-attrs"><thead><tr><th>屬性 / 值</th><th>說明</th></tr></thead><tbody>' +
        e.attrs.map(function (a) { return '<tr><td><code>' + esc(a[0]) + '</code></td><td>' + esc(a[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
    }
    html += '<h3>⚠️ 常見錯誤與小技巧</h3>' + list(e.tips);
    if (e.rel && e.rel.length) {
      html += '<h3>🔗 相關標籤</h3><p class="tp-rel">' + e.rel.map(function (r) {
        return '<button type="button" class="tp-chip" data-tp-rel="' + r + '">' + esc(TAGS[r].label) + '</button>';
      }).join('') + '</p>';
    }
    html += '<div class="btn-row"><a class="btn" href="' + e.mdn + '" target="_blank" rel="noopener">MDN 官方文件 ↗</a>' +
      '<a class="btn" href="handbook.html#tag-' + tag + '">在標籤圖鑑查看</a>' +
      '<button type="button" class="btn primary" data-tp-close>回到小鎮</button></div>';
    var body = modal.querySelector('.tp-sheet-body');
    body.innerHTML = html;
    modal.setAttribute('data-tag', tag);
    if (modalPlayer) modalPlayer.stop();
    modalPlayer = new Player(body.querySelector('.tp-big'));
    modal.classList.add('open');
    modal.querySelector('.tp-sheet').scrollTop = 0;
    modalPlayer.play(e.ex);
    modal.querySelector('.tp-x').focus();
  }
  function closeMore() {
    if (!modal) return;
    modal.classList.remove('open');
    if (modalPlayer) modalPlayer.stop();
    if (onCloseCb) onCloseCb();
  }
  function isMoreOpen() { return !!modal && modal.classList.contains('open'); }

  return { Card: Card, Player: Player, openMore: openMore, closeMore: closeMore, isMoreOpen: isMoreOpen, highlight: highlight };
})();
