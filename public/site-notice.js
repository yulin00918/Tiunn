/* 鈺見台語｜每一頁頁尾的授權說明（由 worker.js 自動加入）
   網站介面、功能與教學整合設計／製作：張鈺聆　Copyright © 張鈺聆. */
(function () {
  if (window.__yjNotice) return; window.__yjNotice = true;
  function add() {
    if (document.getElementById('yjNotice')) return;
    // 首頁頁尾已經有寫，免重複
    if (/課文內容經各版本出版社授權使用/.test((document.querySelector('footer') || {}).textContent || '')) return;
    var d = document.createElement('div');
    d.id = 'yjNotice';
    d.className = 'no-emoji3d';
    d.setAttribute('style', 'clear:both;max-width:900px;margin:18px auto 0;padding:10px 16px 14px;text-align:center;' +
      'font:12px/1.7 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#7A8682;');
    d.innerHTML = '課文內容經各版本出版社授權使用。台語詞彙、例句與音檔取自教育部《' +
      '<a href="https://sutian.moe.edu.tw/" target="_blank" rel="noopener" style="color:inherit">臺灣台語常用詞辭典</a>》（' +
      '<a href="https://creativecommons.org/licenses/by-nd/3.0/tw/" target="_blank" rel="noopener" style="color:inherit">CC BY-ND 3.0 TW</a>）。';
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
