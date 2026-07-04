import { motion } from "framer-motion";
import useCountUp from "@/hooks/useCountUp";
import { Star, Quote } from "lucide-react";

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
  {
    name: "Pak Iwan",
    where: "Deli Serdang",
    text: "Panggil listrik jam 10 malam karena korslet. Setengah jam teknisi datang. Rapi dan sopan. Anak-anak jadi tidur nyenyak.",
    service: "Listrik",
  },
  {
    name: "Bu Melly",
    where: "Binjai",
    text: "Kulkas saya usia 8 tahun, dikerjakan sampai dingin lagi. Yang keren, dijelaskan dulu apa yang rusak sebelum dikerjakan.",
    service: "Elektronik",
  },
];

function MetricCard({ end, decimals, suffix, prefix, label, testid }) {
  const [ref, value] = useCountUp(end, { duration: 1500, decimals });
  return (
    <div className="text-left sm:text-center" data-testid={testid}>
      <p
        ref={ref}
        className="font-display font-bold text-[#0C4FAB] text-3xl sm:text-5xl lg:text-6xl tabular-nums leading-none tracking-tight"
      >
        {prefix || ""}
        {value.toLocaleString("id-ID", {
          minimumFractionDigits: decimals || 0,
          maximumFractionDigits: decimals || 0,
        })}
        {suffix || ""}
      </p>
      <p className="mt-2 font-body text-xs sm:text-sm text-[#5165AF] uppercase tracking-widest">
        {label}
      </p>
    </div>
  );
}

function AreaMetric() {
  return (
    <div className="text-left sm:text-center" data-testid="metric-area">
      <p className="font-display font-bold text-[#0C4FAB] text-3xl sm:text-5xl lg:text-6xl leading-none tracking-tight">
        Medan
      </p>
      <p className="mt-2 font-body text-xs sm:text-sm text-[#5165AF] uppercase tracking-widest">
        &amp; sekitarnya
      </p>
    </div>
  );
}

export default function SocialProof() {
  // Double list for infinite marquee
  const track = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="cerita"
      data-testid="section-social-proof"
      className="relative py-20 md:py-32 bg-white border-y border-[#DCE6F4] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Metrics strip */}
        <div className="jg-fade grid grid-cols-3 gap-4 sm:gap-6 mb-14 md:mb-20">
          <MetricCard
            end={1200}
            suffix="+"
            label="Pekerjaan selesai"
            testid="metric-pekerjaan-selesai"
          />
          <MetricCard
            end={4.9}
            decimals={1}
            suffix="/5"
            label="Rating pelanggan"
            testid="metric-rating"
          />
          <AreaMetric />
        </div>

        <div className="max-w-2xl jg-fade">
          <p className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] font-semibold">
            Cerita pengguna
          </p>
          <h2 className="mt-3 font-display font-bold text-[#19507E] text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
            Rumah yang lebih tenang, satu ketukan pada satu waktu.
          </h2>
        </div>
      </div>

      {/* Auto-scroll marquee row */}
      <div
        className="mt-12 md:mt-16 relative"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
        }}
        data-testid="testimonial-marquee"
      >
        <div className="jg-marquee-track flex gap-5 md:gap-6 w-max">
          {track.map((t, i) => (
            <motion.figure
              key={i}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              data-testid={i < TESTIMONIALS.length ? `testimonial-${i + 1}` : undefined}
              className="w-[320px] sm:w-[380px] bg-[#F6F8FC] border border-[#DCE6F4] rounded-3xl p-7 md:p-8 shrink-0"
            >
              <Quote size={28} className="text-[#648ADA]" strokeWidth={2} />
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
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
