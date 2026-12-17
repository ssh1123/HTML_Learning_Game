/* =========================================================
   levels.js — 標籤小鎮 Tag Town 的課程資料
   TAGS   : 所有可抓取的「標籤箱」(| 代表插入後游標位置)
   LEVELS : 10 天的關卡（主題地圖、教學、起始程式、檢查條件）
   內容對應課程簡報 CH1 ~ CH6
   ========================================================= */

var TAGS = {
  /* ---------- Day 1：HTML 文件骨架 (CH1, CH2-1) ---------- */
  doctype: { label: '<!DOCTYPE>', day: 1, snippet: '<!DOCTYPE html>\n|', desc: '宣告這是一份 HTML5 文件，一定放在第一行' },
  html:    { label: '<html>',  day: 1, snippet: '<html lang="zh-Hant">\n|\n</html>', desc: '整個 HTML 文件的根元素' },
  head:    { label: '<head>',  day: 1, snippet: '<head>\n  |\n</head>', desc: '文件表頭：放給瀏覽器看的資訊' },
  meta:    { label: '<meta>',  day: 1, snippet: '<meta charset="UTF-8">\n|', desc: '設定檔案編碼，避免中文變亂碼' },
  title:   { label: '<title>', day: 1, snippet: '<title>|</title>\n', desc: '顯示在瀏覽器分頁上的標題' },
  body:    { label: '<body>',  day: 1, snippet: '<body>\n  |\n</body>', desc: '網頁實際顯示的內容' },

  /* ---------- Day 2：文字段落 (CH2-2) ---------- */
  h1: { label: '<h1>', day: 2, snippet: '<h1>|</h1>', desc: '最大的標題，一頁通常只有一個' },
  h2: { label: '<h2>', day: 2, snippet: '<h2>|</h2>', desc: '第二層標題' },
  h3: { label: '<h3>', day: 2, snippet: '<h3>|</h3>', desc: '第三層標題 (h1 ~ h6 共六層)' },
  p:  { label: '<p>',  day: 2, snippet: '<p>|</p>', desc: '文字段落' },
  br: { label: '<br>', day: 2, snippet: '<br>|', desc: '強制換行（單邊標籤）' },
  hr: { label: '<hr>', day: 2, snippet: '<hr>|', desc: '水平分隔線（單邊標籤）' },
  comment: { label: '<!-- -->', day: 2, snippet: '<!-- | -->', desc: '註解：瀏覽器不會顯示' },

  /* ---------- Day 3：強調文字與原始文字 (CH2-3) ---------- */
  strong: { label: '<strong>', day: 3, snippet: '<strong>|</strong>', desc: '極重要的內容（粗體）' },
  em:     { label: '<em>',     day: 3, snippet: '<em>|</em>', desc: '語意上的強調（斜體）' },
  mark:   { label: '<mark>',   day: 3, snippet: '<mark>|</mark>', desc: '螢光筆標記重點' },
  b:      { label: '<b>',      day: 3, snippet: '<b>|</b>', desc: '單純視覺粗體' },
  i:      { label: '<i>',      day: 3, snippet: '<i>|</i>', desc: '單純視覺斜體' },
  u:      { label: '<u>',      day: 3, snippet: '<u>|</u>', desc: '加底線' },
  code:   { label: '<code>',   day: 3, snippet: '<code>|</code>', desc: '程式碼片段（等寬字）' },
  pre:    { label: '<pre>',    day: 3, snippet: '<pre>\n|\n</pre>', desc: '保留原始排列（空白與換行）' },
  lt:     { label: '&lt;',     day: 3, snippet: '&lt;|', desc: '特殊字元：小於 <' },
  gt:     { label: '&gt;',     day: 3, snippet: '&gt;|', desc: '特殊字元：大於 >' },
  nbsp:   { label: '&nbsp;',   day: 3, snippet: '&nbsp;|', desc: '不會被合併的空白' },

  /* ---------- Day 4：文件組織架構 (CH2-4) ---------- */
  header:  { label: '<header>',  day: 4, snippet: '<header>\n  |\n</header>', desc: '頁首' },
  nav:     { label: '<nav>',     day: 4, snippet: '<nav>\n  |\n</nav>', desc: '導覽連結區' },
  article: { label: '<article>', day: 4, snippet: '<article>\n  |\n</article>', desc: '一段獨立完整的內容' },
  section: { label: '<section>', day: 4, snippet: '<section>\n  |\n</section>', desc: 'article 中的不同段落' },
  aside:   { label: '<aside>',   day: 4, snippet: '<aside>\n  |\n</aside>', desc: '附屬於主文的補充內容' },
  footer:  { label: '<footer>',  day: 4, snippet: '<footer>\n  |\n</footer>', desc: '頁尾' },

  /* ---------- Day 5：圖片與多媒體 (CH3-1 ~ 3-3) ---------- */
  img:    { label: '<img>',    day: 5, snippet: '<img src="images/sample.png" alt="|" width="200">', desc: '圖片：src 路徑、alt 替代文字' },
  imgsize:{ label: 'width/height', day: 5, snippet: ' width="160" height="96"|', desc: '指定圖片寬度與高度（屬性）' },
  audio:  { label: '<audio>',  day: 5, snippet: '<audio src="music.mp3" controls>|</audio>', desc: '音訊，controls 顯示操控面板' },
  video:  { label: '<video>',  day: 5, snippet: '<video src="movie.mp4" controls width="320">|</video>', desc: '影片 (mp4 / webm / ogg)' },
  loop:   { label: 'loop',     day: 5, snippet: ' loop|', desc: '循環播放（屬性）' },
  figure: { label: '<figure>', day: 5, snippet: '<figure>\n  |\n  <figcaption>圖說</figcaption>\n</figure>', desc: '圖片 + 圖說的組合' },

  /* ---------- Day 6：超連結 (CH3-4) ---------- */
  a:        { label: '<a>',          day: 6, snippet: '<a href="|"></a>', desc: '超連結，href 指定目的地' },
  ablank:   { label: 'target=_blank', day: 6, snippet: ' target="_blank"|', desc: '在新分頁開啟（屬性）' },
  id:       { label: 'id=""',        day: 6, snippet: ' id="|"', desc: '幫元素取名字，可當文件內連結的目的地' },
  ahash:    { label: '<a href="#">', day: 6, snippet: '<a href="#|">跳到段落</a>', desc: '文件中的超連結（#id）' },
  download: { label: 'download',     day: 6, snippet: '<a href="images/sample.png" download>|下載圖片</a>', desc: '讓瀏覽器下載檔案' },

  /* ---------- Day 7：清單 (CH4-1) ---------- */
  ul:   { label: '<ul>', day: 7, snippet: '<ul>\n  |\n</ul>', desc: '無序號清單' },
  ol:   { label: '<ol>', day: 7, snippet: '<ol>\n  |\n</ol>', desc: '有序號清單' },
  li:   { label: '<li>', day: 7, snippet: '<li>|</li>', desc: '清單項目' },
  start:{ label: 'start=""', day: 7, snippet: ' start="|"', desc: 'ol 起始編號（屬性）' },
  reversed: { label: 'reversed', day: 7, snippet: ' reversed|', desc: '序號倒過來（屬性）' },

  /* ---------- Day 8：表格 (CH4-2, 4-3) ---------- */
  table:   { label: '<table>',   day: 8, snippet: '<table border="1">\n  |\n</table>', desc: '表格' },
  caption: { label: '<caption>', day: 8, snippet: '<caption>|</caption>', desc: '表格標題（顯示在上方）' },
  thead:   { label: '<thead>',   day: 8, snippet: '<thead>\n  |\n</thead>', desc: '表頭區' },
  tbody:   { label: '<tbody>',   day: 8, snippet: '<tbody>\n  |\n</tbody>', desc: '表身區' },
  tr:      { label: '<tr>',      day: 8, snippet: '<tr>|</tr>', desc: '一列 (row)' },
  th:      { label: '<th>',      day: 8, snippet: '<th>|</th>', desc: '表頭儲存格（預設粗體）' },
  td:      { label: '<td>',      day: 8, snippet: '<td>|</td>', desc: '一般儲存格' },
  colspan: { label: 'colspan',   day: 8, snippet: ' colspan="2"|', desc: '橫向跨欄（屬性）' },
  rowspan: { label: 'rowspan',   day: 8, snippet: ' rowspan="2"|', desc: '縱向跨列（屬性）' },

  /* ---------- Day 9：表單與 iframe (CH5) ---------- */
  form:     { label: '<form>',     day: 9, snippet: '<form action="#" method="get">\n  |\n</form>', desc: '表單：action 送到哪、method 用 GET/POST' },
  label:    { label: '<label>',    day: 9, snippet: '<label for="|"></label>', desc: '欄位說明文字，用 for 連到 input 的 id' },
  text:     { label: 'type=text',  day: 9, snippet: '<input type="text" id="|" name="">', desc: '一般文字欄位' },
  email:    { label: 'type=email', day: 9, snippet: '<input type="email" id="|" name="">', desc: '電子郵件欄位' },
  radio:    { label: 'type=radio', day: 9, snippet: '<input type="radio" name="|" value="">', desc: '單選（同 name 為一組）' },
  checkbox: { label: 'type=checkbox', day: 9, snippet: '<input type="checkbox" name="|" value="">', desc: '多選' },
  range:    { label: 'type=range', day: 9, snippet: '<input type="range" min="0" max="100" step="10">\n|', desc: '滑條：min / max / step' },
  date:     { label: 'type=date',  day: 9, snippet: '<input type="date" name="|">', desc: '日期欄位' },
  select:   { label: '<select>',   day: 9, snippet: '<select name="|">\n  \n</select>', desc: '下拉式清單' },
  option:   { label: '<option>',   day: 9, snippet: '<option value="|"></option>', desc: '下拉選項' },
  textarea: { label: '<textarea>', day: 9, snippet: '<textarea rows="3" cols="30">|</textarea>', desc: '多行文字框' },
  fieldset: { label: '<fieldset>', day: 9, snippet: '<fieldset>\n  <legend>|</legend>\n  \n</fieldset>', desc: '把欄位框成一組，legend 是組名' },
  required: { label: 'required',   day: 9, snippet: ' required|', desc: '必填（屬性）' },
  placeholder: { label: 'placeholder', day: 9, snippet: ' placeholder="|"', desc: '欄位內的提示文字（屬性）' },
  submit:   { label: 'type=submit', day: 9, snippet: '<input type="submit" value="送出">\n|', desc: '送出按鈕' },
  iframe:   { label: '<iframe>',   day: 9, snippet: '<iframe src="|" width="300" height="160" sandbox></iframe>', desc: '內嵌窗格，sandbox 安全控管' },

  /* ---------- Day 10：CSS (CH6) ---------- */
  style:    { label: '<style>',     day: 10, snippet: '<style>\n  |\n</style>', desc: '內嵌 CSS 樣式（放在 head）' },
  link:     { label: '<link>',      day: 10, snippet: '<link rel="stylesheet" href="|">', desc: '連結外部 CSS 檔（推薦）' },
  sattr:    { label: 'style=""',    day: 10, snippet: ' style="|"', desc: '行內樣式（屬性）' },
  classattr:{ label: 'class=""',    day: 10, snippet: ' class="|"', desc: '幫元素加上類別（屬性）' },
  selType:  { label: 'h1 { }',      day: 10, snippet: 'h1 {\n    |\n  }', desc: '元素選擇器' },
  selClass: { label: '.類別 { }',    day: 10, snippet: '.|  {\n    \n  }', desc: '類別選擇器' },
  selId:    { label: '#id { }',     day: 10, snippet: '#| {\n    \n  }', desc: '識別碼選擇器' },
  hover:    { label: 'a:hover',     day: 10, snippet: 'a:hover {\n    |\n  }', desc: '虛擬類別：滑鼠移上去' },
  color:    { label: 'color',       day: 10, snippet: 'color: |;', desc: '文字顏色（名稱 / #16進位 / rgb()）' },
  fontsize: { label: 'font-size',   day: 10, snippet: 'font-size: |px;', desc: '字型大小' },
  fontweight:{ label: 'font-weight', day: 10, snippet: 'font-weight: |bold;', desc: '字型粗細 (100~900)' },
  textalign:{ label: 'text-align',  day: 10, snippet: 'text-align: |center;', desc: '文字對齊' },
  bgcolor:  { label: 'background',  day: 10, snippet: 'background-color: |;', desc: '背景顏色' },
  bgimage:  { label: 'bg-image',    day: 10, snippet: 'background: url(images/sample.png) |no-repeat center;', desc: '背景圖片、重複方式與位置' }
};

