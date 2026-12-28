import { BUSINESS, ROUTES } from "@/lib/siteRoutes";
import { portfolioSectionFromLocation } from "@/data/portfolioSections";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

const PAGE_LABELS_EN: Record<string, string> = {
  [ROUTES.webdesignGeislingen]: "Web Design Geislingen",
  [ROUTES.webdesignSeo]: "Web Design & SEO",
  [ROUTES.portfolio]: "Portfolio",
  [ROUTES.bewertungen]: "Reviews",
  [ROUTES.about]: "About",
  [ROUTES.kontakt]: "Contact",
  [ROUTES.blog]: "Blog",
  "/videoproduktion": "Video production",
  "/graphic-design": "Graphic design",
  "/digital-marketing": "Digital marketing",
  "/ai-content-creation": "AI content",
  "/application-design-development": "App design",
  "/photography": "Photography",
  "/consulting": "Consulting",
  "/services": "Services",
  "/privacy-policy": "Privacy",
  "/terms": "Terms",
  "/cookies": "Cookies",
  "/impresum": "Legal notice",
};

const PAGE_LABELS: Record<string, string> = {
  [ROUTES.webdesignGeislingen]: "Webdesign Geislingen",
  [ROUTES.webdesignSeo]: "Webdesign & SEO",
  [ROUTES.portfolio]: "Portfolio",
  [ROUTES.bewertungen]: "Bewertungen",
  [ROUTES.about]: "Über mich",
  [ROUTES.kontakt]: "Kontakt",
  [ROUTES.blog]: "Blog",
  "/videoproduktion": "Videoproduktion",
  "/graphic-design": "Grafikdesign",
  "/digital-marketing": "Digital Marketing",
  "/ai-content-creation": "KI Content",
  "/application-design-development": "App Design",
  "/photography": "Fotografie",
  "/consulting": "Beratung",
  "/services": "Leistungen",
  "/privacy-policy": "Datenschutz",
  "/terms": "AGB",
  "/cookies": "Cookies",
  "/impresum": "Impressum",
};

export function getBreadcrumbItems(pathname: string, lang: "de" | "en" = "de"): BreadcrumbItem[] {
  const labels = lang === "en" ? PAGE_LABELS_EN : PAGE_LABELS;
  const homeName = lang === "en" ? "Home" : "Startseite";
  const items: BreadcrumbItem[] = [{ name: homeName, path: ROUTES.home }];
  if (pathname === ROUTES.home || pathname === "") return items;

  if (pathname.startsWith("/blog/") && pathname !== ROUTES.blog) {
    items.push({ name: "Blog", path: ROUTES.blog });
    items.push({ name: lang === "en" ? "Article" : "Artikel", path: pathname });
    return items;
  }

  if (pathname.startsWith("/portfolio/") && pathname !== ROUTES.portfolio) {
    items.push({ name: "Portfolio", path: ROUTES.portfolio });
    const section = portfolioSectionFromLocation(pathname, "");
    items.push({ name: section ? section.slug : "Case Study", path: pathname });
    return items;
  }

  const label = labels[pathname];
  if (label) {
    items.push({ name: label, path: pathname });
  }
  return items;
}

export function breadcrumbListSchema(pathname: string, lang: "de" | "en" = "de") {
  const items = getBreadcrumbItems(pathname, lang);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item:
        lang === "en"
          ? item.path === "/"
            ? `${BUSINESS.url}/?lang=en`
            : `${BUSINESS.url}${item.path}?lang=en`
          : item.path === "/"
            ? `${BUSINESS.url}/`
            : `${BUSINESS.url}${item.path}`,
    })),
  };
}
