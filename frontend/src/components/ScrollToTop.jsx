import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// ScrollToTop — scrolls window to top when route changes.
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
