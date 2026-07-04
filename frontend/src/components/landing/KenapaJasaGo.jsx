import { ShieldCheck, Eye, Lock, CheckCircle2 } from "lucide-react";

const PILLARS = [
  {
    Icon: ShieldCheck,
    title: "Terpercaya",
    desc: "Setiap teknisi kami verifikasi (identitas & keahlian) sebelum bertugas.",
  },
  {
    Icon: Eye,
    title: "Transparan",
    desc: "Satu harga all-in sejak awal. Tidak ada tambahan di belakang.",
  },
  {
    Icon: Lock,
    title: "Aman",
    desc: "Pembayaran Anda kami jaga, dan baru diteruskan setelah pekerjaan selesai.",
  },
  {
    Icon: CheckCircle2,
    title: "Tuntas",
    desc: "Jika teknisi berhalangan, kami carikan pengganti atau kembalikan dana Anda.",
  },
];

export default function KenapaJasaGo() {
  return (
    <section
      id="kenapa"
      data-testid="section-kenapa"
      className="relative py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 jg-fade lg:sticky lg:top-28 h-fit">
            <p className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] font-semibold">
              Kenapa JasaGo
            </p>
            <h2 className="mt-3 font-display font-bold text-[#19507E] text-3xl sm:text-4xl lg:text-[52px] leading-[1.05] tracking-tight">
              Kami berdiri di sisi Anda,
              <span className="text-[#0C4FAB]"> sebelum, saat, dan sesudah </span>
              pekerjaan.
            </h2>
            <p className="mt-5 font-body text-lg text-[#5165AF] leading-relaxed">
              Karena Anda membayar di muka, kami merasa bertanggung jawab untuk
              menjaga setiap rupiah — dan setiap ketukan pintu.
            </p>
          </div>

          <ol className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            {PILLARS.map((p, i) => (
              <li
                key={p.title}
                data-testid={`pillar-${p.title.toLowerCase()}`}
                className="jg-fade group bg-white border border-[#DCE6F4] rounded-3xl p-7 md:p-8 hover:border-[#648ADA] hover:-translate-y-1 hover:shadow-[0_24px_44px_-20px_rgba(12,79,171,0.28)] transition-all duration-300"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <span className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] items-center justify-center text-white shadow-[0_10px_24px_-10px_rgba(12,79,171,0.6)]">
                  <p.Icon size={22} strokeWidth={2.2} />
                </span>
                <h3 className="mt-5 font-display font-bold text-2xl text-[#19507E]">
                  {p.title}
                </h3>
                <p className="mt-2 font-body text-[15px] text-[#5165AF] leading-relaxed">
                  {p.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