/* 每一個關卡的起始骨架（Day 2 之後共用） */
var SKELETON = '<!DOCTYPE html>\n<html lang="zh-Hant">\n<head>\n  <meta charset="UTF-8">\n  <title>我的網頁</title>\n</head>\n<body>\n  |\n</body>\n</html>';

function _q(doc, sel) { return doc.querySelector(sel); }
function _n(doc, sel) { return doc.querySelectorAll(sel).length; }
function _txt(el) { return el ? el.textContent.trim().length > 0 : false; }
function _css(doc) {
  var s = '';
  doc.querySelectorAll('style').forEach(function (x) { s += x.textContent + '\n'; });
  return s;
}

var LEVELS = [
  { day: 1, chapter: 'CH1 · CH2-1', title: 'HTML 文件骨架', map: '入口大廳', theme: 'lobby',
    lesson: [
      '歡迎來到<b>標籤小鎮</b>！網頁由三種技術組成：<b>HTML</b> 負責內容結構、<b>CSS</b> 負責外觀、<b>JavaScript</b> 負責互動。',
      '每份 HTML 文件都有固定骨架：<code>&lt;!DOCTYPE html&gt;</code> 宣告文件類型，<code>&lt;html&gt;</code> 包住全部，裡面分成 <code>&lt;head&gt;</code>（給瀏覽器的資訊）與 <code>&lt;body&gt;</code>（真正顯示的內容）。',
      '<code>&lt;meta charset="UTF-8"&gt;</code> 設定編碼，避免中文變亂碼；<code>&lt;title&gt;</code> 是分頁上的標題。',
      '任務：把標籤箱依序搬上輸送帶，組出完整骨架，並在 body 裡打一句自我介紹。'
    ],
    starter: '|',
    checks: [
      { t: '第一行宣告 <!DOCTYPE html>', f: function (d, s) { return /^\s*<!doctype html>/i.test(s); } },
      { t: '有 <html> 開始與結束標籤', f: function (d, s) { return /<html[\s>]/i.test(s) && /<\/html>/i.test(s); } },
      { t: '<head> 寫在 <body> 前面', f: function (d, s) { var h = s.search(/<head[\s>]/i), b = s.search(/<body[\s>]/i); return h > -1 && b > h; } },
      { t: 'head 中有 <meta charset>', f: function (d, s) { return /<meta[^>]*charset/i.test(s); } },
      { t: '<title> 有文字', f: function (d) { return d.title.trim().length > 0; } },
      { t: 'body 中有一句話', f: function (d, s) { return /<body[\s>]/i.test(s) && d.body.textContent.trim().length > 0; } }
    ]
  },
  { day: 2, chapter: 'CH2-2', title: '文字段落與標題', map: '文字教室', theme: 'classroom',
    lesson: [
      '<code>&lt;h1&gt;</code> ~ <code>&lt;h6&gt;</code> 是六層標題，數字越小越重要；<code>&lt;p&gt;</code> 是段落。',
      'HTML 會把多個空白和換行合併成一個空白，所以要換行請用 <code>&lt;br&gt;</code>；要畫分隔線用 <code>&lt;hr&gt;</code>。這兩個是<b>單邊標籤</b>，沒有結束標籤。',
      '<code>&lt;!-- 註解 --&gt;</code> 只給寫程式的人看，瀏覽器不會顯示。',
      '任務：寫一篇「我的自我介紹」：一個 h1、一個小標題、至少兩段文字、一個換行、一條分隔線，再留一句註解。'
    ],
    starter: SKELETON,
    checks: [
      { t: '有 <h1> 大標題', f: function (d) { return _txt(_q(d, 'h1')); } },
      { t: '有 <h2> 或 <h3> 小標題', f: function (d) { return _txt(_q(d, 'h2, h3')); } },
      { t: '至少兩個 <p> 段落', f: function (d) { return Array.prototype.filter.call(d.querySelectorAll('p'), _txt).length >= 2; } },
      { t: '使用 <br> 換行', f: function (d) { return !!_q(d, 'br'); } },
      { t: '使用 <hr> 分隔線', f: function (d) { return !!_q(d, 'hr'); } },
      { t: '寫一段 <!-- 註解 -->', f: function (d, s) { return /<!--[\s\S]*?-->/.test(s); } }
    ]
  },
  { day: 3, chapter: 'CH2-3', title: '強調文字與特殊字元', map: '印刷工坊', theme: 'press',
    lesson: [
      '<b>語意強調</b>：<code>&lt;strong&gt;</code> 表示極重要、<code>&lt;em&gt;</code> 表示強調、<code>&lt;mark&gt;</code> 像螢光筆。',
      '<b>單純視覺</b>：<code>&lt;b&gt;</code> 粗體、<code>&lt;i&gt;</code> 斜體、<code>&lt;u&gt;</code> 底線。標籤可以疊在一起使用。',
      '<code>&lt;code&gt;</code> 標示程式碼；<code>&lt;pre&gt;</code> 保留原始的空白與換行。',
      '想在網頁上顯示 &lt; 符號，要寫成 <code>&amp;lt;</code>；&gt; 寫成 <code>&amp;gt;</code>；<code>&amp;nbsp;</code> 是不會被合併的空白。',
      '任務：寫一段讀書筆記，把重點標起來，並用 pre + code 展示一行 HTML 程式。'
    ],
    starter: SKELETON.replace('|', '<h1>讀書筆記</h1>\n  <p>|</p>'),
    checks: [
      { t: '用 <strong> 標出重要內容', f: function (d) { return _txt(_q(d, 'strong')); } },
      { t: '用 <em> 強調', f: function (d) { return _txt(_q(d, 'em')); } },
      { t: '用 <mark> 畫螢光筆', f: function (d) { return _txt(_q(d, 'mark')); } },
      { t: '使用 <b>、<i> 或 <u> 其中一個', f: function (d) { return _txt(_q(d, 'b, i, u')); } },
      { t: '<pre> 裡面放 <code>', f: function (d) { return !!_q(d, 'pre code, code pre'); } },
      { t: '使用 &lt; 或 &gt; 特殊字元', f: function (d, s) { return /&(lt|gt);/.test(s); } }
    ]
  },
  { day: 4, chapter: 'CH2-4', title: '文件的組織架構', map: '城鎮廣場', theme: 'plaza',
    lesson: [
      'HTML5 提供<b>語意標籤</b>，讓瀏覽器和搜尋引擎看懂網頁結構：',
      '<code>&lt;header&gt;</code> 頁首、<code>&lt;nav&gt;</code> 導覽、<code>&lt;article&gt;</code> 獨立完整的文章、<code>&lt;section&gt;</code> 文章中的段落、<code>&lt;aside&gt;</code> 附屬內容、<code>&lt;footer&gt;</code> 頁尾。',
      '這些標籤看起來和 div 一樣，但「有意義」，就像小鎮的建築都掛上了招牌。',
      '任務：蓋出一個部落格頁面：header 在最上面、footer 在最下面，article 裡至少有一個 section。'
    ],
    starter: SKELETON,
    checks: [
      { t: '有 <header>', f: function (d) { return !!_q(d, 'header'); } },
      { t: '有 <nav>', f: function (d) { return !!_q(d, 'nav'); } },
      { t: '<article> 裡有 <section>', f: function (d) { return !!_q(d, 'article section'); } },
      { t: '有 <aside>', f: function (d) { return !!_q(d, 'aside'); } },
      { t: '有 <footer>', f: function (d) { return !!_q(d, 'footer'); } },
      { t: 'header 在 footer 前面', f: function (d, s) { var h = s.search(/<header/i), f = s.search(/<footer/i); return h > -1 && f > h; } }
    ]
  },
  { day: 5, chapter: 'CH3-1 ~ 3-3', title: '圖片與多媒體', map: '小鎮美術館', theme: 'gallery',
    lesson: [
      '<code>&lt;img&gt;</code> 是單邊標籤：<b>src</b> 指定圖檔路徑、<b>alt</b> 是圖片無法顯示時（或給視障者）的文字描述。',
      '路徑分成<b>相對路徑</b>（例如 <code>images/sample.png</code>）與<b>絕對路徑</b>（完整網址）。常用格式：JPEG 相片、PNG 不失真、GIF 256 色。',
      '<code>width</code>、<code>height</code> 可指定圖片大小。<code>&lt;audio&gt;</code>、<code>&lt;video&gt;</code> 播放音訊與影片，加上 <code>controls</code> 才有操控面板，<code>loop</code> 讓它循環播放。',
      '任務：布置你的美術館，放一張有 alt 的圖片、指定尺寸，再加上音訊和影片播放器。'
    ],
    starter: SKELETON.replace('|', '<h1>我的美術館</h1>\n  |'),
    checks: [
      { t: '<img> 有 src', f: function (d) { return !!_q(d, 'img[src]'); } },
      { t: '<img> 有 alt 替代文字', f: function (d) { var i = _q(d, 'img[alt]'); return i && i.getAttribute('alt').trim().length > 0; } },
      { t: '圖片指定 width 或 height', f: function (d) { return !!_q(d, 'img[width], img[height]'); } },
      { t: '<audio> 有 controls', f: function (d) { return !!_q(d, 'audio[controls]'); } },
      { t: '<video> 有 controls', f: function (d) { return !!_q(d, 'video[controls]'); } }
    ]
  },
  { day: 6, chapter: 'CH3-4', title: '超連結', map: '傳送門車站', theme: 'station',
    lesson: [
      '<code>&lt;a href="網址"&gt;文字&lt;/a&gt;</code> 是超連結，就像小鎮的傳送門。',
      'href 可以是完整網址 (https://...)，也可以是<b>相對路徑</b>（例如 <code>index.html</code>）。',
      '<b>文件中的超連結</b>：先幫目的地元素加上 <code>id="intro"</code>，再用 <code>&lt;a href="#intro"&gt;</code> 跳過去。',
      '<code>target="_blank"</code> 在新分頁開啟；<code>download</code> 屬性讓瀏覽器下載檔案。',
      '任務：做一個車站導覽頁，包含外部連結、站內連結、文件內跳轉和下載連結。'
    ],
    starter: SKELETON.replace('|', '<h1>傳送門車站</h1>\n  |'),
    checks: [
      { t: '有連到 https:// 的外部連結', f: function (d) { return !!_q(d, 'a[href^="http"]'); } },
      { t: '外部連結用 target="_blank"', f: function (d) { return !!_q(d, 'a[target="_blank"]'); } },
      { t: '用相對路徑連到 .html 檔', f: function (d) { return Array.prototype.some.call(d.querySelectorAll('a[href]'), function (a) { var h = a.getAttribute('href'); return /\.html?$/i.test(h) && !/^https?:/i.test(h); }); } },
      { t: '<a href="#id"> 跳到同頁的 id', f: function (d) { return Array.prototype.some.call(d.querySelectorAll('a[href^="#"]'), function (a) { var id = a.getAttribute('href').slice(1); return id && d.getElementById(id); }); } },
      { t: '有 download 下載連結', f: function (d) { return !!_q(d, 'a[download]'); } }
    ]
  },
  { day: 7, chapter: 'CH4-1', title: '清單', map: '清單市集', theme: 'market',
    lesson: [
      '<code>&lt;ul&gt;</code> 是無序號清單（圓點），<code>&lt;ol&gt;</code> 是有序號清單（1, 2, 3），每一項都用 <code>&lt;li&gt;</code>。',
      'ol 可以加 <code>start="5"</code> 指定起始編號，加 <code>reversed</code> 讓序號倒數。',
      '把一個清單放進另一個 li 裡，就是<b>多層清單</b>。',
      '任務：在市集寫購物清單（ul）和排行榜（ol），並做出至少一個多層清單。小提示：li 箱子可以重複抓！'
    ],
    starter: SKELETON.replace('|', '<h1>市集清單</h1>\n  |'),
    checks: [
      { t: '<ul> 至少 3 個 <li>', f: function (d) { return Array.prototype.some.call(d.querySelectorAll('ul'), function (u) { return u.querySelectorAll(':scope > li').length >= 3; }); } },
      { t: '<ol> 至少 3 個 <li>', f: function (d) { return Array.prototype.some.call(d.querySelectorAll('ol'), function (u) { return u.querySelectorAll(':scope > li').length >= 3; }); } },
      { t: 'ol 使用 start 或 reversed', f: function (d) { return !!_q(d, 'ol[start], ol[reversed]'); } },
      { t: '做出多層清單 (li 裡面再放清單)', f: function (d) { return !!_q(d, 'li ul, li ol'); } }
    ]
  },
  { day: 8, chapter: 'CH4-2 ~ 4-3', title: '表格', map: '表格圖書館', theme: 'library',
    lesson: [
      '表格由 <code>&lt;table&gt;</code> 包住，每一列是 <code>&lt;tr&gt;</code>，一般儲存格是 <code>&lt;td&gt;</code>，表頭儲存格是 <code>&lt;th&gt;</code>（預設粗體置中）。',
      '<code>&lt;caption&gt;</code> 是表格標題；<code>&lt;thead&gt;</code>、<code>&lt;tbody&gt;</code> 定義表格結構。',
      '<code>colspan="2"</code> 讓儲存格橫跨兩欄，<code>rowspan="2"</code> 讓它縱跨兩列。',
      '任務：做一張課表或借書紀錄表，至少 3 列、有標題列，並用一次跨欄或跨列。'
    ],
    starter: SKELETON.replace('|', '<h1>圖書館借閱表</h1>\n  |'),
    checks: [
      { t: '有 <table>', f: function (d) { return !!_q(d, 'table'); } },
      { t: '有 <caption> 表格標題', f: function (d) { return _txt(_q(d, 'caption')); } },
      { t: '至少 2 個 <th>', f: function (d) { return _n(d, 'th') >= 2; } },
      { t: '至少 3 列 <tr>', f: function (d) { return _n(d, 'tr') >= 3; } },
      { t: '至少 4 個 <td>', f: function (d) { return _n(d, 'td') >= 4; } },
      { t: '使用 colspan 或 rowspan', f: function (d) { return !!_q(d, '[colspan], [rowspan]'); } }
    ]
  },
  { day: 9, chapter: 'CH5', title: '表單與內嵌窗格', map: '表單郵局', theme: 'post',
    lesson: [
      '<code>&lt;form action="..." method="get|post"&gt;</code>：action 是資料要送去的程式，method 決定傳送方式。GET 把資料放在網址上（可分享、可收藏），POST 放在請求內容中。',
      '<code>&lt;input&gt;</code> 靠 type 變身：text、password、email、radio（同 name 為一組單選）、checkbox（多選）、range（滑條，min/max/step）、date、color…',
      '<code>&lt;select&gt;</code> + <code>&lt;option&gt;</code> 是下拉清單，<code>&lt;textarea&gt;</code> 是多行文字框。<code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code> 把欄位框成一組，<code>&lt;label for="id"&gt;</code> 連結說明文字與欄位。',
      '屬性 <code>required</code> 必填、<code>placeholder</code> 提示文字、<code>autofocus</code> 自動取得焦點。<code>&lt;iframe&gt;</code> 可內嵌另一個網頁，<code>sandbox</code> 做安全控管。',
      '任務：做一張「寄信單」表單。'
    ],
    starter: SKELETON.replace('|', '<h1>表單郵局 · 寄信單</h1>\n  |'),
    checks: [
      { t: '有 <form> 並設定 method', f: function (d) { return !!_q(d, 'form[method]'); } },
      { t: '<label for> 對應到欄位 id', f: function (d) { return Array.prototype.some.call(d.querySelectorAll('label[for]'), function (l) { var f = l.getAttribute('for'); return f && d.getElementById(f); }); } },
      { t: '有一個 required 必填欄位', f: function (d) { return !!_q(d, '[required]'); } },
      { t: '有 placeholder 提示文字', f: function (d) { return !!_q(d, '[placeholder]'); } },
      { t: '至少 2 個同組的 radio', f: function (d) { var g = {}, ok = false; d.querySelectorAll('input[type=radio][name]').forEach(function (r) { var n = r.getAttribute('name'); g[n] = (g[n] || 0) + 1; if (n && g[n] >= 2) ok = true; }); return ok; } },
      { t: '<select> 至少 2 個 <option>', f: function (d) { return Array.prototype.some.call(d.querySelectorAll('select'), function (s) { return s.querySelectorAll('option').length >= 2; }); } },
      { t: '<fieldset> 裡有 <legend>', f: function (d) { return _txt(_q(d, 'fieldset legend')); } },
      { t: '有送出按鈕', f: function (d) { return !!_q(d, 'input[type=submit], button'); } }
    ]
  },
  { day: 10, chapter: 'CH6', title: '使用 CSS 妝點網頁', map: 'CSS 設計工作室', theme: 'studio',
    lesson: [
      'CSS 有四種加入方式：<code>&lt;style&gt;</code> 內嵌、<code>style=""</code> 行內、<code>&lt;link rel="stylesheet"&gt;</code> 連結外部檔（最推薦）、<code>@import</code> 匯入。後出現的設定會覆蓋先前的設定。',
      '規則 = 選擇器 { 屬性: 值; }。選擇器有：元素 <code>h1</code>、類別 <code>.note</code>、識別碼 <code>#top</code>、組合 <code>A B</code>、<code>A&gt;B</code>、虛擬類別 <code>a:hover</code>。獨特性：ID &gt; 類別 &gt; 元素。',
      '文字：<code>font-size</code>、<code>font-weight</code>、<code>font-family</code>、<code>text-align</code>、<code>color</code>；背景：<code>background-color</code>、<code>background-image</code>、repeat 與 position。',
      '任務：把原本樸素的名片頁面妝點起來！CSS 屬性箱子要丟進 { } 裡面喔。'
    ],
    starter: '<!DOCTYPE html>\n<html lang="zh-Hant">\n<head>\n  <meta charset="UTF-8">\n  <title>我的名片</title>\n  |\n</head>\n<body>\n  <h1>王小明</h1>\n  <p>網頁設計新手 · 標籤小鎮居民</p>\n  <p>喜歡的標籤：table</p>\n</body>\n</html>',
    checks: [
      { t: '使用 <style> 內嵌樣式', f: function (d) { return !!_q(d, 'style'); } },
      { t: '有元素選擇器規則 (如 h1 { })', f: function (d) { return /(^|[}\s])(h[1-6]|p|body|a|ul|li|table|div|span)\s*\{/.test(_css(d)); } },
      { t: '類別選擇器 .名稱 有套用到元素', f: function (d) { var c = _css(d); return Array.prototype.some.call(d.querySelectorAll('[class]'), function (el) { return Array.prototype.some.call(el.classList, function (k) { return c.indexOf('.' + k) > -1; }); }); } },
      { t: '識別碼選擇器 #id 有套用到元素', f: function (d) { var c = _css(d); return Array.prototype.some.call(d.querySelectorAll('[id]'), function (el) { return c.indexOf('#' + el.id) > -1; }); } },
      { t: '設定文字 color', f: function (d) { return /(^|[;{\s])color\s*:\s*[^;]+/.test(_css(d)); } },
      { t: '設定 font-size 或 font-weight', f: function (d) { return /font-(size|weight)\s*:\s*[^;\s]+/.test(_css(d)); } },
      { t: '設定背景 background', f: function (d) { return /background(-color|-image)?\s*:\s*[^;\s]+/.test(_css(d)); } }
    ]
  }
];

/* 每天地圖上出現的標籤箱：當天新標籤 + 需要用到的舊標籤 */
var LEVEL_TAGS = {
  1: ['doctype', 'html', 'head', 'meta', 'title', 'body'],
  2: ['h1', 'h2', 'h3', 'p', 'br', 'hr', 'comment'],
  3: ['strong', 'em', 'mark', 'b', 'i', 'u', 'code', 'pre', 'lt', 'gt', 'nbsp', 'p'],
  4: ['header', 'nav', 'article', 'section', 'aside', 'footer', 'h1', 'h2', 'p'],
  5: ['img', 'imgsize', 'audio', 'video', 'loop', 'figure', 'h2', 'p'],
  6: ['a', 'ablank', 'id', 'ahash', 'download', 'h2', 'p'],
  7: ['ul', 'ol', 'li', 'start', 'reversed', 'h2'],
  8: ['table', 'caption', 'thead', 'tbody', 'tr', 'th', 'td', 'colspan', 'rowspan'],
  9: ['form', 'fieldset', 'label', 'text', 'email', 'radio', 'checkbox', 'range', 'date', 'select', 'option', 'textarea', 'required', 'placeholder', 'submit', 'iframe'],
  10: ['style', 'link', 'sattr', 'classattr', 'id', 'selType', 'selClass', 'selId', 'hover', 'color', 'fontsize', 'fontweight', 'textalign', 'bgcolor', 'bgimage']
};
