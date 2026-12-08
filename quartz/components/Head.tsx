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

        <script
          dangerouslySetInnerHTML={{
            __html: [
              "(function(){",
              "if(window._ok)return;window._ok=1;",
              "var r=null;",
              "document.addEventListener('pointerdown',function(e){var a=e.target.closest('a');if(a&&a.origin===location.origin)r=a.getBoundingClientRect();},true);",
              "function g(){",
              "if(!r||!r.width)return;var s=r;r=null;",
              "var t=document.querySelector('.center>article')||document.querySelector('.popover-hint');if(!t)return;",
              "var d=t.getBoundingClientRect();if(!d.width)return;",
              "var b=document.createElement('div');b.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:99999;filter:drop-shadow(0 8px 24px rgba(0,0,0,0.08))';",
              "var svg=document.createElementNS('http://w3.org');svg.setAttribute('width','100%');svg.setAttribute('height','100%');",
              "var p=document.createElementNS('http://w3.org');p.setAttribute('fill','rgba(255,255,255,0.92)');",
              "svg.appendChild(p);b.appendChild(svg);document.body.appendChild(b);",
              "var dh=Math.min(d.height,window.innerHeight-d.top+20),t0=performance.now(),dur=460;",
              "function step(now){",
              "var k=Math.min((now-t0)/dur,1),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;",
              "var lt=Math.max(0,Math.min(1,e/.68)),st=lt*lt*(3-2*lt);",
              "var lb=Math.max(0,Math.min(1,(e-.32)/.68)),sb=lb*lb*(3-2*lb);",
              "var x1=s.left+(d.left-s.left)*st,x2=x1+s.width+(d.width-s.width)*st,y1=s.top+(d.top-s.top)*e;",
              "var x3=s.left+(d.left-s.left)*sb,x4=x3+s.width+(d.width-s.width)*sb,y2=(s.top+s.height)+(d.top+dh-(s.top+s.height))*e;",
              "var my=(y1+y2)/2;",
              "p.setAttribute('d',['M',x1,y1,'L',x2,y1,'C',x2,my,x4,my,x4,y2,'L',x3,y2,'C',x3,my,x1,my,x1,y1,'Z'].join(' '));",
              "p.style.opacity=k<.7?1:(1-(k-.7)/.3);",
              "if(k<1)requestAnimationFrame(step);else b.remove();",
              "}requestAnimationFrame(step);",
              "}",
"function init(){",
              "var bodyEl=document.getElementById('quartz-body');",
              "if(bodyEl&&!document.querySelector('.sidebar-toggle-btn')){",
              "var lb=document.createElement('div');lb.className='sidebar-toggle-btn left-btn';lb.innerHTML='‹';",
              "lb.onclick=function(){bodyEl.classList.toggle('left-collapsed');lb.innerHTML=bodyEl.classList.contains('left-collapsed')?'›':'‹';};",
              "var rb=document.createElement('div');rb.className='sidebar-toggle-btn right-btn';rb.innerHTML='›';",
              "rb.onclick=function(){bodyEl.classList.toggle('right-collapsed');rb.innerHTML=bodyEl.classList.contains('right-collapsed')?'‹':'›';};",
              "bodyEl.parentNode.appendChild(lb);bodyEl.parentNode.appendChild(rb);",
              "}",
              "document.querySelectorAll('pre[data-language=\"dataviewjs\"],code.language-dataviewjs').forEach(function(blk){",
              "var pre=blk.tagName==='PRE'?blk:blk.closest('pre');if(!pre||pre.dataset.rendered)return;pre.dataset.rendered='true';",
              "var art=pre.closest('article')||document.body;",
              "var tbls=Array.from(art.querySelectorAll('table')).filter(function(t){return(t.compareDocumentPosition(pre)&4)!==0;});if(!tbls.length)return;",
              "var rows=Array.from(tbls[tbls.length-1].querySelectorAll('tr'));if(rows.length<2)return;",
              "var h=Array.from(rows[0].querySelectorAll('th,td')).map(function(c){return c.innerText.trim();});",
              "var pts=rows.slice(1).map(function(tr){var c=Array.from(tr.querySelectorAll('td,th')).map(function(x){return x.innerText.trim();});return{label:c[0],x:parseFloat(c[1]),y:parseFloat(c[2])};}).filter(function(p){return!isNaN(p.x)&&!isNaN(p.y);});if(pts.length<2)return;",
              "var n=pts.length,sX=pts.reduce(function(a,p){return a+p.x;},0),sY=pts.reduce(function(a,p){return a+p.y;},0);",
              "var sXY=pts.reduce(function(a,p){return a+p.x*p.y;},0),sXX=pts.reduce(function(a,p){return a+p.x*p.x;},0),sYY=pts.reduce(function(a,p){return a+p.y*p.y;},0);",
              "var m=(n*sXY-sX*sY)/(n*sXX-sX*sX),b=(sY-m*sX)/n,r2=Math.pow((n*sXY-sX*sY)/Math.sqrt((n*sXX-sX*sX)*(n*sYY-sY*sY)),2);",
              "var xs=pts.map(function(p){return p.x;}),ys=pts.map(function(p){return p.y;});",
              "var minX=Math.min.apply(null,xs),maxX=Math.max.apply(null,xs),minY=Math.min.apply(null,ys),maxY=Math.max.apply(null,ys);",
              "var padX=(maxX-minX)*.15||1,padY=(maxY-minY)*.18||1,x0=minX-padX,x1=maxX+padX,y0=minY-padY,y1=maxY+padY;",
              "var W=560,H=360,L=68,R=24,T=44,B=54,sx=function(x){return L+((x-x0)/(x1-x0))*(W-L-R);},sy=function(y){return H-B-((y-y0)/(y1-y0))*(H-T-B);};",
              "var s=['<svg viewBox=\"0 0 560 360\" style=\"width:100%;height:auto;font-family:-apple-system,sans-serif\">',",
              "'<circle cx=\"265\" cy=\"18\" r=\"5\" fill=\"#8da6b8\"/><text x=\"275\" y=\"22\" font-size=\"12.5\" fill=\"#334155\">實驗數據</text>',",
              "'<line x1=\"345\" y1=\"18\" x2=\"365\" y2=\"18\" stroke=\"#e29ca3\" stroke-width=\"2.5\"/>',",
              "'<text x=\"372\" y=\"22\" font-size=\"12.5\" fill=\"#334155\">y = '+m.toFixed(3)+'x + '+b.toFixed(3)+' (R² = '+r2.toFixed(3)+')</text>'];",
              "for(var i=0;i<=5;i++){var gx=L+(i/5)*(W-L-R),gy=T+(i/5)*(H-T-B),vx=x0+(i/5)*(x1-x0),vy=y1-(i/5)*(y1-y0);",
              "s.push('<line x1=\"'+gx+'\" y1=\"'+T+'\" x2=\"'+gx+'\" y2=\"'+(H-B)+'\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>');",
              "s.push('<line x1=\"'+L+'\" y1=\"'+gy+'\" x2=\"'+(W-R)+'\" y2=\"'+gy+'\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>');",
              "s.push('<text x=\"'+gx+'\" y=\"'+(H-B+18)+'\" text-anchor=\"middle\" font-size=\"11.5\" fill=\"#64748b\">'+(Math.round(vx*10)/10)+'</text>');",
              "s.push('<text x=\"'+(L-10)+'\" y=\"'+(gy+4)+'\" text-anchor=\"end\" font-size=\"11.5\" fill=\"#64748b\">'+(Math.round(vy*10)/10)+'</text>');}",
              "s.push('<line x1=\"'+L+'\" y1=\"'+T+'\" x2=\"'+L+'\" y2=\"'+(H-B)+'\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/>');",
              "s.push('<line x1=\"'+L+'\" y1=\"'+(H-B)+'\" x2=\"'+(W-R)+'\" y2=\"'+(H-B)+'\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/>');",
              "s.push('<text x=\"'+((L+W-R)/2)+'\" y=\"'+(H-12)+'\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\">'+(h[1]||'X 軸')+'</text>');",
              "s.push('<text x=\"18\" y=\"'+((T+H-B)/2)+'\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\" transform=\"rotate(-90,18,'+((T+H-B)/2)+')\">'+(h[2]||'Y 軸')+'</text>');",
              "s.push('<line x1=\"'+sx(minX)+'\" y1=\"'+sy(m*minX+b)+'\" x2=\"'+sx(maxX)+'\" y2=\"'+sy(m*maxX+b)+'\" stroke=\"#e29ca3\" stroke-width=\"2.5\"/>');",
              "pts.forEach(function(p){s.push('<circle cx=\"'+sx(p.x)+'\" cy=\"'+sy(p.y)+'\" r=\"5\" fill=\"#8da6b8\" stroke=\"#fff\" stroke-width=\"1.5\"><title>'+p.label+': ('+p.x+', '+p.y+')</title></circle>');});",
              "s.push('</svg>');",
              "var w=document.createElement('div');w.style.cssText='max-width:600px;margin:16px 0;padding:22px 26px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;corner-shape:superellipse(1.6);box-shadow:0 1px 3px rgba(15,23,42,.04)';",
              "w.innerHTML=s.join('');pre.style.display='none';pre.parentNode.insertBefore(w,pre);",
              "});",
              "}",
              "document.addEventListener('DOMContentLoaded',init);",
              "document.addEventListener('nav',function(){g();init();});",
              "new MutationObserver(function(){if(r)setTimeout(function(){g();init();},10);}).observe(document.documentElement,{childList:true,subtree:true});",
              "})();"
            ].join("")
          }}
        />
      </head>
    )
  }

  return Head
}) satisfies QuartzComponentConstructor