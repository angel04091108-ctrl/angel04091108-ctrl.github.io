import { i18n } from "../i18n"
import { FullSlug, getFileExtension, joinSegments, pathToRoot, simplifySlug } from "../util/path"
import { CSSResourceToStyleElement, JSResourceToScriptElement } from "../util/resources"
import { googleFontHref, googleFontSubsetHref } from "../util/theme"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { unescapeHTML } from "../util/escape"
import { realDate } from "../util/dates"

export default (() => {
  const Head: QuartzComponent = ({
    cfg,
    fileData,
    externalResources,
    ctx,
  }: QuartzComponentProps) => {
    const titleSuffix = cfg.pageTitleSuffix ?? ""
    const title =
      (fileData.frontmatter?.title ?? i18n(cfg.locale).propertyDefaults.title) + titleSuffix
    const description =
      fileData.frontmatter?.socialDescription ??
      fileData.frontmatter?.description ??
      unescapeHTML(fileData.description?.trim() ?? i18n(cfg.locale).propertyDefaults.description)

    const { css, js, additionalHead } = externalResources

    const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
    const path = url.pathname as FullSlug
    const baseDir = fileData.slug === "404" ? path : pathToRoot(fileData.slug!)
    const iconPath = joinSegments(baseDir, "static/icon.png")

    const isNotFound = fileData.slug === "404"
    const pageUrl = isNotFound
      ? url.toString()
      : joinSegments(url.toString(), encodeURI(simplifySlug(fileData.slug!)))

    const isArticle =
      !isNotFound &&
      fileData.relativePath !== undefined &&
      fileData.slug !== "index" &&
      !fileData.slug!.endsWith("/index") &&
      !fileData.slug!.startsWith("tags/")

    const published = isArticle ? realDate(fileData, "published")?.toISOString() : undefined
    const modified = isArticle ? realDate(fileData, "modified")?.toISOString() : undefined

    const usesCustomOgImage = ctx.cfg.plugins.emitters.some((e) => e.name === "CustomOgImages")
    const fontsPluginOn = ctx.cfg.plugins.emitters.some((e) => e.name === "Fonts")
    const ogImageDefaultPath = `https://${cfg.baseUrl}/static/og-image.png`

    const coreStylesheet = css[0]?.content
    const coreScript = js.find(
      (r) => r.loadTime === "beforeDOMReady" && r.contentType === "external",
    )

    return (
      <head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        {coreStylesheet && <link rel="preload" href={coreStylesheet} as="style" />}
        {coreScript && coreScript.contentType === "external" && (
          <link rel="preload" href={coreScript.src} as="script" />
        )}
        {cfg.theme.cdnCaching && cfg.theme.fontOrigin === "googleFonts" && !fontsPluginOn && (
          <>
            <link rel="preconnect" href="https://googleapis.com" />
            <link rel="preconnect" href="https://gstatic.com" crossOrigin="anonymous" />
            <link rel="stylesheet" href={googleFontHref(cfg.theme)} />
            {cfg.theme.typography.title && (
              <link rel="stylesheet" href={googleFontSubsetHref(cfg.theme, cfg.pageTitle)} />
            )}
          </>
        )}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <meta property="og:site_name" content={cfg.pageTitle} />
        <meta property="og:title" content={title} />
        <meta property="og:type" content={isArticle ? "article" : "website"} />
        {published && <meta property="article:published_time" content={published} />}
        {modified && <meta property="article:modified_time" content={modified} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta property="og:description" content={description} />
        <meta property="og:image:alt" content={description} />

        {!usesCustomOgImage && (
          <>
            <meta property="og:image" content={ogImageDefaultPath} />
            <meta property="og:image:url" content={ogImageDefaultPath} />
            <meta name="twitter:image" content={ogImageDefaultPath} />
            <meta
              property="og:image:type"
              content={`image/${getFileExtension(ogImageDefaultPath) ?? "png"}`}
            />
          </>
        )}

        {cfg.baseUrl && (
          <>
            <meta property="twitter:domain" content={cfg.baseUrl}></meta>
            <meta property="og:url" content={pageUrl}></meta>
            <meta property="twitter:url" content={pageUrl}></meta>
            {!isNotFound && <link rel="canonical" href={pageUrl} />}
          </>
        )}

        <link rel="icon" href={iconPath} />
        <meta name="description" content={description} />
        <meta name="generator" content="Quartz" />

        {css.map((resource) => CSSResourceToStyleElement(resource, true))}
        {js
          .filter((resource) => resource.loadTime === "beforeDOMReady")
          .map((res) => JSResourceToScriptElement(res, true))}
        {additionalHead.map((resource) => {
          if (typeof resource === "function") {
            return resource(fileData)
          } else {
            return resource
          }
        })}
        <script dangerouslySetInnerHTML={{__html: `
          (() => {
            if (window._quartzEnhanced) return;
            window._quartzEnhanced = true;
            let lastRect = null;

            document.addEventListener('pointerdown', (e) => {
              const a = e.target.closest('a');
              if (a && a.href && a.origin === location.origin) {
                lastRect = a.getBoundingClientRect();
              }
            }, true);

            const runGenie = () => {
              if (!lastRect || !lastRect.width) return;
              const src = lastRect;
              lastRect = null;

              const target = document.querySelector('.center > article') || document.querySelector('.popover-hint');
              if (!target) return;
              const dst = target.getBoundingClientRect();
              if (!dst.width) return;

              target.style.opacity = '0';
              const slices = 80;
              const box = document.createElement('div');
              box.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:99999;filter:drop-shadow(0 6px 24px rgba(0,0,0,0.08));';
              document.body.appendChild(box);

              const els = Array.from({ length: slices }, (_, i) => {
                const d = document.createElement('div');
                d.style.cssText = 'position:fixed;background:#ffffff;';
                if (i === 0) d.style.borderRadius = '16px 16px 0 0';
                if (i === slices - 1) d.style.borderRadius = '0 0 16px 16px';
                box.appendChild(d);
                return d;
              });

              const dstH = Math.min(dst.height, window.innerHeight - dst.top + 40);
              const t0 = performance.now();
              const dur = 600;
              const step = (now) => {
                const p = Math.min((now - t0) / dur, 1);
                const ease = p * p * (3 - 2 * p);
                for (let i = 0; i < slices; i++) {
                  const r = i / (slices - 1);
                  const lt = Math.max(0, Math.min(1, (ease - r * 0.32) / (1 - r * 0.32)));
                  const sc = lt * lt * (3 - 2 * lt);
                  const sT = src.top + r * src.height, dT = dst.top + r * dstH;
                  const sH = src.height / slices + 2, dH = dstH / slices + 2;
                  const el = els[i];
                  el.style.left = (src.left + (dst.left - src.left) * sc) + 'px';
                  el.style.top = (sT + (dT - sT) * ease) + 'px';
                  el.style.width = (src.width + (dst.width - src.width) * sc) + 'px';
                  el.style.height = (sH + (dH - sH) * ease) + 'px';
                  el.style.opacity = Math.min(1, p * 3.5);
                }
                if (p < 1) requestAnimationFrame(step);
                else { target.style.opacity = '1'; box.remove(); }
              };
              requestAnimationFrame(step);
            };
            const initFeatures = () => {
              const bodyEl = document.getElementById('quartz-body');
              if (bodyEl && !document.querySelector('.sidebar-toggle-btn')) {
                const getLeftSVG = (isOpen) => '<svg width="36" height="128" viewBox="0 0 36 128" style="overflow:visible;display:block;background:none;clip-path:inset(-15px -25px -15px 0px);filter:drop-shadow(4px 0px 6px rgba(0,0,0,0.15))"><path d="M -6 0 L 0 0 C 0 34, 34 32, 34 64 C 34 96, 0 94, 0 128 L -6 128 Z" fill="#ebe8e5"/><polyline points="' + (isOpen ? '17,58 11,64 17,70' : '12,58 18,64 12,70') + '" fill="none" stroke="rgb(255,77,0)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
                const getRightSVG = (isOpen) => '<svg width="36" height="128" viewBox="0 0 36 128" style="overflow:visible;display:block;background:none;clip-path:inset(-15px -3px -15px -25px);filter:drop-shadow(-4px 0px 6px rgba(0,0,0,0.15))"><path d="M 39 0 C 39 34, 2 32, 2 64 C 2 96, 39 94, 39 128 Z" fill="#ebe8e5"/><polyline points="' + (isOpen ? '19,58 25,64 19,70' : '24,58 18,64 24,70') + '" fill="none" stroke="rgb(255,77,0)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

                const leftBtn = document.createElement('div');
                leftBtn.className = 'sidebar-toggle-btn left-btn';
                leftBtn.setAttribute('style', 'background:transparent!important;background-color:transparent!important;box-shadow:none!important;border:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;');
                leftBtn.innerHTML = getLeftSVG(true);
                leftBtn.onclick = () => {
                  bodyEl.classList.toggle('left-collapsed');
                  leftBtn.innerHTML = getLeftSVG(!bodyEl.classList.contains('left-collapsed'));
                };

                const rightBtn = document.createElement('div');
                rightBtn.className = 'sidebar-toggle-btn right-btn';
                rightBtn.setAttribute('style', 'z-index:1005!important;background:transparent!important;background-color:transparent!important;box-shadow:none!important;border:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;');
                rightBtn.innerHTML = getRightSVG(true);
                rightBtn.onclick = () => {
                  bodyEl.classList.toggle('right-collapsed');
                  rightBtn.innerHTML = getRightSVG(!bodyEl.classList.contains('right-collapsed'));
                };

                bodyEl.parentNode.appendChild(leftBtn);
                bodyEl.parentNode.appendChild(rightBtn);
              }

              document.querySelectorAll('pre[data-language="dataviewjs"], code.language-dataviewjs').forEach((block) => {
                const pre = block.tagName === 'PRE' ? block : block.closest('pre');
                if (!pre || pre.dataset.rendered) return;
                pre.dataset.rendered = "true";
                const article = pre.closest('article') || document.body;
                const tables = Array.from(article.querySelectorAll('table')).filter(t => (t.compareDocumentPosition(pre) & 4) !== 0);
                if (!tables.length) return;
                const rows = Array.from(tables[tables.length - 1].querySelectorAll('tr'));
                if (rows.length < 2) return;
                const h = Array.from(rows[0].querySelectorAll('th, td')).map(c => c.innerText.trim());
                const pts = rows.slice(1).map(tr => {
                  const c = Array.from(tr.querySelectorAll('td, th')).map(x => x.innerText.trim());
                  return { label: c[0], x: parseFloat(c[1]), y: parseFloat(c[2]) };
                }).filter(p => !isNaN(p.x) && !isNaN(p.y));
                if (pts.length < 2) return;

                const n = pts.length, sX = pts.reduce((a, p) => a + p.x, 0), sY = pts.reduce((a, p) => a + p.y, 0);
                const sXY = pts.reduce((a, p) => a + p.x * p.y, 0), sXX = pts.reduce((a, p) => a + p.x * p.x, 0), sYY = pts.reduce((a, p) => a + p.y * p.y, 0);
                const m = (n * sXY - sX * sY) / (n * sXX - sX * sX), b = (sY - m * sX) / n;
                const r2 = Math.pow((n * sXY - sX * sY) / Math.sqrt((n * sXX - sX * sX) * (n * sYY - sY * sY)), 2);
                const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
                const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
                const padX = (maxX - minX) * 0.15 || 1, padY = (maxY - minY) * 0.18 || 1;
                const x0 = minX - padX, x1 = maxX + padX, y0 = minY - padY, y1 = maxY + padY;
                const W = 560, H = 360, L = 68, R = 24, T = 44, B = 54;
                const sx = x => L + ((x - x0) / (x1 - x0)) * (W - L - R);
                const sy = y => H - B - ((y - y0) / (y1 - y0)) * (H - T - B);

                let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;font-family:-apple-system,sans-serif"><circle cx="' + (W - 295) + '" cy="18" r="5" fill="#8da6b8"/><text x="' + (W - 285) + '" y="22" font-size="12.5" fill="#334155">實驗數據</text><line x1="' + (W - 215) + '" y1="18" x2="' + (W - 195) + '" y2="18" stroke="#e29ca3" stroke-width="2.5"/><text x="' + (W - 188) + '" y="22" font-size="12.5" fill="#334155">y = ' + m.toFixed(3) + 'x + ' + b.toFixed(3) + ' (R² = ' + r2.toFixed(3) + ')</text>';
                for (let i = 0; i <= 5; i++) {
                  const gx = L + (i / 5) * (W - L - R), gy = T + (i / 5) * (H - T - B);
                  const vx = x0 + (i / 5) * (x1 - x0), vy = y1 - (i / 5) * (y1 - y0);
                  svg += '<line x1="' + gx + '" y1="' + T + '" x2="' + gx + '" y2="' + (H - B) + '" stroke="#e2e8f0" stroke-width="1"/><line x1="' + L + '" y1="' + gy + '" x2="' + (W - R) + '" y2="' + gy + '" stroke="#e2e8f0" stroke-width="1"/><text x="' + gx + '" y="' + (H - B + 18) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + Math.round(vx * 10) / 10 + '</text><text x="' + (L - 10) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="11.5" fill="#64748b">' + Math.round(vy * 10) / 10 + '</text>';
                }
                svg += '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - B) + '" stroke="#94a3b8" stroke-width="1.3"/><line x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '" stroke="#94a3b8" stroke-width="1.3"/><text x="' + ((L + W - R) / 2) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="14" fill="#334155">' + (h[1] || 'X 軸') + '</text><text x="18" y="' + ((T + H - B) / 2) + '" text-anchor="middle" font-size="14" fill="#334155" transform="rotate(-90, 18, ' + ((T + H - B) / 2) + ')">' + (h[2] || 'Y 軸') + '</text><line x1="' + sx(minX) + '" y1="' + sy(m * minX + b) + '" x2="' + sx(maxX) + '" y2="' + sy(m * maxX + b) + '" stroke="#e29ca3" stroke-width="2.5"/>';
                pts.forEach(p => { svg += '<circle cx="' + sx(p.x) + '" cy="' + sy(p.y) + '" r="5" fill="#8da6b8" stroke="#fff" stroke-width="1.5"><title>' + p.label + ': (' + p.x + ', ' + p.y + ')</title></circle>'; });
                svg += '</svg>';

                const wrap = document.createElement('div');
                wrap.style.cssText = 'max-width:600px;margin:16px 0;padding:22px 26px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;corner-shape:superellipse(1.6);box-shadow:0 1px 3px rgba(15,23,42,.04)';
                wrap.innerHTML = svg;
                pre.style.display = 'none';
                pre.parentNode.insertBefore(wrap, pre);
              });
              document.querySelectorAll('.breadcrumb-container .breadcrumb-element').forEach((el, idx, arr) => {
                const target = el.querySelector('a') || el.querySelector('p');
                if (!target || target.dataset.iconAdded) return;
                target.dataset.iconAdded = 'true';
                const wrap = document.createElement('span');
                wrap.style.cssText = 'display:inline-flex;align-items:center;margin-right:4px;flex-shrink:0;';
                if (idx === 0) {
                  wrap.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="cG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#80D0FF"/><stop offset="100%" stop-color="#2E7CE6"/></linearGradient></defs><path fill="url(#cG)" d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/><circle cx="7.5" cy="14.5" r="4" fill="#fff" fill-opacity="0.22"/></svg>';
                } else if (idx < arr.length - 1) {
                  wrap.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24"><defs><linearGradient id="fG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7CD4FF"/><stop offset="100%" stop-color="#3E9BFF"/></linearGradient></defs><path fill="#2680EB" d="M3 5.5C3 4.67 3.67 4 4.5 4h4.8c.45 0 .88.2 1.16.55L11.6 6H19.5c.83 0 1.5.67 1.5 1.5v2H3v-4z"/><rect x="2" y="7.5" width="20" height="12.5" rx="2.5" fill="url(#fG)"/><line x1="3" y1="8.2" x2="21" y2="8.2" stroke="#fff" stroke-opacity="0.55" stroke-width="1"/></svg>';
                } else {
                  wrap.innerHTML = '<svg width="14" height="15" viewBox="0 0 24 24"><path fill="#fff" stroke="#98989d" stroke-width="1.5" d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path fill="#e5e5ea" d="M14 2v6h6z"/><path fill="none" stroke="#98989d" stroke-width="1.5" d="M14 2v6h6"/></svg>';
                }
                target.prepend(wrap);
              });

              const bc = document.querySelector('.breadcrumb-container');
              if (bc) {
                let wrap = bc.querySelector('.breadcrumb-tags-dropdown');
                if (!wrap) {
                  wrap = document.createElement('div');
                  wrap.className = 'breadcrumb-tags-dropdown';
                  wrap.innerHTML = '<button type="button" class="bc-tags-btn"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg><span>tags</span></button><div class="bc-tags-menu"></div>';
                  bc.appendChild(wrap);

                  const btn = wrap.querySelector('.bc-tags-btn');
                  btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    wrap.classList.toggle('open');
                  });
                  document.addEventListener('click', (e) => {
                    if (!wrap.contains(e.target)) wrap.classList.remove('open');
                  });
                }

                const menu = wrap.querySelector('.bc-tags-menu');
                menu.innerHTML = '';
                const tagLinks = document.querySelectorAll('.page-header ul.tags li a, a.tag-link, .frontmatter a[href*="/tags/"]');
                const seen = new Set();

                tagLinks.forEach((a) => {
                  const rawText = a.textContent.trim();
                  if (!rawText) return;
                  const label = rawText.startsWith('#') ? rawText : '#' + rawText;
                  if (seen.has(label)) return;
                  seen.add(label);

                  const item = document.createElement('a');
                  item.href = a.getAttribute('href') || '#';
                  item.textContent = label;
                  item.className = 'bc-tag-pill';
                  menu.appendChild(item);
                });

                wrap.style.display = seen.size > 0 ? 'inline-flex' : 'none';
              }
              // 精準控制右側 Table of Contents：只高亮「目前視窗正在閱讀」的單一標題
              const syncActiveToc = () => {
                const tocLinks = Array.from(document.querySelectorAll('.toc a, .toc-content a'));
                if (!tocLinks.length) return;

                const items = tocLinks.map((a) => {
                  const href = a.getAttribute('href') || '';
                  const slug = decodeURIComponent(href.replace(/^#/, ''));
                  const heading = slug ? document.getElementById(slug) : null;
                  return { a, heading };
                }).filter((x) => x.heading);

                if (!items.length) return;

                // 以視窗上方 35% 處作為當前閱讀基準線
                const triggerLine = window.innerHeight * 0.35;
                let current = items[0];

                for (const item of items) {
                  const rect = item.heading.getBoundingClientRect();
                  if (rect.top <= triggerLine) {
                    current = item;
                  } else {
                    break;
                  }
                }

                items.forEach(({ a }) => a.classList.remove('active-toc-single'));
                if (current) current.a.classList.add('active-toc-single');
              };

              if (!window._tocScrollBound) {
                window._tocScrollBound = true;
                window.addEventListener('scroll', syncActiveToc, { passive: true, capture: true });
                window.addEventListener('resize', syncActiveToc, { passive: true });
              }
              setTimeout(syncActiveToc, 80);
              // 建立固定於左上角的 macOS 互動式四色圓點工具列（收合側邊欄時依然常駐）
              const leftSidebar = document.querySelector('.sidebar.left');
              if (leftSidebar && !document.querySelector('.macos-traffic-lights')) {
                const homeLink = document.querySelector('.page-title a')?.getAttribute('href') || '/';
                const dotsWrap = document.createElement('div');
                dotsWrap.className = 'macos-traffic-lights';

                // 1. 淡粉色圓點：回首頁（小房子圖標）
                const pinkBtn = document.createElement('a');
                pinkBtn.href = homeLink;
                pinkBtn.className = 'traffic-dot dot-pink';
                pinkBtn.title = '回到首頁';
                pinkBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>';

                // 2. 淡黃色圓點：開啟搜尋（放大鏡圖標）
                const yellowBtn = document.createElement('button');
                yellowBtn.type = 'button';
                yellowBtn.className = 'traffic-dot dot-yellow';
                yellowBtn.title = '搜尋筆記';
                yellowBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
                yellowBtn.onclick = (e) => {
                  e.preventDefault();
                  const origSearch = document.querySelector('.sidebar.left .search-button, .sidebar.left button[class*="search"]');
                  if (origSearch) {
                    origSearch.click();
                  } else {
                    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true, ctrlKey: true, bubbles: true }));
                  }
                };

                // 3. 淡綠色圓點：一鍵同時收合／展開「左右兩側欄」（資料夾小圖標）
                const greenBtn = document.createElement('button');
                greenBtn.type = 'button';
                greenBtn.className = 'traffic-dot dot-green';
                greenBtn.title = '收合／展開左右側邊欄';
                greenBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>';
                greenBtn.onclick = (e) => {
                  e.preventDefault();
                  // 若在專注模式下點擊，先退出專注模式並展開左右欄
                  if (bodyEl.classList.contains('focus-mode')) {
                    bodyEl.classList.remove('focus-mode', 'left-collapsed', 'right-collapsed');
                    return;
                  }
                  const shouldCollapse = !bodyEl.classList.contains('left-collapsed') || !bodyEl.classList.contains('right-collapsed');
                  bodyEl.classList.toggle('left-collapsed', shouldCollapse);
                  bodyEl.classList.toggle('right-collapsed', shouldCollapse);
                };

                // 4. 淡藍色圓點：專注閱讀模式（隱藏左右欄 + 底部路徑列自動隱藏，滑鼠移到底部才浮現）
                const blueBtn = document.createElement('button');
                blueBtn.type = 'button';
                blueBtn.className = 'traffic-dot dot-blue';
                blueBtn.title = '專注閱讀模式';
                blueBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
                blueBtn.onclick = (e) => {
                  e.preventDefault();
                  const isFocus = bodyEl.classList.toggle('focus-mode');
                  bodyEl.classList.toggle('left-collapsed', isFocus);
                  bodyEl.classList.toggle('right-collapsed', isFocus);
                };
                dotsWrap.append(pinkBtn, yellowBtn, greenBtn, blueBtn);
                (bodyEl?.parentNode || document.body).appendChild(dotsWrap);
              }
            };

            const syncFolderIcons = () => {
              document.querySelectorAll('.sidebar.left li').forEach((li) => {
                const isFolder = Boolean(li.querySelector('svg') && li.querySelector('ul'));
                const label = isFolder
                  ? li.querySelector(':scope > div a, :scope > div button, :scope > a, :scope > button')
                  : li.querySelector(':scope > a');
                if (!label || label.dataset.fIcon) return;
                label.dataset.fIcon = '1';
                label.style.display = 'inline-flex';
                label.style.alignItems = 'flex-start';
                const sp = document.createElement('span');
                sp.style.cssText = 'display:inline-flex;align-items:center;margin-right:6px;margin-top:3px;flex-shrink:0;';
                if (isFolder) {
                  sp.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="sFG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7CD4FF"/><stop offset="100%" stop-color="#3E9BFF"/></linearGradient></defs><path fill="#2680EB" d="M3 5.5C3 4.67 3.67 4 4.5 4h4.8c.45 0 .88.2 1.16.55L11.6 6H19.5c.83 0 1.5.67 1.5 1.5v2H3v-4z"/><rect x="2" y="7.5" width="20" height="12.5" rx="2.5" fill="url(#sFG)"/><line x1="3" y1="8.2" x2="21" y2="8.2" stroke="#fff" stroke-opacity="0.55" stroke-width="1"/></svg>';
                } else {
                  sp.innerHTML = '<svg width="14" height="15" viewBox="0 0 24 24"><path fill="#fff" stroke="#98989d" stroke-width="1.5" d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path fill="#e5e5ea" d="M14 2v6h6z"/><path fill="none" stroke="#98989d" stroke-width="1.5" d="M14 2v6h6"/></svg>';
                }
                label.prepend(sp);
              });
            };

            const scrollTimers = new WeakMap();
            const showScrollbar = (el) => {
              if (!el) return;
              el.classList.add('is-scrolling');
              clearTimeout(scrollTimers.get(el));
              scrollTimers.set(el, setTimeout(() => { el.classList.remove('is-scrolling'); }, 850));
            };
            ['scroll', 'wheel'].forEach((evt) => {
              document.addEventListener(evt, (e) => {
                const box = e.target.closest ? e.target.closest('.center, .sidebar.left, .sidebar.right') : null;
                if (box) showScrollbar(box);
              }, { passive: true, capture: true });
            });

            document.addEventListener('DOMContentLoaded', () => { initFeatures(); syncFolderIcons(); });
            document.addEventListener('nav', () => { runGenie(); initFeatures(); syncFolderIcons(); });
            new MutationObserver(() => {
              syncFolderIcons();
              if (lastRect) setTimeout(() => { runGenie(); initFeatures(); syncFolderIcons(); }, 10);
            }).observe(document.documentElement, { childList: true, subtree: true });
          })();
        `}} />
      </head>
    )
  }

  return Head
}) satisfies QuartzComponentConstructor
