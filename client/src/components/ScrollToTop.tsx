import { useEffect } from "react";
import { useLocation } from "wouter";
import { portfolioSectionFromLocation } from "@/data/portfolioSections";

/** Scroll window to top instantly on every client-side route change. */
export default function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    if (typeof history !== "undefined" && "scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    const hash = window.location.hash.replace(/^#/, "");
    if (hash && document.getElementById(hash)) return;
    if (portfolioSectionFromLocation(window.location.pathname, window.location.hash)) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);

  return null;
}
