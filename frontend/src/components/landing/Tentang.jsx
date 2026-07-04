import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { Check } from "lucide-react";

export default function Tentang() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yImage = useSpring(useTransform(scrollYProgress, [0, 1], [40, -40]), {
    stiffness: 80,
    damping: 20,
  });
  const yTag = useSpring(useTransform(scrollYProgress, [0, 1], [30, -30]), {
    stiffness: 80,
    damping: 20,
  });

  return (
    <section
      ref={ref}
      id="tentang"
      data-testid="section-tentang"
      className="relative py-20 md:py-32 bg-white border-y border-[#DCE6F4] overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 right-[-160px] w-[420px] h-[420px] rounded-full bg-[#648ADA]/12 blur-3xl jg-blob"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial illustrated composition (no photos) */}
          <motion.div
            className="lg:col-span-5 order-2 lg:order-1"
            style={{ y: yImage }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 md:-inset-6 rounded-[36px] bg-[#DCE6F4]/60 -z-0" />
              <div className="relative rounded-[32px] overflow-hidden border border-[#DCE6F4] bg-gradient-to-br from-[#F6F8FC] via-white to-[#E9F0FB] h-[440px] sm:h-[540px]">
                {/* dot grid */}
                <svg aria-hidden className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="jg-t-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                      <circle cx="1.5" cy="1.5" r="1.5" fill="#648ADA" fillOpacity="0.35" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#jg-t-dots)" />
                </svg>

                {/* Layered blueprint of a home */}
                <svg
                  aria-hidden
                  viewBox="0 0 260 220"
                  className="absolute inset-0 w-full h-full p-8"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <linearGradient id="jg-t-house" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#3686E1" stopOpacity="0.14" />
                      <stop offset="1" stopColor="#0C4FAB" stopOpacity="0.06" />
                    </linearGradient>
                  </defs>
                  {/* Ground */}
                  <line x1="10" y1="196" x2="250" y2="196" stroke="#648ADA" strokeOpacity="0.45" strokeDasharray="4 6" />
                  {/* House silhouette */}
                  <path
                    d="M130 32 L226 108 V190 A6 6 0 0 1 220 196 H40 A6 6 0 0 1 34 190 V108 Z"
                    fill="url(#jg-t-house)"
                    stroke="#0C4FAB"
                    strokeOpacity="0.65"
                    strokeWidth="1.6"
                  />
                  {/* Door */}
                  <rect x="112" y="140" width="36" height="56" rx="4" stroke="#0C4FAB" strokeOpacity="0.7" strokeWidth="1.6" fill="none" />
                  <circle cx="141" cy="170" r="1.5" fill="#0C4FAB" />
                  {/* Windows */}
                  <rect x="60" y="128" width="26" height="22" rx="3" stroke="#0C4FAB" strokeOpacity="0.55" strokeWidth="1.4" fill="none" />
                  <line x1="73" y1="128" x2="73" y2="150" stroke="#0C4FAB" strokeOpacity="0.4" strokeWidth="1.2" />
                  <line x1="60" y1="139" x2="86" y2="139" stroke="#0C4FAB" strokeOpacity="0.4" strokeWidth="1.2" />
                  <rect x="174" y="128" width="26" height="22" rx="3" stroke="#0C4FAB" strokeOpacity="0.55" strokeWidth="1.4" fill="none" />
                  <line x1="187" y1="128" x2="187" y2="150" stroke="#0C4FAB" strokeOpacity="0.4" strokeWidth="1.2" />
                  <line x1="174" y1="139" x2="200" y2="139" stroke="#0C4FAB" strokeOpacity="0.4" strokeWidth="1.2" />
                  {/* Chimney */}
                  <rect x="176" y="52" width="16" height="26" fill="none" stroke="#0C4FAB" strokeOpacity="0.55" strokeWidth="1.4" />
                  {/* Roof accent */}
                  <path d="M130 32 L226 108" stroke="#0C4FAB" strokeOpacity="0.65" strokeWidth="2" />
                  <path d="M130 32 L34 108" stroke="#0C4FAB" strokeOpacity="0.65" strokeWidth="2" />
                </svg>

                {/* Overlaid text lockup */}
                <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
                  <span className="inline-flex items-center gap-2 bg-white border border-[#DCE6F4] rounded-full px-3 py-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3686E1]" />
                    <span className="font-body text-[11px] font-semibold text-[#0C4FAB] uppercase tracking-widest">
                      Rumah aman
                    </span>
                  </span>
                  <span className="font-display text-[10px] uppercase tracking-widest text-[#5165AF]">
                    01 / Kepercayaan
                  </span>
                </div>

                {/* Small "checked" badge */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-white border border-[#DCE6F4] rounded-2xl px-3 py-2 shadow-[0_10px_20px_-14px_rgba(12,79,171,0.35)]">
                  <span className="w-6 h-6 rounded-lg bg-[#0C4FAB] text-white flex items-center justify-center">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span className="font-body text-xs font-semibold text-[#19507E]">
                    Verifikasi teknisi selesai
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white border border-[#DCE6F4] rounded-2xl px-5 py-4 shadow-[0_18px_40px_-20px_rgba(12,79,171,0.35)]">
                <p className="font-body text-xs uppercase tracking-widest text-[#3686E1] font-semibold">
                  Sejak
                </p>
                <p className="font-display font-bold text-2xl text-[#19507E] tabular-nums">
                  Medan, 2025
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial copy */}
          <motion.div
            className="lg:col-span-7 order-1 lg:order-2"
            style={{ y: yTag }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.14 } },
            }}
          >
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
              className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] font-semibold"
            >
              Tentang
            </motion.p>
            <motion.h2
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.9 } },
              }}
              className="mt-3 font-display font-bold text-[#19507E] text-3xl sm:text-4xl lg:text-[56px] leading-[1.05] tracking-tight"
            >
              Kenapa JasaGo ada.
            </motion.h2>

            <div className="mt-8 space-y-5 max-w-2xl">
              {[
                "JasaGo lahir dari satu masalah yang kita semua kenal: sulitnya menemukan tukang yang bisa dipercaya. Harga yang tak jelas, janji yang tak ditepati, dan rasa was-was membiarkan orang asing masuk ke rumah.",
                "Kami membangun JasaGo untuk menghapus keraguan itu — memilih dan memverifikasi setiap teknisi, menjaga pembayaran Anda dengan aman hingga pekerjaan tuntas, dan memberi satu harga yang jelas sejak awal.",
                "Karena memanggil jasa seharusnya menenangkan, bukan membuat cemas.",
              ].map((p, i) => (
                <motion.p
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                  className={`font-body text-lg leading-[1.7] ${
                    i === 0
                      ? "text-[#19507E]"
                      : i === 2
                        ? "text-[#5165AF] italic"
                        : "text-[#5165AF]"
                  }`}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 1, delay: 0.1 },
                },
              }}
              className="mt-12 pt-10 border-t border-[#DCE6F4]"
            >
              <p className="font-display font-bold text-[#0C4FAB] text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
                &ldquo;Terpercaya sejak ketukan pertama.&rdquo;
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
