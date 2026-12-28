#!/usr/bin/env node
/**
 * Writes HTML shells for key public routes (Vercel serves these before SPA fallback).
 * Crawlers see route-specific content in #static-route-prerender.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = process.env.PRERENDER_OUT
  ? path.resolve(process.env.PRERENDER_OUT)
  : path.join(root, "dist", "public");
const indexPath = process.env.PRERENDER_INDEX
  ? path.resolve(process.env.PRERENDER_INDEX)
  : path.join(outDir, "index.html");
const dataDir = path.join(root, "client", "src", "data");

if (!fs.existsSync(indexPath)) {
  console.error("FAIL: index html missing — run vite build first");
  process.exit(1);
}

const indexHtml = fs.readFileSync(indexPath, "utf8");
const headMatch = indexHtml.match(/<head>[\s\S]*?<\/head>/i);
const head = headMatch ? headMatch[0] : '<head><meta charset="UTF-8" /></head>';

/** Parse slug + title from blogPostsDe*.ts */
function parseBlogPosts(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const src = fs.readFileSync(filePath, "utf8");
  const posts = [];
  const re = /slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?description:\s*\n?\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(src))) {
    posts.push({ slug: m[1], title: m[2], description: m[3] });
  }
  return posts;
}

const blogPosts = [
  ...parseBlogPosts(path.join(dataDir, "blogPostsDe.ts")),
  ...parseBlogPosts(path.join(dataDir, "blogPostsDeExtended.ts")),
];
// dedupe by slug
const seen = new Set();
const uniqueBlog = blogPosts.filter((p) => {
  if (seen.has(p.slug)) return false;
  seen.add(p.slug);
  return true;
});

