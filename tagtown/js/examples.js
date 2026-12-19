/* =========================================================
   examples.js — 每個標籤箱的「教學預覽」內容
   ex   : 示範程式碼（打字機動畫 + 右側實際執行畫面）
   say  : 預覽卡下方的一句話說明
   use  : 使用情境（閱讀更多）
   attrs: 常用屬性 [屬性, 說明]
   tips : 常見錯誤 / 小技巧
   rel  : 相關標籤
   mdn  : MDN 文件路徑
   ========================================================= */
var MDN_HTML = 'https://developer.mozilla.org/zh-TW/docs/Web/HTML/Element/';
var MDN_CSS = 'https://developer.mozilla.org/zh-TW/docs/Web/CSS/';

var EXAMPLES = {
  /* ================= Day 1 ================= */
  doctype: {
    ex: '<!DOCTYPE html>\n<html>\n<head>\n  <title>HTML5 文件</title>\n</head>\n<body>\n  <p>瀏覽器用標準模式顯示我！</p>\n</body>\n</html>',
    say: '<!DOCTYPE html> 告訴瀏覽器「這是一份 HTML5 文件」，請用標準模式顯示。它不是標籤，是文件類型宣告。',
    use: ['每一份 HTML 檔案的第一行', '少了它，瀏覽器會進入「怪異模式 (Quirks mode)」，排版可能和你想的不一樣'],
    tips: ['一定要放在第一行，前面不能有任何文字', '大小寫都可以，但習慣寫成 <!DOCTYPE html>', 'HTML5 只要這麼短；舊版 HTML4 的宣告很長，不用背'],
    rel: ['html', 'head', 'body'], mdn: 'https://developer.mozilla.org/zh-TW/docs/Glossary/Doctype'
  },
  html: {
    ex: '<!DOCTYPE html>\n<html lang="zh-Hant">\n<head>\n  <title>根元素</title>\n</head>\n<body>\n  <p>html 包住整份文件</p>\n</body>\n</html>',
    say: '<html> 是根元素，整份文件都包在它裡面。lang 屬性告訴瀏覽器和螢幕報讀軟體這頁使用的語言。',
    use: ['每份 HTML 文件都只有一個 <html>', '裡面只放兩個子元素：<head> 和 <body>'],
    attrs: [['lang', '文件語言，繁體中文用 zh-Hant 或 zh-TW，英文用 en']],
    tips: ['記得在最後一行寫 </html> 結束', '設定 lang 有助於搜尋引擎、翻譯與無障礙'],
    rel: ['doctype', 'head', 'body'], mdn: MDN_HTML + 'html'
  },
  head: {
    ex: '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n  <title>看分頁標題！</title>\n</head>\n<body>\n  <p>head 的內容不會顯示在畫面上</p>\n</body>\n</html>',
    say: '<head> 是文件表頭，放的是給瀏覽器看的資訊：編碼、標題、CSS、JavaScript。這些內容不會直接顯示在網頁上。',
    use: ['放 <meta charset> 設定編碼', '放 <title> 設定分頁標題', '放 <style> 或 <link> 載入 CSS', '放 <script> 載入 JavaScript'],
    tips: ['head 一定要在 body 前面', '不要把 <h1>、<p> 這類要顯示的內容放進 head'],
    rel: ['meta', 'title', 'style', 'link'], mdn: MDN_HTML + 'head'
  },
  meta: {
    ex: '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n  <title>UTF-8 編碼</title>\n</head>\n<body>\n  <p>中文、日本語、한국어 都正常 ✔</p>\n</body>\n</html>',
    say: '<meta charset="UTF-8"> 設定文件編碼為 UTF-8，世界上幾乎所有文字都能正確顯示，避免中文變成亂碼。',
    use: ['每份網頁都應該放在 head 最前面', '<meta name="viewport"> 讓手機版正確縮放', '<meta name="description"> 是搜尋結果顯示的網頁描述'],
    attrs: [['charset', '字元編碼，現在一律用 UTF-8'], ['name / content', '成對使用，例如 description、keywords、viewport']],
    tips: ['meta 是單邊標籤，沒有 </meta>', '存檔時編輯器也要選 UTF-8，兩邊一致才不會亂碼'],
    rel: ['head', 'title'], mdn: MDN_HTML + 'meta'
  },
  title: {
    ex: '<!DOCTYPE html>\n<html>\n<head>\n  <title>🐱 我的貓咪日記</title>\n</head>\n<body>\n  <p>看看上方分頁的標題 ↑</p>\n</body>\n</html>',
    say: '<title> 是顯示在瀏覽器分頁上的標題，也是加入書籤和搜尋結果中的標題。看看右邊預覽上方的分頁！',
    use: ['每一頁都要有一個不同、清楚的 title', '搜尋引擎會把它當成搜尋結果的大標題'],
    tips: ['只能放在 <head> 裡面', '一頁只能有一個 title', '不要和 <h1> 搞混：h1 顯示在頁面上，title 顯示在分頁上'],
    rel: ['head', 'h1'], mdn: MDN_HTML + 'title'
  },
  body: {
    ex: '<!DOCTYPE html>\n<html>\n<head>\n  <title>body</title>\n</head>\n<body>\n  <h1>看得見的內容</h1>\n  <p>所有顯示在網頁上的東西都放在 body 裡。</p>\n</body>\n</html>',
    say: '<body> 放的是網頁真正顯示給使用者看的內容：文字、圖片、表格、表單……全部都在這裡。',
    use: ['所有可見的內容都寫在 body 裡', '一份文件只有一個 body'],
    tips: ['body 要寫在 </head> 之後', '記得 </body> 在 </html> 之前'],
    rel: ['head', 'html'], mdn: MDN_HTML + 'body'
  },

  /* ================= Day 2 ================= */
  h1: {
    ex: '<h1>標籤小鎮旅遊指南</h1>\n<p>歡迎來到充滿標籤箱的小鎮！</p>',
    say: '<h1> 是最大、最重要的標題，通常代表整頁的主題。',
    use: ['網頁的主標題、文章標題', '搜尋引擎會特別重視 h1 的內容'],
    tips: ['一頁通常只放一個 h1', '不要因為「想要字大一點」就用 h1，字體大小應該交給 CSS'],
    rel: ['h2', 'h3', 'p'], mdn: MDN_HTML + 'Heading_Elements'
  },
  h2: {
    ex: '<h1>標籤小鎮旅遊指南</h1>\n<h2>必吃美食</h2>\n<p>表格圖書館旁的雞蛋糕</p>\n<h2>必去景點</h2>\n<p>傳送門車站</p>',
    say: '<h2> 是第二層標題，用來把內容分成幾個大段落，就像書的「章」。',
    use: ['文章中的小節標題', '和 h1 搭配建立清楚的大綱'],
    tips: ['標題要照層級使用，不要從 h1 直接跳到 h4'],
    rel: ['h1', 'h3'], mdn: MDN_HTML + 'Heading_Elements'
  },
  h3: {
    ex: '<h1>h1 大標題</h1>\n<h2>h2 章</h2>\n<h3>h3 節</h3>\n<h4>h4</h4>\n<h5>h5</h5>\n<h6>h6 最小</h6>',
    say: 'h1 ~ h6 共有六層標題，數字越小越重要、預設字越大。h3 就是「章」底下的「節」。',
    use: ['h2 底下再細分的小標題', '長文件的多層大綱'],
    tips: ['標題層級代表重要性與結構，不是字體大小'],
    rel: ['h1', 'h2'], mdn: MDN_HTML + 'Heading_Elements'
  },
  p: {
    ex: '<p>這是第一段。\n   HTML 會把多個空白和\n   換行合併成一個空白。</p>\n<p>這是第二段，段落之間會自動空一行。</p>',
    say: '<p> 是段落 (paragraph)。段落前後會自動留白；原始碼中的換行和多個空白都會被合併成一個空白。',
    use: ['一般的文章文字', '說明、介紹、評論等任何一段文字'],
    tips: ['想在段落中換行要用 <br>，直接按 Enter 沒有用', '不要用很多空的 <p></p> 來撐出空白，應該用 CSS'],
    rel: ['br', 'hr', 'h1'], mdn: MDN_HTML + 'p'
  },
  br: {
    ex: '<p>床前明月光，<br>\n疑是地上霜。<br>\n舉頭望明月，<br>\n低頭思故鄉。</p>',
    say: '<br> 是強制換行，是單邊標籤，不需要結束標籤。',
    use: ['詩詞、地址、歌詞這類「一行一行」的內容', '段落中需要換行但不分段的地方'],
    tips: ['不要用一堆 <br> 來製造段落間距，應該分成多個 <p> 或用 CSS', '<br> 和 <br /> 都可以'],
    rel: ['p', 'hr', 'pre'], mdn: MDN_HTML + 'br'
  },
  hr: {
    ex: '<h2>第一章</h2>\n<p>小明來到了標籤小鎮。</p>\n<hr>\n<h2>第二章</h2>\n<p>他抓起了第一個標籤箱。</p>',
    say: '<hr> 畫出一條水平分隔線，表示「主題轉換」。它也是單邊標籤。',
    use: ['文章中場景或主題的轉換', '區隔不同區塊的內容'],
    tips: ['線的顏色、粗細可以用 CSS 修改'],
    rel: ['br', 'p'], mdn: MDN_HTML + 'hr'
  },
  comment: {
    ex: '<!-- 這行是註解，網頁上看不到 -->\n<h1>看得到的標題</h1>\n<!-- TODO：明天加上圖片 -->\n<p>註解只出現在原始碼裡。</p>',
    say: '<!-- 註解 --> 是寫給自己或組員看的筆記，瀏覽器不會顯示出來。',
    use: ['說明這段程式碼的用途', '暫時「關掉」一段程式碼而不刪除', '寫 TODO 提醒自己'],
    tips: ['註解還是看得到原始碼的人都看得到，不要寫密碼！', '註解不能巢狀（註解裡面不能再放註解）'],
    rel: ['p'], mdn: 'https://developer.mozilla.org/zh-TW/docs/Learn/HTML/Introduction_to_HTML/Getting_started#html_comments'
  },

  /* ================= Day 3 ================= */
  strong: {
    ex: '<p>注意：<strong>考試不可以帶手機！</strong></p>\n<p>集合時間是 <strong>早上 8 點</strong>。</p>',
    say: '<strong> 表示「非常重要」的內容，預設以粗體顯示。螢幕報讀軟體也會加重語氣念出來。',
    use: ['警告、注意事項', '最重要的關鍵資訊（時間、地點、金額）'],
    tips: ['只是想要粗體效果時用 <b> 或 CSS；有「重要」的意思才用 strong'],
    rel: ['em', 'b', 'mark'], mdn: MDN_HTML + 'strong'
  },
  em: {
    ex: '<p>我<em>真的</em>很喜歡 HTML。</p>\n<p>是<em>你</em>拿走了我的標籤箱嗎？</p>',
    say: '<em> 是語意上的強調 (emphasis)，就像說話時加重某個字的語氣，預設以斜體顯示。',
    use: ['改變句子語氣或意思的強調', '對話中被特別強調的字'],
    tips: ['em 和 strong 可以疊在一起使用', '單純想要斜體時用 <i>'],
    rel: ['strong', 'i'], mdn: MDN_HTML + 'em'
  },
  mark: {
    ex: '<p>HTML 負責<mark>內容結構</mark>，\nCSS 負責<mark>外觀</mark>。</p>\n<p>搜尋「標籤」：小鎮裡有很多<mark>標籤</mark>箱。</p>',
    say: '<mark> 就像螢光筆，把文字標成黃色底色，表示「這裡值得注意」。',
    use: ['讀書筆記畫重點', '搜尋結果中標出關鍵字'],
    tips: ['底色可以用 CSS 的 background-color 改顏色'],
    rel: ['strong', 'em'], mdn: MDN_HTML + 'mark'
  },
  b: {
    ex: '<p><b>產品名稱：</b>標籤箱</p>\n<p><b>價格：</b>100 元</p>',
    say: '<b> 只是讓文字變粗體 (Bold)，不代表重要性。',
    use: ['表單或清單中的欄位名稱', '純粹視覺上的粗體'],
    tips: ['如果內容「很重要」，請改用 <strong>'],
    rel: ['strong', 'i', 'u'], mdn: MDN_HTML + 'b'
  },
  i: {
    ex: '<p>貓的學名是 <i>Felis catus</i>。</p>\n<p>他心想：<i>今天要搬幾個箱子呢？</i></p>',
    say: '<i> 讓文字變斜體 (Italic)，常用於外文、學名、內心獨白等不同語調的文字。',
    use: ['外文單字、生物學名', '書名、內心獨白'],
    tips: ['需要語意強調時改用 <em>'],
    rel: ['em', 'b', 'u'], mdn: MDN_HTML + 'i'
  },
  u: {
    ex: '<p>這個字拼錯了：<u>recieve</u></p>\n<p>正確是 receive。</p>',
    say: '<u> 幫文字加上底線 (Underline)。',
    use: ['標示拼錯的字', '中文的專有名詞底線'],
    tips: ['網頁上的底線常被誤認為超連結，請少用', '想做出底線效果也可以用 CSS 的 text-decoration'],
    rel: ['b', 'i', 'a'], mdn: MDN_HTML + 'u'
  },
  code: {
    ex: '<p>用 <code>&lt;p&gt;</code> 標籤建立段落。</p>\n<p>在 JS 中輸入 <code>alert("Hi")</code> 試試看。</p>',
    say: '<code> 標示一小段程式碼，預設以等寬字型顯示。',
    use: ['文章中提到的標籤名稱、指令、變數名稱', '和 <pre> 搭配顯示多行程式碼'],
    tips: ['程式碼裡的 < 和 > 要寫成 &lt; &gt;，否則會被當成真的標籤'],
    rel: ['pre', 'lt', 'gt'], mdn: MDN_HTML + 'code'
  },
  pre: {
    ex: '<pre>\n  /\\_/\\\n ( o.o )  空白和換行\n  > ^ <   都會保留！\n</pre>',
    say: '<pre> (preformatted) 會保留原始碼中的空白與換行，照原樣顯示，預設使用等寬字。',
    use: ['多行程式碼（搭配 <code>）', 'ASCII 藝術、需要對齊的文字'],
    tips: ['pre 裡面的 < 還是要寫成 &lt;'],
    rel: ['code', 'br'], mdn: MDN_HTML + 'pre'
  },
  lt: {
    ex: '<p>3 &lt; 5</p>\n<p>段落標籤寫成 &lt;p&gt;</p>\n<p>直接寫 <p> 會怎樣？</p>',
    say: '&lt; 會顯示成「<」。因為 < 是標籤的開頭，想在網頁上顯示這個符號，就要用特殊字元。',
    use: ['教學文件中顯示 HTML 標籤', '數學式中的小於符號'],
    tips: ['特殊字元以 & 開頭、; 結尾，不要漏掉分號', '常用：&lt; &gt; &amp; &nbsp; &copy;'],
    rel: ['gt', 'nbsp', 'code'], mdn: 'https://developer.mozilla.org/zh-TW/docs/Glossary/Entity'
  },
  gt: {
    ex: '<p>10 &gt; 3</p>\n<p>&lt;h1&gt;標題&lt;/h1&gt;</p>',
    say: '&gt; 會顯示成「>」(Greater Than)，常和 &lt; 一起用來顯示標籤。',
    use: ['顯示 HTML 原始碼', '數學式中的大於符號'],
    tips: ['寫成 &gt; 而不是 &gt（要有分號）'],
    rel: ['lt', 'nbsp'], mdn: 'https://developer.mozilla.org/zh-TW/docs/Glossary/Entity'
  },
  nbsp: {
    ex: '<p>一般空白：A     B</p>\n<p>nbsp：A&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;B</p>',
    say: '&nbsp; 是「不換行空白」(Non-Breaking SPace)，連續好幾個也不會被合併成一個。',
    use: ['需要多個空白的地方', '不希望被拆到兩行的詞，例如「10&nbsp;kg」'],
    tips: ['大量排版空白應該交給 CSS (margin / padding)'],
    rel: ['lt', 'pre'], mdn: 'https://developer.mozilla.org/zh-TW/docs/Glossary/Entity'
  },

  /* ================= Day 4 ================= */
  header: {
    ex: '<header>\n  <h1>🏠 小明的部落格</h1>\n  <p>記錄學網頁的每一天</p>\n</header>\n<p>文章內容…</p>',
    say: '<header> 標示頁首（或某個區塊的開頭），通常放網站名稱、標誌、導覽列。',
    use: ['網站最上方的標誌與名稱', 'article 開頭的標題與作者資訊'],
    tips: ['header 和 head 不一樣！head 是給瀏覽器的資訊，header 是看得到的頁首', '一頁可以有多個 header（例如每篇文章各一個）'],
    rel: ['nav', 'footer', 'article'], mdn: MDN_HTML + 'header'
  },
  nav: {
    ex: '<nav>\n  <a href="#">首頁</a> |\n  <a href="#">文章</a> |\n  <a href="#">關於我</a>\n</nav>',
    say: '<nav> 是導覽 (Navigation) 區，放主要的網站連結。',
    use: ['網站主選單', '文章目錄、麵包屑導覽'],
    tips: ['不是每一組連結都要放 nav，主要的導覽才需要'],
    rel: ['header', 'a', 'ul'], mdn: MDN_HTML + 'nav'
  },
  article: {
    ex: '<article>\n  <h2>第一次搬標籤箱</h2>\n  <p>今天我學會了 h1 和 p……</p>\n</article>\n<article>\n  <h2>表格好難</h2>\n  <p>rowspan 讓我頭好痛……</p>\n</article>',
    say: '<article> 是一段「獨立完整」的內容，就算單獨拿出來也看得懂。',
    use: ['部落格文章、新聞', '論壇貼文、商品卡片'],
    tips: ['判斷方式：這段內容能不能單獨分享給別人？可以就用 article'],
    rel: ['section', 'aside', 'header'], mdn: MDN_HTML + 'article'
  },
  section: {
    ex: '<article>\n  <h2>台南兩日遊</h2>\n  <section>\n    <h3>第一天</h3>\n    <p>赤崁樓、吃牛肉湯</p>\n  </section>\n  <section>\n    <h3>第二天</h3>\n    <p>安平古堡</p>\n  </section>\n</article>',
    say: '<section> 表示文件或文章中的一個段落區塊，通常有自己的標題。',
    use: ['把 article 分成幾個主題段落', '首頁上的不同區塊（服務、作品、聯絡）'],
    tips: ['每個 section 最好都有一個 h2~h6 標題', '只是為了加 CSS 而包一層時，用 div 就好'],
    rel: ['article', 'h2'], mdn: MDN_HTML + 'section'
  },
  aside: {
    ex: '<article>\n  <h2>學 CSS 的心得</h2>\n  <p>選擇器真好用……</p>\n</article>\n<aside>\n  <h3>📌 延伸閱讀</h3>\n  <p>標籤圖鑑 Day 10</p>\n</aside>',
    say: '<aside> 放的是和主文相關、但不是主要內容的「附屬資訊」。',
    use: ['側邊欄、延伸閱讀', '廣告、作者簡介、小知識'],
    tips: ['aside 預設不會跑到旁邊，位置要用 CSS 排'],
    rel: ['article', 'section'], mdn: MDN_HTML + 'aside'
  },
  footer: {
    ex: '<p>網頁內容……</p>\n<footer>\n  <hr>\n  <p>© 2026 標籤小鎮 · 聯絡我們</p>\n</footer>',
    say: '<footer> 是頁尾，通常放版權、聯絡資訊、相關連結。',
    use: ['網站最下方的版權宣告', '文章結尾的作者、發布日期'],
    tips: ['&copy; 會顯示成 © 符號'],
    rel: ['header', 'nav'], mdn: MDN_HTML + 'footer'
  },

  /* ================= Day 5 ================= */
  img: {
    ex: '<img src="images/sample.png"\n     alt="山與樹的像素風景"\n     width="240">\n<p>↑ 圖片無法顯示時會出現 alt 文字</p>',
    say: '<img> 插入圖片，src 是圖檔路徑、alt 是替代文字。它是單邊標籤。',
    use: ['照片、插圖、圖示、標誌', '搭配 <a> 做成可點的圖片連結'],
    attrs: [['src', '圖片路徑（相對路徑 images/a.png 或完整網址）'], ['alt', '替代文字，給視障者與圖片載入失敗時'], ['width / height', '寬與高（像素）']],
    tips: ['一定要寫 alt，這是無障礙的基本', 'JPEG 適合照片、PNG 不失真、GIF 只有 256 色', '路徑大小寫要一致，上傳到伺服器後才不會破圖'],
    rel: ['imgsize', 'figure', 'a'], mdn: MDN_HTML + 'img'
  },
  imgsize: {
    ex: '<img src="images/sample.png" alt="原寸" width="160">\n<img src="images/sample.png" alt="縮小" width="80">\n<img src="images/sample.png" alt="變形" width="160" height="40">',
    say: 'width 和 height 屬性指定圖片寬高（像素）。只設定一邊時，另一邊會按比例縮放。',
    use: ['讓圖片顯示成固定大小', '預先保留圖片空間，避免載入時版面跳動'],
    tips: ['兩邊都設而且比例不對，圖片會變形（看第三張）', '數值不用寫 px'],
    rel: ['img'], mdn: MDN_HTML + 'img#attr-width'
  },
  audio: {
    ex: '<p>🎵 小鎮主題曲</p>\n<audio src="music.mp3" controls>\n  你的瀏覽器不支援 audio\n</audio>',
    say: '<audio> 播放音訊，加上 controls 才會出現播放／暫停／音量的操控面板。（示範沒有真的音檔）',
    use: ['背景音樂、Podcast', '語言學習的發音'],
    attrs: [['controls', '顯示操控面板'], ['autoplay', '自動播放（Chrome 通常會擋）'], ['loop', '循環播放'], ['muted', '靜音']],
    tips: ['常用格式：mp3、ogg、wav', '標籤中間的文字只有在瀏覽器不支援時才會出現'],
    rel: ['video', 'loop'], mdn: MDN_HTML + 'audio'
  },
  video: {
    ex: '<video src="movie.mp4" controls\n       width="280" poster="images/sample.png">\n  你的瀏覽器不支援 video\n</video>',
    say: '<video> 播放影片，controls 顯示操控面板，poster 指定影片播放前的封面圖。',
    use: ['教學影片、產品介紹', '首頁的背景影片（muted + autoplay + loop）'],
    attrs: [['controls', '操控面板'], ['width / height', '大小'], ['poster', '封面圖片'], ['autoplay / muted / loop', '自動播放／靜音／循環']],
    tips: ['主流格式：MP4 (H.264)、WebM', 'YouTube 影片要用 YouTube 提供的 <iframe> 內嵌'],
    rel: ['audio', 'iframe'], mdn: MDN_HTML + 'video'
  },
  loop: {
    ex: '<audio src="music.mp3" controls loop></audio>\n<p>loop：播完會自動重新開始</p>',
    say: 'loop 是一個「布林屬性」，只要寫上去就代表開啟，讓音訊或影片播完後重新播放。',
    use: ['背景音樂', '首頁循環播放的短影片'],
    tips: ['布林屬性不用寫值：寫 loop 就好，不用 loop="true"'],
    rel: ['audio', 'video'], mdn: MDN_HTML + 'audio#attr-loop'
  },
  figure: {
    ex: '<figure>\n  <img src="images/sample.png" alt="風景" width="200">\n  <figcaption>圖 1：小鎮外的山</figcaption>\n</figure>',
    say: '<figure> 把圖片和它的說明 <figcaption> 組在一起，成為一個完整的「圖」。',
    use: ['報告、文章中有編號的圖', '照片加上拍攝說明'],
    tips: ['figcaption 可以放在 figure 的最前面或最後面'],
    rel: ['img'], mdn: MDN_HTML + 'figure'
  },

  /* ================= Day 6 ================= */
  a: {
    ex: '<p>去 <a href="https://www.w3schools.com">W3Schools</a> 查語法</p>\n<p>回到 <a href="index.html">首頁</a></p>',
    say: '<a> 是超連結 (anchor)，href 指定要去的地方，標籤中間的文字就是可以點的部分。',
    use: ['連到其他網站（絕對路徑 https://…）', '連到自己網站的其他頁（相對路徑 about.html）', '寄信 mailto:、打電話 tel:'],
    attrs: [['href', '連結目的地'], ['target', '在哪裡開啟，_blank 為新分頁'], ['download', '下載而不是開啟']],
    tips: ['外部網址要寫 https://，不然會被當成相對路徑', '連結文字要說清楚，避免整頁都是「點這裡」'],
    rel: ['ablank', 'ahash', 'download'], mdn: MDN_HTML + 'a'
  },
  ablank: {
    ex: '<a href="https://developer.mozilla.org" target="_blank">\n  在新分頁開啟 MDN ↗\n</a>\n<p>_self（預設）會在原本的分頁開啟</p>',
    say: 'target="_blank" 讓連結在新分頁開啟，使用者不會離開你的網站。',
    use: ['連到外部網站', '開啟 PDF、參考資料'],
    attrs: [['_blank', '新分頁／新視窗'], ['_self', '目前視窗（預設）'], ['iframe 的 name', '在指定的 iframe 裡開啟']],
    tips: ['站內連結通常不要用 _blank，會讓使用者開一堆分頁'],
    rel: ['a', 'iframe'], mdn: MDN_HTML + 'a#attr-target'
  },
  id: {
    ex: '<h2 id="food">美食</h2>\n<p>雞蛋糕、牛肉湯</p>\n<style>#food { color: crimson; }</style>',
    say: 'id 幫元素取一個「全頁唯一」的名字，可以當文件內連結的目的地，也可以讓 CSS 和 JavaScript 找到它。',
    use: ['文件中的超連結目的地 (#id)', 'CSS 的 #id 選擇器', 'label 的 for 對應欄位'],
    tips: ['同一頁 id 不能重複', '不能有空白，建議用英文小寫和 -'],
    rel: ['ahash', 'selId', 'label'], mdn: 'https://developer.mozilla.org/zh-TW/docs/Web/HTML/Global_attributes/id'
  },
  ahash: {
    ex: '<a href="#end">⬇ 跳到最下面</a>\n<p style="height:260px">很長很長的內容……</p>\n<h2 id="end">🎉 這裡是最下面</h2>\n<a href="#">⬆ 回到頂端</a>',
    say: 'href="#id" 會跳到同一頁中 id 相同的元素，常用來做目錄或「回到頂端」。點右邊的連結試試看！',
    use: ['長文章的目錄', '回到頂端按鈕', '連到別頁的某段：page.html#id'],
    tips: ['href 的 # 後面要和 id 完全一樣（大小寫也要一樣）', 'href="#" 會回到頁面頂端'],
    rel: ['id', 'a'], mdn: MDN_HTML + 'a#連結到同一頁面中的元素'
  },
  download: {
    ex: '<a href="images/sample.png" download>\n  ⬇ 下載風景圖\n</a>\n<p>加上 download 會下載檔案，而不是開啟它</p>',
    say: 'download 屬性告訴瀏覽器「下載這個檔案」，而不是在瀏覽器中開啟。',
    use: ['提供講義、報名表、圖片下載'],
    tips: ['可以寫 download="新檔名.png" 指定下載後的檔名', '只對同網域的檔案有效'],
    rel: ['a'], mdn: MDN_HTML + 'a#attr-download'
  },

  /* ================= Day 7 ================= */
  ul: {
    ex: '<p>🛒 購物清單</p>\n<ul>\n  <li>牛奶</li>\n  <li>雞蛋</li>\n  <li>標籤箱 ×3</li>\n</ul>',
    say: '<ul> 是無序號清單 (unordered list)，項目前面是圓點，順序不重要。',
    use: ['購物清單、功能列表', '網站導覽選單（搭配 CSS）'],
    tips: ['ul 裡面只能直接放 <li>', '圓點樣式可以用 CSS 的 list-style-type 改成方塊、空心圓'],
    rel: ['ol', 'li'], mdn: MDN_HTML + 'ul'
  },
  ol: {
    ex: '<p>🍜 泡麵步驟</p>\n<ol>\n  <li>燒開水</li>\n  <li>放入麵和調味包</li>\n  <li>等三分鐘</li>\n</ol>',
    say: '<ol> 是有序號清單 (ordered list)，項目會自動編號，順序很重要。',
    use: ['操作步驟、食譜', '排行榜、名次'],
    attrs: [['type', '編號樣式：1、A、a、I、i'], ['start', '起始編號'], ['reversed', '倒數']],
    tips: ['不要自己打「1.」「2.」，交給 ol 自動編號'],
    rel: ['ul', 'li', 'start', 'reversed'], mdn: MDN_HTML + 'ol'
  },
  li: {
    ex: '<ul>\n  <li>水果\n    <ul>\n      <li>蘋果</li>\n      <li>香蕉</li>\n    </ul>\n  </li>\n  <li>飲料</li>\n</ul>',
    say: '<li> 是清單項目 (list item)。在 li 裡面再放一個清單，就是多層清單。',
    use: ['ul 和 ol 的每一個項目', '多層清單：在 li 裡面再放 ul/ol'],
    tips: ['多層清單要放在 <li> 裡面，不是直接放在 ul 裡', 'li 箱子可以重複抓很多次'],
    rel: ['ul', 'ol'], mdn: MDN_HTML + 'li'
  },
  start: {
    ex: '<p>前三名在上一頁，接著是：</p>\n<ol start="4">\n  <li>小華</li>\n  <li>小美</li>\n  <li>小明</li>\n</ol>',
    say: 'start 屬性指定 <ol> 從第幾號開始編。',
    use: ['清單被分成兩段時接續編號', '排行榜從第 4 名繼續'],
    tips: ['也可以用 <li value="10"> 直接指定某一項的編號'],
    rel: ['ol', 'reversed'], mdn: MDN_HTML + 'ol#attr-start'
  },
  reversed: {
    ex: '<p>🚀 發射倒數</p>\n<ol reversed>\n  <li>準備</li>\n  <li>點火</li>\n  <li>升空！</li>\n</ol>',
    say: 'reversed 讓 <ol> 的編號倒過來（3、2、1），是布林屬性。',
    use: ['倒數計時', '「十大」排行榜從第 10 名往前介紹'],
    tips: ['可以和 start 一起用：<ol reversed start="10">'],
    rel: ['ol', 'start'], mdn: MDN_HTML + 'ol#attr-reversed'
  },

  /* ================= Day 8 ================= */
  table: {
    ex: '<table border="1">\n  <tr><th>書名</th><th>作者</th></tr>\n  <tr><td>HTML 入門</td><td>小標</td></tr>\n  <tr><td>CSS 魔法</td><td>小樣</td></tr>\n</table>',
    say: '<table> 建立表格，由「列」<tr> 組成，每一列裡面放儲存格 <th> 或 <td>。',
    use: ['課表、成績單、價目表', '任何「欄 × 列」的資料'],
    attrs: [['border', '框線粗細（舊寫法，建議改用 CSS）']],
    tips: ['表格是用來放資料的，不建議拿來排版', '每一列的格數要一致（跨欄的要算進去）'],
    rel: ['tr', 'th', 'td', 'caption'], mdn: MDN_HTML + 'table'
  },
  caption: {
    ex: '<table border="1">\n  <caption>📚 本週借閱排行</caption>\n  <tr><th>書名</th><th>次數</th></tr>\n  <tr><td>HTML 入門</td><td>12</td></tr>\n</table>',
    say: '<caption> 是表格的標題，預設顯示在表格上方。',
    use: ['說明這張表格在講什麼', '報告中的「表 1：…」'],
    tips: ['caption 必須是 <table> 裡的第一個元素'],
    rel: ['table'], mdn: MDN_HTML + 'caption'
  },
  thead: {
    ex: '<table border="1">\n  <thead>\n    <tr><th>星期</th><th>課程</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>一</td><td>網頁設計</td></tr>\n    <tr><td>二</td><td>供應鏈</td></tr>\n  </tbody>\n</table>',
    say: '<thead> 把表格的標題列包起來，定義「表頭區」。',
    use: ['讓結構更清楚，CSS 可以分別設定表頭樣式', '列印長表格時，表頭會在每一頁重複'],
    tips: ['順序：caption → thead → tbody → tfoot'],
    rel: ['tbody', 'th'], mdn: MDN_HTML + 'thead'
  },
  tbody: {
    ex: '<table border="1">\n  <thead><tr><th>品項</th><th>價格</th></tr></thead>\n  <tbody>\n    <tr><td>雞蛋糕</td><td>50</td></tr>\n    <tr><td>牛肉湯</td><td>120</td></tr>\n  </tbody>\n  <tfoot><tr><td>合計</td><td>170</td></tr></tfoot>\n</table>',
    say: '<tbody> 包住表格的主要資料列；<tfoot> 則放合計等表尾資訊。',
    use: ['區分表頭、資料、表尾', '用 CSS 只幫資料列加斑馬紋'],
    tips: ['沒寫 tbody 時瀏覽器也會自動加上'],
    rel: ['thead', 'tr'], mdn: MDN_HTML + 'tbody'
  },
  tr: {
    ex: '<table border="1">\n  <tr><td>第 1 列</td><td>A</td></tr>\n  <tr><td>第 2 列</td><td>B</td></tr>\n  <tr><td>第 3 列</td><td>C</td></tr>\n</table>',
    say: '<tr> 是表格的一「列」(table row)，橫的一排。',
    use: ['每一筆資料就是一個 tr'],
    tips: ['tr 裡面只能放 th 或 td，不能直接放文字'],
    rel: ['td', 'th', 'table'], mdn: MDN_HTML + 'tr'
  },
  th: {
    ex: '<table border="1">\n  <tr><th>姓名</th><th>分數</th></tr>\n  <tr><td>小明</td><td>95</td></tr>\n</table>',
    say: '<th> 是表頭儲存格 (table header)，預設粗體、置中，說明這一欄或這一列是什麼。',
    use: ['表格第一列的欄位名稱', '第一欄的列標題'],
    tips: ['th 有語意，螢幕報讀軟體會用它來說明每一格資料'],
    rel: ['td', 'thead'], mdn: MDN_HTML + 'th'
  },
  td: {
    ex: '<table border="1">\n  <tr><td>🍎</td><td>🍌</td><td>🍇</td></tr>\n  <tr><td>蘋果</td><td>香蕉</td><td>葡萄</td></tr>\n</table>',
    say: '<td> 是一般的資料儲存格 (table data)。',
    use: ['表格中的每一格資料'],
    tips: ['空的儲存格也要寫 <td></td>，不然格子會少一格'],
    rel: ['th', 'tr', 'colspan'], mdn: MDN_HTML + 'td'
  },
  colspan: {
    ex: '<table border="1">\n  <tr><th colspan="3">一年級成績</th></tr>\n  <tr><td>國</td><td>英</td><td>數</td></tr>\n  <tr><td>90</td><td>85</td><td>100</td></tr>\n</table>',
    say: 'colspan="3" 讓一個儲存格橫向合併 3 欄 (column span)。',
    use: ['跨好幾欄的大標題', '表尾的「合計」欄'],
    tips: ['跨了幾欄，那一列就要少寫幾個儲存格'],
    rel: ['rowspan', 'td', 'th'], mdn: MDN_HTML + 'td#attr-colspan'
  },
  rowspan: {
    ex: '<table border="1">\n  <tr><th rowspan="2">上午</th><td>網頁設計</td></tr>\n  <tr><td>供應鏈</td></tr>\n  <tr><th>下午</th><td>化學</td></tr>\n</table>',
    say: 'rowspan="2" 讓一個儲存格縱向合併 2 列 (row span)。',
    use: ['課表中連堂的課', '同一類別有好幾筆資料'],
    tips: ['被跨過的下一列要少寫一格', '先在紙上畫格子，再寫程式比較不會錯'],
    rel: ['colspan', 'td'], mdn: MDN_HTML + 'td#attr-rowspan'
  },

  /* ================= Day 9 ================= */
  form: {
    ex: '<form action="#" method="get">\n  <input type="text" name="q"\n         placeholder="搜尋標籤">\n  <input type="submit" value="搜尋">\n</form>',
    say: '<form> 把輸入欄位包起來。action 是資料要送去的程式，method 是傳送方式。',
    use: ['登入、註冊、搜尋、問卷、訂購單'],
    attrs: [['action', '資料送到哪個伺服器程式'], ['method', 'get：資料放在網址上（可分享、可收藏）；post：放在請求內容中（適合密碼、大量資料）'], ['name', '表單名稱']],
    tips: ['所有 input 都要放在 form 裡面才會一起送出', '欄位要有 name，伺服器才收得到資料'],
    rel: ['text', 'submit', 'label'], mdn: MDN_HTML + 'form'
  },
  label: {
    ex: '<label for="nick">暱稱：</label>\n<input type="text" id="nick">\n<p>👆 點「暱稱」文字，游標會跳進欄位</p>',
    say: '<label> 是欄位的說明文字。for 屬性對應到欄位的 id，點文字就能選到欄位。',
    use: ['每個輸入欄位的名稱', '讓小小的 radio、checkbox 更好點'],
    tips: ['另一種寫法：把 input 直接包在 label 裡面', 'for 的值要和 input 的 id 一模一樣'],
    rel: ['text', 'id', 'radio'], mdn: MDN_HTML + 'label'
  },
  text: {
    ex: '<label>帳號 <input type="text" name="user"></label><br>\n<label>密碼 <input type="password" name="pw"></label>',
    say: 'type="text" 是一般的單行文字欄位；type="password" 輸入的字會變成圓點。',
    use: ['姓名、帳號、地址', '密碼欄用 password'],
    attrs: [['name', '欄位名稱（送出時用）'], ['value', '預設值'], ['size', '欄位寬度（字數）'], ['maxlength', '最多幾個字']],
    tips: ['input 是單邊標籤', 'password 只是畫面上隱藏，傳送時一定要用 https'],
    rel: ['label', 'email', 'placeholder'], mdn: MDN_HTML + 'input/text'
  },
  email: {
    ex: '<form>\n  <input type="email" placeholder="you@mail.com" required>\n  <input type="tel" placeholder="0912-345-678">\n  <input type="number" min="1" max="10">\n  <input type="submit">\n</form>',
    say: 'type="email" 只接受 email 格式，送出時瀏覽器會自動檢查。手機上還會跳出有 @ 的鍵盤。',
    use: ['email 欄位', '同類型：tel 電話、number 數字、url 網址'],
    tips: ['瀏覽器檢查只是第一道防線，伺服器端還是要再驗證一次'],
    rel: ['text', 'required'], mdn: MDN_HTML + 'input/email'
  },
  radio: {
    ex: '<p>你最喜歡的標籤？</p>\n<label><input type="radio" name="fav" value="h1"> h1</label>\n<label><input type="radio" name="fav" value="table"> table</label>\n<label><input type="radio" name="fav" value="form" checked> form</label>',
    say: 'type="radio" 是單選鈕，name 相同的會變成一組，同一組只能選一個。',
    use: ['性別、程度、付款方式等「多選一」'],
    attrs: [['name', '同一組要相同'], ['value', '送出的值'], ['checked', '預設選取']],
    tips: ['name 不一樣的話，每個都能被選，就失去單選的意義了'],
    rel: ['checkbox', 'label'], mdn: MDN_HTML + 'input/radio'
  },
  checkbox: {
    ex: '<p>你會哪些技術？（可複選）</p>\n<label><input type="checkbox" name="skill" value="html" checked> HTML</label>\n<label><input type="checkbox" name="skill" value="css"> CSS</label>\n<label><input type="checkbox" name="skill" value="js"> JS</label>',
    say: 'type="checkbox" 是核取方塊，可以複選，也可以一個都不選。',
    use: ['興趣、技能等「可複選」問題', '「我同意服務條款」的單一勾選'],
    tips: ['同一組通常用相同 name，伺服器會收到多個值'],
    rel: ['radio', 'label'], mdn: MDN_HTML + 'input/checkbox'
  },
  range: {
    ex: '<label>音量 <input type="range" min="0" max="100"\n  step="10" value="60"></label>\n<br>\n<label>顏色 <input type="color" value="#6c5ce7"></label>',
    say: 'type="range" 是滑條，min 最小值、max 最大值、step 每格的增減。旁邊順便示範 type="color" 選色器。',
    use: ['音量、亮度、價格區間', '不需要精確數字的輸入'],
    attrs: [['min', '最小值（預設 0）'], ['max', '最大值（預設 100）'], ['step', '每格增減（預設 1）']],
    tips: ['滑條不會顯示目前數字，需要時可以用 JavaScript 顯示出來'],
    rel: ['date', 'text'], mdn: MDN_HTML + 'input/range'
  },
  date: {
    ex: '<label>日期 <input type="date"></label><br>\n<label>時間 <input type="time"></label><br>\n<label>月份 <input type="month"></label>',
    say: 'type="date" 會出現月曆讓使用者選日期。同類還有 time、datetime-local、month、week。',
    use: ['生日、預約日期、截止日'],
    tips: ['送出的格式固定是 YYYY-MM-DD', '時間顯示 12 或 24 小時制取決於作業系統'],
    rel: ['range', 'text'], mdn: MDN_HTML + 'input/date'
  },
  select: {
    ex: '<label>居住地\n<select name="city">\n  <option value="">請選擇</option>\n  <option value="tn">台南</option>\n  <option value="tp">台北</option>\n</select></label>',
    say: '<select> 是下拉式清單，選項用 <option> 一個一個列出來。',
    use: ['選項很多時（縣市、科系）比 radio 省空間'],
    attrs: [['size', '變成顯示好幾列的選擇框'], ['multiple', '可複選（按 Ctrl / Cmd）']],
    tips: ['第一個選項可以做成「請選擇」，value 留空'],
    rel: ['option', 'radio'], mdn: MDN_HTML + 'select'
  },
  option: {
    ex: '<select size="3">\n  <option value="1">Day 1</option>\n  <option value="2" selected>Day 2</option>\n  <option>Day 3</option>\n</select>',
    say: '<option> 是下拉清單中的選項，value 是送出的值，selected 是預設選取。',
    use: ['select 裡的每一個選項'],
    tips: ['沒寫 value 時，會直接送出選項的文字'],
    rel: ['select'], mdn: MDN_HTML + 'option'
  },
  textarea: {
    ex: '<label for="msg">留言：</label><br>\n<textarea id="msg" rows="4" cols="30">\n可以輸入很多行文字……\n</textarea>',
    say: '<textarea> 是多行文字框，rows 是行數、cols 是每行字數。',
    use: ['留言、意見回饋、自我介紹'],
    tips: ['textarea 是雙邊標籤，中間的文字就是預設值', '用 placeholder 顯示提示，而不是寫在中間'],
    rel: ['text', 'label'], mdn: MDN_HTML + 'textarea'
  },
  fieldset: {
    ex: '<fieldset>\n  <legend>📮 收件人</legend>\n  <label>姓名 <input type="text"></label>\n</fieldset>\n<fieldset>\n  <legend>📦 包裹</legend>\n  <label>重量 <input type="number"></label>\n</fieldset>',
    say: '<fieldset> 把相關欄位框成一組，<legend> 是這一組的名稱，會顯示在框線上。',
    use: ['長表單分區：個人資料、聯絡方式、付款資訊'],
    tips: ['legend 必須是 fieldset 的第一個子元素'],
    rel: ['form', 'label'], mdn: MDN_HTML + 'fieldset'
  },
  required: {
    ex: '<form>\n  <input type="text" placeholder="必填喔" required>\n  <input type="submit" value="送出試試">\n</form>\n<p>👆 不填直接按送出看看</p>',
    say: 'required 表示必填。沒填的話，瀏覽器會擋下送出並顯示提示。',
    use: ['姓名、email 等一定要填的欄位'],
    tips: ['常搭配：autofocus 自動取得焦點、autocomplete="off" 關閉自動完成'],
    rel: ['placeholder', 'email'], mdn: 'https://developer.mozilla.org/zh-TW/docs/Web/HTML/Attributes/required'
  },
  placeholder: {
    ex: '<input type="text" placeholder="例如：標籤勇者"><br>\n<input type="email" placeholder="you@mail.com">',
    say: 'placeholder 是欄位裡的淡灰色提示文字，開始輸入就會消失。',
    use: ['提示輸入格式或範例'],
    tips: ['placeholder 不能取代 label，輸入後提示就看不到了'],
    rel: ['label', 'required'], mdn: MDN_HTML + 'input#placeholder'
  },
  submit: {
    ex: '<form>\n  <input type="text" value="小明">\n  <input type="submit" value="送出">\n  <input type="reset" value="清除">\n</form>',
    say: 'type="submit" 是送出按鈕，按下後把表單資料送到 action；type="reset" 把欄位還原成預設值。',
    use: ['表單最後的送出按鈕'],
    tips: ['也可以用 <button type="submit">送出</button>，裡面可以放圖示'],
    rel: ['form'], mdn: MDN_HTML + 'input/submit'
  },
  iframe: {
    ex: '<p>👇 iframe 內嵌了另一個網頁</p>\n<iframe srcdoc="<h3>我是內嵌的頁面</h3><p>Hello!</p>"\n        width="260" height="110"></iframe>',
    say: '<iframe> 在網頁中開一個「窗格」，內嵌另一個網頁，例如 YouTube 影片或 Google 地圖。',
    use: ['內嵌 YouTube、Google Maps', '搭配 <a target="窗格名稱"> 在窗格中切換頁面'],
    attrs: [['src', '要內嵌的網址'], ['width / height', '大小'], ['name', '讓 a 的 target 指定'], ['sandbox', '安全限制，可加 allow-forms、allow-scripts 等']],
    tips: ['很多網站會禁止被別人內嵌', '只寫 sandbox 不加值是最嚴格的限制'],
    rel: ['ablank', 'video'], mdn: MDN_HTML + 'iframe'
  },

  /* ================= Day 10 ================= */
  style: {
    ex: '<style>\n  h1 { color: #6c5ce7; }\n  p  { color: gray; }\n</style>\n<h1>內嵌樣式</h1>\n<p>寫在 style 元素裡的 CSS</p>',
    say: '<style> 把 CSS 寫在 HTML 檔裡（內嵌樣式），通常放在 <head> 中。',
    use: ['只有這一頁需要的樣式', '快速測試 CSS'],
    tips: ['多頁共用的樣式應該寫在外部 .css 檔，用 <link> 載入', '後出現的設定會覆蓋先前的設定'],
    rel: ['link', 'sattr', 'selType'], mdn: MDN_HTML + 'style'
  },
  link: {
    ex: '<!-- 在 head 中連結外部樣式表 -->\n<link rel="stylesheet" href="css/style.css">\n<h1>每一頁都共用同一個 CSS 檔</h1>',
    say: '<link rel="stylesheet"> 連結外部 CSS 檔，是最推薦的方式：一個檔案改了，全站一起改。',
    use: ['整個網站共用的樣式', '載入 Google Fonts 雲端字型'],
    attrs: [['rel', '關係，CSS 要寫 stylesheet'], ['href', 'CSS 檔案路徑']],
    tips: ['link 比 @import 效能好，也比較方便 JavaScript 操作', 'link 是單邊標籤'],
    rel: ['style'], mdn: MDN_HTML + 'link'
  },
  sattr: {
    ex: '<p style="color: red;">行內樣式：紅色</p>\n<p style="font-size: 24px; color: teal;">\n  可以寫很多個屬性\n</p>',
    say: 'style="" 屬性把 CSS 直接寫在單一元素上（行內樣式），優先權比內嵌和外部樣式都高。',
    use: ['只有一個元素需要的特殊樣式', 'JavaScript 動態改樣式'],
    tips: ['大量使用會很難維護，作業也要求「限制使用」', '多個屬性用分號 ; 隔開'],
    rel: ['style', 'classattr'], mdn: 'https://developer.mozilla.org/zh-TW/docs/Web/HTML/Global_attributes/style'
  },
  classattr: {
    ex: '<style>\n  .warn { color: white; background: tomato; }\n</style>\n<p class="warn">注意！</p>\n<p>普通段落</p>\n<p class="warn">又一個注意！</p>',
    say: 'class 幫元素加上「類別」，同一個 class 可以用在很多元素上，再用 CSS 的 .類別 一次設定。',
    use: ['同一種樣式要套用到很多地方', '一個元素可以有多個 class：class="card warn"'],
    tips: ['id 一頁只能用一次，class 可以重複使用', '名稱不要用中文或空白'],
    rel: ['selClass', 'id'], mdn: 'https://developer.mozilla.org/zh-TW/docs/Web/HTML/Global_attributes/class'
  },
  selType: {
    ex: '<style>\n  h1 { color: navy; }\n  p  { color: darkgreen; }\n</style>\n<h1>所有 h1 都是藍色</h1>\n<p>所有 p 都是綠色</p>\n<p>這個也是</p>',
    say: '元素選擇器直接寫標籤名稱，會選到頁面上「所有」該種元素。',
    use: ['設定全站的基本樣式：body、h1、p、a'],
    tips: ['規則格式：選擇器 { 屬性: 值; }', '獨特性最低：ID > 類別 > 元素'],
    rel: ['selClass', 'selId'], mdn: MDN_CSS + 'Type_selectors'
  },
  selClass: {
    ex: '<style>\n  .tag { background: #ffd166; padding: 2px 8px; }\n</style>\n<p>我會 <span class="tag">HTML</span>\n和 <span class="tag">CSS</span></p>',
    say: '類別選擇器以「.」開頭，選到所有 class 相同的元素。',
    use: ['最常用的選擇器：按鈕、卡片、標籤樣式'],
    tips: ['CSS 寫 .tag，HTML 寫 class="tag"（不加點）'],
    rel: ['classattr', 'selId', 'selType'], mdn: MDN_CSS + 'Class_selectors'
  },
  selId: {
    ex: '<style>\n  #top { text-align: center; color: crimson; }\n</style>\n<h1 id="top">我是唯一的 #top</h1>\n<h1>我只是普通 h1</h1>',
    say: '識別碼選擇器以「#」開頭，選到 id 相同的那一個元素。',
    use: ['頁面上獨一無二的區塊，例如頁首、主選單'],
    tips: ['ID 選擇器優先權很高，會蓋過類別和元素選擇器', '組合選擇器：A B（後代）、A>B（子元素）、A+B（相鄰）'],
    rel: ['id', 'selClass'], mdn: MDN_CSS + 'ID_selectors'
  },
  hover: {
    ex: '<style>\n  a { color: #6c5ce7; }\n  a:hover { color: white; background: #6c5ce7; }\n</style>\n<p>把滑鼠移到 <a href="#">這個連結</a> 上面</p>',
    say: ':hover 是虛擬類別，滑鼠移到元素上時才套用樣式。',
    use: ['連結、按鈕的滑鼠效果', ':visited 已拜訪連結、:first-child 第一個子元素'],
    tips: ['連結的順序建議：:link → :visited → :hover → :active'],
    rel: ['selType', 'color'], mdn: MDN_CSS + ':hover'
  },
  color: {
    ex: '<style>\n  .a { color: tomato; }\n  .b { color: #2fb3a8; }\n  .c { color: rgb(108, 92, 231); }\n</style>\n<p class="a">顏色名稱 tomato</p>\n<p class="b">16 進位 #2fb3a8</p>\n<p class="c">rgb() 函式</p>',
    say: 'color 設定文字顏色，可以用顏色名稱、16 進位 (#RRGGBB) 或 rgb() 函式。',
    use: ['標題、連結、強調文字的顏色'],
    tips: ['16 進位每兩碼代表紅、綠、藍，00 最暗、ff 最亮', '文字和背景要有足夠對比，才看得清楚'],
    rel: ['bgcolor', 'fontsize'], mdn: MDN_CSS + 'color'
  },
  fontsize: {
    ex: '<style>\n  .s { font-size: 12px; }\n  .m { font-size: 1.5em; }\n  .l { font-size: x-large; }\n</style>\n<p class="s">12px</p>\n<p class="m">1.5em（父元素的 1.5 倍）</p>\n<p class="l">x-large</p>',
    say: 'font-size 設定字體大小，可以用 px、em、百分比或 small、large 這類關鍵字。',
    use: ['標題、內文、註解的字級'],
    tips: ['em 和 % 是相對父元素的大小', '內文建議 16px 左右，太小不好閱讀'],
    rel: ['fontweight', 'color'], mdn: MDN_CSS + 'font-size'
  },
  fontweight: {
    ex: '<style>\n  .w1 { font-weight: 300; }\n  .w2 { font-weight: normal; }\n  .w3 { font-weight: bold; }\n  .w4 { font-style: italic; }\n</style>\n<p class="w1">300 細</p><p class="w2">normal (400)</p>\n<p class="w3">bold (700)</p><p class="w4">font-style: italic</p>',
    say: 'font-weight 設定粗細：normal (400)、bold (700)，或 100～900 的數字。font-style 則設定斜體。',
    use: ['強調文字、按鈕文字'],
    tips: ['字型本身要有那個粗細，數字才會有差別', '簡寫：font: italic bold 16px sans-serif;'],
    rel: ['fontsize', 'strong'], mdn: MDN_CSS + 'font-weight'
  },
  textalign: {
    ex: '<style>\n  p { border: 1px dashed #aaa; }\n</style>\n<p style="text-align:left">left 靠左</p>\n<p style="text-align:center">center 置中</p>\n<p style="text-align:right">right 靠右</p>',
    say: 'text-align 設定文字對齊：left、center、right、justify（左右對齊）。',
    use: ['標題置中', '價格、數字靠右'],
    tips: ['text-align 只對區塊裡的文字有效，不能用來讓整個區塊置中'],
    rel: ['fontsize'], mdn: MDN_CSS + 'text-align'
  },
  bgcolor: {
    ex: '<style>\n  body { background-color: #fbf7ef; }\n  .box { background-color: #6c5ce7; color: white; padding: 12px; }\n</style>\n<div class="box">紫色背景的盒子</div>',
    say: 'background-color 設定背景顏色，用法和 color 一樣。',
    use: ['整頁背景、卡片、按鈕、標示區塊'],
    tips: ['深色背景記得把文字改成淺色'],
    rel: ['bgimage', 'color'], mdn: MDN_CSS + 'background-color'
  },
  bgimage: {
    ex: '<style>\n  .hero {\n    height: 140px; color: white;\n    background: url(images/sample.png) no-repeat center;\n    background-size: cover;\n  }\n</style>\n<div class="hero"><h2>背景圖片</h2></div>',
    say: 'background 可以設定背景圖片、重複方式和位置。no-repeat 不重複，center 置中。',
    use: ['首頁大圖、橫幅', '小圖示重複排列成花紋 (repeat)'],
    attrs: [['repeat / repeat-x / repeat-y / no-repeat', '重複方式'], ['left / center / right、top / bottom', '位置'], ['background-size: cover', '填滿整個區塊']],
    tips: ['CSS 檔中的圖片路徑是相對於 CSS 檔的位置'],
    rel: ['bgcolor'], mdn: MDN_CSS + 'background'
  }
};
