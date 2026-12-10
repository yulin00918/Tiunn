/* 鈺見台語｜點讀頁「📝 這課練習」按鈕
   網站介面、功能與教學整合設計／製作：張鈺聆　Copyright © 張鈺聆.
   由 worker.js 自動加入課文點讀頁。揤落去出現本課會使練的：
   🔎 形音義挑戰（自動揀好這課）、🧩 語境挑戰（這課的挑戰頁）、💬 生活會話館（這課的延伸會話）。
   MAP：點讀頁 → { x:[版本,冊,課] 形音義挑戰位置, c:語境挑戰檔名, h:生活會話館課次 }，無的項目就無顯示。
   2026-12：對課本題名比對產生；康軒第二冊第二課、第四課的語境挑戰檔題名佮課本無仝，暫時無連。 */
(function () {
  if (window.__yjExtend) return; window.__yjExtend = true;
  var F = 'font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;';
  var MAP = {"白糖粿點讀": {"x": [0, 0, 0], "c": "育達_第一冊_第一課_白糖粿", "h": "B1L1"}, "來去屏東海生館蹛一暝點讀": {"x": [0, 0, 1], "c": "育達_第一冊_第二課_來去屏東海生館蹛一暝", "h": "B1L2"}, "四秀仔錢點讀": {"x": [0, 0, 2], "c": "育達_第一冊_第三課_四秀仔錢", "h": "B1L3"}, "燒銀紙佮放炮仔點讀": {"x": [0, 0, 3], "c": "育達_第一冊_第四課_燒銀紙佮放炮仔", "h": "B1L4"}, "踢銅管仔點讀": {"x": [0, 1, 0], "c": "育達_第二冊_第一課_踢銅管仔", "h": "B2L1"}, "爸仔囝點讀": {"x": [0, 1, 1], "c": "育達_第二冊_第二課_爸仔囝", "h": "B2L2"}, "阿媽的目屎點讀": {"x": [0, 1, 2], "c": "育達_第二冊_第三課_阿媽的目屎", "h": "B2L3"}, "未食五日節粽點讀": {"x": [0, 1, 3], "c": "育達_第二冊_第四課_未食五日節粽", "h": "B2L4"}, "手機仔點讀": {"x": [0, 2, 0], "c": "育達_第三冊_第一課_手機仔", "h": "B3L1"}, "雨港基隆點讀": {"x": [0, 2, 1], "c": "育達_第三冊_第二課_雨港基隆_魚鹽規布袋", "h": "B3L2"}, "雞卵糕點讀": {"x": [0, 2, 2], "c": "育達_第三冊_第三課_雞卵糕", "h": "B3L3"}, "炕窯點讀": {"x": [0, 2, 3], "c": "育達_第三冊_第四課_炕窯", "h": "B3L4"}, "KX-B1L1": {"x": [1, 0, 0], "c": "康軒_第一冊_第一課_講咱的話", "h": "KX-B1L1"}, "KX-B1L2": {"x": [1, 0, 1], "c": "康軒_第一冊_第二課_鬥陣", "h": "KX-B1L2"}, "KX-B1L3": {"x": [1, 0, 2], "c": "康軒_第一冊_第三課_真珠奶茶", "h": "KX-B1L3"}, "KX-B1L4": {"x": [1, 0, 3], "c": "康軒_第一冊_第四課_你有載具無", "h": "KX-B1L4"}, "KX-B1素養活動": {"c": "康軒_第一冊_素養活動_臺灣台語常用詞辭典", "h": "KX-B1素養活動"}, "KX-B1自學": {"x": [1, 0, 4], "c": "康軒_第一冊_自學_過年的批", "h": "KX-B1自學"}, "KX-B2L1": {"x": [1, 1, 0], "c": "康軒_第二冊_第一課_ChatGPT與閩南語", "h": "KX-B2L1"}, "KX-B2L2": {"x": [1, 1, 1], "h": "KX-B2L2"}, "KX-B2L3": {"x": [1, 1, 2], "c": "康軒_第二冊_第三課_工作犬", "h": "KX-B2L3"}, "KX-B2L4": {"x": [1, 1, 3], "h": "KX-B2L4"}, "KX-B2素養活動": {"c": "康軒_第二冊_素養活動_AI工具欲按怎用", "h": "KX-B2素養活動"}, "KX-B2自學": {"x": [1, 1, 4], "c": "康軒_第二冊_自學_媠花", "h": "KX-B2自學"}, "KX-B3L1": {"x": [1, 2, 0], "c": "康軒_第三冊_第一課_泅過日月潭", "h": "KX-B3L1"}, "KX-B3L2": {"x": [1, 2, 1], "c": "康軒_第三冊_第二課_一片天", "h": "KX-B3L2"}, "KX-B3L3": {"x": [1, 2, 2], "c": "康軒_第三冊_第三課_拌拌咧", "h": "KX-B3L3"}, "KX-B3素養活動一": {"c": "康軒_第三冊_素養活動一_防災智識那學那耍", "h": "KX-B3素養活動一"}, "KX-B3素養活動二": {"c": "康軒_第三冊_素養活動二_咱的心情咱的冊店", "h": "KX-B3素養活動二"}, "ZP-B1L1": {"x": [2, 0, 0], "c": "真平_第一冊_第一課_趣味的誤會", "h": "ZP-B1L1"}, "ZP-B1L2": {"x": [2, 0, 1], "c": "真平_第一冊_第二課_火星文", "h": "ZP-B1L2"}, "ZP-B1L3": {"x": [2, 0, 2], "c": "真平_第一冊_第三課_人佮獅", "h": "ZP-B1L3"}, "ZP-B1L4": {"x": [2, 0, 3], "c": "真平_第一冊_第四課_龜兔走標", "h": "ZP-B1L4"}, "ZP-B1L5": {"x": [2, 0, 4], "c": "真平_第一冊_第五課_踅菜市", "h": "ZP-B1L5"}, "ZP-B1L6": {"x": [2, 0, 5], "c": "真平_第一冊_第六課_割稻仔飯", "h": "ZP-B1L6"}, "ZP-B2L1": {"x": [2, 1, 0], "c": "真平_第二冊_第一課_布袋戲尪仔", "h": "ZP-B2L1"}, "ZP-B2L2": {"x": [2, 1, 1], "c": "真平_第二冊_第二課_看戲真趣味", "h": "ZP-B2L2"}, "ZP-B2L3": {"x": [2, 1, 2], "c": "真平_第二冊_第三課_運動身體好", "h": "ZP-B2L3"}, "ZP-B2L4": {"x": [2, 1, 3], "c": "真平_第二冊_第四課_藝術展覽", "h": "ZP-B2L4"}, "ZP-B2L5": {"x": [2, 1, 4], "c": "真平_第二冊_第五課_臺灣好所在", "h": "ZP-B2L5"}, "ZP-B2L6": {"x": [2, 1, 5], "c": "真平_第二冊_第六課_風聲水影日月潭", "h": "ZP-B2L6"}, "ZP-B3L1": {"x": [2, 2, 0], "h": "ZP-B3L1"}, "ZP-B3L2": {"x": [2, 2, 1], "h": "ZP-B3L2"}, "ZP-B3L3": {"x": [2, 2, 2], "h": "ZP-B3L3"}, "ZP-B3L4": {"x": [2, 2, 3], "h": "ZP-B3L4"}, "ZP-B4L1": {"x": [2, 3, 0], "h": "ZP-B4L1"}, "ZP-B4L2": {"x": [2, 3, 1], "h": "ZP-B4L2"}, "ZP-B4L3": {"x": [2, 3, 2], "h": "ZP-B4L3"}, "ZP-B4L4": {"x": [2, 3, 3], "h": "ZP-B4L4"}};
  var path; try { path = decodeURIComponent(location.pathname); } catch (e) { return; }
  var key = null, m;
  var file = path.split('/').pop().replace(/\.html$/, '').replace(/\.dc$/, '');
  if (MAP[file]) key = file;
  else if ((m = path.match(/康軒點讀\/([^\/_]+)_/))) key = 'KX-' + m[1];
  else if ((m = path.match(/真平點讀\/([^\/_]+)_/))) key = 'ZP-' + m[1];
  // 台語點讀（育達總頁）：課次佇頁面內切換，看「● 課文點讀中」彼列的「第N冊 第N課」
  var dynamic = !key && /台語點讀/.test(file);
  var YD = {}; Object.keys(MAP).forEach(function (k) { if (/^B\dL\d$/.test(MAP[k].h || '')) YD[MAP[k].h] = k; });
  function detect() {
    var spans = document.querySelectorAll('span'), i, t, m;
    for (i = 0; i < spans.length; i++) if (spans[i].textContent.trim() === '● 課文點讀中') {
      t = spans[i].parentElement ? spans[i].parentElement.textContent : '';
      m = t.match(/第\s*(\d)\s*冊\s*第\s*(\d)\s*課/);
      return m ? YD['B' + m[1] + 'L' + m[2]] || null : null;
    }
    return null;
  }
  if (dynamic) {
    var cur = '';
    setInterval(function () {
      var k = detect() || '';
      if (k === cur) return; cur = k;
      var old = document.getElementById('yjExtend'); if (old) old.remove();
      if (k) build(MAP[k]);
    }, 1200);
    return;
  }
  var e0 = key && MAP[key]; if (!e0) return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { build(e0); }); else build(e0);
  function build(e) {
  var items = [];
  if (e.x) items.push(['🔎', '形音義挑戰', '聽音、拼音、詞義，這課的詞', '/形音義挑戰.dc.html#e=' + e.x[0] + '&b=' + e.x[1] + '&l=' + e.x[2]]);
  if (e.c) items.push(['🧩', '語境挑戰', '看上下文，揀出這課的詞', '/語境挑戰/' + encodeURIComponent(e.c) + '.html']);
  if (e.h) items.push(['💬', '生活會話館', '這課延伸的生活會話', '/生活會話館.html#' + encodeURIComponent(e.h)]);
  if (!items.length) return;
  add(items);
  }
  function add(items) {
    if (document.getElementById('yjExtend')) return;
    var wrap = document.createElement('div');
    wrap.id = 'yjExtend';
    wrap.setAttribute('style', 'position:fixed;right:18px;bottom:calc(112px + env(safe-area-inset-bottom));z-index:2147481000;display:flex;flex-direction:column;align-items:flex-end;gap:10px;' + F);
    var panel = document.createElement('div');
    panel.setAttribute('style', 'display:none;width:min(290px,calc(100vw - 28px));background:#FFFEFA;border:1.5px solid #E8DCC4;border-radius:18px;padding:10px;box-shadow:0 14px 34px rgba(38,78,71,.22)');
    panel.innerHTML = '<div style="font-size:12.5px;font-weight:900;color:#66766D;padding:2px 6px 8px">讀煞這課，來練看覓！</div>' + items.map(function (it) {
      return '<a href="' + it[3] + '" style="display:flex;align-items:center;gap:10px;text-decoration:none;color:#263B37;background:linear-gradient(180deg,#fff,#FFF6E8);border:1.5px solid #E2D3BC;border-radius:14px;padding:9px 11px;margin-top:7px;box-shadow:0 3px 0 #E2D3BC">' +
        '<span style="font-size:24px">' + it[0] + '</span><span style="display:flex;flex-direction:column"><b style="font-size:15px;color:#254E47">' + it[1] + '</b><small style="font-size:12px;color:#66766D;font-weight:700">' + it[2] + '</small></span></a>';
    }).join('');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = '📝 這課練習<small style="display:block;font-size:11.5px;font-weight:700;opacity:.9">' + items.length + ' 種練習</small>';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('style', F + 'cursor:pointer;border:0;font-weight:900;font-size:15px;color:#fff;background:linear-gradient(110deg,#E88B4A,#DA753B);border-radius:18px;padding:9px 16px 8px;box-shadow:0 5px 0 #B5602D,0 10px 20px rgba(215,110,49,.25);line-height:1.25');
    btn.onclick = function () { var open = panel.style.display === 'none'; panel.style.display = open ? 'block' : 'none'; btn.setAttribute('aria-expanded', String(open)); };
    document.addEventListener('click', function (ev) { if (!wrap.contains(ev.target)) { panel.style.display = 'none'; btn.setAttribute('aria-expanded', 'false'); } });
    wrap.appendChild(panel); wrap.appendChild(btn);
    document.body.appendChild(wrap);
  }
})();
