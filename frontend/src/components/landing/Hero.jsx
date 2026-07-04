import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, BadgeCheck, Wallet } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-32 md:pt-36 pb-16 md:pb-24 overflow-hidden"
    >
      {/* Ambient background accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#648ADA]/15 blur-3xl jg-blob-slow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 right-[-120px] w-[360px] h-[360px] rounded-full bg-[#3686E1]/15 blur-3xl jg-blob"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-6 jg-fade">
            <span
              data-testid="hero-eyebrow"
              className="inline-flex items-center gap-2 bg-white border border-[#DCE6F4] px-4 py-1.5 rounded-full font-body text-xs font-semibold tracking-wide text-[#0C4FAB]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#3686E1]" />
              Marketplace jasa terkelola — Medan &amp; sekitarnya
            </span>

            <h1
              data-testid="hero-heading"
              className="mt-6 font-display font-bold text-[#19507E] leading-[1.02] tracking-tight text-[44px] sm:text-6xl lg:text-[72px]"
            >
              Layanan datang.
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">Urusan beres.</span>
                <span
                  aria-hidden
                  className="absolute left-0 right-0 bottom-1 h-3 bg-[#648ADA]/30 rounded-sm -z-0"
                />
              </span>
            </h1>

            <p
              data-testid="hero-subheading"
              className="mt-6 font-body text-lg sm:text-xl text-[#5165AF] leading-relaxed max-w-xl"
            >
              JasaGo menghubungkan Anda dengan teknisi terverifikasi untuk
              kebutuhan rumah dan usaha — satu harga transparan, pembayaran
              aman, dikerjakan sampai tuntas.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link
                to="/ajukan"
                data-testid="hero-cta-primary"
                className="group inline-flex items-center justify-center gap-2 bg-[#0C4FAB] hover:bg-[#19507E] text-white font-body font-semibold px-7 py-4 rounded-full shadow-[0_16px_36px_-14px_rgba(12,79,171,0.55)] hover:-translate-y-0.5 transition-all duration-300 min-h-[52px]"
              >
                Ajukan jasa sekarang
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/daftar-teknisi"
                data-testid="hero-cta-secondary"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0C4FAB] border border-[#DCE6F4] hover:border-[#648ADA] hover:bg-[#F6F8FC] font-body font-semibold px-7 py-4 rounded-full transition-all duration-300 min-h-[52px]"
              >
                Gabung jadi mitra teknisi
              </Link>
            </div>

            {/* Trust strip */}
            <ul
              data-testid="hero-trust-strip"
              className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 max-w-xl"
            >
              {[
                { Icon: BadgeCheck, text: "Teknisi terverifikasi" },
                { Icon: Wallet, text: "Harga all-in tanpa kejutan" },
                { Icon: ShieldCheck, text: "Pembayaran aman" },
              ].map(({ Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2.5 font-body text-sm text-[#19507E]"
                >
                  <span className="w-8 h-8 rounded-full bg-white border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB] shrink-0">
                    <Icon size={16} strokeWidth={2.25} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: visual */}
          <div className="lg:col-span-6 relative jg-fade" style={{ animationDelay: "0.15s" }}>
            <div className="relative">
              {/* Gradient panel */}
              <div className="absolute inset-0 translate-x-4 translate-y-6 rounded-[36px] bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] opacity-95" />
              {/* Image */}
              <div className="relative rounded-[32px] overflow-hidden border border-white/40 shadow-[0_30px_80px_-30px_rgba(12,79,171,0.5)]">
                <img
                  src="https://images.unsplash.com/photo-1649768870222-17848797d6b4?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80"
                  alt="Teknisi JasaGo yang ramah dan siap membantu"
                  loading="eager"
                  className="w-full h-[440px] sm:h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C4FAB]/45 via-transparent to-transparent" />
              </div>

              {/* Floating "harga" chip */}
              <div
                data-testid="hero-price-chip"
                className="absolute -bottom-6 left-4 sm:left-8 bg-white border border-[#DCE6F4] rounded-2xl px-5 py-4 shadow-[0_20px_40px_-20px_rgba(12,79,171,0.35)] flex items-center gap-4"
              >
                <span className="w-11 h-11 rounded-xl bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB]">
                  <Wallet size={20} strokeWidth={2.25} />
                </span>
                <div>
                  <p className="font-body text-xs uppercase tracking-wider text-[#5165AF]">
                    Harga all-in mulai
                  </p>
                  <p className="font-display text-lg font-bold text-[#0C4FAB] tabular-nums">
                    Rp95.000
                  </p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="hidden sm:flex absolute -top-5 -right-4 bg-white border border-[#DCE6F4] rounded-full px-4 py-2 items-center gap-2 shadow-[0_14px_30px_-16px_rgba(12,79,171,0.35)]">
                <span className="w-2 h-2 rounded-full bg-[#0C4FAB] animate-pulse" />
                <span className="font-body text-xs font-semibold text-[#19507E]">
                  Teknisi siap di lokasi Anda
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
