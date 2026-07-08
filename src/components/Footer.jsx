import { FaLinkedinIn, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import Container from "./ui/Container";
import { practiceAreas } from "../data";

const socialLinks = [
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaYoutube, href: "#", label: "Youtube" },
];

const navItems = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang", href: "#about" },
  { label: "Bidang Hukum", href: "#practice-areas" },
  { label: "Tim Kami", href: "#attorneys" },
  { label: "Testimonial", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-primary">
      <Container>
        <div className="grid gap-12 py-24 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#hero" className="flex items-center gap-3">
              <img
                src="/logo/logo transparent.png"
                alt="KantorHukum"
                className="h-12 w-auto"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-heading text-xl font-bold tracking-wide text-white">
                  DRP Law Firm
                </span>
                <span className="font-body text-[9px] font-medium uppercase tracking-[0.12em] text-white/50">
                  Dadan Ramadhan &amp; Partners
                </span>
              </div>
            </a>
            <p className="font-body mt-5 max-w-xs text-sm leading-relaxed text-white/40">
              Firma hukum terkemuka dengan pengalaman lebih dari 35 tahun dalam
              memberikan solusi hukum strategis dan terpercaya.
            </p>
            <div className="mt-8 flex gap-3">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/10 text-white/30 transition-all hover:border-secondary/60 hover:text-secondary"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-secondary">
              Navigasi
            </p>
            <ul className="mt-6 space-y-4">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-body text-sm text-white/40 transition-colors hover:text-secondary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-secondary">
              Bidang Hukum
            </p>
            <ul className="mt-6 space-y-4">
              {practiceAreas.slice(0, 6).map((area) => (
                <li key={area.title}>
                  <a
                    href="#practice-areas"
                    className="font-body text-sm text-white/40 transition-colors hover:text-secondary"
                  >
                    {area.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-secondary">
              Kontak
            </p>
            <address className="not-italic">
              <ul className="mt-6 space-y-4">
                <li className="font-body text-sm leading-relaxed text-white/40">
                  Jl. Sudirman No. 123
                  <br />
                  Jakarta Pusat 10220
                </li>
                <li className="font-body text-sm text-white/40">
                  <a href="tel:+622112345678" className="transition-colors hover:text-secondary">
                    +62 21 1234 5678
                  </a>
                </li>
                <li className="font-body text-sm text-white/40">
                  <a href="mailto:info@kantorhukum.com" className="transition-colors hover:text-secondary">
                    info@kantorhukum.com
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-white/10 py-8 md:flex-row">
          <p className="font-body text-xs text-white/30">
            &copy; {new Date().getFullYear()} KantorHukum. Hak cipta dilindungi undang-undang.
          </p>
          <nav className="mt-4 flex gap-8 md:mt-0" aria-label="Footer navigation">
            <a
              href="#"
              className="font-body text-xs text-white/30 transition-colors hover:text-secondary"
            >
              Kebijakan Privasi
            </a>
            <a
              href="#"
              className="font-body text-xs text-white/30 transition-colors hover:text-secondary"
            >
              Ketentuan Layanan
            </a>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
