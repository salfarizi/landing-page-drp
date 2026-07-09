import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Container from "./ui/Container";
import Button from "./ui/Button";
import { navLinks } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeMobile();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen, closeMobile]);

  return (
    <motion.header
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "bg-white/80 shadow-sm backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <Container>
        <nav
          className="relative z-20 flex h-20 items-center justify-between md:h-24"
          aria-label="Navigasi utama"
        >
          <a href="#hero" className="flex items-center gap-3 shrink-0">
            <img
              src="/logo/logo transparent.png"
              alt="KantorHukum"
              className="h-10 w-auto md:h-12"
            />
            <div className="flex flex-col leading-tight">
              <span
                className={`font-heading text-lg font-bold tracking-wide md:text-xl ${
                  scrolled || mobileOpen ? "text-primary" : "text-white"
                }`}
              >
                DRP Law Firm
              </span>
              <span
                className={`font-body text-[8px] font-medium uppercase tracking-[0.12em] md:text-[9px] ${
                  scrolled || mobileOpen ? "text-primary/60" : "text-white/60"
                }`}
              >
                Dadan Ramadhan &amp; Partners
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-10 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-body relative text-sm font-medium uppercase tracking-wider transition-colors ${
                  scrolled
                    ? "text-primary/70 hover:text-primary"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className={`inline-flex items-center justify-center gap-2 font-body text-xs font-semibold uppercase tracking-widest px-6 py-3 transition-all duration-300 cursor-pointer ${
                scrolled
                  ? "bg-secondary text-primary shadow-sm hover:bg-secondary/90"
                  : "border-2 border-secondary text-secondary hover:bg-secondary hover:text-primary"
              }`}
            >
              Konsultasi Gratis
            </a>
          </div>

          <button
            className={`relative z-50 cursor-pointer lg:hidden transition-colors ${
              scrolled || mobileOpen ? "text-primary" : "text-white"
            }`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={
              mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-0 border-b border-border bg-white/95 px-6 pb-10 pt-24 shadow-xl backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={closeMobile}
                  className="font-body text-base font-medium text-primary transition-colors hover:text-secondary"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-4">
                <Button
                  href="#contact"
                  className="w-full text-center"
                  onClick={closeMobile}
                >
                  Konsultasi Gratis
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
