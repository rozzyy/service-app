import { Link } from "react-router-dom";
import { Wind, Droplets, Zap, Sparkles, Tv, Hammer, ArrowUpRight } from "lucide-react";

const SERVICES = [
  { slug: "servis-ac", Icon: Wind, title: "Servis AC", desc: "Cuci, isi freon, dan perbaikan — dingin lagi tanpa drama." },
  { slug: "ledeng", Icon: Droplets, title: "Ledeng & Sanitasi", desc: "Pipa bocor, saluran mampet, dan pompa air ditangani cepat." },
  { slug: "listrik", Icon: Zap, title: "Listrik", desc: "Instalasi, korsleting, pemasangan lampu, aman dan rapi." },
  { slug: "kebersihan", Icon: Sparkles, title: "Kebersihan", desc: "Bersih menyeluruh untuk rumah, kantor, dan sofa Anda." },
  { slug: "elektronik", Icon: Tv, title: "Elektronik", desc: "Servis kulkas, mesin cuci, dan TV oleh teknisi berpengalaman." },
  { slug: "perbaikan-rumah", Icon: Hammer, title: "Perbaikan Rumah", desc: "Atap, pengecatan, kunci pintu, sampai tukang harian." },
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

        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SERVICES.map((svc, i) => (
            <Link
              key={svc.slug}
              to={`/ajukan?kategori=${svc.slug}`}
              data-testid={`service-card-${svc.slug}`}
              className="jg-fade group relative overflow-hidden bg-white border border-[#DCE6F4] hover:border-[#648ADA] rounded-3xl p-7 md:p-8 shadow-[0_4px_20px_-10px_rgba(12,79,171,0.08)] hover:shadow-[0_24px_44px_-20px_rgba(12,79,171,0.28)] hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#648ADA]/0 group-hover:bg-[#648ADA]/12 transition-all duration-500 blur-2xl"
              />
              <div className="flex items-start justify-between">
                <span className="w-14 h-14 rounded-2xl bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB] group-hover:bg-[#0C4FAB] group-hover:text-white group-hover:border-[#0C4FAB] transition-all duration-300">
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
