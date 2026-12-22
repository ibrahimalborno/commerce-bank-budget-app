import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Starts each page at the top, which client-side navigation doesn't do. */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