const staticRoutes = [
  {
    dir: "about",
    title: "Über AGR Multimedia — Webdesign & SEO in Geislingen",
    description:
      "Agron Osmani — Gründer von AGR Multimedia. Webdesign, SEO und Multimedia für KMU in Geislingen, Göppingen und Region.",
    h1: "Über AGR Multimedia — Webdesign, KI-Multimedia & Marketing in Geislingen",
    lead: "Agron Osmani entwickelt Websites, SEO und Multimedia für Handwerk, Dienstleister und kleine Unternehmen in Geislingen an der Steige.",
    canonical: "https://www.agrmultimedia.com/about",
    bodyHtml: `<section><h2>Warum AGR Multimedia?</h2><ul><li>Persönliche Betreuung in Geislingen</li><li>Lokales Webdesign + SEO für KMU</li><li>Referenzen: Toni's Autopflege, Tairovic, FixBike, IlmBuds</li></ul></section><p><a href="/kontakt">Kontakt</a> · <a href="/webdesign-geislingen-an-der-steige">Webdesign Geislingen</a></p>`,
  },
  {
    dir: "blog",
    title: "Blog — Webdesign, SEO & Marketing | AGR Multimedia",
    description: "Ratgeber zu Webdesign, lokalem SEO und Conversion für KMU in Geislingen und Göppingen.",
    h1: "Blog — Webdesign & lokales SEO für KMU",
    lead: "Praxisartikel zu Webdesign, SEO, Google Maps und Conversion für Unternehmen in Geislingen und der Region.",
    canonical: "https://www.agrmultimedia.com/blog",
    bodyHtml: `<ul>${uniqueBlog
      .slice(0, 20)
      .map((p) => `<li><a href="/blog/${p.slug}">${p.title}</a></li>`)
      .join("")}</ul>`,
  },
  {
    dir: "portfolio",
    title: "Portfolio — AGR Multimedia",
    h1: "Portfolio AGR Multimedia",
    lead: "Case Studies: Toni's Autopflege, Tairovic Gebäudeservice, FixBike, IlmBuds — Webdesign und SEO für KMU.",
    canonical: "https://www.agrmultimedia.com/portfolio",
    bodyHtml: `<ul><li><a href="/portfolio/webdesign">Webdesign</a></li><li><a href="/portfolio/movie-trailer">Movie-Trailer</a></li><li><a href="/portfolio/video-reklame">Video-Werbung</a></li><li><a href="/portfolio/kurze-videoclips">Kurze Videoclips</a></li><li><a href="/portfolio/spirituelle-videospots">Spirituelle Videospots</a></li><li><a href="/portfolio/video-schnitt">Video-Schnitt</a></li><li><a href="/portfolio/grafik">Grafik</a></li><li><a href="/portfolio/ux">UX</a></li><li><a href="/portfolio/tonis-autopflege">Toni's Autopflege</a></li><li><a href="/portfolio/tairovic-gebaeudeservice">Tairovic Gebäudeservice</a></li><li><a href="/portfolio/fixbike">FixBike</a></li><li><a href="/portfolio/enchanted-chronicles">The Enchanted Chronicles</a></li><li><a href="/portfolio/ilmbuds">IlmBuds</a></li></ul>`,
  },
  {
    dir: "portfolio/webdesign",
    title: "Webdesign Portfolio | AGR Multimedia",
    h1: "Webdesign & SEO",
    lead: "Business-Websites und SEO-Fallstudien von AGR Multimedia.",
    canonical: "https://www.agrmultimedia.com/portfolio/webdesign",
    bodyHtml: `<p><a href="/portfolio">Portfolio</a></p>`,
  },
  {
    dir: "portfolio/movie-trailer",
    title: "Movie-Trailer mit KI | AGR Multimedia Portfolio",
    h1: "Movie-Trailer",
    lead: "Movie-Trailer, erstellt mit KI-Tools und geschnitten in Adobe Premiere Pro.",
    canonical: "https://www.agrmultimedia.com/portfolio/movie-trailer",
    bodyHtml: `<p><a href="/portfolio">Portfolio</a></p>`,
  },
  {
    dir: "portfolio/video-reklame",
    title: "KI-Video-Werbung für Unternehmen | AGR Multimedia Portfolio",
    h1: "Video-Werbung für Unternehmen",
    lead: "Video-Werbung für Unternehmen, erstellt mit KI-Tools und montiert in Adobe Premiere Pro.",
    canonical: "https://www.agrmultimedia.com/portfolio/video-reklame",
    bodyHtml: `<p><a href="/portfolio">Portfolio</a></p>`,
  },
  {
    dir: "portfolio/kurze-videoclips",
    title: "Kurze KI-Videoclips | AGR Multimedia Portfolio",
    h1: "Kurze Videoclips",
    lead: "Kurze Videoclips, erstellt mit KI-Tools und montiert in Adobe Premiere Pro.",
    canonical: "https://www.agrmultimedia.com/portfolio/kurze-videoclips",
    bodyHtml: `<p><a href="/portfolio">Portfolio</a></p>`,
  },
  {
    dir: "portfolio/spirituelle-videospots",
    title: "Spirituelle KI-Videospots | AGR Multimedia Portfolio",
    h1: "Spirituelle Videospots",
    lead: "Spirituelle Videospots, erstellt mit KI-Tools und montiert in Adobe Premiere Pro.",
    canonical: "https://www.agrmultimedia.com/portfolio/spirituelle-videospots",
    bodyHtml: `<p><a href="/portfolio">Portfolio</a></p>`,
  },
  {
    dir: "portfolio/video-schnitt",
    title: "Video-Schnitt Portfolio | AGR Multimedia",
    h1: "Video-Schnitt",
    lead: "Klassischer Videoschnitt mit Adobe Premiere Pro und After Effects CC.",
    canonical: "https://www.agrmultimedia.com/portfolio/video-schnitt",
    bodyHtml: `<p><a href="/portfolio">Portfolio</a></p>`,
  },
  {
    dir: "portfolio/grafik",
    title: "Grafikdesign Portfolio | AGR Multimedia",
    h1: "Grafikdesign",
    lead: "Markengrafiken und KI-Fotokreation von AGR Multimedia.",
    canonical: "https://www.agrmultimedia.com/portfolio/grafik",
    bodyHtml: `<p><a href="/portfolio">Portfolio</a></p>`,
  },
  {
    dir: "portfolio/ux",
    title: "UX und Engineering | AGR Multimedia Portfolio",
    h1: "UX & Engineering",
    lead: "UX, technisches SEO, Barrierefreiheit und Performance von AGR Multimedia.",
    canonical: "https://www.agrmultimedia.com/portfolio/ux",
    bodyHtml: `<p><a href="/portfolio">Portfolio</a></p>`,
  },
  {
    dir: "kontakt",
    title: "Kontakt — AGR Multimedia",
    h1: "Kontakt — AGR Multimedia",
    lead: "Kostenlose Einschätzung für Webdesign, Grafik und Video. Geislingen an der Steige.",
    canonical: "https://www.agrmultimedia.com/kontakt",
  },
  {
    dir: "webdesign-seo",
    title: "Webdesign & SEO — AGR Multimedia",
    description:
      "Webdesign und SEO für KMU in Geislingen — ab 890 € Basis, ab 1.490 € SEO-Paket. Individuelles Angebot nach Erstgespräch.",
    h1: "Webdesign und SEO für kleine Unternehmen",
    lead: "Business-Websites mit On-Page-SEO für Geislingen, Göppingen und Region — persönlich umgesetzt von AGR Multimedia.",
    canonical: "https://www.agrmultimedia.com/webdesign-seo",
    bodyHtml: `<section><h2>Preise ab</h2><p>Basis-Website ab 890 € · SEO-Website ab 1.490 € · Komplettpaket ab 2.290 €</p></section><p><a href="/kontakt">Angebot anfragen</a> · <a href="/webdesign-geislingen-an-der-steige">Guide Webdesign Geislingen</a></p>`,
  },
  {
    dir: "videoproduktion",
    title: "Videoproduktion — AGR Multimedia",
    h1: "Professionelle Videoproduktion & AI Motion Design",
    lead: "Video Production Geislingen — Social Media Cuts, Corporate Videos, AI Post-Production für KMU.",
    canonical: "https://www.agrmultimedia.com/videoproduktion",
    bodyHtml: `<p><a href="https://www.youtube.com/@AGRMultimedia">YouTube Kanal</a> · <a href="/kontakt">Anfrage</a></p>`,
  },
  {
    dir: "digital-marketing",
    title: "Digital Marketing — AGR Multimedia",
    h1: "Digital Marketing für kleine Unternehmen",
    lead: "Online-Marketing, SEO und Content für KMU in Geislingen und der Region.",
    canonical: "https://www.agrmultimedia.com/digital-marketing",
  },
  {
    dir: "ai-content-creation",
    title: "KI Content Creation — AGR Multimedia",
    h1: "KI-gestützte Inhaltserstellung mit Qualitätskontrolle",
    lead: "AI Content für Websites, Social Media und Marketing — mit menschlicher Prüfung.",
    canonical: "https://www.agrmultimedia.com/ai-content-creation",
  },
  {
    dir: "bewertungen",
    title: "Bewertungen — AGR Multimedia",
    h1: "Bewertungen und Google Maps",
    lead: "Verifizierte Kundenstimmen zu AGR Multimedia.",
    canonical: "https://www.agrmultimedia.com/bewertungen",
  },
  {
    dir: "graphic-design",
    title: "Grafikdesign Geislingen | Branding & Logo",
    description:
      "Grafikdesign als Ergänzung zum Webauftritt: Logo, Branding, Flyer und Marketing-Visuals für KMU in Geislingen an der Steige.",
    h1: "Grafikdesign für kleine Unternehmen",
    lead: "Klare und praktische visuelle Kommunikation für Unternehmen, die professionelles Branding für Web, Social Media und Print brauchen.",
    canonical: "https://www.agrmultimedia.com/graphic-design",
    bodyHtml: `
    <section><h2>Service-Kategorien</h2>
    <p>Corporate Design, Fotomanipulation, Branding, Visitenkarten, Filmplakat und Retusche-Arbeiten.</p></section>
    <p><a href="/kontakt">Grafikdesign-Beratung anfragen</a> · <a href="/portfolio">Portfolio</a></p>`,
    en: {
      title: "Graphic Design & Branding | AGR Multimedia Geislingen",
      description:
        "Logo design, branding systems, and marketing visuals that help small businesses look professional online and in print.",
      h1: "Graphic Design Services for Small Businesses",
      lead: "Clean and practical visual communication for businesses that need professional branding across web, social, and print.",
      bodyHtml: `
    <section><h2>Service categories</h2>
    <p>Corporate design, photo manipulation, branding, business cards, movie posters and retouching.</p></section>
    <p><a href="/kontakt?lang=en">Request graphic design consultation</a> · <a href="/portfolio?lang=en">Portfolio</a></p>`,
    },
  },
  {
    dir: "webdesign-geislingen-an-der-steige",
    title: "Webdesign Geislingen an der Steige | Professionelle Websites für KMU — AGR Multimedia",
    description:
      "Professionelles Webdesign in Geislingen an der Steige für Handwerk und lokale Firmen. Lokales SEO, responsive Design, persönliche Betreuung. Jetzt unverbindlich anfragen.",
    h1: "Webdesign Geislingen an der Steige — professionelle Websites für lokale Unternehmen",
    lead: "Moderne Business-Websites mit lokalem SEO für Handwerk, Dienstleister und kleine Firmen in Geislingen.",
    canonical: "https://www.agrmultimedia.com/webdesign-geislingen-an-der-steige",
    bodyHtml: `
    <section><h2>Professionelles Webdesign in Geislingen</h2>
    <p>Eine Website ist oft der erste Kontaktpunkt zwischen Ihrem Unternehmen und potenziellen Kunden. Professionelles Webdesign vermittelt Vertrauen und führt Besucher zum Kontakt.</p>
    <p>Basis ab 890 € · SEO-Paket ab 1.490 € · Komplettpaket ab 2.290 € — individuelles Angebot nach Erstgespräch.</p></section>
    <section><h2>FAQ</h2>
    <p><strong>Für welche Branchen?</strong> Handwerk, Reinigung, Autopflege, Dienstleister.</p>
    <p><strong>Was kostet eine Website?</strong> Transparentes Angebot nach kurzem Gespräch.</p></section>
    <p><a href="/kontakt">Beratung</a> · <a href="/webdesign-seo">Webdesign &amp; SEO</a> · <a href="/blog">Blog</a></p>`,
    en: {
      title: "Web Design Geislingen an der Steige | Business Websites & SEO — AGR Multimedia",
      description:
        "Professional web design in Geislingen an der Steige: modern business websites, local SEO and responsive design for trades and SMEs. Individual quote after a free consultation.",
      h1: "Web design in Geislingen an der Steige — professional websites for local businesses",
      lead: "Modern business websites with local SEO for trades, service businesses and small firms in Geislingen.",
      bodyHtml: `
    <section><h2>Professional web design in Geislingen</h2>
    <p>A website is often the first contact between a business and a potential customer. Professional web design builds trust and leads visitors to get in touch.</p>
    <p>Basic sites from €890 · SEO package from €1,490 · complete package from €2,290 — an individual quote after a first conversation.</p></section>
    <section><h2>FAQ</h2>
    <p><strong>Which industries?</strong> Trades, cleaning, car care and service businesses.</p>
    <p><strong>What does a website cost?</strong> A clear quote after a short conversation.</p></section>
    <p><a href="/kontakt?lang=en">Consultation</a> · <a href="/webdesign-seo?lang=en">Web design &amp; SEO</a> · <a href="/blog?lang=en">Blog</a></p>`,
    },
  },
];

