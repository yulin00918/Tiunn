/* 鈺見台語｜點讀頁「延伸練習」按鈕
   網站介面、功能與教學整合設計／製作：張鈺聆　Copyright © 張鈺聆.
   由 worker.js 自動加入課文點讀頁：讀煞課文，一揤就去「生活會話館」仝一課練生活句。
   新增課次：佇 MAP 加一行（點讀頁檔名或資料夾名 → 生活會話館課次代碼）。 */
(function () {
  if (window.__yjExtend) return; window.__yjExtend = true;
  var MAP = {
    // 育達（點讀頁檔名）
    '白糖粿點讀': 'B1L1', '來去屏東海生館蹛一暝點讀': 'B1L2', '四秀仔錢點讀': 'B1L3', '燒銀紙佮放炮仔點讀': 'B1L4',
    '踢銅管仔點讀': 'B2L1', '爸仔囝點讀': 'B2L2', '阿媽的目屎點讀': 'B2L3', '未食五日節粽點讀': 'B2L4',
    '手機仔點讀': 'B3L1', '雨港基隆點讀': 'B3L2', '雞卵糕點讀': 'B3L3', '炕窯點讀': 'B3L4'
  };
  var path; try { path = decodeURIComponent(location.pathname); } catch (e) { return; }
  var code = null, m;
  var file = path.split('/').pop().replace(/\.html$/, '').replace(/\.dc$/, '');
  if (MAP[file]) code = MAP[file];
  // 康軒點讀/B1L1_講咱的話/ → KX-B1L1；真平點讀/B2L3_運動身體好/ → ZP-B2L3
  else if ((m = path.match(/康軒點讀\/([^\/_]+)_/))) code = 'KX-' + m[1];
  else if ((m = path.match(/真平點讀\/([^\/_]+)_/))) code = 'ZP-' + m[1];
  if (!code) return;
  var url = '/生活會話館.html#' + encodeURIComponent(code);
  function add() {
    if (document.getElementById('yjExtend')) return;
    var a = document.createElement('a');
    a.id = 'yjExtend'; a.href = url;
    a.innerHTML = '💬 延伸練習<small>生活會話館</small>';
    a.setAttribute('style', 'position:fixed;right:14px;bottom:calc(44px + env(safe-area-inset-bottom));z-index:2147481000;' +
      'display:flex;flex-direction:column;align-items:center;gap:1px;text-decoration:none;' +
      'font:900 15px "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#fff;' +
      'background:linear-gradient(110deg,#E88B4A,#DA753B);border-radius:18px;padding:9px 16px 8px;' +
      'box-shadow:0 5px 0 #B5602D,0 10px 20px rgba(215,110,49,.25)');
    a.querySelector('small').setAttribute('style', 'font-size:11.5px;font-weight:700;opacity:.9');
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
