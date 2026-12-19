/* =========================================================
   game.js — 標籤小鎮遊戲引擎（day1.html ~ day10.html 共用）
   右側 2/3：Gather Town 風格的 2D 地圖，抓取標籤箱 → 放上輸送帶
   左側 1/3：程式碼編輯器 + 即時預覽 + 任務檢查
   ========================================================= */
(function () {
  'use strict';

  var DAY = parseInt(document.body.getAttribute('data-day'), 10);
  var LV = LEVELS[DAY - 1];
  var TILE = 32, COLS = 20, ROWS = 13, DPR = 2;
  var W = COLS * TILE, H = ROWS * TILE;
  var BELT_Y = 9, BELT_X1 = 1, BELT_X2 = 6;
  var FLOOR = 0, WALL = 1, BELT = 2, INTAKE = 3, DECOR = 4, RUG = 5;

  /* ---------------- 主題（每天不同的地圖風格） ---------------- */
  var THEMES = {
    lobby:     { floor: ['#eadcbf', '#e2d2b2'], wall: '#6b4f3a', wallTop: '#4a3626', rug: '#c96b5c', deco: ['plant', 'sofa', 'lamp', 'plant', 'shelf'], win: '#a9d8f0' },
    classroom: { floor: ['#d3e6f2', '#c7ddec'], wall: '#3f6e5a', wallTop: '#2c4f40', rug: '#f0c96a', deco: ['desk', 'desk', 'plant', 'shelf'], win: '#e8f6ff' },
    press:     { floor: ['#f0dcc9', '#e7cfb9'], wall: '#7a4b3a', wallTop: '#55332a', rug: '#7b8fb8', deco: ['press', 'shelf', 'desk', 'bucket'], win: '#ffe9b8' },
    plaza:     { floor: ['#cfe8b8', '#c2dfa8'], wall: '#8a7a6a', wallTop: '#615446', rug: '#e9d7a8', deco: ['tree', 'tree', 'lamp', 'stall'], win: '#bfe3ff' },
    gallery:   { floor: ['#f4f1ea', '#ebe6dc'], wall: '#4b4e6d', wallTop: '#33354d', rug: '#b85c7a', deco: ['easel', 'plant', 'easel', 'lamp'], win: '#ffd6e0' },
    station:   { floor: ['#dcd6ec', '#d0c9e3'], wall: '#46406b', wallTop: '#2f2a4d', rug: '#7fd1c7', deco: ['portal', 'lamp', 'portal', 'plant'], win: '#c8f0ff' },
    market:    { floor: ['#f6e6bd', '#efdcae'], wall: '#9a5b3c', wallTop: '#6e3f29', rug: '#5fae8c', deco: ['stall', 'stall', 'bucket', 'plant'], win: '#fff2c4' },
    library:   { floor: ['#e7d6c2', '#ddcab3'], wall: '#5a3e2e', wallTop: '#3e2a1f', rug: '#8a3f4f', deco: ['shelf', 'shelf', 'desk', 'lamp'], win: '#f5e6c8' },
    post:      { floor: ['#d9eddb', '#cde5cf'], wall: '#2f6b4f', wallTop: '#214b38', rug: '#e9b44c', deco: ['mailbox', 'desk', 'mailbox', 'plant'], win: '#e1f5e8' },
    studio:    { floor: ['#f5dbe8', '#eed0df'], wall: '#5b3f78', wallTop: '#3f2a55', rug: '#4fb0d9', deco: ['bucket', 'easel', 'bucket', 'lamp', 'plant'], win: '#fff0fa' }
  };
  var TH = THEMES[LV.theme];

  /* ---------------- DOM ---------------- */
  var $ = function (id) { return document.getElementById(id); };
  var canvas = $('world'), ctx = canvas.getContext('2d');
  var code = $('code'), gutter = $('gutter'), preview = $('preview');
  canvas.width = W * DPR; canvas.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.imageSmoothingEnabled = false;

  var player = TT.getPlayer();
  var playerName = player ? player.name : '玩家';
  var IMG = {};
  ['crate', 'mentor'].forEach(function (k) { IMG[k] = new Image(); IMG[k].src = 'images/' + k + '.png'; });
  IMG.avatar = new Image(); IMG.avatar.src = 'images/avatar-' + (player ? player.color : 'blue') + '.png';

  /* ---------------- 亂數（固定種子，讓每天的地圖固定） ---------------- */
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var rand = rng(DAY * 7919);

  /* ---------------- 建立地圖 ---------------- */
  var grid = [], decor = {}, crates = {}, mentor = { x: 3, y: 4 };
  function key(x, y) { return x + ',' + y; }

  function buildMap() {
    var x, y;
    for (y = 0; y < ROWS; y++) { grid.push([]); for (x = 0; x < COLS; x++) grid[y].push((x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1) ? WALL : FLOOR); }
    for (x = BELT_X1; x <= BELT_X2; x++) grid[BELT_Y][x] = BELT;
    grid[BELT_Y][0] = INTAKE;
    for (y = 3; y <= 6; y++) for (x = 2; x <= 6; x++) grid[y][x] = RUG;

    // 標籤箱位置
    var slots = [];
    [9, 11, 13, 15, 17].forEach(function (cx) { [2, 4, 6, 8, 10].forEach(function (cy) { slots.push([cx, cy]); }); });
    if (LEVEL_TAGS[DAY].length > 20) { [3, 5, 7].forEach(function (cy) { slots.push([8, cy]); }); }
    for (var i = slots.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = slots[i]; slots[i] = slots[j]; slots[j] = t; }
    // 當天新標籤優先放在中間區域
    slots.sort(function (a, b) { return Math.abs(a[1] - 6) - Math.abs(b[1] - 6); });
    LEVEL_TAGS[DAY].forEach(function (tag, k) { var s = slots[k]; crates[key(s[0], s[1])] = tag; });

    // 裝飾物：沿牆擺放
    var spots = [];
    for (x = 2; x <= 17; x++) spots.push([x, 1]);
    for (y = 2; y <= 10; y++) spots.push([18, y]);
    for (x = 9; x <= 17; x++) spots.push([x, 11]);
    [[1, 11], [3, 11], [5, 11], [7, 1], [1, 1]].forEach(function (p) { spots.push(p); });
    spots.forEach(function (p) {
      if (crates[key(p[0], p[1])]) return;
      if (rand() < 0.33) {
        decor[key(p[0], p[1])] = TH.deco[Math.floor(rand() * TH.deco.length)];
        grid[p[1]][p[0]] = DECOR;
      }
    });
  }
  buildMap();

  function inside(x, y) { return x >= 0 && y >= 0 && x < COLS && y < ROWS; }
  function walkable(x, y) {
    if (!inside(x, y)) return false;
    var g = grid[y][x];
    if (g !== FLOOR && g !== RUG) return false;
    if (crates[key(x, y)]) return false;
    if (x === mentor.x && y === mentor.y) return false;
    return true;
  }

  /* ---------------- 玩家 ---------------- */
  var me = { tx: 5, ty: 7, x: 5 * TILE, y: 7 * TILE, dir: 'down', moving: false, fx: 0, fy: 0, t: 0, path: [], pending: null, carry: null, step: 0 };
  var DIRV = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  var SPRITE_COL = { down: 0, up: 1, left: 2, right: 3 };
  var keysDown = [];
  var beltItems = [];
  var stats = { crates: 0, start: Date.now() };
  var particles = [];

  function startMove(nx, ny) {
    me.moving = true; me.fx = me.tx; me.fy = me.ty; me.tx = nx; me.ty = ny; me.t = 0;
  }
  function face(tx, ty) {
    var dx = tx - me.tx, dy = ty - me.ty;
    if (Math.abs(dx) > Math.abs(dy)) me.dir = dx > 0 ? 'right' : 'left';
    else if (dy !== 0) me.dir = dy > 0 ? 'down' : 'up';
  }

  /* BFS 尋路：點擊地圖時自動走過去 */
  function findPath(sx, sy, goals) {
    var goalSet = {}; goals.forEach(function (g) { goalSet[key(g[0], g[1])] = true; });
    if (goalSet[key(sx, sy)]) return [];
    var q = [[sx, sy]], prev = {}; prev[key(sx, sy)] = null;
    while (q.length) {
      var c = q.shift();
      for (var d in DIRV) {
        var nx = c[0] + DIRV[d][0], ny = c[1] + DIRV[d][1], k = key(nx, ny);
        if (k in prev || !walkable(nx, ny)) continue;
        prev[k] = c;
        if (goalSet[k]) {
          var path = [[nx, ny]], p = c;
          while (p && !(p[0] === sx && p[1] === sy)) { path.unshift(p); p = prev[key(p[0], p[1])]; }
          return path;
        }
        q.push([nx, ny]);
      }
    }
    return null;
  }

  function kindAt(x, y) {
    if (!inside(x, y)) return null;
    if (crates[key(x, y)]) return 'crate';
    if (x === mentor.x && y === mentor.y) return 'mentor';
    if (grid[y][x] === BELT || grid[y][x] === INTAKE) return 'belt';
    return null;
  }

  /* 找出目前可以互動的目標：先看面前，再看四周 */
  function currentTarget() {
    if (me.moving) return null;
    var v = DIRV[me.dir], fx = me.tx + v[0], fy = me.ty + v[1];
    var k = kindAt(fx, fy);
    if (k && !(k === 'belt' && !me.carry && false)) return { x: fx, y: fy, kind: k };
    var best = null;
    for (var d in DIRV) {
      var nx = me.tx + DIRV[d][0], ny = me.ty + DIRV[d][1], kk = kindAt(nx, ny);
      if (!kk) continue;
      var score = (kk === 'belt' && me.carry) ? 3 : (kk === 'crate' && !me.carry) ? 2 : 1;
      if (!best || score > best.score) best = { x: nx, y: ny, kind: kk, score: score };
    }
    return best;
  }

  function interact(t) {
    if (!t) { toast('附近沒有可以互動的東西'); return; }
    face(t.x, t.y);
    if (t.kind === 'crate') {
      var tag = crates[key(t.x, t.y)];
      if (me.carry === tag) { toast('你已經拿著 ' + TAGS[tag].label + ' 了'); return; }
      me.carry = tag;
      toast('拿起 ' + TAGS[tag].label + '：' + TAGS[tag].desc);
      burst(t.x * TILE + 16, t.y * TILE + 10, '#ffd166');
    } else if (t.kind === 'belt') {
      if (!me.carry) { toast('先去抓一個標籤箱，再放上輸送帶'); return; }
      var bx = Math.max(BELT_X1, Math.min(BELT_X2, t.x));
      beltItems.push({ tag: me.carry, x: bx, y: BELT_Y });
      toast(TAGS[me.carry].label + ' 送往程式碼區！');
      me.carry = null;
    } else if (t.kind === 'mentor') {
      openLesson();
    }
  }

  /* ---------------- 輸入：鍵盤 ---------------- */
  var KEYMAP = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
  function typing(e) { var t = e.target; return t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.isContentEditable); }
  document.addEventListener('keydown', function (e) {
    if (typing(e) || modalOpen() || TagPreview.isMoreOpen()) return;
    var d = KEYMAP[e.code];
    if (d) {
      e.preventDefault(); me.path = []; me.pending = null;
      if (keysDown.indexOf(d) < 0) keysDown.push(d);
    } else if (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault(); interact(currentTarget());
    } else if (e.code === 'KeyR') {
      var rt = card.tag || nearbyTag();
      if (rt) { e.preventDefault(); card.hide(); TagPreview.openMore(rt, function () { canvas.focus(); }); }
      else toast('站到標籤箱旁邊，再按 R 閱讀說明');
    } else if (e.code === 'KeyP') {
      setAutoPreview(!autoPreview);
    } else if (e.code === 'KeyQ') {
      if (me.carry) { toast('放回 ' + TAGS[me.carry].label); me.carry = null; }
    }
  });
  document.addEventListener('keyup', function (e) {
    var d = KEYMAP[e.code]; if (!d) return;
    var i = keysDown.indexOf(d); if (i > -1) keysDown.splice(i, 1);
  });
  window.addEventListener('blur', function () { keysDown = []; });

  /* ---------------- 輸入：滑鼠點擊走路（Gather Town 操作） ---------------- */
  canvas.addEventListener('click', function (e) {
    if (document.activeElement === code) code.blur();
    var r = canvas.getBoundingClientRect();
    var tx = Math.floor((e.clientX - r.left) / r.width * COLS);
    var ty = Math.floor((e.clientY - r.top) / r.height * ROWS);
    var k = kindAt(tx, ty);
    if (k) {
      var adj = [];
      for (var d in DIRV) { var ax = tx + DIRV[d][0], ay = ty + DIRV[d][1]; if (walkable(ax, ay) || (ax === me.tx && ay === me.ty)) adj.push([ax, ay]); }
      var path = findPath(me.tx, me.ty, adj);
      if (path === null) { toast('走不過去耶'); return; }
      me.path = path; me.pending = { x: tx, y: ty, kind: k };
    } else if (walkable(tx, ty)) {
      var p = findPath(me.tx, me.ty, [[tx, ty]]);
      if (p) { me.path = p; me.pending = null; }
    }
    ping(tx, ty);
  });

  /* ---------------- 更新 ---------------- */
  var SPEED = 5.5; // 格/秒
  function update(dt) {
    if (me.moving) {
      me.t += dt * SPEED;
      me.step += dt * 8;
      if (me.t >= 1) { me.moving = false; me.t = 1; }
      me.x = (me.fx + (me.tx - me.fx) * me.t) * TILE;
      me.y = (me.fy + (me.ty - me.fy) * me.t) * TILE;
    }
    if (!me.moving) {
      if (me.path.length) {
        var n = me.path.shift();
        face(n[0], n[1]);
        if (walkable(n[0], n[1])) startMove(n[0], n[1]); else { me.path = []; me.pending = null; }
      } else if (me.pending) {
        var t = me.pending; me.pending = null; interact(t);
      } else if (keysDown.length) {
        var d = keysDown[keysDown.length - 1];
        me.dir = d;
        var nx = me.tx + DIRV[d][0], ny = me.ty + DIRV[d][1];
        if (walkable(nx, ny)) startMove(nx, ny);
      }
    }
    // 輸送帶
    for (var i = beltItems.length - 1; i >= 0; i--) {
      var it = beltItems[i];
      it.x -= dt * 2.2;
      if (it.x <= -0.2) { beltItems.splice(i, 1); deliver(it.tag); }
    }
    updatePreview(dt);
    particles.forEach(function (p) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; });
    particles = particles.filter(function (p) { return p.life > 0; });
    updateHud();
  }

  /* ---------------- 繪圖 ---------------- */
  var frame = 0;
  function drawFloor() {
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var g = grid[y][x], px = x * TILE, py = y * TILE;
      if (g === WALL) continue;
      ctx.fillStyle = TH.floor[(x + y) % 2]; ctx.fillRect(px, py, TILE, TILE);
      if (g === RUG) {
        ctx.fillStyle = TH.rug; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(255,255,255,.18)';
        if ((x + y) % 2) ctx.fillRect(px + 4, py + 4, TILE - 8, TILE - 8);
      }
    }
  }
  function drawWalls() {
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      if (grid[y][x] !== WALL) continue;
      var px = x * TILE, py = y * TILE;
      if (y === 0) {
        ctx.fillStyle = TH.wall; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = TH.wallTop; ctx.fillRect(px, py, TILE, 8);
        ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(px, py + TILE - 4, TILE, 4);
        if (x % 4 === 2 && (x < 7 || x > 12)) { ctx.fillStyle = TH.wallTop; ctx.fillRect(px + 5, py + 10, 22, 16); ctx.fillStyle = TH.win; ctx.fillRect(px + 7, py + 12, 18, 12); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(px + 9, py + 13, 4, 8); }
      } else {
        ctx.fillStyle = TH.wallTop; ctx.fillRect(px, py, TILE, TILE);
        ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
      }
    }
    // 招牌
    var label = 'Day ' + DAY + ' · ' + LV.map;
    ctx.font = 'bold 11px "Noto Sans TC", "Microsoft JhengHei", sans-serif';
    var w = ctx.measureText(label).width + 20, sx = W / 2 - w / 2 + 16;
    ctx.fillStyle = '#222034'; ctx.fillRect(sx - 2, 8, w + 4, 22);
    ctx.fillStyle = '#ffd166'; ctx.fillRect(sx, 10, w, 18);
    ctx.fillStyle = '#222034'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, sx + w / 2, 19.5);
  }
  function drawBelt() {
    var off = (frame * 1.2) % 8;
    for (var x = BELT_X1; x <= BELT_X2; x++) {
      var px = x * TILE, py = BELT_Y * TILE;
      ctx.fillStyle = '#2b2d42'; ctx.fillRect(px, py + 4, TILE, TILE - 8);
      ctx.fillStyle = '#4a4e69';
      for (var s = -8; s < TILE; s += 8) { var sx = px + s + 8 - off; if (sx >= px && sx + 3 <= px + TILE) ctx.fillRect(sx, py + 7, 3, TILE - 14); }
      ctx.fillStyle = '#8d99ae'; ctx.fillRect(px, py + 4, TILE, 2); ctx.fillRect(px, py + TILE - 6, TILE, 2);
    }
    // 投入口（通往左側程式碼區）
    var ix = 0, iy = BELT_Y * TILE;
    ctx.fillStyle = '#111'; ctx.fillRect(ix, iy, TILE, TILE);
    for (var k = 0; k < 4; k++) { ctx.fillStyle = k % 2 ? '#222034' : '#ffd166'; ctx.fillRect(ix + 26, iy + k * 8, 6, 8); }
    ctx.fillStyle = 'rgba(108,92,231,' + (0.45 + 0.35 * Math.sin(frame / 10)) + ')'; ctx.fillRect(ix + 4, iy + 6, 18, 20);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('◀', ix + 13, iy + 16);
    // 投放標示
    ctx.fillStyle = 'rgba(255,209,102,' + (0.25 + 0.2 * Math.sin(frame / 8)) + ')';
    ctx.fillRect(BELT_X2 * TILE + 2, BELT_Y * TILE - 2, TILE - 4, 3);
  }

  var DECO = {
    plant: function (x, y) { ctx.fillStyle = '#a0522d'; ctx.fillRect(x + 10, y + 20, 12, 10); ctx.fillStyle = '#7a3d20'; ctx.fillRect(x + 9, y + 19, 14, 3); ctx.fillStyle = '#2f8a52'; ctx.fillRect(x + 8, y + 6, 16, 14); ctx.fillStyle = '#4fbf7a'; ctx.fillRect(x + 11, y + 3, 6, 10); ctx.fillRect(x + 17, y + 8, 6, 6); },
    tree: function (x, y) { ctx.fillStyle = '#7a4a2a'; ctx.fillRect(x + 13, y + 18, 6, 12); ctx.fillStyle = '#2f8a52'; ctx.fillRect(x + 4, y + 2, 24, 18); ctx.fillStyle = '#4fbf7a'; ctx.fillRect(x + 8, y + 4, 10, 8); },
    sofa: function (x, y) { ctx.fillStyle = '#5b5fc7'; ctx.fillRect(x + 2, y + 10, 28, 16); ctx.fillStyle = '#7b7fe0'; ctx.fillRect(x + 5, y + 13, 22, 8); ctx.fillStyle = '#3d4199'; ctx.fillRect(x + 2, y + 24, 4, 4); ctx.fillRect(x + 26, y + 24, 4, 4); },
    lamp: function (x, y) { ctx.fillStyle = '#555'; ctx.fillRect(x + 15, y + 10, 2, 18); ctx.fillRect(x + 10, y + 27, 12, 3); ctx.fillStyle = '#ffd166'; ctx.fillRect(x + 9, y + 3, 14, 9); ctx.fillStyle = 'rgba(255,209,102,.25)'; ctx.fillRect(x + 4, y + 12, 24, 8); },
    shelf: function (x, y) { ctx.fillStyle = '#6b4226'; ctx.fillRect(x + 2, y + 2, 28, 28); var c = ['#e05a5a', '#4f8ce8', '#f6c945', '#4fbf7a', '#9b6ce8']; for (var r = 0; r < 3; r++) for (var b = 0; b < 5; b++) { ctx.fillStyle = c[(b + r) % 5]; ctx.fillRect(x + 4 + b * 5, y + 4 + r * 9, 4, 7); } },
    desk: function (x, y) { ctx.fillStyle = '#a5714a'; ctx.fillRect(x + 2, y + 10, 28, 12); ctx.fillStyle = '#7a4f30'; ctx.fillRect(x + 4, y + 22, 3, 8); ctx.fillRect(x + 25, y + 22, 3, 8); ctx.fillStyle = '#fff'; ctx.fillRect(x + 8, y + 12, 9, 7); ctx.fillStyle = '#4f8ce8'; ctx.fillRect(x + 20, y + 11, 6, 8); },
    press: function (x, y) { ctx.fillStyle = '#5c677d'; ctx.fillRect(x + 3, y + 6, 26, 22); ctx.fillStyle = '#979dac'; ctx.fillRect(x + 6, y + 9, 20, 8); ctx.fillStyle = '#fff'; ctx.fillRect(x + 8, y + 20, 16, 6); ctx.fillStyle = '#e05a5a'; ctx.fillRect(x + 24, y + 3, 4, 4); },
    easel: function (x, y) { ctx.fillStyle = '#7a4a2a'; ctx.fillRect(x + 8, y + 22, 3, 8); ctx.fillRect(x + 21, y + 22, 3, 8); ctx.fillStyle = '#fff'; ctx.fillRect(x + 5, y + 3, 22, 20); ctx.fillStyle = '#8fd3ff'; ctx.fillRect(x + 7, y + 5, 18, 10); ctx.fillStyle = '#6cc46c'; ctx.fillRect(x + 7, y + 15, 18, 6); ctx.fillStyle = '#ffe066'; ctx.fillRect(x + 19, y + 6, 4, 4); },
    mailbox: function (x, y) { ctx.fillStyle = '#c0392b'; ctx.fillRect(x + 8, y + 6, 16, 18); ctx.fillStyle = '#e74c3c'; ctx.fillRect(x + 8, y + 4, 16, 5); ctx.fillStyle = '#222'; ctx.fillRect(x + 11, y + 12, 10, 2); ctx.fillStyle = '#555'; ctx.fillRect(x + 14, y + 24, 4, 6); },
    stall: function (x, y) { for (var i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#fff' : '#e05a5a'; ctx.fillRect(x + 2 + i * 7, y + 3, 7, 8); } ctx.fillStyle = '#a5714a'; ctx.fillRect(x + 3, y + 18, 26, 8); ctx.fillStyle = '#f6c945'; ctx.fillRect(x + 6, y + 14, 5, 5); ctx.fillStyle = '#4fbf7a'; ctx.fillRect(x + 14, y + 14, 5, 5); ctx.fillStyle = '#e05a5a'; ctx.fillRect(x + 22, y + 14, 5, 5); },
    portal: function (x, y) { var a = 0.5 + 0.3 * Math.sin(frame / 9 + x); ctx.fillStyle = '#2f2a4d'; ctx.fillRect(x + 4, y + 2, 24, 28); ctx.fillStyle = 'rgba(127,209,199,' + a + ')'; ctx.fillRect(x + 8, y + 6, 16, 22); ctx.fillStyle = '#fff'; ctx.fillRect(x + 14, y + 12, 4, 4); },
    bucket: function (x, y) { var c = ['#e05a5a', '#4f8ce8', '#f6c945', '#9b6ce8'][(x / 32 + y / 32) % 4 | 0]; ctx.fillStyle = '#ccc'; ctx.fillRect(x + 8, y + 12, 16, 16); ctx.fillStyle = c; ctx.fillRect(x + 8, y + 12, 16, 5); ctx.fillRect(x + 10, y + 17, 3, 6); ctx.fillStyle = '#888'; ctx.fillRect(x + 8, y + 9, 16, 2); }
  };

  function label(text, cx, y, bg, fg) {
    ctx.font = 'bold 9px ui-monospace, Consolas, monospace';
    var w = ctx.measureText(text).width + 8;
    ctx.fillStyle = bg || 'rgba(34,32,52,.88)';
    ctx.fillRect(Math.round(cx - w / 2), y - 6, Math.round(w), 12);
    ctx.fillStyle = fg || '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, y + 0.5);
  }

  function drawEntities(target) {
    var list = [];
    Object.keys(decor).forEach(function (k) { var p = k.split(','); list.push({ y: +p[1], draw: function () { DECO[decor[k]](p[0] * TILE, p[1] * TILE); } }); });
    Object.keys(crates).forEach(function (k) {
      var p = k.split(','), tag = crates[k], x = p[0] * TILE, y = p[1] * TILE;
      list.push({ y: +p[1], draw: function () {
        ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(x + 3, y + 27, 26, 4);
        ctx.drawImage(IMG.crate, x, y, TILE, TILE);
        var isNew = TAGS[tag].day === DAY;
        if (isNew) { ctx.fillStyle = 'rgba(255,209,102,' + (0.5 + 0.5 * Math.sin(frame / 7 + x)) + ')'; ctx.fillRect(x + 25, y + 2, 4, 4); }
      }, after: function () { var below = (+p[0]) % 4 === 3; label(TAGS[tag].label, x + 16, below ? y + 39 : y - 2, isNewTag(tag) ? '#6c5ce7' : null); } });
    });
    list.push({ y: mentor.y, draw: function () { var x = mentor.x * TILE, y = mentor.y * TILE; ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(x + 6, y + 26, 20, 5); ctx.drawImage(IMG.mentor, x, y - 6 + (Math.sin(frame / 20) > 0 ? 0 : 1), TILE, TILE); },
      after: function () { var x = mentor.x * TILE; label('導師 小標', x + 16, mentor.y * TILE - 12, '#2fb3a8'); } });
    list.push({ y: me.y / TILE + 0.01, draw: drawPlayer, after: function () {
      label(playerName, me.x + 16, me.y - 12, '#222034');
      if (me.carry) { label(TAGS[me.carry].label, me.x + 16, me.y - 46, '#e76f51'); }
    } });
    list.sort(function (a, b) { return a.y - b.y; });
    list.forEach(function (e) { e.draw(); });
    beltItems.forEach(function (it) {
      var x = it.x * TILE, y = it.y * TILE;
      ctx.drawImage(IMG.crate, x + 6, y + 2, 20, 20);
    });
    if (target) {
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2;
      var pulse = 1 + Math.sin(frame / 6);
      ctx.strokeRect(target.x * TILE + 1 - pulse, target.y * TILE + 1 - pulse, TILE - 2 + pulse * 2, TILE - 2 + pulse * 2);
    }
    list.forEach(function (e) { if (e.after) e.after(); });
    beltItems.forEach(function (it) { label(TAGS[it.tag].label, it.x * TILE + 16, it.y * TILE - 4, '#e76f51'); });
  }
  function isNewTag(tag) { return TAGS[tag].day === DAY; }

  function drawPlayer() {
    var x = me.x, y = me.y;
    var bob = me.moving ? (Math.floor(me.step) % 2 ? -2 : 0) : 0;
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(x + 7, y + 27, 18, 4);
    ctx.drawImage(IMG.avatar, SPRITE_COL[me.dir] * 32, 0, 32, 32, x, y - 6 + bob, TILE, TILE);
    if (me.carry) { ctx.drawImage(IMG.crate, x + 7, y - 38 + bob, 18, 18); }
  }

  function drawParticles() {
    particles.forEach(function (p) { ctx.globalAlpha = Math.max(0, p.life / p.max); ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 3, 3); });
    ctx.globalAlpha = 1;
    pings.forEach(function (p) { ctx.strokeStyle = 'rgba(108,92,231,' + p.life + ')'; ctx.lineWidth = 2; var r = (1 - p.life) * 14 + 4; ctx.strokeRect(p.x * TILE + 16 - r, p.y * TILE + 16 - r, r * 2, r * 2); p.life -= 0.04; });
    pings = pings.filter(function (p) { return p.life > 0; });
  }
  var pings = [];
  function ping(x, y) { pings.push({ x: x, y: y, life: 1 }); }
  function burst(x, y, c) { for (var i = 0; i < 14; i++) particles.push({ x: x, y: y, vx: (Math.random() - 0.5) * 140, vy: -Math.random() * 120, life: 0.7, max: 0.7, c: c }); }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    drawFloor(); drawWalls(); drawBelt();
    var target = currentTarget();
    drawEntities(target);
    drawParticles();
    // 導師附近的對話泡泡
    if (Math.abs(me.tx - mentor.x) + Math.abs(me.ty - mentor.y) <= 2 && !me.moving) label('按 E 聽今天的課 💬', mentor.x * TILE + 16, mentor.y * TILE - 28, '#fff', '#222034');
  }

  var last = performance.now();
  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now; frame++;
    update(dt); draw();
    requestAnimationFrame(loop);
  }

  /* ---------------- 標籤教學預覽卡（靠近箱子時跳出） ---------------- */
  var card = new TagPreview.Card(document.querySelector('.canvas-wrap'), { onMoreClose: function () { canvas.focus(); } });
  var autoPreview = true, stillT = 0;
  try { autoPreview = localStorage.getItem('tagtown-autopreview') !== 'off'; } catch (e) {}
  var apBtn = $('btn-autoprev');
  function setAutoPreview(on) {
    autoPreview = on;
    try { localStorage.setItem('tagtown-autopreview', on ? 'on' : 'off'); } catch (e) {}
    apBtn.textContent = on ? '👁 自動預覽：開' : '👁 自動預覽：關';
    apBtn.classList.toggle('off', !on);
    if (!on) card.hide();
    toast(on ? '靠近標籤箱時會跳出教學預覽' : '已關閉自動預覽（站在箱子旁按 R 仍可閱讀說明）');
  }
  apBtn.textContent = autoPreview ? '👁 自動預覽：開' : '👁 自動預覽：關';
  apBtn.classList.toggle('off', !autoPreview);
  apBtn.addEventListener('click', function () { setAutoPreview(!autoPreview); canvas.focus(); });

  /* 面前的箱子優先，其次是周圍 8 格內的箱子 */
  function nearbyTag() {
    var v = DIRV[me.dir], f = crates[key(me.tx + v[0], me.ty + v[1])];
    if (f) return f;
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
      var c = crates[key(me.tx + dx, me.ty + dy)];
      if (c) return c;
    }
    return null;
  }
  function updatePreview(dt) {
    var still = !me.moving && !me.path.length && !keysDown.length;
    stillT = still ? stillT + dt : 0;
    var near = nearbyTag();
    if (!near) card.forget();
    if (autoPreview && near && stillT > 0.2 && !modalOpen() && !TagPreview.isMoreOpen()) {
      card.show(near, me.ty <= 5 ? 'bottom' : 'top');
    } else if (!still || !near) {
      card.hide();
    }
  }

  /* ---------------- HUD ---------------- */
  var hudHint = $('hud-hint'), hudCarry = $('hud-carry'), hudCount = $('hud-count');
  var lastHint = '';
  function updateHud() {
    var t = currentTarget(), h;
    if (!t) h = me.carry ? '把 ' + TAGS[me.carry].label + ' 搬到左下方的輸送帶' : '走到標籤箱旁邊，按 E 抓取';
    else if (t.kind === 'crate') h = '按 E 拿起 ' + TAGS[crates[key(t.x, t.y)]].label;
    else if (t.kind === 'belt') h = me.carry ? '按 E 放上輸送帶' : '輸送帶：放上標籤箱就會送進程式碼';
    else h = '按 E 和導師說話';
    if (h !== lastHint) { hudHint.textContent = h; lastHint = h; }
    hudCarry.textContent = me.carry ? TAGS[me.carry].label : '（空手）';
    hudCount.textContent = stats.crates;
  }

  var toastTimer;
  function toast(msg) {
    var el = $('toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  /* =========================================================
     左側：程式碼編輯器
     ========================================================= */
  var CODE_KEY = 'tagtown-code-' + DAY;
  var caret = 0;

  function loadStarter() {
    var s = LV.starter, i = s.indexOf('|');
    code.value = s.replace('|', '');
    caret = i < 0 ? code.value.length : i;
  }
  (function initCode() {
    var saved = null;
    try { saved = localStorage.getItem(CODE_KEY); } catch (e) {}
    if (saved !== null && saved.trim() !== '') { code.value = saved; caret = saved.length; }
    else loadStarter();
  })();

  function rememberCaret() { caret = code.selectionStart; renderGutter(); }
  ['keyup', 'click', 'select', 'input', 'focus'].forEach(function (ev) { code.addEventListener(ev, rememberCaret); });
  code.addEventListener('scroll', function () { gutter.scrollTop = code.scrollTop; });
  code.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      var s = code.selectionStart;
      code.setRangeText('  ', s, code.selectionEnd, 'end');
      onCodeChange();
    }
    if (e.key === 'Escape') { code.blur(); canvas.focus(); }
  });
  code.addEventListener('input', onCodeChange);

  function caretLine() { return code.value.slice(0, caret).split('\n').length; }
  function renderGutter() {
    var n = code.value.split('\n').length, cl = caretLine(), html = '';
    for (var i = 1; i <= n; i++) html += '<div' + (i === cl ? ' class="cur"' : '') + '>' + i + '</div>';
    gutter.innerHTML = html;
    gutter.scrollTop = code.scrollTop;
    $('caret-info').textContent = '插入點：第 ' + cl + ' 行';
  }

  /* 標籤箱抵達 → 插入程式碼（自動縮排） */
  function insertSnippet(snippet) {
    var v = code.value, pos = Math.min(caret, v.length);
    var lineStart = v.lastIndexOf('\n', pos - 1) + 1;
    var indent = v.slice(lineStart).match(/^[ \t]*/)[0];
    var snip = snippet.replace(/\n/g, '\n' + indent);
    var off = snip.indexOf('|');
    snip = snip.replace('|', '');
    if (off < 0) off = snip.length;
    code.value = v.slice(0, pos) + snip + v.slice(pos);
    caret = pos + off;
    try { code.setSelectionRange(caret, caret); } catch (e) {}
    // 讓插入點附近捲進畫面
    var lineH = parseFloat(getComputedStyle(code).lineHeight) || 20;
    var target = (caretLine() - 3) * lineH;
    if (target < code.scrollTop || target > code.scrollTop + code.clientHeight - lineH * 4) code.scrollTop = Math.max(0, target);
    onCodeChange();
  }

  function deliver(tag) {
    insertSnippet(TAGS[tag].snippet);
    stats.crates++;
    TT.addDelivered();
    var fl = $('intake-flash');
    fl.textContent = '+ ' + TAGS[tag].label;
    fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
    burst(10, BELT_Y * TILE + 16, '#6c5ce7');
  }

  var previewTimer;
  function onCodeChange() {
    renderGutter();
    try { localStorage.setItem(CODE_KEY, code.value); } catch (e) {}
    clearTimeout(previewTimer);
    previewTimer = setTimeout(function () { preview.srcdoc = code.value; runChecks(); }, 250);
  }

  /* 任務檢查 */
  var goalList = $('goal-list'), completedShown = false;
  function runChecks() {
    var doc = new DOMParser().parseFromString(code.value, 'text/html');
    var passed = 0, html = '';
    LV.checks.forEach(function (c) {
      var ok = false;
      try { ok = !!c.f(doc, code.value); } catch (e) { ok = false; }
      if (ok) passed++;
      html += '<li class="' + (ok ? 'ok' : '') + '"><span class="tick">' + (ok ? '✔' : '') + '</span>' + TT.escapeHtml(c.t) + '</li>';
    });
    goalList.innerHTML = html;
    var pct = Math.round(passed / LV.checks.length * 100);
    $('goal-bar').style.width = pct + '%';
    $('goal-pct').textContent = passed + ' / ' + LV.checks.length;
    if (passed === LV.checks.length && !completedShown) {
      completedShown = true;
      var already = !!TT.getProgress().done[DAY];
      TT.completeDay(DAY, { crates: stats.crates, seconds: Math.round((Date.now() - stats.start) / 1000) });
      if (!already) setTimeout(showComplete, 600);
    }
    if (passed < LV.checks.length) completedShown = !!TT.getProgress().done[DAY] && completedShown;
  }

  /* 工具列按鈕 */
  $('btn-reset').addEventListener('click', function () {
    if (confirm('確定要把程式碼還原成今天的起始內容嗎？')) { loadStarter(); onCodeChange(); }
  });
  $('btn-download').addEventListener('click', function () {
    var blob = new Blob([code.value], { type: 'text/html' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'tagtown-day' + DAY + '.html';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  $('btn-preview').addEventListener('click', function () {
    document.querySelector('.code-pane').classList.toggle('big-preview');
  });
  $('btn-lesson').addEventListener('click', openLesson);

  /* =========================================================
     彈出視窗：教學、完成、上鎖
     ========================================================= */
  var modal = $('modal'), modalBody = $('modal-body');
  function modalOpen() { return modal.classList.contains('open'); }
  function openModal(html) { card.hide(); modalBody.innerHTML = html; modal.classList.add('open'); var b = modal.querySelector('[data-close]'); if (b) b.focus(); }
  function closeModal() { modal.classList.remove('open'); canvas.focus(); }
  modal.addEventListener('click', function (e) { if (e.target === modal || e.target.hasAttribute('data-close')) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modalOpen()) closeModal(); });

  function openLesson() {
    var newTags = LEVEL_TAGS[DAY].filter(isNewTag).map(function (t) { return '<code>' + TT.escapeHtml(TAGS[t].label) + '</code>'; }).join(' ');
    openModal(
      '<div class="lesson-head"><img src="images/mentor.png" alt="導師小標" width="64" height="64"><div><p class="eyebrow">Day ' + DAY + ' · ' + LV.chapter + '</p><h2>' + LV.title + '</h2></div></div>' +
      LV.lesson.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
      '<p class="new-tags">今天解鎖的標籤箱：' + newTags + '</p>' +
      '<p class="howto">操作：方向鍵 / WASD 或點擊地面移動 · <kbd>E</kbd> 抓取／放上輸送帶 · <kbd>Q</kbd> 放下 · 站在箱子旁會跳出教學預覽，<kbd>R</kbd> 閱讀更多、<kbd>P</kbd> 開關預覽 · 也可以直接點左邊的程式碼修改，點一下設定插入點</p>' +
      '<button class="btn primary" data-close>開始動手做 ▶</button>');
    try { localStorage.setItem('tagtown-seen-' + DAY, '1'); } catch (e) {}
  }

  function showComplete() {
    var nextL = LEVELS[DAY];
    var next = nextL ? LEVEL_TAGS[DAY + 1].filter(function (t) { return TAGS[t].day === DAY + 1; }).map(function (t) { return '<code>' + TT.escapeHtml(TAGS[t].label) + '</code>'; }).join(' ') : '';
    openModal(
      '<div class="complete"><img src="images/badge.png" alt="完成徽章" width="96" height="96">' +
      '<h2>Day ' + DAY + ' 完成！</h2><p>你一共搬了 <b>' + stats.crates + '</b> 個標籤箱，花了 ' + Math.max(1, Math.round((Date.now() - stats.start) / 60000)) + ' 分鐘。</p>' +
      (nextL ? '<p>🔓 解鎖 Day ' + (DAY + 1) + '「' + nextL.map + '」的新標籤：<br>' + next + '</p>' +
        '<div class="btn-row"><a class="btn primary" href="day' + (DAY + 1) + '.html">前往 Day ' + (DAY + 1) + ' ▶</a><button class="btn" data-close>留在這裡</button></div>'
        : '<p>🎉 你已經完成全部 10 天的課程，成為標籤小鎮的正式網頁設計師！</p><div class="btn-row"><a class="btn primary" href="progress.html">領取結業證書</a><button class="btn" data-close>留在這裡</button></div>') +
      '</div>');
  }

  /* 今日標籤卡（表格） */
  (function tagTable() {
    var tb = $('tag-table').querySelector('tbody'), html = '';
    LEVEL_TAGS[DAY].forEach(function (t) {
      html += '<tr data-tag="' + t + '"><td><code>' + TT.escapeHtml(TAGS[t].label) + '</code>' + (isNewTag(t) ? ' <span class="new">NEW</span>' : '') + '</td><td>' + TAGS[t].desc + '</td><td><button class="mini" type="button">在地圖上找</button></td></tr>';
    });
    tb.innerHTML = html;
    tb.addEventListener('click', function (e) {
      var tr = e.target.closest('tr'); if (!tr) return;
      var t = tr.getAttribute('data-tag');
      Object.keys(crates).forEach(function (k) { if (crates[k] === t) { var p = k.split(','); ping(+p[0], +p[1]); ping(+p[0], +p[1]); } });
      canvas.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  })();

  /* 標題資訊 */
  document.title = 'Day ' + DAY + '：' + LV.title + '｜標籤小鎮 Tag Town';
  $('level-title').textContent = LV.title;
  $('level-sub').textContent = LV.map + ' · ' + LV.chapter;

  /* 上鎖檢查 */
  if (!TT.isUnlocked(DAY)) {
    $('lock').classList.add('open');
    $('lock-text').innerHTML = '要先完成 <b>Day ' + (DAY - 1) + '：' + LEVELS[DAY - 2].title + '</b> 才能解鎖這裡的標籤箱。';
    $('lock-link').href = 'day' + (DAY - 1) + '.html';
  } else {
    var seen = null; try { seen = localStorage.getItem('tagtown-seen-' + DAY); } catch (e) {}
    if (!seen) setTimeout(openLesson, 400);
  }

  renderGutter();
  preview.srcdoc = code.value;
  completedShown = !!TT.getProgress().done[DAY];
  runChecks();
  canvas.setAttribute('tabindex', '0');
  requestAnimationFrame(loop);

  // 給測試用
  window.__tagtown = { me: me, crates: crates, interact: interact, findPath: findPath, insertSnippet: insertSnippet, deliver: deliver, walkable: walkable };
})();
