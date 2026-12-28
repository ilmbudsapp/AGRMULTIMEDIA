import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  Clapperboard,
  ExternalLink,
  Layers,
  LayoutGrid,
  Palette,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import AiVideoClipGrid from "@/components/AiVideoClipGrid";
import PortfolioImageGallery from "@/components/PortfolioImageGallery";
import PortfolioVideoClipGrid from "@/components/PortfolioVideoClipGrid";
import VideoEditingClipGrid from "@/components/VideoEditingClipGrid";
import { MOVIE_TRAILER_AI_CLIPS, SHORT_AI_CLIPS, SPIRITUAL_AI_CLIPS, VIDEO_AI_CLIPS } from "@/data/videoAiPortfolio";
import { COMPANY_AD_AI_CLIPS } from "@/data/videoEditingPortfolio";
import { PORTFOLIO_SECTIONS, portfolioSectionFromLocation, portfolioSectionHref } from "@/data/portfolioSections";
import { brandingGalleryByLang } from "@/data/brandingGallery";
import { fotoKreiraneSaAiGalleryByLang } from "@/data/fotoKreiraneSaAiGallery";
import type { PortfolioFilterId, PortfolioPageCopy } from "@/lib/portfolioPageI18n";
import { toServiceLang } from "@/lib/servicePageI18n";

const RL_GARTENSERVICE_LIVE = "https://www.rl-gartenservice.de/";
const RL_GARTENSERVICE_IMG = "/portfolio/referenzen/00-rl-gartenservice.webp";
const ID_PROFESSIONAL_LIVE = "https://www.id-professional.de/";
const ID_PROFESSIONAL_IMG = "/portfolio/referenzen/07-id-professional.webp";
const TONIS_AUTOPFLEGE_LIVE = "https://www.tonis-autopflege-goeppingen.de/";
const TONIS_AUTOPFLEGE_IMG = "/portfolio/referenzen/01-tonis-autopflege.webp";
const TAIROVIC_DARK_DEMO = "/demo/tairovic-dark-verzija/index.html";
const TAIROVIC_DARK_IMG = "/portfolio/referenzen/02-tairovic-gebaeudeservice.webp";
const AISA_DEMO = "/demo/aisa-osmani/index.html";
const AISA_IMG = "/portfolio/referenzen/06-aisa-osmani.webp";
const FIXBIKE_LIVE = "https://fixbike.online/";
const FIXBIKE_IMG = "/portfolio/referenzen/03-fixbike.webp";
const ENCHANTED_CHRONICLES_LIVE = "https://www.theenchantedchronicles.com/";
const ENCHANTED_CHRONICLES_IMG = "/portfolio/referenzen/05-enchanted-chronicles.webp";
const ILMBUDS_LIVE = "https://www.ilmbuds.com/";
const ILMBUDS_IMG = "/portfolio/referenzen/04-ilmbuds.webp";
const LIVE_BTN =
  "inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0a0a0f] transition hover:bg-white/90";

const SECONDARY_BTN =
  "inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-[var(--studio-text)] transition hover:border-white/40 hover:text-[var(--studio-accent)]";

