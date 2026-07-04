import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ShieldCheck, BadgeCheck, Wallet, Wind, Zap, Wrench } from "lucide-react";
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
              {/* Gradient panel */}
              <motion.div
                className="absolute inset-0 translate-x-4 translate-y-6 rounded-[36px] bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] opacity-95"
                style={{ x: translateX, y: translateY }}
              />
              {/* Illustrated composition (no photos) */}
              <div className="relative rounded-[32px] overflow-hidden border border-white/30 shadow-[0_30px_80px_-30px_rgba(12,79,171,0.5)] bg-gradient-to-br from-[#3686E1] via-[#1e63c9] to-[#0C4FAB] h-[460px] sm:h-[540px]">
                {/* Dot grid */}
                <svg
                  aria-hidden
                  className="absolute inset-0 w-full h-full opacity-[0.18]"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="jg-dots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
                      <circle cx="1.5" cy="1.5" r="1.5" fill="#ffffff" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#jg-dots)" />
                </svg>

                {/* Soft light orb */}
                <div
                  aria-hidden
                  className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/25 blur-3xl"
                />
                <div
                  aria-hidden
                  className="absolute bottom-[-80px] left-[-40px] w-80 h-80 rounded-full bg-[#648ADA]/40 blur-3xl"
                />

                {/* Central stylised house */}
                <svg
                  aria-hidden
                  viewBox="0 0 220 220"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[54%] w-[62%] max-w-[300px] opacity-90 jg-blob-slow"
                >
                  <defs>
                    <linearGradient id="jg-house" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
                      <stop offset="1" stopColor="#DCE6F4" stopOpacity="0.65" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M110 18 L200 92 V196 A8 8 0 0 1 192 204 H28 A8 8 0 0 1 20 196 V92 Z"
                    fill="url(#jg-house)"
                    stroke="#ffffff"
                    strokeOpacity="0.7"
                    strokeWidth="2"
                  />
                  <rect x="86" y="128" width="48" height="72" rx="6" fill="#0C4FAB" opacity="0.85" />
                  <rect x="42" y="112" width="28" height="28" rx="5" fill="#3686E1" opacity="0.85" />
                  <rect x="152" y="112" width="28" height="28" rx="5" fill="#3686E1" opacity="0.85" />
                  <circle cx="126" cy="164" r="2.5" fill="#F6F8FC" />
                </svg>

                {/* Floating "Servis AC" card */}
                <motion.div
                  initial={{ opacity: 0, y: -12, rotate: -6 }}
                  animate={{ opacity: 1, y: 0, rotate: -4 }}
                  transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-8 left-6 sm:left-8 bg-white/95 backdrop-blur-md border border-white/60 rounded-2xl px-4 py-3.5 shadow-[0_18px_36px_-18px_rgba(12,79,171,0.5)] flex items-center gap-3 w-[230px]"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB]">
                    <Wind size={18} strokeWidth={2.25} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-sm text-[#19507E] truncate">
                      Servis AC dijadwalkan
                    </p>
                    <p className="font-body text-[11px] text-[#5165AF] mt-0.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                      Teknisi menuju lokasi
                    </p>
                  </div>
                </motion.div>

                {/* Floating "Pembayaran aman" card */}
                <motion.div
                  initial={{ opacity: 0, y: 12, rotate: 8 }}
                  animate={{ opacity: 1, y: 0, rotate: 5 }}
                  transition={{ delay: 0.75, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-1/2 -right-2 sm:right-4 -translate-y-4 bg-white/95 backdrop-blur-md border border-white/60 rounded-2xl px-4 py-3.5 shadow-[0_18px_36px_-18px_rgba(12,79,171,0.5)] w-[210px]"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] flex items-center justify-center text-white">
                      <ShieldCheck size={16} strokeWidth={2.25} />
                    </span>
                    <div>
                      <p className="font-body text-[10px] uppercase tracking-widest text-[#5165AF]">
                        Escrow aktif
                      </p>
                      <p className="font-display font-semibold text-sm text-[#19507E]">
                        Dana dijaga
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 bg-[#F6F8FC] rounded-full overflow-hidden">
                    <motion.span
                      initial={{ width: "10%" }}
                      animate={{ width: "72%" }}
                      transition={{ delay: 1.3, duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                      className="block h-full bg-gradient-to-r from-[#3686E1] to-[#0C4FAB]"
                    />
                  </div>
                </motion.div>

                {/* Small floating icon tokens */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="jg-blob absolute bottom-24 left-10 w-11 h-11 rounded-2xl bg-white/95 border border-white/60 flex items-center justify-center text-[#0C4FAB] shadow-[0_14px_30px_-14px_rgba(12,79,171,0.55)]"
                >
                  <Zap size={18} strokeWidth={2.4} />
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.15, duration: 0.6 }}
                  className="jg-blob-slow absolute bottom-16 right-14 w-12 h-12 rounded-2xl bg-white/95 border border-white/60 flex items-center justify-center text-[#0C4FAB] shadow-[0_14px_30px_-14px_rgba(12,79,171,0.55)]"
                >
                  <Wrench size={20} strokeWidth={2.3} />
                </motion.span>

                {/* Bottom veil */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0C4FAB]/40 to-transparent" />
              </div>

              {/* Floating "harga" chip */}
              <motion.div
                data-testid="hero-price-chip"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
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

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.7 }}
                className="hidden sm:flex absolute -top-5 -right-4 bg-white border border-[#DCE6F4] rounded-full px-4 py-2 items-center gap-2 shadow-[0_14px_30px_-16px_rgba(12,79,171,0.35)]"
              >
                <span className="w-2 h-2 rounded-full bg-[#0C4FAB] animate-pulse" />
                <span className="font-body text-xs font-semibold text-[#19507E]">
                  Teknisi siap di lokasi Anda
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
