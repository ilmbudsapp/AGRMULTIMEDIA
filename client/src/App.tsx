import { Suspense, lazy, useCallback, useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { initGA } from "./lib/analytics";
import { hasAnalyticsConsent } from "./lib/consent";
import CookieConsent from "@/components/CookieConsent";
import { useAnalytics } from "./hooks/use-analytics";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import MetaSEO from "./components/MetaSEO";
import Redirect from "./components/Redirect";
import SkipToContent from "./components/SkipToContent";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageLoadingFallback from "@/components/PageLoadingFallback";
import ScrollToTop from "@/components/ScrollToTop";
import LegacyHashRedirect from "@/components/LegacyHashRedirect";
import { hrefForLanguage } from "@/lib/seo/multilingualUrls";
import WebdesignGeislingenPage from "@/pages/WebdesignGeislingenPage";
import StudioMotion from "@/components/StudioMotion";

const Home = lazy(() => import("@/pages/home"));
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const WebdesignSeoPage = lazy(() => import("@/pages/WebdesignSeoPage"));
const BewertungenPage = lazy(() => import("@/pages/BewertungenPage"));
const PortfolioPage = lazy(() => import("@/pages/PortfolioPage"));
const BlogIndexPage = lazy(() => import("@/pages/BlogIndexPage"));
const GraphicDesign = lazy(() => import("@/pages/graphic-design"));
const DigitalMarketing = lazy(() => import("@/pages/digital-marketing"));
const AIContentCreation = lazy(() => import("@/pages/ai-content-creation"));
const ApplicationDesignDevelopment = lazy(() => import("@/pages/application-design-development"));
const Photography = lazy(() => import("@/pages/photography"));
const VideoProduction = lazy(() => import("@/pages/video-production"));
const Consulting = lazy(() => import("@/pages/consulting"));
const Impresum = lazy(() => import("@/pages/impresum"));
const DigitalMarketingTrends2024 = lazy(() => import("@/pages/blog/digital-marketing-trends-2024"));
const WebsiteConversionOptimization = lazy(() => import("@/pages/blog/website-conversion-optimization"));
const VideoMarketingPower = lazy(() => import("@/pages/blog/video-marketing-power"));
const FoodTruckWeb500 = lazy(() => import("@/pages/blog/food-truck-web-500"));
const GermanBlogArticlePage = lazy(() => import("@/pages/blog/GermanBlogArticlePage"));
const CaseStudyRoute = lazy(() => import("@/pages/portfolio/CaseStudyRoute"));
const Privacy = lazy(() => import("@/pages/privacy"));
const Terms = lazy(() => import("@/pages/terms"));
const Cookies = lazy(() => import("@/pages/cookies"));
const AisaOsmaniDemoRedirect = lazy(() => import("@/pages/demo/aisa-osmani"));
const TairovicDarkVerzijaDemoRedirect = lazy(() => import("@/pages/demo/tairovic-dark-verzija"));
const UgandaHilfeDemoRedirect = lazy(() => import("@/pages/demo/uganda-hilfe"));
const NotFound = lazy(() => import("@/pages/not-found"));

function Router() {
  useAnalytics();
  const { currentLanguage } = useLanguage();
  const hrefs = useCallback(
    (path: string) => (currentLanguage === "en" ? hrefForLanguage(path, "en") : path),
    [currentLanguage],
  );

  return (
    <WouterRouter hrefs={hrefs}>
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/webdesign-geislingen-an-der-steige" component={WebdesignGeislingenPage} />
      <Route path="/webdesign-seo" component={WebdesignSeoPage} />
      <Route path="/videoproduktion" component={VideoProduction} />
      <Route path="/bewertungen" component={BewertungenPage} />
      <Route path="/kontakt" component={ContactPage} />
      <Route path="/portfolio/ecommerce-site">{() => <Redirect to="/portfolio" />}</Route>
      <Route path="/portfolio/restaurant-website">{() => <Redirect to="/portfolio" />}</Route>
      <Route path="/portfolio/brand-identity">{() => <Redirect to="/portfolio" />}</Route>
      <Route path="/portfolio/corporate-video">{() => <Redirect to="/portfolio" />}</Route>
      <Route path="/portfolio/product-photography">{() => <Redirect to="/portfolio" />}</Route>
      <Route path="/portfolio/packaging-design">{() => <Redirect to="/portfolio" />}</Route>
      <Route path="/portfolio/webdesign" component={PortfolioPage} />
      <Route path="/portfolio/movie-trailer" component={PortfolioPage} />
      <Route path="/portfolio/video-reklame" component={PortfolioPage} />
      <Route path="/portfolio/kurze-videoclips" component={PortfolioPage} />
      <Route path="/portfolio/spirituelle-videospots" component={PortfolioPage} />
      <Route path="/portfolio/video-schnitt" component={PortfolioPage} />
      <Route path="/portfolio/grafik" component={PortfolioPage} />
      <Route path="/portfolio/ux" component={PortfolioPage} />
      <Route path="/portfolio/:slug" component={CaseStudyRoute} />
      <Route path="/portfolio" component={PortfolioPage} />
      <Route path="/contact">{() => <Redirect to="/kontakt" />}</Route>
      <Route path="/web-design">{() => <Redirect to="/webdesign-seo" />}</Route>
      <Route path="/video-production">{() => <Redirect to="/videoproduktion" />}</Route>
      <Route path="/services" component={ServicesPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/blog" component={BlogIndexPage} />
      <Route path="/graphic-design" component={GraphicDesign} />
      <Route path="/digital-marketing" component={DigitalMarketing} />
      <Route path="/ai-content-creation" component={AIContentCreation} />
      <Route path="/application-design-development" component={ApplicationDesignDevelopment} />
      <Route path="/photography" component={Photography} />
      <Route path="/consulting" component={Consulting} />
      <Route path="/impresum" component={Impresum} />
      <Route path="/blog/digital-marketing-trends-2024" component={DigitalMarketingTrends2024} />
      <Route path="/blog/website-conversion-optimization" component={WebsiteConversionOptimization} />
      <Route path="/blog/video-marketing-power" component={VideoMarketingPower} />
      <Route path="/blog/food-truck-web-500" component={FoodTruckWeb500} />
      <Route path="/blog/:slug" component={GermanBlogArticlePage} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/privacy-policy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/cookies" component={Cookies} />
      <Route path="/demo/aisa-osmani" component={AisaOsmaniDemoRedirect} />
      <Route path="/demo/tairovic-bez-verzija">{() => <Redirect to="/demo/tairovic-dark-verzija" />}</Route>
      <Route path="/demo/tairovic-azzura-verzija">{() => <Redirect to="/demo/tairovic-dark-verzija" />}</Route>
      <Route path="/demo/tairovic-dark-verzija" component={TairovicDarkVerzijaDemoRedirect} />
      <Route path="/demo/uganda-hilfe" component={UgandaHilfeDemoRedirect} />
      <Route component={NotFound} />
    </Switch>
    </WouterRouter>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add("app-mounted");

    // Google Analytics loads only after explicit consent (DSGVO) — see CookieConsent.tsx
    const loadGaIfConsented = () => {
      if (!import.meta.env.VITE_GA_MEASUREMENT_ID) return;
      if (!hasAnalyticsConsent()) return;
      initGA();
    };
    loadGaIfConsented();
    window.addEventListener("agr-consent-change", loadGaIfConsented);
    return () => window.removeEventListener("agr-consent-change", loadGaIfConsented);
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ErrorBoundary>
          <LanguageProvider>
            <ErrorBoundary>
              <TooltipProvider>
                <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden">
                  <SkipToContent />
                  <MetaSEO />
                  <StudioMotion />
                  <ScrollToTop />
                  <LegacyHashRedirect />
                  <Suspense fallback={<PageLoadingFallback />}>
                    <Router />
                  </Suspense>
                  <WhatsAppFloat />
                  <CookieConsent />
                </div>
                <Toaster />
              </TooltipProvider>
            </ErrorBoundary>
          </LanguageProvider>
        </ErrorBoundary>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