function ProjectCard({
  image,
  video,
  title,
  description,
  pillarLabel,
  pillarIcon: PillarIcon,
  pillarClass,
  gradeBadge,
  imageFit = "cover",
  children,
}: {
  image?: string;
  video?: { src: string; poster: string; ariaLabel: string };
  title: string;
  description: string;
  pillarLabel: string;
  pillarIcon: LucideIcon;
  pillarClass: string;
  gradeBadge?: string;
  imageFit?: "cover" | "contain";
  children: ReactNode;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const playOnHover = () => {
    if (!video) return;
    const el = videoRef.current;
    if (!el) return;
    void el.play().catch(() => undefined);
  };

  const pauseOnLeave = () => {
    if (!video) return;
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  };

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[var(--studio-border)] bg-white/[0.02] shadow-[0_12px_48px_rgba(0,0,0,0.35)]">
      <div
        className={`relative overflow-hidden bg-black/40 ${video ? "aspect-video" : "aspect-[16/10]"}`}
        onMouseEnter={video ? playOnHover : undefined}
        onMouseLeave={video ? pauseOnLeave : undefined}
        onFocus={video ? playOnHover : undefined}
        onBlur={video ? pauseOnLeave : undefined}
      >
        {video ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster={video.poster}
            aria-label={video.ariaLabel}
          >
            <source src={video.src} type="video/mp4" />
          </video>
        ) : (
          <img
            src={image}
            alt={title}
            className={`h-full w-full ${imageFit === "contain" ? "object-contain p-2" : "object-cover"}`}
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
        <span
          className={`pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${pillarClass}`}
        >
          <PillarIcon className="h-3.5 w-3.5" aria-hidden />
          {pillarLabel}
        </span>
        {gradeBadge ? (
          <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
            {gradeBadge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <h3 className="text-xl font-semibold text-[var(--studio-text)] md:text-2xl">{title}</h3>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--studio-muted)] md:text-base">{description}</p>
        <div className="mt-6 flex flex-wrap gap-3">{children}</div>
      </div>
    </article>
  );
}

function sectionNavLabel(id: string, p: PortfolioPageCopy): string {
  switch (id) {
    case "portfolio-web":
      return p.categories.web.title;
    case "movie-trailer-ai":
      return p.categories.movieTrailerAi.title;
    case "video-reklame-ai":
      return p.categories.companyAdsAi.title;
    case "kratki-video-klipovi":
      return p.categories.shortClipsAi.title;
    case "spiritualni-video-spotovi":
      return p.categories.spiritualAi.title;
    case "portfolio-video":
      return p.categories.video.title;
    case "portfolio-graphic":
      return p.categories.graphic.title;
    case "portfolio-ux":
      return p.categories.ux.title;
    default:
      return id;
  }
}

function CategoryBlock({
  id,
  icon: Icon,
  title,
  intro,
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  const href = portfolioSectionHref(id);
  return (
    <section id={id} className="scroll-mt-28 border-t border-[var(--studio-border)] pt-14 first:border-t-0 first:pt-0">
      <div className="mb-8 flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#5da3f9]/30 bg-[#5da3f9]/10 text-[#93c5fd]">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--studio-text)] md:text-3xl">
            <Link href={href} className="hover:text-[var(--studio-accent)]">
              {title}
            </Link>
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--studio-muted)] md:text-base">{intro}</p>
          <Link href={href} className="mt-2 inline-block text-xs text-[var(--studio-muted)] underline-offset-2 hover:underline">
            {href}
          </Link>
        </div>
      </div>
      {children}
    </section>
  );
}

