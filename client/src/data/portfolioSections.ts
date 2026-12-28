/** Shareable portfolio section links. Each slug opens /portfolio and lands on that section. */
export type PortfolioSectionLink = {
  slug: string;
  id: string;
  aliases: string[];
};

export const PORTFOLIO_SECTIONS: PortfolioSectionLink[] = [
  { slug: "webdesign", id: "portfolio-web", aliases: ["portfolio-web", "webdesign"] },
  { slug: "movie-trailer", id: "movie-trailer-ai", aliases: ["movie-trailer-ai", "movie-trailer"] },
  { slug: "video-reklame", id: "video-reklame-ai", aliases: ["video-reklame-ai", "video-reklame"] },
  {
    slug: "kurze-videoclips",
    id: "kratki-video-klipovi",
    aliases: ["kratki-video-klipovi", "kurze-videoclips"],
  },
  {
    slug: "spirituelle-videospots",
    id: "spiritualni-video-spotovi",
    aliases: ["spiritualni-video-spotovi", "spirituelle-videospots"],
  },
  { slug: "video-schnitt", id: "portfolio-video", aliases: ["portfolio-video", "video-schnitt"] },
  { slug: "grafik", id: "portfolio-graphic", aliases: ["portfolio-graphic", "grafik"] },
  { slug: "ux", id: "portfolio-ux", aliases: ["portfolio-ux", "ux"] },
];

export function portfolioSectionHref(id: string): string {
  const section = PORTFOLIO_SECTIONS.find((item) => item.id === id);
  return section ? `/portfolio/${section.slug}` : "/portfolio";
}

export function portfolioSectionFromLocation(pathname: string, hash: string): PortfolioSectionLink | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  const slug = path.startsWith("/portfolio/") ? path.slice("/portfolio/".length) : "";
  const hashId = hash.replace(/^#/, "");
  return (
    PORTFOLIO_SECTIONS.find((item) => item.slug === slug || item.aliases.includes(slug) || item.aliases.includes(hashId)) ??
    null
  );
}
