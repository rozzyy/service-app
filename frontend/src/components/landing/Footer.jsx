import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone, MapPin, Instagram, Facebook, MessageCircle } from "lucide-react";

const COL_NAV = [
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Layanan", href: "#layanan" },
  { label: "Tentang", href: "#tentang" },
  { label: "Nilai Kami", href: "#nilai" },
  { label: "FAQ", href: "#faq" },
];

const COL_SERVICES = [
  "Servis AC",
  "Ledeng & Sanitasi",
  "Listrik",
  "Kebersihan",
  "Elektronik",
  "Perbaikan Rumah",
];

export default function Footer() {
  return (
    <footer
      id="kontak"
      data-testid="site-footer"
      className="relative bg-white border-t border-[#DCE6F4]"
    >
      {/* Final CTA banner */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 md:pt-28">
        <div className="jg-fade relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] p-8 sm:p-12 md:p-14">
          <div
            aria-hidden
            className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-white/10 blur-2xl"
          />
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display font-bold text-white text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight">
                Siap dibantu hari ini?
              </h3>
              <p className="mt-4 font-body text-white/85 text-base sm:text-lg leading-relaxed">
                Ceritakan kebutuhan Anda — kami tetapkan harga, kirim teknisi
                terverifikasi, dan jaga pembayaran sampai tuntas.
              </p>
            </div>
            <div className="md:justify-self-end">
              <Link
                to="/ajukan"
                data-testid="footer-cta-ajukan"
                className="group inline-flex items-center gap-2 bg-white text-[#0C4FAB] hover:bg-[#F6F8FC] font-body font-semibold px-7 py-4 rounded-full shadow-[0_18px_40px_-16px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 transition-all duration-300 min-h-[52px]"
              >
                Ajukan jasa sekarang
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer columns */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3 group" data-testid="footer-logo">
              <span className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-black overflow-hidden ring-1 ring-[#DCE6F4]">
                <img
                  src="https://customer-assets.emergentagent.com/job_jasa-terpercaya/artifacts/qskit4ai_jasago%20%282%29.png"
                  alt="JasaGo — Solusi Cepat Service Anda"
                  className="h-full w-auto max-w-none object-cover"
                  style={{ transform: "scale(1.9)", transformOrigin: "18% 42%" }}
                />
              </span>
              <span className="font-display text-2xl font-bold text-[#19507E]">
                JasaGo
              </span>
            </a>
            <p className="mt-5 font-body text-[15px] text-[#5165AF] leading-relaxed max-w-sm">
              Marketplace jasa terkelola dengan satu harga transparan dan
              pembayaran aman. Terpercaya sejak ketukan pertama.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram JasaGo"
                data-testid="footer-social-ig"
                className="w-10 h-10 rounded-full border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB] hover:bg-[#0C4FAB] hover:text-white transition-all"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook JasaGo"
                data-testid="footer-social-fb"
                className="w-10 h-10 rounded-full border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB] hover:bg-[#0C4FAB] hover:text-white transition-all"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://wa.me/6281200000000"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp JasaGo"
                data-testid="footer-social-wa"
                className="w-10 h-10 rounded-full border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB] hover:bg-[#0C4FAB] hover:text-white transition-all"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-2">
            <p className="font-display font-bold text-[#19507E] text-sm uppercase tracking-widest">
              Jelajahi
            </p>
            <ul className="mt-5 space-y-3">
              {COL_NAV.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    data-testid={`footer-nav-${l.href.replace("#", "")}`}
                    className="font-body text-[15px] text-[#5165AF] hover:text-[#0C4FAB] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <p className="font-display font-bold text-[#19507E] text-sm uppercase tracking-widest">
              Layanan
            </p>
            <ul className="mt-5 space-y-3">
              {COL_SERVICES.map((s) => (
                <li key={s}>
                  <Link
                    to="/ajukan"
                    data-testid={`footer-service-${s.replace(/\s+/g, "-").toLowerCase()}`}
                    className="font-body text-[15px] text-[#5165AF] hover:text-[#0C4FAB] transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Pengaduan */}
          <div className="col-span-2 md:col-span-3">
            <p className="font-display font-bold text-[#19507E] text-sm uppercase tracking-widest">
              Layanan Pengaduan Konsumen
            </p>
            <ul className="mt-5 space-y-3.5" data-testid="footer-contact">
              <li className="flex items-start gap-3 font-body text-[15px] text-[#5165AF]">
                <Phone size={16} className="text-[#0C4FAB] mt-0.5 shrink-0" />
                <a href="tel:+6281200000000" className="hover:text-[#0C4FAB] transition-colors tabular-nums">
                  +62 812 0000 0000
                </a>
              </li>
              <li className="flex items-start gap-3 font-body text-[15px] text-[#5165AF]">
                <Mail size={16} className="text-[#0C4FAB] mt-0.5 shrink-0" />
                <a href="mailto:halo@jasago.id" className="hover:text-[#0C4FAB] transition-colors">
                  halo@jasago.id
                </a>
              </li>
              <li className="flex items-start gap-3 font-body text-[15px] text-[#5165AF]">
                <MapPin size={16} className="text-[#0C4FAB] mt-0.5 shrink-0" />
                <span>Medan, Sumatera Utara — Indonesia</span>
              </li>
            </ul>
            <p className="mt-5 font-body text-xs text-[#5165AF] leading-relaxed">
              Kementerian Perdagangan RI:
              <br />
              Direktorat Jenderal Perlindungan Konsumen
              <br />
              WhatsApp: 0853-1111-1010
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-[#DCE6F4] flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="font-body text-[13px] text-[#5165AF]">
            &copy; {new Date().getFullYear()} JasaGo. Semua hak dilindungi.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/privasi"
              data-testid="footer-privacy"
              className="font-body text-[13px] text-[#5165AF] hover:text-[#0C4FAB]"
            >
              Kebijakan Privasi
            </Link>
            <Link
              to="/syarat"
              data-testid="footer-terms"
              className="font-body text-[13px] text-[#5165AF] hover:text-[#0C4FAB]"
            >
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