export default function PortfolioShowcase() {
  const { tSpec, currentLanguage } = useLanguage();
  const p = tSpec.portfolioPage;
  const lang = toServiceLang(currentLanguage);
  const [location] = useLocation();
  const [filter, setFilter] = useState<PortfolioFilterId>("all");

  useEffect(() => {
    if (portfolioSectionFromLocation(window.location.pathname, window.location.hash)) {
      setFilter("all");
    }
  }, [location]);

  const brandSamples = useMemo(() => brandingGalleryByLang[lang].slice(0, 6), [lang]);
  const aiPhotoSamples = useMemo(() => fotoKreiraneSaAiGalleryByLang[lang].slice(0, 6), [lang]);
  const filters: { id: PortfolioFilterId; label: string }[] = [
    { id: "all", label: p.filters.all },
    { id: "web", label: p.filters.web },
    { id: "video", label: p.filters.video },
    { id: "graphic", label: p.filters.graphic },
  ];

  const showWeb = filter === "all" || filter === "web";
  const showVideo = filter === "all" || filter === "video";
  const showMovieTrailers = filter === "all" || filter === "video";
  const showCompanyAds = filter === "all" || filter === "video";
  const showShortClips = filter === "all" || filter === "video";
  const showSpiritual = filter === "all" || filter === "video";
  const showGraphic = filter === "all" || filter === "graphic";
  const showUx = filter === "all";

  const webPillarClass = "border-[#5da3f9]/40 bg-[#5da3f9]/15 text-[#93c5fd]";
  return (
    <section className="py-16 md:py-24" aria-labelledby="portfolio-showcase-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--studio-muted)]">{p.pageTitle}</p>
          <h1
            id="portfolio-showcase-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[var(--studio-text)] md:text-4xl"
          >
            {p.pageTitle}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--studio-muted)] md:text-lg">{p.pageLead}</p>
        </header>

        <div
          className="mt-10 flex flex-wrap justify-center gap-2 md:gap-3"
          role="tablist"
          aria-label={p.pageTitle}
        >
          {filters.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-white text-[#0a0a0f]"
                    : "border border-white/15 bg-white/5 text-[var(--studio-muted)] hover:border-white/25 hover:text-[var(--studio-accent)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <nav className="mt-8 flex flex-wrap justify-center gap-2" aria-label={p.pageTitle}>
          {PORTFOLIO_SECTIONS.map((section) => (
            <Link
              key={section.slug}
              href={`/portfolio/${section.slug}`}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[var(--studio-muted)] hover:border-white/25 hover:text-[var(--studio-accent)]"
            >
              {sectionNavLabel(section.id, p)}
            </Link>
          ))}
        </nav>

        <div className="mt-14 space-y-14">
          {showWeb && (
            <CategoryBlock
              id="portfolio-web"
              icon={LayoutGrid}
              title={p.categories.web.title}
              intro={p.categories.web.intro}
            >
              <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
                <ProjectCard
                  image={RL_GARTENSERVICE_IMG}
                  imageFit="contain"
                  title={p.projects.rlGartenservice.title}
                  description={p.projects.rlGartenservice.description}
                  pillarLabel={p.categories.web.title}
                  pillarIcon={LayoutGrid}
                  pillarClass={webPillarClass}
                  gradeBadge={p.projects.rlGartenservice.gradeBadge}
                >
                  <a
                    href={RL_GARTENSERVICE_LIVE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LIVE_BTN}
                  >
                    {p.projects.rlGartenservice.liveCta}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </ProjectCard>
                <ProjectCard
                  image={ID_PROFESSIONAL_IMG}
                  imageFit="contain"
                  title={p.projects.idProfessional.title}
                  description={p.projects.idProfessional.description}
                  pillarLabel={p.categories.web.title}
                  pillarIcon={LayoutGrid}
                  pillarClass={webPillarClass}
                  gradeBadge={p.projects.idProfessional.gradeBadge}
                >
                  <a
                    href={ID_PROFESSIONAL_LIVE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LIVE_BTN}
                  >
                    {p.projects.idProfessional.liveCta}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </ProjectCard>
                <ProjectCard
                  image={TONIS_AUTOPFLEGE_IMG}
                  title={p.projects.tonisAutopflege.title}
                  description={p.projects.tonisAutopflege.description}
                  pillarLabel={p.categories.web.title}
                  pillarIcon={LayoutGrid}
                  pillarClass={webPillarClass}
                  gradeBadge={p.projects.tonisAutopflege.gradeBadge}
                >
                  <a
                    href={TONIS_AUTOPFLEGE_LIVE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LIVE_BTN}
                  >
                    {p.projects.tonisAutopflege.liveCta}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </ProjectCard>
                <ProjectCard
                  image={TAIROVIC_DARK_IMG}
                  imageFit="contain"
                  title={p.projects.tairovicDarkVerzija.title}
                  description={p.projects.tairovicDarkVerzija.description}
                  pillarLabel={p.categories.web.title}
                  pillarIcon={LayoutGrid}
                  pillarClass={webPillarClass}
                  gradeBadge={p.projects.tairovicDarkVerzija.gradeBadge}
                >
                  <a href={TAIROVIC_DARK_DEMO} className={LIVE_BTN}>
                    {p.projects.tairovicDarkVerzija.liveCta}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </ProjectCard>
                <ProjectCard
                  image={AISA_IMG}
                  title={p.projects.aisaOsmani.title}
                  description={p.projects.aisaOsmani.description}
                  pillarLabel={p.categories.web.title}
                  pillarIcon={LayoutGrid}
                  pillarClass={webPillarClass}
                  gradeBadge={p.projects.aisaOsmani.gradeBadge}
                >
                  <a href={AISA_DEMO} className={LIVE_BTN}>
                    {p.projects.aisaOsmani.liveCta}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </ProjectCard>
                <ProjectCard
                  image={FIXBIKE_IMG}
                  title={p.projects.fixbike.title}
                  description={p.projects.fixbike.description}
                  pillarLabel={p.categories.web.title}
                  pillarIcon={LayoutGrid}
                  pillarClass={webPillarClass}
                  gradeBadge={p.projects.fixbike.gradeBadge}
                >
                  <a href={FIXBIKE_LIVE} target="_blank" rel="noopener noreferrer" className={LIVE_BTN}>
                    {p.projects.fixbike.liveCta}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </ProjectCard>
                <ProjectCard
                  image={ENCHANTED_CHRONICLES_IMG}
                  title={p.projects.enchantedChronicles.title}
                  description={p.projects.enchantedChronicles.description}
                  pillarLabel={p.categories.web.title}
                  pillarIcon={LayoutGrid}
                  pillarClass={webPillarClass}
                  gradeBadge={p.projects.enchantedChronicles.gradeBadge}
                >
                  <a
                    href={ENCHANTED_CHRONICLES_LIVE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LIVE_BTN}
                  >
                    {p.projects.enchantedChronicles.liveCta}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </ProjectCard>
                <ProjectCard
                  image={ILMBUDS_IMG}
                  title={p.projects.ilmbuds.title}
                  description={p.projects.ilmbuds.description}
                  pillarLabel={p.categories.web.title}
                  pillarIcon={LayoutGrid}
                  pillarClass={webPillarClass}
                  gradeBadge={p.projects.ilmbuds.gradeBadge}
                >
                  <a href={ILMBUDS_LIVE} target="_blank" rel="noopener noreferrer" className={LIVE_BTN}>
                    {p.projects.ilmbuds.liveCta}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                </ProjectCard>
              </div>
            </CategoryBlock>
          )}

          {showMovieTrailers && (
            <CategoryBlock
              id="movie-trailer-ai"
              icon={Clapperboard}
              title={p.categories.movieTrailerAi.title}
              intro={p.categories.movieTrailerAi.intro}
            >
              <p className="mb-2 text-sm leading-relaxed text-[var(--studio-muted)] md:text-base">
                {p.categories.movieTrailerAi.tools}
              </p>
              <PortfolioVideoClipGrid
                clips={MOVIE_TRAILER_AI_CLIPS}
                clipAriaLabel={(index) =>
                  p.categories.movieTrailerAi.clipAriaLabel.replace("{n}", String(index))
                }
              />
            </CategoryBlock>
          )}

          {showCompanyAds && (
            <CategoryBlock
              id="video-reklame-ai"
              icon={Clapperboard}
              title={p.categories.companyAdsAi.title}
              intro={p.categories.companyAdsAi.tools}
            >
              <PortfolioVideoClipGrid
                clips={COMPANY_AD_AI_CLIPS.filter((clip) => clip.lead)}
                layout="lead"
                clipAriaLabel={(index) =>
                  p.categories.companyAdsAi.clipAriaLabel.replace("{n}", String(index))
                }
              />
              <PortfolioVideoClipGrid
                clips={COMPANY_AD_AI_CLIPS.filter((clip) => clip.portrait)}
                layout="reels"
                clipAriaLabel={(index) =>
                  p.categories.companyAdsAi.clipAriaLabel.replace(
                    "{n}",
                    String(COMPANY_AD_AI_CLIPS.filter((clip) => clip.lead).length + index),
                  )
                }
              />
              <PortfolioVideoClipGrid
                clips={COMPANY_AD_AI_CLIPS.filter((clip) => !clip.portrait && !clip.lead)}
                clipAriaLabel={(index) =>
                  p.categories.companyAdsAi.clipAriaLabel.replace(
                    "{n}",
                    String(
                      COMPANY_AD_AI_CLIPS.filter((clip) => clip.lead || clip.portrait).length + index,
                    ),
                  )
                }
              />
            </CategoryBlock>
          )}

          {showShortClips && (
            <CategoryBlock
              id="kratki-video-klipovi"
              icon={Clapperboard}
              title={p.categories.shortClipsAi.title}
              intro={p.categories.shortClipsAi.tools}
            >
              <PortfolioVideoClipGrid
                clips={SHORT_AI_CLIPS}
                clipAriaLabel={(index) =>
                  p.categories.shortClipsAi.clipAriaLabel.replace("{n}", String(index))
                }
              />
            </CategoryBlock>
          )}

          {showSpiritual && (
            <CategoryBlock
              id="spiritualni-video-spotovi"
              icon={Clapperboard}
              title={p.categories.spiritualAi.title}
              intro={p.categories.spiritualAi.tools}
            >
              <PortfolioVideoClipGrid
                clips={SPIRITUAL_AI_CLIPS}
                clipAriaLabel={(index) =>
                  p.categories.spiritualAi.clipAriaLabel.replace("{n}", String(index))
                }
              />
            </CategoryBlock>
          )}

          {showVideo && (
            <CategoryBlock
              id="portfolio-video"
              icon={Clapperboard}
              title={p.categories.video.title}
              intro={p.categories.video.intro}
            >
              <div className={VIDEO_AI_CLIPS.length > 0 ? "grid gap-8 lg:grid-cols-2" : "grid gap-8"}>
                <article className="flex flex-col rounded-2xl border border-amber-400/20 bg-amber-500/[0.06] p-6 md:p-8">
                  <div className="flex items-center gap-2">
                    <Clapperboard className="h-5 w-5 text-amber-300" aria-hidden />
                    <h3 className="text-lg font-semibold text-amber-100">{p.categories.videoEditing.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--studio-muted)] md:text-base">
                    {p.categories.videoEditing.description}
                  </p>
                  <p className="mt-4 text-sm font-medium text-amber-100/90">{p.projects.theirrealm.title}</p>
                  <p className="mt-1 text-xs text-[var(--studio-muted)]">{p.projects.theirrealm.subtitle}</p>
                  <VideoEditingClipGrid
                    clipAriaLabel={(index) =>
                      p.categories.videoEditing.clipAriaLabel.replace("{n}", String(index))
                    }
                  />
                  <div className="mt-6">
                    <Link href="/kontakt" className={LIVE_BTN}>
                      {p.categories.videoEditing.cta}
                    </Link>
                  </div>
                </article>

                {VIDEO_AI_CLIPS.length > 0 && (
                  <article className="flex flex-col rounded-2xl border border-violet-400/20 bg-violet-500/[0.06] p-6 md:p-8">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-[var(--studio-accent)]" aria-hidden />
                      <h3 className="text-lg font-semibold text-violet-100">{p.categories.aiVideo.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--studio-muted)] md:text-base">
                      {p.categories.aiVideo.description}
                    </p>
                    <AiVideoClipGrid
                      clipAriaLabel={(index) =>
                        p.categories.aiVideo.clipAriaLabel.replace("{n}", String(index))
                      }
                    />
                    <div className="mt-6">
                      <Link href="/kontakt" className={LIVE_BTN}>
                        {p.categories.aiVideo.cta}
                      </Link>
                    </div>
                  </article>
                )}
              </div>
            </CategoryBlock>
          )}

          {showGraphic && (
            <CategoryBlock
              id="portfolio-graphic"
              icon={Palette}
              title={p.categories.graphic.title}
              intro={p.categories.graphic.intro}
            >
              <div className="space-y-10">
                <div className="rounded-2xl border border-[var(--studio-border)] bg-white/[0.02] p-6 md:p-8">
                  <h3 className="text-lg font-semibold text-[var(--studio-text)]">{p.categories.brandGraphics.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--studio-muted)] md:text-base">
                    {p.categories.brandGraphics.description}
                  </p>
                  <PortfolioImageGallery items={brandSamples} closeLabel={p.categories.galleryClose} />
                </div>

                <div className="rounded-2xl border border-[var(--studio-border)] bg-white/[0.02] p-6 md:p-8">
                  <h3 className="text-lg font-semibold text-[var(--studio-text)]">{p.categories.aiPhoto.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--studio-muted)] md:text-base">
                    {p.categories.aiPhoto.description}
                  </p>
                  <PortfolioImageGallery items={aiPhotoSamples} closeLabel={p.categories.galleryClose} />
                </div>

                <div className="text-center">
                  <Link href="/graphic-design" className={LIVE_BTN}>
                    {p.categories.graphicCta}
                  </Link>
                </div>
              </div>
            </CategoryBlock>
          )}

          {showUx && (
            <CategoryBlock
              id="portfolio-ux"
              icon={Layers}
              title={p.categories.ux.title}
              intro={p.categories.ux.description}
            >
              <div className="flex flex-wrap gap-3">
                <Link href="/webdesign-seo" className={LIVE_BTN}>
                  {p.categories.ux.cta}
                </Link>
                <Link href="/kontakt" className={SECONDARY_BTN}>
                  {p.contactCta}
                </Link>
              </div>
            </CategoryBlock>
          )}
        </div>
      </div>
    </section>
  );
}
