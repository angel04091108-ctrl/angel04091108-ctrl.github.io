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
        <script src="https://jsdelivr.net"></script>
        <script dangerouslySetInnerHTML={{__html: `
          document.addEventListener("nav", () => {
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
              const minX = Math.min(...pts.map(p => p.x)), maxX = Math.max(...pts.map(p => p.x));
              const wrap = document.createElement('div');
              wrap.style.cssText = 'max-width:600px;min-height:400px;margin:16px 0;padding:22px 26px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;box-shadow:0 1px 3px rgba(15,23,42,.04)';
              const cvs = document.createElement('canvas'); wrap.appendChild(cvs);
              pre.style.display = 'none'; pre.parentNode.insertBefore(wrap, pre);
              const draw = () => {
                if (typeof Chart === 'undefined') { setTimeout(draw, 100); return; }
                new Chart(cvs, {
                  type: 'scatter',
                  data: {
                    datasets: [
                      { label: '實驗數據', data: pts, backgroundColor: 'rgba(141,166,184,0.92)', borderColor: '#fff', borderWidth: 1.5, pointRadius: 4.8, pointHoverRadius: 6.8 },
                      { label: 'y = ' + m.toFixed(3) + 'x + ' + b.toFixed(3) + '  (R² = ' + r2.toFixed(3) + ')', data: [{ x: minX, y: m * minX + b }, { x: maxX, y: m * maxX + b }], type: 'line', borderColor: '#e29ca3', borderWidth: 2.3, fill: false, pointRadius: 0 }
                    ]
                  },
                  options: {
                    animation: false, aspectRatio: 1.4,
                    plugins: {
                      legend: { position: 'top', align: 'end', labels: { color: '#334155', usePointStyle: true, boxWidth: 8, padding: 18, font: { size: 14 } } },
                      tooltip: { callbacks: { label: (c) => c.raw.label ? c.raw.label + ': (' + c.raw.x + ', ' + c.raw.y + ')' : '回歸預測: (' + c.raw.x + ', ' + c.raw.y.toFixed(3) + ')' } }
                    },
                    scales: {
                      x: { grace: '10%', grid: { color: 'rgba(148,163,184,0.22)' }, border: { color: '#94a3b8', width: 1.3 }, ticks: { color: '#475569', font: { size: 13.5 } }, title: { display: true, text: h[1] || 'X 軸', color: '#334155', font: { size: 18 } } },
                      y: { grace: '12%', grid: { color: 'rgba(148,163,184,0.22)' }, border: { color: '#94a3b8', width: 1.3 }, ticks: { color: '#475569', font: { size: 13.5 } }, title: { display: true, text: h[2] || 'Y 軸', color: '#334155', font: { size: 18 } } }
                    }
                  }
                });
              };
              draw();
            });
          });
        `}} />
      </head>
    )
  }

  return Head
}) satisfies QuartzComponentConstructor
