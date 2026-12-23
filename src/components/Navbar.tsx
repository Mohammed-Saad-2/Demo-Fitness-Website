import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "../config/siteConfig";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      document.addEventListener("keydown", onKey);
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen
            ? "border-b brass-rule bg-pine/95 backdrop-blur-sm"
            : "border-b border-transparent bg-pine/30"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-5 md:h-[72px] md:px-10">
          {/* Zone 1: Single wordmark */}
          <a
            href="#top"
            className="font-headline whitespace-nowrap shrink-0 text-[1.65rem] tracking-[0.04em] text-beige transition-colors hover:text-brass-lit"
          >
            {SITE_CONFIG.brand.name}
          </a>

          {/* Zone 2: Concise single-line section links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 text-sm font-normal tracking-[0.04em] text-beige/85 transition-colors hover:text-brass-lit"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile hamburger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#trial"
              className="hidden whitespace-nowrap shrink-0 rounded-[4px] bg-brass px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-pine transition-colors hover:bg-brass-lit md:inline-flex"
            >
              Free Trial
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border brass-rule text-beige transition-colors hover:border-brass-lit hover:text-brass-lit md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-40 border-b brass-rule bg-pine px-5 pb-7 pt-5 md:hidden"
          >
            <div className="flex flex-col divide-y divide-brass/20">
              {SITE_CONFIG.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-base font-normal text-beige transition-colors hover:text-brass-lit"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#trial"
              onClick={() => setMenuOpen(false)}
              className="mt-5 flex min-h-12 w-full items-center justify-center rounded-[4px] bg-brass px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-pine transition-colors hover:bg-brass-lit"
            >
              Book Free Trial
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
