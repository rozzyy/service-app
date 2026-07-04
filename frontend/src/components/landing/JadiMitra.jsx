import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const BENEFITS = [
  "Dapat order langsung dari platform — tanpa cari customer sendiri.",
  "Dibayar dengan jumlah yang pasti setiap pekerjaan selesai.",
  "Pembayaran dijamin oleh platform, bukan customer perorangan.",
];

export default function JadiMitra() {
  return (
    <section
      id="jadi-mitra"
      data-testid="section-jadi-mitra"
      className="relative py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          className="relative rounded-[36px] overflow-hidden bg-gradient-to-br from-[#19507E] via-[#0C4FAB] to-[#0C4FAB] p-8 sm:p-12 md:p-16 shadow-[0_40px_100px_-40px_rgba(12,79,171,0.55)]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Decorative blobs */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 w-[380px] h-[380px] rounded-full bg-[#3686E1]/30 blur-3xl jg-blob"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 w-[320px] h-[320px] rounded-full bg-[#648ADA]/25 blur-3xl jg-blob-slow"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              className="lg:col-span-7"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
              }}
            >
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
                }}
                className="font-body text-xs uppercase tracking-[0.24em] text-[#DCE6F4] font-semibold"
              >
                Untuk teknisi
              </motion.p>
              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.9 } },
                }}
                className="mt-3 font-display font-bold text-white text-3xl sm:text-4xl lg:text-[52px] leading-[1.05] tracking-tight"
              >
                Punya keahlian? Kerjakan lebih banyak order bersama JasaGo.
              </motion.h2>
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.85 } },
                }}
                className="mt-5 font-body text-lg text-white/85 leading-relaxed max-w-2xl"
              >
                Fokus di pekerjaan yang Anda kuasai. Biar kami yang bawakan
                customer, urus harga, dan pastikan bayaran cair tepat waktu.
              </motion.p>

              <motion.ul
                className="mt-8 space-y-4 max-w-xl"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.09 } },
                }}
              >
                {BENEFITS.map((b) => (
                  <motion.li
                    key={b}
                    variants={{
                      hidden: { opacity: 0, x: -16 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                      },
                    }}
                    className="flex items-start gap-3.5"
                  >
                    <span className="mt-0.5 w-7 h-7 rounded-full bg-white/15 border border-white/30 flex items-center justify-center text-white shrink-0">
                      <Check size={15} strokeWidth={2.6} />
                    </span>
                    <span className="font-body text-white/95 text-[15.5px] leading-relaxed">
                      {b}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, delay: 0.15 },
                  },
                }}
                className="mt-10"
              >
                <Link
                  to="/daftar-teknisi"
                  data-testid="mitra-cta-daftar"
                  className="jg-shimmer group inline-flex items-center gap-2 bg-white text-[#0C4FAB] hover:bg-[#F6F8FC] font-body font-semibold px-7 py-4 rounded-full shadow-[0_18px_40px_-16px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 transition-all duration-300 min-h-[52px]"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    Daftar jadi mitra teknisi
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative">
                <div className="rounded-[28px] overflow-hidden border border-white/20 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)]">
                  <img
                    src="https://images.unsplash.com/photo-1649769069590-268b0b994462?crop=entropy&cs=srgb&fm=jpg&w=1000&q=80"
                    alt="Mitra teknisi JasaGo yang siap bertugas"
                    loading="lazy"
                    className="w-full h-[380px] sm:h-[460px] object-cover"
                  />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, duration: 0.7 }}
                  whileHover={{ y: -4 }}
                  className="absolute -bottom-5 -left-4 sm:left-6 bg-white rounded-2xl px-5 py-4 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.35)]"
                >
                  <p className="font-body text-xs uppercase tracking-wider text-[#5165AF]">
                    Rata-rata bayaran
                  </p>
                  <p className="font-display font-bold text-xl text-[#0C4FAB] tabular-nums">
                    Rp180.000 – Rp650.000
                  </p>
                  <p className="font-body text-[11px] text-[#5165AF]">per pekerjaan</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
