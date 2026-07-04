import { motion } from "framer-motion";

const VALUES = [
  { title: "Kepercayaan", desc: "Kami memilih hanya yang layak dipercaya masuk rumah Anda." },
  { title: "Kejelasan", desc: "Satu harga, satu janji, satu hasil — dijelaskan sejak awal." },
  { title: "Ketuntasan", desc: "Pekerjaan tidak selesai di kata, tapi di hasil di depan mata." },
  { title: "Kepedulian", desc: "Kami mendengarkan sebelum menawarkan, dan menemani sampai lega." },
  { title: "Keamanan", desc: "Dana Anda, rumah Anda, dan waktu Anda kami jaga dengan sama serius." },
];

export default function NilaiKami() {
  return (
    <section
      id="nilai"
      data-testid="section-nilai"
      className="relative py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 jg-fade">
          <div className="max-w-2xl">
            <p className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] font-semibold">
              Nilai kami
            </p>
            <h2 className="mt-3 font-display font-bold text-[#19507E] text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
              Lima kata yang kami pegang, setiap kali pintu diketuk.
            </h2>
          </div>
        </div>

        <motion.div
          className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.09 } },
          }}
        >
          {VALUES.map((v, i) => (
            <motion.article
              key={v.title}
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
              data-testid={`value-${v.title.toLowerCase()}`}
              className="group relative bg-white border border-[#DCE6F4] rounded-3xl p-6 hover:border-[#648ADA] hover:shadow-[0_20px_40px_-20px_rgba(12,79,171,0.25)] transition-all duration-300"
            >
              <span className="font-display font-bold text-4xl text-[#648ADA]/40 tabular-nums leading-none">
                0{i + 1}
              </span>
              <h3 className="mt-6 font-display font-bold text-xl text-[#19507E]">
                {v.title}
              </h3>
              <p className="mt-2 font-body text-[14px] text-[#5165AF] leading-relaxed">
                {v.desc}
              </p>
              <span className="mt-6 block w-8 h-[3px] bg-[#3686E1] rounded-full transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
