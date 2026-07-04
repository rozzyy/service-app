import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Layanan", href: "#layanan" },
  { label: "Tentang", href: "#tentang" },
  { label: "Jadi Mitra", href: "#jadi-mitra" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-[#DCE6F4] shadow-[0_4px_20px_-12px_rgba(12,79,171,0.14)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between">
        <a
          href="#top"
          data-testid="nav-logo"
          className="flex items-center gap-2.5 group"
          aria-label="JasaGo — kembali ke atas"
        >
          <span className="inline-flex items-center justify-center h-11 w-11 rounded-2xl bg-black overflow-hidden ring-1 ring-[#DCE6F4] shadow-[0_6px_18px_-6px_rgba(12,79,171,0.35)] transition-transform duration-300 group-hover:scale-[1.04]">
            <img
              src="https://customer-assets.emergentagent.com/job_jasa-terpercaya/artifacts/qskit4ai_jasago%20%282%29.png"
              alt="JasaGo — Solusi Cepat Service Anda"
              className="h-full w-auto max-w-none object-cover object-left"
              style={{ transform: "scale(1.9)", transformOrigin: "18% 42%" }}
            />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-[#19507E]">
            JasaGo
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.href.replace("#", "")}`}
              className="font-body text-sm font-medium text-[#19507E] hover:text-[#0C4FAB] px-4 py-2 rounded-full transition-colors relative group"
            >
              {l.label}
              <span className="absolute inset-x-4 -bottom-0.5 h-[2px] bg-[#3686E1] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/ajukan"
            data-testid="nav-cta-ajukan"
            className="inline-flex items-center gap-2 bg-[#0C4FAB] hover:bg-[#19507E] text-white font-body font-semibold text-sm px-6 py-3 rounded-full shadow-[0_10px_24px_-10px_rgba(12,79,171,0.6)] hover:shadow-[0_14px_28px_-8px_rgba(12,79,171,0.55)] hover:-translate-y-0.5 transition-all duration-300"
          >
            Ajukan jasa
          </Link>
        </div>

        <button
          type="button"
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          className="lg:hidden w-11 h-11 rounded-full border border-[#DCE6F4] bg-white/90 flex items-center justify-center text-[#0C4FAB]"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="nav-mobile-panel"
          className="lg:hidden bg-white border-t border-[#DCE6F4] px-5 pt-4 pb-6 space-y-1"
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              data-testid={`nav-mobile-link-${l.href.replace("#", "")}`}
              className="block font-body font-medium text-[#19507E] py-3 px-3 rounded-xl hover:bg-[#F6F8FC]"
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/ajukan"
            onClick={() => setOpen(false)}
            data-testid="nav-mobile-cta"
            className="mt-3 inline-flex w-full items-center justify-center bg-[#0C4FAB] text-white font-body font-semibold px-6 py-3.5 rounded-full"
          >
            Ajukan jasa sekarang
          </Link>
        </div>
      )}
    </header>
  );
}
