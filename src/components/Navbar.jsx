import { useEffect, useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useReducedMotion, motion as Motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import { colors, getButtonStyles, layout, radius } from "../ui/theme";
import { Logo } from "./IntroScreen";

const NAV_HEIGHT = 80;
const navItems = ["about", "projects", "experience", "skills", "credentials", "contact"];

function Navbar() {
  const reduced = useReducedMotion();
  const location = useLocation();
  const active = location.pathname.split("/")[1] || "about";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 900);
  const menuButton = useRef(null);

  function navProps(item) {
    const to = item === "about" ? "/" : `/${item}`;
    return {
      to,
      "aria-current": active === item ? "page" : undefined,
      onClick(event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        setMobileOpen(false);
        if (location.pathname === to && !location.hash) {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "instant" });
          document.getElementById("main-content")?.focus({ preventScroll: true });
        }
      },
    };
  }

  useEffect(() => {
    setMobileOpen(false);
  }, [location.key]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButton.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileOpen]);

  useEffect(() => {
    const syncViewport = () => {
      setIsMobile(window.innerWidth < 900);
      if (window.innerWidth >= 900) setMobileOpen(false);
    };

    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  return (
    <nav aria-label="Main"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMobileOpen(false);
      }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: `${NAV_HEIGHT}px`,
        zIndex: 1000,
        background: "rgba(5,5,5,0.95)",
        backdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: layout.contentWidth,
          margin: "0 auto",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          gap: "16px",
        }}
      >
        <Link
          aria-label="Sarthak Chaudhari home"
          {...navProps("about")}
          aria-current={undefined}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            background: "transparent",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <Logo size={42} />
          {!isMobile && (
            <span style={{ fontWeight: 700, letterSpacing: "0.02em" }}>
              Sarthak Chaudhari
            </span>
          )}
        </Link>

        {!isMobile && (
          <div
            style={{
              display: "flex",
              gap: "8px",
              padding: "6px",
              borderRadius: radius.md,
              background: "rgba(255,255,255,0.03)",
            }}
          >
            {navItems.map((item) => {
              const isActive = active === item;

              return (
                <Link
                  key={item}
                  {...navProps(item)}
                  style={{
                    cursor: "pointer",
                    minHeight: "40px",
                    padding: "0.55rem 1rem",
                    borderRadius: radius.md,
                    border: "none",
                    background: isActive ? "rgba(255,42,42,0.12)" : "transparent",
                    color: isActive ? colors.primary : colors.gray,
                    fontWeight: isActive ? 600 : 500,
                    transition: "all 0.22s ease",
                  }}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Link>
              );
            })}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {!isMobile && (
            <Link
              {...navProps("resume")}
              style={{
                ...getButtonStyles("secondary"),
                minHeight: "44px",
              }}
            >
              Resume
            </Link>
          )}

          {isMobile && (
            <button
              type="button"
              ref={menuButton}
              onClick={() => setMobileOpen((value) => !value)}
              style={{
                width: "42px",
                height: "42px",
                borderRadius: radius.md,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls={mobileOpen ? "mobile-navigation" : undefined}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isMobile && mobileOpen && (
          <Motion.div
            id="mobile-navigation"
            transition={reduced ? { duration: 0 } : undefined}
            initial={reduced ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? false : { opacity: 0, y: -10 }}
            style={{
              margin: "0 16px",
              maxHeight: `calc(100dvh - ${NAV_HEIGHT}px - 16px)`,
              overflowY: "auto",
              padding: "12px",
              borderRadius: radius.lg,
              background: "rgba(10,10,10,0.96)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 18px 42px rgba(0,0,0,0.3)",
            }}
          >
            <div style={{ display: "grid", gap: "8px" }}>
              {navItems.map((item) => (
                <Link
                  key={item}
                  {...navProps(item)}
                  style={{
                    textAlign: "left",
                    minHeight: "44px",
                    padding: "0.75rem 0.95rem",
                    borderRadius: radius.md,
                    border: "none",
                    background: active === item ? "rgba(255,42,42,0.14)" : "transparent",
                    color: active === item ? "#fff" : "#d7d7d7",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Link>
              ))}

              <Link
                {...navProps("resume")}
                style={{
                  ...getButtonStyles("secondary"),
                  justifyContent: "flex-start",
                }}
              >
                Resume
              </Link>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
