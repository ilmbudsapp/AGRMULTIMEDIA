import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PortfolioShowcase from "@/components/PortfolioShowcase";

export default function PortfolioPage() {
  useEffect(() => {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) return;
    let tries = 0;
    const scrollToHash = () => {
      const target = document.getElementById(raw);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      tries += 1;
      if (tries < 20) window.setTimeout(scrollToHash, 150);
    };
    const id = window.setTimeout(scrollToHash, 200);
    return () => window.clearTimeout(id);
  }, []);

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
