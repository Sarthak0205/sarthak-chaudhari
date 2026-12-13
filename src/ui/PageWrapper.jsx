import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { useReducedMotion, motion as Motion } from "framer-motion";

const positions = new Map();

export default function PageWrapper({ children }) {
  const reduced = useReducedMotion();
  const { key, hash } = useLocation();

  // With exit animations, the incoming page can mount after the URL changes.
  // Restore only when its layout exists, using the history entry as the key.
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    let top = positions.get(key);
    if (top === undefined && target) {
      // offsetTop ignores the entrance transforms on the page and section.
      top = -parseFloat(getComputedStyle(target).scrollMarginTop);
      for (let node = target; node; node = node.offsetParent) {
        top += node.offsetTop;
      }
    }
    if (!document.querySelector("dialog[open]") && (key !== "default" || hash)) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
    window.scrollTo({ top: top ?? 0, behavior: "instant" });

    return () => {
      positions.set(key, window.scrollY);
    };
  }, [key, hash]);

  return (
    <Motion.div
      initial={reduced ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? false : { opacity: 0, y: -30 }}
      transition={{ duration: reduced ? 0 : 0.5 }}
    >
      {children}
    </Motion.div>
  );
}
