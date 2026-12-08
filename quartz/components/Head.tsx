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
          document.addEventListener("nav", () => {
                        if (!window._macGenieHooked) {
              window._macGenieHooked = true;
              document.addEventListener('click', (e) => {
                const link = e.target.closest('[class*="explorer"] a, a.internal');
                if (!link) return;

                const srcRect = link.getBoundingClientRect();
                setTimeout(() => {
                  const target = document.querySelector('.center > article') || document.querySelector('.popover-hint');
                  if (!target) return;
                  const dstRect = target.getBoundingClientRect();
                  if (!dstRect.width) return;

                  // 先隱藏真實 A4 紙張，讓替身表演完「扭出來」再無縫接手
                  target.style.opacity = '0';

                  const slices = 18; // 切分成 18 條水平切片，模擬 S 型流體扭曲
                  const container = document.createElement('div');
                  container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;';
                  document.body.appendChild(container);

                  const sliceEls = [];
                  for (let i = 0; i < slices; i++) {
                    const el = document.createElement('div');
                    el.style.cssText = 'position:fixed;background:#ffffff;box-shadow:0 4px 20px rgba(0,0,0,0.06);will-change:transform,left,top,width,height;';
                    if (i === 0) el.style.borderRadius = '16px 16px 0 0';
                    if (i === slices - 1) el.style.borderRadius = '0 0 16px 16px';
                    container.appendChild(el);
                    sliceEls.push(el);
                  }

                  const startTime = performance.now();
                  const duration = 480; // 動畫總時長 (毫秒)

                  const animate = (now) => {
                    const rawT = Math.min((now - startTime) / duration, 1);
                    // Apple 經典阻尼加速曲線
                    const ease = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

                    for (let i = 0; i < slices; i++) {
                      const ratio = i / (slices - 1); // 0 (頂端) ~ 1 (底端)
                      // 讓頂端先拉出、底端延遲跟隨，形成 Mac 神奇效果的「S 型扭動時間差」
                      const delay = ratio * 0.28;
                      const localT = Math.max(0, Math.min(1, (ease - delay) / (1 - delay)));
                      const sCurve = localT * localT * (3 - 2 * localT); // Smoothstep S 型曲線

                      const sTop = srcRect.top + ratio * srcRect.height;
                      const sH = srcRect.height / slices + 1;
                      const dTop = dstRect.top + ratio * dstRect.height;
                      const dH = dstRect.height / slices + 1;

                      const curLeft = srcRect.left + (dstRect.left - srcRect.left) * sCurve;
                      const curTop = sTop + (dTop - sTop) * ease;
                      const curW = srcRect.width + (dstRect.width - srcRect.width) * sCurve;
                      const curH = sH + (dH - sH) * ease;

                      const el = sliceEls[i];
                      el.style.left = curLeft + 'px';
                      el.style.top = curTop + 'px';
                      el.style.width = curW + 'px';
                      el.style.height = curH + 'px';
                      el.style.opacity = Math.min(1, rawT * 3);
                    }

                    if (rawT < 1) {
                      requestAnimationFrame(animate);
                    } else {
                      target.style.opacity = '1';
                      container.remove();
                    }
                  };
                  requestAnimationFrame(animate);
                }, 45);
              });
            }

              document.addEventListener('click', (e) => {
                const link = e.target.closest('[class*="explorer"] a, a.internal');
                if (link) {
                  document.documentElement.style.setProperty('--click-y', e.clientY + 'px');
                  setTimeout(playReveal, 35);
                }
              });
            }

                if (e.target.closest('[class*="explorer"] a, a.internal')) {
                  setTimeout(playReveal, 40);
                }
              });
            }

            const bodyEl = document.getElementById('quartz-body');
            if (bodyEl && !document.querySelector('.sidebar-toggle-btn')) {
              const leftBtn = document.createElement('div');
              leftBtn.className = 'sidebar-toggle-btn left-btn';
              leftBtn.innerHTML = '‹';
              leftBtn.title = '收合/展開左側欄';
              leftBtn.onclick = () => {
                bodyEl.classList.toggle('left-collapsed');
                leftBtn.innerHTML = bodyEl.classList.contains('left-collapsed') ? '›' : '‹';
              };

              const rightBtn = document.createElement('div');
              rightBtn.className = 'sidebar-toggle-btn right-btn';
              rightBtn.innerHTML = '›';
              rightBtn.title = '收合/展開右側目錄';
              rightBtn.onclick = () => {
                bodyEl.classList.toggle('right-collapsed');
                rightBtn.innerHTML = bodyEl.classList.contains('right-collapsed') ? '‹' : '›';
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

              let svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;font-family:-apple-system,sans-serif">';
              svg += '<circle cx="' + (W - 295) + '" cy="18" r="5" fill="#8da6b8"/><text x="' + (W - 285) + '" y="22" font-size="12.5" fill="#334155">實驗數據</text>';
              svg += '<line x1="' + (W - 215) + '" y1="18" x2="' + (W - 195) + '" y2="18" stroke="#e29ca3" stroke-width="2.5"/><text x="' + (W - 188) + '" y="22" font-size="12.5" fill="#334155">y = ' + m.toFixed(3) + 'x + ' + b.toFixed(3) + ' (R² = ' + r2.toFixed(3) + ')</text>';

              for (let i = 0; i <= 5; i++) {
                const gx = L + (i / 5) * (W - L - R), gy = T + (i / 5) * (H - T - B);
                const vx = x0 + (i / 5) * (x1 - x0), vy = y1 - (i / 5) * (y1 - y0);
                svg += '<line x1="' + gx + '" y1="' + T + '" x2="' + gx + '" y2="' + (H - B) + '" stroke="#e2e8f0" stroke-width="1"/>';
                svg += '<line x1="' + L + '" y1="' + gy + '" x2="' + (W - R) + '" y2="' + gy + '" stroke="#e2e8f0" stroke-width="1"/>';
                svg += '<text x="' + gx + '" y="' + (H - B + 18) + '" text-anchor="middle" font-size="11.5" fill="#64748b">' + Math.round(vx * 10) / 10 + '</text>';
                svg += '<text x="' + (L - 10) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="11.5" fill="#64748b">' + Math.round(vy * 10) / 10 + '</text>';
              }
              svg += '<line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + (H - B) + '" stroke="#94a3b8" stroke-width="1.3"/>';
              svg += '<line x1="' + L + '" y1="' + (H - B) + '" x2="' + (W - R) + '" y2="' + (H - B) + '" stroke="#94a3b8" stroke-width="1.3"/>';
              svg += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="14" fill="#334155">' + (h[1] || 'X 軸') + '</text>';
              svg += '<text x="18" y="' + ((T + H - B) / 2) + '" text-anchor="middle" font-size="14" fill="#334155" transform="rotate(-90, 18, ' + ((T + H - B) / 2) + ')">' + (h[2] || 'Y 軸') + '</text>';

              svg += '<line x1="' + sx(minX) + '" y1="' + sy(m * minX + b) + '" x2="' + sx(maxX) + '" y2="' + sy(m * maxX + b) + '" stroke="#e29ca3" stroke-width="2.5"/>';
              pts.forEach(p => {
                svg += '<circle cx="' + sx(p.x) + '" cy="' + sy(p.y) + '" r="5" fill="#8da6b8" stroke="#fff" stroke-width="1.5"><title>' + p.label + ': (' + p.x + ', ' + p.y + ')</title></circle>';
              });
              svg += '</svg>';

              const wrap = document.createElement('div');
              wrap.style.cssText = 'max-width:600px;margin:16px 0;padding:22px 26px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 1px 3px rgba(15,23,42,.04)';
              wrap.innerHTML = svg;
              pre.style.display = 'none';
              pre.parentNode.insertBefore(wrap, pre);
            });
          });
        `}} />
      </head>
    )
  }

  return Head
}) satisfies QuartzComponentConstructor
