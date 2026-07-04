import { Star, Quote } from "lucide-react";

const METRICS = [
  { value: "1.200+", label: "Pekerjaan selesai" },
  { value: "4.9/5", label: "Rating pelanggan" },
  { value: "Medan", label: "& sekitarnya" },
];

const TESTIMONIALS = [
  {
    name: "Ibu Sari",
    where: "Medan Baru",
    text: "AC di rumah rusak Jumat malam, Sabtu pagi teknisinya sudah datang. Harga sesuai yang diberitahu di awal, tidak ada tambahan. Lega sekali.",
    service: "Servis AC",
  },
  {
    name: "Pak Ridho",
    where: "Medan Sunggal",
    text: "Yang paling saya suka: bayarnya ke platform dulu, jadi tidak canggung. Setelah selesai baru dana dilepas. Terasa lebih aman untuk kami di rumah.",
    service: "Ledeng & Sanitasi",
  },
  {
    name: "Kak Andini",
    where: "Medan Tuntungan",
    text: "Biasanya saya takut panggil tukang sendirian. Lewat JasaGo lebih tenang karena teknisinya identitasnya jelas dan ramah. Kerjanya juga rapi.",
    service: "Kebersihan Rumah",
  },
];

export default function SocialProof() {
  return (
    <section
      id="cerita"
      data-testid="section-social-proof"
      className="relative py-20 md:py-32 bg-white border-y border-[#DCE6F4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Metrics strip */}
        <div className="jg-fade grid grid-cols-3 gap-4 sm:gap-6 mb-14 md:mb-20">
          {METRICS.map((m) => (
            <div
              key={m.label}
              data-testid={`metric-${m.label.replace(/\s+/g, "-").toLowerCase()}`}
              className="text-left sm:text-center"
            >
              <p className="font-display font-bold text-[#0C4FAB] text-3xl sm:text-5xl lg:text-6xl tabular-nums leading-none tracking-tight">
                {m.value}
              </p>
              <p className="mt-2 font-body text-xs sm:text-sm text-[#5165AF] uppercase tracking-widest">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl jg-fade">
          <p className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] font-semibold">
            Cerita pengguna
          </p>
          <h2 className="mt-3 font-display font-bold text-[#19507E] text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
            Rumah yang lebih tenang, satu ketukan pada satu waktu.
          </h2>
        </div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              data-testid={`testimonial-${i + 1}`}
              className="jg-fade relative bg-[#F6F8FC] border border-[#DCE6F4] rounded-3xl p-7 md:p-8 hover:border-[#648ADA] hover:-translate-y-1 transition-all duration-300"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <Quote
                size={28}
                className="text-[#648ADA]"
                strokeWidth={2}
              />
              <blockquote className="mt-4 font-body text-[15.5px] text-[#19507E] leading-[1.7]">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <div className="mt-6 pt-5 border-t border-[#DCE6F4] flex items-center justify-between">
                <figcaption>
                  <p className="font-display font-bold text-[#19507E] text-base">
                    {t.name}
                  </p>
                  <p className="font-body text-[13px] text-[#5165AF]">
                    {t.where} · {t.service}
                  </p>
                </figcaption>
                <div className="flex items-center gap-0.5" aria-label="Rating 5 dari 5">
                  {[...Array(5)].map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      className="fill-[#0C4FAB] text-[#0C4FAB]"
                    />
                  ))}
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
