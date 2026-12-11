// ── 拼音對照表：自動加到哪些頁面 ──────────────────────────
// 網址（含資料夾名稱）裡有下面任一個詞，就會自動出現「📖 拼音表」按鈕。
// 想多加或拿掉，直接改這兩行就好。
const CHART_PAGES = ['點讀', '羅馬字', '拼音', '聲調', '生份字', '形音義', '聽聲', '鬥句', '排句', '語境', '挑戰', '走馬燈'];
// 網址裡有這些詞的頁面一律不加（例如備份、檢查用的頁面）
const CHART_SKIP = ['稽核', '檢查', '備份', 'backup'];
// ────────────────────────────────────────────────────────

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    // 公開網站：讓搜尋引擎收錄；備份、稽核、檢查用的頁面照舊不收錄
    if (isPrivatePage(request)) headers.set("X-Robots-Tag", "noindex");
    const out = new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });

    if (!isHtmlPage(response)) return out;
    const addChart = shouldAddChart(request, response);
    const addExtend = isReadingPage(request);
    const seo = seoInfo(request);
    let hasCanonical = false, hasDesc = false, titleText = '';

    return new HTMLRewriter()
      // ── SEO：頁面本身無寫的，才補 canonical／title／description（有寫的照原本）──
      .on('link[rel="canonical"]', { element() { hasCanonical = true; } })
      .on('meta[name="description"]', { element() { hasDesc = true; } })
      .on("head > title", {
        text(t) { titleText += t.text; },
        element(el) {
          el.onEndTag((end) => {
            if (seo && !titleText.trim()) end.before(seo.title, { html: false });
            titleText = titleText || ' ';
          });
        }
      })
      .on("head", {
        element(el) {
          el.onEndTag((end) => {
            if (!seo) return;
            if (!titleText) end.before('<title>' + esc(seo.title) + '</title>', { html: true });
            if (!hasDesc) end.before('<meta name="description" content="' + esc(seo.desc) + '">', { html: true });
            if (!hasCanonical) end.before('<link rel="canonical" href="' + esc(seo.canonical) + '">', { html: true });
          });
        }
      })
      .on("body", {
        element(el) {
          // 每一頁：把 emoji 換成立體插圖
          el.append('<script src="/emoji3d.js"></script>', { html: true });
          // 每一頁：大螢幕自動放大＋全螢幕按鈕
          el.append('<script src="/bigscreen.js"></script>', { html: true });
          // 每一頁：通關碼（有領過的，左下角會出現「閣看通關碼」）
          el.append('<script src="/pass-code.js"></script>', { html: true });
          // 每一頁：頁尾加授權說明（課文授權＋教育部辭典出處）
          el.append('<script src="/site-notice.js"></script>', { html: true });
          // 學台語的頁面：加上拼音對照表
          if (addChart) el.append('<script src="/pinyin-chart.js"></script>', { html: true });
          // 課文點讀頁：右下角「延伸練習」→ 生活會話館仝一課
          if (addExtend) el.append('<script src="/extend-link.js"></script>', { html: true });
        }
      })
      .transform(out);
  }
};

function isReadingPage(request) {
  let path;
  try { path = decodeURIComponent(new URL(request.url).pathname); } catch (e) { return false; }
  if (CHART_SKIP.some((k) => path.includes(k))) return false;
  return path.includes('點讀');
}

function isHtmlPage(response) {
  return response.status === 200 && (response.headers.get("content-type") || "").includes("text/html");
}

function shouldAddChart(request, response) {
  let path;
  try {
    path = decodeURIComponent(new URL(request.url).pathname);
  } catch (e) {
    return false;
  }
  if (CHART_SKIP.some((k) => path.includes(k))) return false;
  return CHART_PAGES.some((k) => path.includes(k));
}

function isPrivatePage(request) {
  let path;
  try { path = decodeURIComponent(new URL(request.url).pathname); } catch (e) { return false; }
  return ['稽核', '檢查', '備份', 'backup', '首頁 V', '首頁_V', '首頁 v', '/uploads/', '/clean-build/', '/Canvas.dc', '/進階綜合挑戰.dc'].some(w => path.includes(w));
}

// ── SEO 補資料：網址 → 標準網址、標題、說明 ──
// Cloudflare 會共 /xxx.html 轉去 /xxx，所以標準網址用無 .html 的形式
function seoInfo(request) {
  if (isPrivatePage(request)) return null;
  const url = new URL(request.url);
  let path = url.pathname;
  if (path.endsWith('/index.html')) path = path.slice(0, -10);
  else if (path.endsWith('.html')) path = path.slice(0, -5);
  let name;
  try { name = decodeURIComponent(path); } catch (e) { name = path; }
  name = name.replace(/\/$/, '').split('/').pop().replace(/\.dc$/, '').replace(/_/g, ' ').trim();
  if (!name) name = '首頁';
  return {
    canonical: url.origin + path,
    title: name + '｜鈺見台語',
    desc: '「' + name + '」— 鈺見台語：國中台語互動學習網站，提供課文點讀、詞彙發音、台羅拼音與互動練習，課文內容經各版本出版社授權使用。'
  };
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
