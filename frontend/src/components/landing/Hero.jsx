import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ShieldCheck, BadgeCheck, Wallet, Check, Star } from "lucide-react";
import LiveActivity from "@/components/landing/LiveActivity";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  // Mouse-parallax tilt on the hero visual
  const visualRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 15,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 15,
  });
  const translateX = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 20,
  });
  const translateY = useSpring(useTransform(my, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 20,
  });

  const handleMove = (e) => {
    const rect = visualRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px);
    my.set(py);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-32 md:pt-36 pb-20 md:pb-28 overflow-hidden"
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
          <motion.div
            className="lg:col-span-6"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              variants={item}
              data-testid="hero-eyebrow"
              className="inline-flex items-center gap-2 bg-white border border-[#DCE6F4] px-4 py-1.5 rounded-full font-body text-xs font-semibold tracking-wide text-[#0C4FAB]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#3686E1] animate-pulse" />
              Layanan terkelola — Medan &amp; sekitarnya
            </motion.span>

            <motion.h1
              variants={item}
              data-testid="hero-heading"
              className="mt-6 font-display font-bold text-[#19507E] leading-[1.02] tracking-tight text-[44px] sm:text-6xl lg:text-[72px]"
            >
              Layanan datang.
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">Urusan beres.</span>
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.9, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 right-0 bottom-1 h-3 bg-[#648ADA]/30 rounded-sm -z-0 origin-left"
                />
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              data-testid="hero-subheading"
              className="mt-6 font-body text-lg sm:text-xl text-[#5165AF] leading-relaxed max-w-xl"
            >
              JasaGo menghubungkan Anda dengan teknisi terverifikasi untuk
              kebutuhan rumah dan usaha — satu harga transparan, pembayaran
              aman, dikerjakan sampai tuntas.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-col sm:flex-row gap-3"
            >
              <Link
                to="/ajukan"
                data-testid="hero-cta-primary"
                className="jg-shimmer group inline-flex items-center justify-center gap-2 bg-[#0C4FAB] hover:bg-[#19507E] text-white font-body font-semibold px-7 py-4 rounded-full shadow-[0_16px_36px_-14px_rgba(12,79,171,0.55)] hover:-translate-y-0.5 transition-all duration-300 min-h-[52px]"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  Ajukan jasa sekarang
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
              <Link
                to="/daftar-teknisi"
                data-testid="hero-cta-secondary"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0C4FAB] border border-[#DCE6F4] hover:border-[#648ADA] hover:bg-[#F6F8FC] font-body font-semibold px-7 py-4 rounded-full transition-all duration-300 min-h-[52px]"
              >
                Gabung jadi mitra teknisi
              </Link>
            </motion.div>

            {/* Trust strip */}
            <motion.ul
              variants={item}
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
            </motion.ul>

            <motion.div variants={item}>
              <LiveActivity />
            </motion.div>
          </motion.div>

          {/* Right: visual with mouse parallax */}
          <motion.div
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              ref={visualRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{ rotateX, rotateY, transformPerspective: 1200 }}
              className="relative will-change-transform"
            >
              {/* Gradient panel backdrop */}
              <motion.div
                className="absolute inset-0 translate-x-4 translate-y-6 rounded-[36px] bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] opacity-95"
                style={{ x: translateX, y: translateY }}
              />

              {/* High-fidelity product composition */}
              <div className="relative rounded-[32px] overflow-hidden border border-white/30 shadow-[0_30px_80px_-30px_rgba(12,79,171,0.5)] bg-gradient-to-br from-[#3686E1] via-[#1e63c9] to-[#0C4FAB] h-[520px] sm:h-[600px]">
                {/* Ambient light */}
                <div
                  aria-hidden
                  className="absolute -top-32 -right-24 w-80 h-80 rounded-full bg-white/20 blur-3xl"
                />
                <div
                  aria-hidden
                  className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#648ADA]/50 blur-3xl"
                />

                {/* Subtle grid lines */}
                <svg
                  aria-hidden
                  className="absolute inset-0 w-full h-full opacity-[0.08]"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="jg-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M40 0 L0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#jg-grid)" />
                </svg>

                {/* Concentric radar rings */}
                <svg
                  aria-hidden
                  className="absolute right-[-100px] bottom-[-100px] w-[380px] h-[380px] opacity-[0.14]"
                  viewBox="0 0 400 400"
                >
                  {[80, 140, 200].map((r) => (
                    <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#ffffff" strokeWidth="1.5" />
                  ))}
                </svg>

                {/* Main app card mockup */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-6 sm:inset-x-10 top-8 sm:top-10 bottom-24 bg-white rounded-[24px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] border border-white/60 flex flex-col overflow-hidden"
                >
                  {/* App header */}
                  <div className="flex items-center justify-between px-5 pt-5">
                    <div>
                      <p className="font-body text-[11px] uppercase tracking-widest text-[#5165AF] font-semibold">
                        Pesanan aktif
                      </p>
                      <p className="mt-1 font-display font-bold text-[#19507E] text-[15px]">
                        #JG-2481 · Servis AC
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 bg-[#22c55e]/12 text-[#15803d] rounded-full px-2.5 py-1 font-body text-[10px] font-bold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                      Aktif
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="mx-5 mt-4 border-t border-[#DCE6F4]" />

                  {/* Technician row */}
                  <div className="px-5 mt-4 flex items-center gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] flex items-center justify-center text-white font-display font-bold text-base">
                      PB
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-semibold text-[#19507E] text-sm">
                        Pak Budi Santoso
                      </p>
                      <p className="font-body text-[11px] text-[#5165AF] flex items-center gap-1.5 mt-0.5">
                        <BadgeCheck size={11} className="text-[#0C4FAB]" strokeWidth={2.6} />
                        Teknisi terverifikasi · ★ 4,9
                      </p>
                    </div>
                    <span className="text-[10px] font-body text-[#5165AF] tabular-nums">
                      2,4 km
                    </span>
                  </div>

                  {/* Timeline */}
                  <div className="px-5 mt-5">
                    <div className="relative flex items-center justify-between">
                      <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-[#DCE6F4]" />
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "70%" }}
                        transition={{ delay: 1.1, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#3686E1] to-[#0C4FAB]"
                      />
                      {["Dipesan", "Dibayar", "Menuju", "Selesai"].map((label, i) => (
                        <div key={label} className="relative flex flex-col items-center">
                          <motion.span
                            initial={{ scale: 0.4, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.9 + i * 0.15, duration: 0.5 }}
                            className={`w-6 h-6 rounded-full flex items-center justify-center ring-[3px] ring-white ${
                              i <= 2
                                ? "bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] text-white shadow-[0_4px_12px_-2px_rgba(12,79,171,0.5)]"
                                : "bg-[#F6F8FC] border border-[#DCE6F4] text-[#5165AF]"
                            }`}
                          >
                            {i <= 2 ? (
                              <Check size={12} strokeWidth={3} />
                            ) : (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#5165AF]/50" />
                            )}
                          </motion.span>
                          <span className="mt-2 font-body text-[9.5px] font-medium text-[#5165AF] uppercase tracking-wider">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price breakdown */}
                  <div className="px-5 mt-6 space-y-2 flex-1">
                    <div className="flex items-center justify-between font-body text-[13px]">
                      <span className="text-[#5165AF]">Cuci AC 1 PK</span>
                      <span className="text-[#19507E] tabular-nums font-medium">Rp85.000</span>
                    </div>
                    <div className="flex items-center justify-between font-body text-[13px]">
                      <span className="text-[#5165AF]">Cek freon &amp; kelistrikan</span>
                      <span className="text-[#19507E] tabular-nums font-medium">Rp10.000</span>
                    </div>
                    <div className="flex items-center justify-between font-body text-[12px]">
                      <span className="text-[#5165AF] flex items-center gap-1.5">
                        <Wallet size={11} className="text-[#0C4FAB]" />
                        Biaya kunjungan
                      </span>
                      <span className="text-[#22c55e] font-semibold">Gratis</span>
                    </div>
                  </div>

                  {/* Footer total */}
                  <div className="mx-5 mt-4 mb-5 rounded-2xl bg-gradient-to-r from-[#F6F8FC] to-white border border-[#DCE6F4] px-4 py-3 flex items-center justify-between">
                    <div>
                      <p className="font-body text-[10px] uppercase tracking-widest text-[#5165AF] font-semibold">
                        Total all-in
                      </p>
                      <p className="font-display font-bold text-[#0C4FAB] text-lg tabular-nums leading-tight">
                        Rp95.000
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 bg-[#0C4FAB] text-white font-body text-[11px] font-semibold px-3 py-2 rounded-full">
                      <ShieldCheck size={12} strokeWidth={2.4} />
                      Dijamin
                    </div>
                  </div>
                </motion.div>

                {/* Floating rating chip (top-right, overlaps outside card) */}
                <motion.div
                  initial={{ opacity: 0, y: -12, x: 20 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ delay: 0.85, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-4 right-3 sm:right-4 bg-white/95 backdrop-blur-md border border-white/60 rounded-2xl pl-3 pr-4 py-2.5 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.35)] flex items-center gap-2.5 z-10"
                >
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] flex items-center justify-center text-white">
                    <Star size={14} strokeWidth={2.6} className="fill-white" />
                  </span>
                  <div>
                    <p className="font-display font-bold text-[#19507E] text-sm leading-none tabular-nums">
                      4,9
                    </p>
                    <p className="font-body text-[10px] text-[#5165AF] mt-0.5">
                      1.240 ulasan
                    </p>
                  </div>
                </motion.div>

                {/* Floating notification chip (bottom, overlaps outside card) */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-5 right-4 sm:right-6 bg-white/95 backdrop-blur-md border border-white/60 rounded-2xl px-4 py-2.5 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.35)] flex items-center gap-2.5 z-10"
                >
                  <span className="w-8 h-8 rounded-xl bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB]">
                    <BadgeCheck size={15} strokeWidth={2.4} />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-[#19507E] text-[12px] leading-tight">
                      Teknisi terverifikasi
                    </p>
                    <p className="font-body text-[10px] text-[#5165AF] mt-0.5">
                      KTP &amp; sertifikasi tercatat
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Floating "harga" chip (external, below panel) */}
              <motion.div
                data-testid="hero-price-chip"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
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
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
