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

    // The page's public URL, as the sitemap lists it: `folder/` for `folder/index`,
    // no `index` for the home page, encoded.
    const isNotFound = fileData.slug === "404"
    const pageUrl = isNotFound
      ? url.toString()
      : joinSegments(url.toString(), encodeURI(simplifySlug(fileData.slug!)))
    // Notes (not the home page, folder or tag pages) are articles.
    const isArticle =
      !isNotFound &&
      fileData.relativePath !== undefined &&
      fileData.slug !== "index" &&
      !fileData.slug!.endsWith("/index") &&
      !fileData.slug!.startsWith("tags/")
    // Real dates only: a date no source gave is the build time (see util/dates), and an
    // invalid `published:` gives none.
    const published = isArticle ? realDate(fileData, "published")?.toISOString() : undefined
    const modified = isArticle ? realDate(fileData, "modified")?.toISOString() : undefined

    const usesCustomOgImage = ctx.cfg.plugins.emitters.some((e) => e.name === "CustomOgImages")
    // the Fonts plugin (configuration.fonts, on by default) loads the fonts itself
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
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            {/* Font files are fetched with CORS, so only a CORS connection is reused. */}
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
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
    const codeBlocks = document.querySelectorAll('pre[data-language="dataviewjs"], code.language-dataviewjs');
    codeBlocks.forEach((block) => {
      const pre = block.tagName === 'PRE' ? block : block.closest('pre');
      if (!pre || pre.dataset.rendered) return;
      pre.dataset.rendered = "true";

      const article = pre.closest('article') || document.body;
      const allTables = Array.from(article.querySelectorAll('table'));
      const precedingTables = allTables.filter(tbl => (tbl.compareDocumentPosition(pre) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0);

      if (precedingTables.length === 0) return;
      const targetTbl = precedingTables[precedingTables.length - 1];
      const rows = Array.from(targetTbl.querySelectorAll('tr'));
      if (rows.length < 2) return;

      const headers = Array.from(rows[0].querySelectorAll('th, td')).map(c => c.innerText.trim());
      const xAxisTitle = headers[1] || 'X 軸';
      const yAxisTitle = headers[2] || 'Y 軸';
      const points = rows.slice(1).map(tr => {
        const cells = Array.from(tr.querySelectorAll('td, th')).map(c => c.innerText.trim());
        return {
          label: cells[0],
          x: parseFloat(cells[1]),
          y: parseFloat(cells[2])
        };
      }).filter(p => !isNaN(p.x) && !isNaN(p.y));

      if (points.length < 2) return;

      const n = points.length;
      const sumX = points.reduce((acc, p) => acc + p.x, 0);
      const sumY = points.reduce((acc, p) => acc + p.y, 0);
      const sumXY = points.reduce((acc, p) => acc + p.x * p.y, 0);
      const sumXX = points.reduce((acc, p) => acc + p.x * p.x, 0);
      const sumYY = points.reduce((acc, p) => acc + p.y * p.y, 0);

      const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
      const intercept = (sumY - slope * sumX) / n;
      const rNum = (n * sumXY - sumX * sumY);
      const rDen = Math.sqrt((n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY));
      const rSquared = Math.pow(rNum / rDen, 2);

      const minX = Math.min(...points.map(p => p.x));
      const maxX = Math.max(...points.map(p => p.x));
      const regLine = [
        { x: minX, y: slope * minX + intercept },
        { x: maxX, y: slope * maxX + intercept }
      ];

      const wrapper = document.createElement('div');
      wrapper.style.cssText = 'max-width: 600px; min-height: 400px; margin: 16px 0; padding: 22px 26px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.03);';
      const canvas = document.createElement('canvas');
      wrapper.appendChild(canvas);

      pre.style.display = 'none';
      pre.parentNode.insertBefore(wrapper, pre);

      const cleanFontFamily = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans TC", "Microsoft JhengHei", sans-serif';
      const draw = () => {
        if (typeof Chart === 'undefined') { setTimeout(draw, 100); return; }
        new Chart(canvas, {
          type: 'scatter',
          data: {
            datasets: [
              {
                label: '實驗數據',
                data: points,
                backgroundColor: 'rgba(141, 166, 184, 0.92)',
                borderColor: '#ffffff',
                borderWidth: 1.5,
                pointRadius: 4.8,
                pointHoverRadius: 6.8,
                pointStyle: 'circle'
              },
              {
                label: \`y = \${slope.toFixed(3)}x + \${intercept.toFixed(3)}  (R² = \${rSquared.toFixed(3)})\`,
                data: regLine,
                type: 'line',
                borderColor: '#e29ca3',
                backgroundColor: 'transparent',
                borderWidth: 2.3,
                fill: false,
                pointRadius: 0,
                pointStyle: 'line'
              }
            ]
          },
          options: {
            animation: false,
            aspectRatio: 1.4,
            plugins: {
              title: { display: false },
              legend: {
                position: 'top',
                align: 'end',
                labels: {
                  color: '#334155',
                  usePointStyle: true,
                  boxWidth: 8,
                  padding: 18,
                  font: { size: 14, weight: 'normal', family: cleanFontFamily }
                }
              },
              tooltip: {
                backgroundColor: 'rgba(51, 65, 85, 0.92)',
                titleColor: '#ffffff',
                bodyColor: '#ffffff',
                titleFont: { size: 14, weight: 'bold', family: cleanFontFamily },
                bodyFont: { size: 13.5, family: cleanFontFamily },
                padding: 12,
                cornerRadius: 8,
                callbacks: {
                  label: (ctx) => {
                    const raw = ctx.raw;
                    return raw.label ? \`\${raw.label}: (\${raw.x}, \${raw.y})\` : \`回歸預測: (\${raw.x}, \${raw.y.toFixed(3)})\`;
                  }
                }
              }
            },
            scales: {
              x: {
                grace: '10%',
                grid: { display: true, color: 'rgba(148, 163, 184, 0.22)' },
                border: { color: '#94a3b8', width: 1.3 },
                ticks: { color: '#475569', padding: 8, font: { size: 13.5, family: cleanFontFamily } },
                title: { display: true, text: xAxisTitle, color: '#334155', font: { size: 18, weight: 'normal', family: cleanFontFamily }, padding: { top: 10 } }
              },
              y: {
                grace: '12%',
                grid: { display: true, color: 'rgba(148, 163, 184, 0.22)' },
                border: { color: '#94a3b8', width: 1.3 },
                ticks: { color: '#475569', padding: 8, font: { size: 13.5, family: cleanFontFamily } },
                title: { display: true, text: yAxisTitle, color: '#334155', font: { size: 18, weight: 'normal', family: cleanFontFamily }, padding: { bottom: 10 } }
              }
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
