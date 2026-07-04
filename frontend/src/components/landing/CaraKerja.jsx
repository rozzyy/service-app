import { motion } from "framer-motion";
import { ClipboardList, Tag, ShieldCheck, Wrench } from "lucide-react";

const STEPS = [
  {
    Icon: ClipboardList,
    title: "Ajukan kebutuhan",
    desc: "Ceritakan jasa yang Anda perlukan, dalam hitungan menit.",
  },
  {
    Icon: Tag,
    title: "Terima harga jelas",
    desc: "Kami tetapkan satu harga all-in. Tanpa biaya kejutan.",
  },
  {
    Icon: ShieldCheck,
    title: "Bayar dengan aman",
    desc: "Transfer atau QRIS; dana kami jaga sampai pekerjaan selesai.",
  },
  {
    Icon: Wrench,
    title: "Teknisi datang & beres",
    desc: "Mitra terverifikasi mengerjakan sampai tuntas.",
  },
];

export default function CaraKerja() {
  return (
    <section
      id="cara-kerja"
      data-testid="section-cara-kerja"
      className="relative py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl jg-fade">
          <p className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] font-semibold">
            Cara kerja
          </p>
          <h2 className="mt-3 font-display font-bold text-[#19507E] text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
            Empat langkah tenang, dari pengajuan sampai selesai.
          </h2>
          <p className="mt-4 font-body text-base sm:text-lg text-[#5165AF] leading-relaxed">
            Kami mengurus bagian yang bikin repot — pilih teknisi, jaga
            pembayaran, dan pastikan pekerjaan tuntas — supaya Anda cukup
            menunggu di rumah.
          </p>
        </div>

        <motion.ol
          className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {/* Dotted connector line */}
          <span
            aria-hidden
            className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-[repeating-linear-gradient(to_right,#DCE6F4_0,#DCE6F4_6px,transparent_6px,transparent_12px)]"
          />

          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              data-testid={`step-card-${i + 1}`}
              className="group relative bg-white border border-[#DCE6F4] rounded-3xl p-6 md:p-7 shadow-[0_4px_24px_-12px_rgba(12,79,171,0.12)] hover:shadow-[0_20px_40px_-18px_rgba(12,79,171,0.25)] hover:border-[#648ADA] transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <motion.span
                  whileHover={{ rotate: -8, scale: 1.06 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="w-12 h-12 rounded-2xl bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB] group-hover:bg-[#0C4FAB] group-hover:text-white group-hover:border-[#0C4FAB] transition-colors duration-300"
                >
                  <s.Icon size={22} strokeWidth={2} />
                </motion.span>
                <span className="font-display font-bold text-4xl text-[#648ADA]/50 tabular-nums leading-none">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display font-bold text-xl text-[#19507E]">
                {s.title}
              </h3>
              <p className="mt-2 font-body text-[15px] text-[#5165AF] leading-relaxed">
                {s.desc}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
