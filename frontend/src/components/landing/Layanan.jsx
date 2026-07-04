import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Wind, Droplets, Zap, Sparkles, Tv, Hammer, ArrowUpRight } from "lucide-react";

const SERVICES = [
  { slug: "servis-ac", Icon: Wind, title: "Servis AC", desc: "Cuci, isi freon, dan perbaikan — dingin lagi tanpa drama.", price: "Rp95.000" },
  { slug: "ledeng", Icon: Droplets, title: "Ledeng & Sanitasi", desc: "Pipa bocor, saluran mampet, dan pompa air ditangani cepat.", price: "Rp120.000" },
  { slug: "listrik", Icon: Zap, title: "Listrik", desc: "Instalasi, korsleting, pemasangan lampu, aman dan rapi.", price: "Rp110.000" },
  { slug: "kebersihan", Icon: Sparkles, title: "Kebersihan", desc: "Bersih menyeluruh untuk rumah, kantor, dan sofa Anda.", price: "Rp150.000" },
  { slug: "elektronik", Icon: Tv, title: "Elektronik", desc: "Servis kulkas, mesin cuci, dan TV oleh teknisi berpengalaman.", price: "Rp135.000" },
  { slug: "perbaikan-rumah", Icon: Hammer, title: "Perbaikan Rumah", desc: "Atap, pengecatan, kunci pintu, sampai tukang harian.", price: "Rp180.000" },
];

export default function Layanan() {
  return (
    <section
      id="layanan"
      data-testid="section-layanan"
      className="relative py-20 md:py-32 bg-white border-y border-[#DCE6F4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 jg-fade">
          <div className="max-w-2xl">
            <p className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] font-semibold">
              Layanan
            </p>
            <h2 className="mt-3 font-display font-bold text-[#19507E] text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
              Kategori yang paling sering diminta di rumah Anda.
            </h2>
          </div>
          <p className="font-body text-[15px] text-[#5165AF] md:max-w-xs">
            Pilih kategori, lalu ceritakan kebutuhannya. Kami tetapkan satu
            harga all-in setelahnya.
          </p>
        </div>

        <motion.div
          className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {SERVICES.map((svc) => (
            <motion.div
              key={svc.slug}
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
            >
              <Link
                to={`/ajukan?kategori=${svc.slug}`}
                data-testid={`service-card-${svc.slug}`}
                className="group relative block overflow-hidden bg-white border border-[#DCE6F4] hover:border-[#648ADA] rounded-3xl p-7 md:p-8 shadow-[0_4px_20px_-10px_rgba(12,79,171,0.08)] hover:shadow-[0_24px_44px_-20px_rgba(12,79,171,0.28)] transition-all duration-300"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#648ADA]/0 group-hover:bg-[#648ADA]/12 transition-all duration-500 blur-2xl"
                />
                <div className="flex items-start justify-between">
                  <span className="w-14 h-14 rounded-2xl bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB] group-hover:bg-[#0C4FAB] group-hover:text-white group-hover:border-[#0C4FAB] transition-all duration-300 group-hover:rotate-[-6deg]">
                    <svc.Icon size={26} strokeWidth={2} />
                  </span>
                  <span className="w-10 h-10 rounded-full border border-[#DCE6F4] flex items-center justify-center text-[#5165AF] group-hover:text-[#0C4FAB] group-hover:border-[#648ADA] transition-all duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <h3 className="mt-6 font-display font-bold text-2xl text-[#19507E]">
                  {svc.title}
                </h3>
                <p className="mt-2 font-body text-[15px] text-[#5165AF] leading-relaxed">
                  {svc.desc}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-body text-xs text-[#5165AF] uppercase tracking-widest">
                    Mulai dari
                  </span>
                  <span className="font-display font-bold text-[#0C4FAB] tabular-nums text-lg transition-transform duration-300 group-hover:scale-105">
                    {svc.price}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
