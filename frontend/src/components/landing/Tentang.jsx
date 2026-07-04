import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { Check, ShieldCheck, BadgeCheck } from "lucide-react";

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
          {/* Editorial "Piagam Kepercayaan" composition */}
          <motion.div
            className="lg:col-span-5 order-2 lg:order-1"
            style={{ y: yImage }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1 }}
          >
            <div className="relative">
              {/* Backdrop layer with soft blob */}
              <div className="absolute -inset-6 md:-inset-8 rounded-[40px] bg-gradient-to-br from-[#3686E1]/12 via-[#648ADA]/8 to-transparent -z-0" />
              <div
                aria-hidden
                className="absolute -top-8 -left-8 w-40 h-40 rounded-full bg-[#3686E1]/15 blur-3xl jg-blob-slow"
              />
              <div
                aria-hidden
                className="absolute -bottom-10 -right-8 w-52 h-52 rounded-full bg-[#0C4FAB]/12 blur-3xl jg-blob"
              />

              {/* Certificate card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="relative bg-white rounded-[28px] border border-[#DCE6F4] shadow-[0_30px_70px_-30px_rgba(12,79,171,0.35)] overflow-hidden"
              >
                {/* Deco top strip */}
                <div className="h-1.5 bg-gradient-to-r from-[#3686E1] via-[#0C4FAB] to-[#19507E]" />

                {/* Guilloché-style concentric decoration (very subtle) */}
                <svg
                  aria-hidden
                  className="absolute -right-16 -top-10 w-56 h-56 opacity-[0.06]"
                  viewBox="0 0 200 200"
                >
                  {[20, 40, 60, 80, 100].map((r) => (
                    <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#0C4FAB" strokeWidth="1" />
                  ))}
                </svg>

                <div className="p-7 sm:p-9">
                  {/* Header row */}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-body text-[10.5px] uppercase tracking-[0.28em] text-[#3686E1] font-bold">
                        Piagam kepercayaan
                      </p>
                      <p className="mt-2 font-display font-bold text-[#19507E] text-[22px] leading-tight tracking-tight">
                        Janji JasaGo
                        <br />
                        untuk rumah Anda.
                      </p>
                    </div>
                    {/* Seal */}
                    <div className="relative shrink-0">
                      <div className="absolute inset-0 rounded-full bg-[#3686E1]/10 blur-xl" />
                      <div className="relative w-16 h-16 rounded-full border-2 border-dashed border-[#0C4FAB]/40 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] flex items-center justify-center text-white shadow-[0_10px_20px_-8px_rgba(12,79,171,0.5)]">
                          <ShieldCheck size={20} strokeWidth={2.4} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Checklist commitments */}
                  <ul className="mt-7 space-y-3.5">
                    {[
                      { title: "Verifikasi identitas", desc: "KTP & alamat setiap teknisi tercatat." },
                      { title: "Verifikasi keahlian", desc: "Portofolio & pengalaman diperiksa manual." },
                      { title: "Escrow pembayaran", desc: "Dana ditahan sampai pekerjaan tuntas." },
                      { title: "Garansi tuntas", desc: "Pengganti atau pengembalian dana penuh." },
                    ].map((it, i) => (
                      <motion.li
                        key={it.title}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.09, duration: 0.6 }}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-0.5 w-6 h-6 rounded-full bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB] shrink-0">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display font-semibold text-[14.5px] text-[#19507E] leading-tight">
                            {it.title}
                          </p>
                          <p className="font-body text-[12.5px] text-[#5165AF] leading-relaxed mt-0.5">
                            {it.desc}
                          </p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Stats row */}
                  <div className="mt-8 pt-6 border-t border-[#DCE6F4] grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-display font-bold text-[#0C4FAB] text-2xl tabular-nums leading-none">
                        247
                      </p>
                      <p className="mt-1.5 font-body text-[11px] text-[#5165AF] uppercase tracking-widest">
                        Teknisi terverifikasi
                      </p>
                    </div>
                    <div>
                      <p className="font-display font-bold text-[#0C4FAB] text-2xl tabular-nums leading-none">
                        100%
                      </p>
                      <p className="mt-1.5 font-body text-[11px] text-[#5165AF] uppercase tracking-widest">
                        Dana dilindungi
                      </p>
                    </div>
                  </div>

                  {/* Signature area */}
                  <div className="mt-6 flex items-end justify-between">
                    <div>
                      <p className="font-body text-[10px] uppercase tracking-widest text-[#5165AF] font-semibold">
                        Ditandatangani
                      </p>
                      <p
                        className="font-display italic text-[#0C4FAB] text-xl mt-1"
                        style={{ fontFamily: "'Plus Jakarta Sans', cursive" }}
                      >
                        JasaGo Team
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-body text-[10px] uppercase tracking-widest text-[#5165AF] font-semibold">
                        Sejak
                      </p>
                      <p className="font-display font-bold text-[#19507E] text-lg tabular-nums mt-1">
                        Medan · 2025
                      </p>
                    </div>
                  </div>
                </div>

                {/* Deco bottom perforation */}
                <div
                  aria-hidden
                  className="h-4 bg-[repeating-linear-gradient(90deg,#F6F8FC_0,#F6F8FC_6px,transparent_6px,transparent_14px)] border-t border-[#DCE6F4]"
                />
              </motion.div>

              {/* Small floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -top-4 -left-3 sm:-left-6 bg-white border border-[#DCE6F4] rounded-2xl pl-2.5 pr-4 py-2 shadow-[0_16px_32px_-14px_rgba(12,79,171,0.35)] flex items-center gap-2.5"
              >
                <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] flex items-center justify-center text-white">
                  <BadgeCheck size={13} strokeWidth={2.5} />
                </span>
                <div>
                  <p className="font-display font-bold text-[11px] text-[#19507E] leading-none">
                    Diverifikasi
                  </p>
                  <p className="font-body text-[9.5px] text-[#5165AF] mt-0.5">
                    Sistem escrow aktif
                  </p>
                </div>
              </motion.div>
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
