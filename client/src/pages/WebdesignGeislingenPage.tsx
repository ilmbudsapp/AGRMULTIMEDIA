import { Fragment, useState } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChevronDown } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import PageTableOfContents from "@/components/PageTableOfContents";
import SeoAeoEnhancement from "@/components/SeoAeoEnhancement";
import UpdateDate from "@/components/UpdateDate";
import ProcessSteps from "@/components/ProcessSteps";
import ProjectResults from "@/components/ProjectResults";
import GeoAeoDefinitions from "@/components/GeoAeoDefinitions";
import ComparisonTable from "@/components/ComparisonTable";
import RelatedServices from "@/components/RelatedServices";
import GoogleReviewsLink from "@/components/GoogleReviewsLink";
import { getWebdesignLanding } from "@/data/webdesignGeislingenContent";
import { breadcrumbListSchema } from "@/lib/breadcrumbs";
import { faqPageNode } from "@/lib/localBusinessSchema";
import { enhancedLocalBusinessNode } from "@/lib/enhancedBusinessSchema";
import { BUSINESS, ROUTES } from "@/lib/siteRoutes";

const PAGE_PATH = `${BUSINESS.url}${ROUTES.webdesignGeislingen}`;

function LandingJsonLd({
  pageUrl,
  name,
  description,
  faq,
}: {
  pageUrl: string;
  name: string;
  description: string;
  faq: { question: string; answer: string }[];
}) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      enhancedLocalBusinessNode(pageUrl),
      faqPageNode(pageUrl, faq),
      breadcrumbListSchema(ROUTES.webdesignGeislingen, pageUrl.includes("lang=en") ? "en" : "de"),
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        inLanguage: pageUrl.includes("lang=en") ? "en" : "de",
        dateModified: "2026-08-30",
        isPartOf: { "@id": `${BUSINESS.url}/#website` },
        author: { "@id": `${BUSINESS.url}/#person` },
      },
    ],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}

export default function WebdesignGeislingenPage() {
  const { currentLanguage } = useLanguage();
  const copy = getWebdesignLanding(currentLanguage === "en" ? "en" : "de");
  const pageUrl = currentLanguage === "en" ? `${PAGE_PATH}?lang=en` : PAGE_PATH;
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[var(--studio-bg)]">
      <Navigation />
      <BreadcrumbNav />

      <main id="main-content" className="pt-4 md:pt-6">
        <LandingJsonLd pageUrl={pageUrl} name={copy.h1} description={copy.description} faq={copy.faq} />

        <article className="border-b border-[var(--studio-border)] py-14 md:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <header className="mb-12 text-center md:mb-16">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-300/80">
                {copy.eyebrow}
              </p>
              <h1 className="text-balance text-2xl font-semibold tracking-tight text-[var(--studio-text)] md:text-4xl lg:text-[2.35rem]">
                {copy.h1}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--studio-muted)] md:text-lg">
                {copy.intro}
              </p>
              <UpdateDate />
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href={ROUTES.kontakt}
                  className="premium-cta rounded-full px-8 py-3 text-sm font-semibold"
                >
                  {copy.ctaPrimary}
                </Link>
                <Link
                  href={ROUTES.webdesignSeo}
                  className="rounded-full border border-white/20 px-8 py-3 text-sm font-medium text-[var(--studio-text)] hover:border-blue-300/50"
                >
                  {copy.ctaSecondary}
                </Link>
              </div>
            </header>

            <PageTableOfContents items={copy.toc} title={copy.tocTitle} />

            <div className="space-y-14 text-[var(--studio-muted)]">
              {copy.sections.map((section) => (
                <Fragment key={section.id}>
                <section id={section.id} aria-labelledby={`${section.id}-heading`}>
                  <h2
                    id={`${section.id}-heading`}
                    className="text-balance text-xl font-semibold leading-snug text-[var(--studio-text)] md:text-2xl"
                  >
                    {section.title}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="mt-4 text-sm leading-relaxed md:text-base">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm md:text-base">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
                {section.id === "webdesign-geislingen-einleitung" && (
              <section
                id={copy.reference.id}
                aria-labelledby={`${copy.reference.id}-heading`}
                className="scroll-mt-28"
              >
                <h2
                  id={`${copy.reference.id}-heading`}
                  className="text-balance text-xl font-semibold leading-snug text-[var(--studio-text)] md:text-2xl"
                >
                  {copy.reference.title}
                </h2>
                <img
                  src={copy.reference.image}
                  alt={copy.reference.imageAlt}
                  className="mt-6 w-full rounded-xl border border-[var(--studio-border)] bg-black/20 object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <p className="mt-4 text-sm leading-relaxed md:text-base">
                  <span className="font-medium text-[var(--studio-text)]">{copy.reference.needLabel}</span>
                  {copy.reference.need}
                </p>
                <p className="mt-4 text-sm leading-relaxed md:text-base">
                  <span className="font-medium text-[var(--studio-text)]">{copy.reference.doneLabel}</span>
                  {copy.reference.done}
                </p>
                <p className="mt-5">
                  <a
                    href={copy.reference.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-[var(--studio-accent)] underline-offset-4 hover:underline"
                  >
                    {copy.reference.liveLabel}
                  </a>
                </p>
              </section>
                )}
                </Fragment>
              ))}

              <section id={copy.results.id} aria-labelledby={`${copy.results.id}-heading`}>
                <h2
                  id={`${copy.results.id}-heading`}
                  className="text-balance text-xl font-semibold leading-snug text-[var(--studio-text)] md:text-2xl"
                >
                  {copy.results.title}
                </h2>
                {copy.results.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="mt-4 text-sm leading-relaxed md:text-base">
                    {paragraph}
                  </p>
                ))}
              </section>
            </div>

            <ProjectResults />

            <section id="faq" className="mt-16 border-t border-[var(--studio-border)] pt-14" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="text-2xl font-semibold text-[var(--studio-text)] md:text-3xl">
                {copy.faqTitle}
              </h2>
              <div className="mt-8 space-y-3">
                {copy.faq.map((item, index) => {
                  const isOpen = faqOpenIndex === index;
                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-xl border border-[var(--studio-border)] bg-white/[0.02]"
                    >
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                        aria-expanded={isOpen}
                        onClick={() => setFaqOpenIndex(isOpen ? null : index)}
                      >
                        <span className="text-sm font-medium text-[var(--studio-text)] md:text-base">{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-blue-300 transition ${isOpen ? "rotate-180" : ""}`}
                          aria-hidden
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[var(--studio-border)] px-5 py-4 text-sm leading-relaxed text-[var(--studio-muted)] md:text-base">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <ProcessSteps />
            <ProjectResults />
            <GeoAeoDefinitions />
            <ComparisonTable />
            <RelatedServices variant="webdesign" />
            
            <div className="mt-16 flex justify-center">
              <GoogleReviewsLink />
            </div>

            <SeoAeoEnhancement variant="pillar" className="mt-16" />
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