const caseStudies = [
  { dir: "portfolio/tonis-autopflege", slug: "tonis-autopflege", name: "Toni's Autopflege Göppingen" },
  { dir: "portfolio/tairovic-gebaeudeservice", slug: "tairovic-gebaeudeservice", name: "Tairovic Gebäudeservice" },
  { dir: "portfolio/fixbike", slug: "fixbike", name: "FixBike Fahrradservice" },
  { dir: "portfolio/enchanted-chronicles", slug: "enchanted-chronicles", name: "The Enchanted Chronicles" },
  { dir: "portfolio/ilmbuds", slug: "ilmbuds", name: "IlmBuds Bildungs-App" },
];

function localeUrl(pathname, locale) {
  if (locale === "de") return pathname === "/" ? "https://www.agrmultimedia.com/" : `https://www.agrmultimedia.com${pathname}`;
  return pathname === "/" ? "https://www.agrmultimedia.com/?lang=en" : `https://www.agrmultimedia.com${pathname}?lang=en`;
}

function hreflangBlock(pathname) {
  const de = localeUrl(pathname, "de");
  const en = localeUrl(pathname, "en");
  return `<link rel="alternate" hreflang="de" href="${de}" />
    <link rel="alternate" hreflang="en" href="${en}" />
    <link rel="alternate" hreflang="x-default" href="${de}" />`;
}

