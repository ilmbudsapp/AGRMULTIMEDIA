import { useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import { portfolioSectionFromLocation } from "@/data/portfolioSections";

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: "auto", block: "start" });
  return true;
}

export default function PortfolioPage() {
  const [location, navigate] = useLocation();
  const search = useSearch();

  useEffect(() => {
    const section = portfolioSectionFromLocation(window.location.pathname, window.location.hash);
    if (!section) return;

    if (window.location.hash) {
      const query = search ? `?${search.replace(/^\?/, "")}` : "";
      navigate(`/portfolio/${section.slug}${query}`, { replace: true });
    }

    let tries = 0;
    let cancelled = false;
    const timers: number[] = [];

    const land = () => {
      if (cancelled) return;
      if (scrollToSection(section.id)) {
        timers.push(window.setTimeout(() => scrollToSection(section.id), 400));
        timers.push(window.setTimeout(() => scrollToSection(section.id), 1200));
        return;
      }
      tries += 1;
      if (tries < 40) timers.push(window.setTimeout(land, 150));
    };

    timers.push(window.setTimeout(land, 50));
    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [location, navigate, search]);

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[var(--studio-bg)]">
      <Navigation />
      <main id="main-content" className="pt-20 md:pt-24">
        <PortfolioShowcase />
      </main>
      <Footer />
    </div>
  );
}
