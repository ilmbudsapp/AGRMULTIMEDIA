import { useRoute } from "wouter";
import CaseStudyPage, { getCaseStudyBySlug } from "@/pages/portfolio/CaseStudyPage";
import Redirect from "@/components/Redirect";
import { LEGACY_DEMO_PORTFOLIO_SLUGS } from "@/data/caseStudies";
import { portfolioSectionFromLocation } from "@/data/portfolioSections";
import { ROUTES } from "@/lib/siteRoutes";

export default function CaseStudyRoute() {
  const [, params] = useRoute("/portfolio/:slug");
  const slug = params?.slug ?? "";

  if ((LEGACY_DEMO_PORTFOLIO_SLUGS as readonly string[]).includes(slug)) {
    return <Redirect to={ROUTES.portfolio} />;
  }

  const section = portfolioSectionFromLocation(`/portfolio/${slug}`, "");
  if (section) {
    return <Redirect to={`/portfolio/${section.slug}`} />;
  }

  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return <Redirect to={ROUTES.portfolio} />;
  }

  return <CaseStudyPage study={study} />;
}