function escapeAttr(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function writeShell({ dir, title, description, h1, lead, canonical, bodyHtml = "", en }) {
  const routeDir = path.join(outDir, dir);
  fs.mkdirSync(routeDir, { recursive: true });
  const pathname = `/${String(dir).replace(/\\/g, "/")}`;
  const scripts =
    indexHtml.match(/<script[^>]+src="\/assets\/[^"]+"[^>]*><\/script>/g)?.join("\n    ") ?? "";
  const moduleScript = indexHtml.match(/<script type="module"[^>]*><\/script>/)?.[0] ?? "";
  let headBlock = head
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
    // Keep id="canonical-url" so the ?lang=en head script can self-canonicalize English URLs.
    .replace(
      /<link rel="canonical"[^>]*>/i,
      `<link rel="canonical" id="canonical-url" href="${canonical}" />`,
    )
    .replace(
      /<link rel="alternate" hreflang="de" href="[^"]*"\s*\/>\s*<link rel="alternate" hreflang="en" href="[^"]*"\s*\/>\s*<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/>/i,
      hreflangBlock(pathname),
    );
  if (description) {
    headBlock = headBlock.replace(
      /<meta name="description" id="meta-description" content="[^"]*"/i,
      `<meta name="description" id="meta-description" content="${description.replace(/"/g, "&quot;")}"`,
    );
  }
  headBlock = headBlock
    .replace(/<meta property="og:url"[^>]*>/i, `<meta property="og:url" id="og-url" content="${canonical}" />`)
    .replace(/<meta name="twitter:url"[^>]*>/i, `<meta name="twitter:url" id="twitter-url" content="${canonical}" />`);
  if (en?.title) {
    const langMetas = `<meta name="title-en" content="${escapeAttr(en.title)}" />\n    <meta name="description-en" content="${escapeAttr(en.description || "")}" />\n    `;
    headBlock = headBlock.replace(/<script>/i, `${langMetas}<script>`);
  }
  const prerenderBody = en
    ? `<div data-prerender-lang="de" lang="de">
  <h1>${h1}</h1>
  <p>${lead}</p>
  ${bodyHtml}
</div>
<div data-prerender-lang="en" lang="en">
  <h1>${en.h1}</h1>
  <p>${en.lead}</p>
  ${en.bodyHtml || ""}
</div>`
    : `<h1>${h1}</h1>
  <p>${lead}</p>
  ${bodyHtml}`;
  const page = `<!DOCTYPE html>
<html lang="de">
${headBlock}
<body>
${en ? `<style>html[lang="en"] #static-route-prerender [data-prerender-lang="de"],html:not([lang="en"]) #static-route-prerender [data-prerender-lang="en"]{display:none}</style>` : ""}
<main id="static-route-prerender"${en ? "" : ` lang="de"`}>
  ${prerenderBody}
</main>
<div id="root"></div>
    ${scripts}
    ${moduleScript}
</body>
</html>`;
  fs.writeFileSync(path.join(routeDir, "index.html"), page, "utf8");
}

for (const r of staticRoutes) writeShell(r);

for (const cs of caseStudies) {
  writeShell({
    dir: cs.dir,
    title: `Case Study ${cs.name} — AGR Multimedia`,
    h1: `Case Study: ${cs.name}`,
    lead: `Webdesign und SEO Projekt von AGR Multimedia — ${cs.name}.`,
    canonical: `https://www.agrmultimedia.com/portfolio/${cs.slug}`,
    bodyHtml: `<p><a href="/portfolio">Portfolio</a> · <a href="/kontakt">Anfrage</a></p>`,
  });
}

for (const post of uniqueBlog) {
  writeShell({
    dir: `blog/${post.slug}`,
    title: `${post.title} | AGR Multimedia Blog`,
    description: post.description,
    h1: post.title,
    lead: post.description,
    canonical: `https://www.agrmultimedia.com/blog/${post.slug}`,
    bodyHtml: `<p>Autor: Agron Osmani · <a href="/webdesign-geislingen-an-der-steige">Webdesign Geislingen</a> · <a href="/webdesign-seo">Webdesign &amp; SEO</a> · <a href="/kontakt">Kontakt</a></p>`,
  });
}

console.log(
  `OK: prerender ${staticRoutes.length} routes, ${caseStudies.length} case studies, ${uniqueBlog.length} blog posts`,
);
