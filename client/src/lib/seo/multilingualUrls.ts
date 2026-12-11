/** Canonical and hreflang URL builders for de (/ path) vs en (?lang=en). */
export const SITE_ORIGIN = "https://www.agrmultimedia.com";

export type SeoLocale = "de" | "en";

/** Public language comes only from the URL. Missing or any value other than en is German. */
export function languageFromSearch(search: string): SeoLocale {
  const raw = search.startsWith("?") ? search.slice(1) : search;
  return new URLSearchParams(raw).get("lang")?.toLowerCase() === "en" ? "en" : "de";
}

/** Same path, with or without ?lang=en. Leaves external, mail, tel, and hash-only hrefs unchanged. */
export function hrefForLanguage(href: string, locale: SeoLocale): string {
  if (!href || /^(https?:|mailto:|tel:|#|\/\/)/i.test(href)) return href;
  const hashIndex = href.indexOf("#");
  const beforeHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const queryIndex = beforeHash.indexOf("?");
  const path = queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash;
  const params = new URLSearchParams(queryIndex >= 0 ? beforeHash.slice(queryIndex + 1) : "");
  if (locale === "en") params.set("lang", "en");
  else params.delete("lang");
  const qs = params.toString();
  return `${path}${qs ? `?${qs}` : ""}${hash}`;
}

function normalizePath(pathname: string): string {
  const path = pathname === "" || pathname === "/" ? "/" : pathname.startsWith("/") ? pathname : `/${pathname}`;
  return path;
}

/** Indexable URL for a locale on a pathname (self-referencing canonical target). */
export function buildLocalePageUrl(pathname: string, locale: SeoLocale): string {
  const path = normalizePath(pathname);
  if (locale === "de") {
    return path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
  }
  if (path === "/") return `${SITE_ORIGIN}/?lang=en`;
  return `${SITE_ORIGIN}${path}?lang=en`;
}

export function hreflangAlternates(pathname: string): { hreflang: string; href: string }[] {
  const path = normalizePath(pathname);
  return [
    { hreflang: "de", href: buildLocalePageUrl(path, "de") },
    { hreflang: "en", href: buildLocalePageUrl(path, "en") },
    { hreflang: "x-default", href: buildLocalePageUrl(path, "de") },
  ];
}
