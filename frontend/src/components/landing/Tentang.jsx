export default function Tentang() {
  return (
    <section
      id="tentang"
      data-testid="section-tentang"
      className="relative py-20 md:py-32 bg-white border-y border-[#DCE6F4] overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 right-[-160px] w-[420px] h-[420px] rounded-full bg-[#648ADA]/12 blur-3xl"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial image */}
          <div className="lg:col-span-5 jg-fade order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 md:-inset-6 rounded-[36px] bg-[#DCE6F4] -z-0" />
              <div className="relative rounded-[32px] overflow-hidden border border-[#DCE6F4]">
                <img
                  src="https://images.unsplash.com/photo-1649083048770-82e8ffd80431?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80"
                  alt="Rumah yang nyaman dan terurus"
                  loading="lazy"
                  className="w-full h-[420px] sm:h-[520px] object-cover"
                />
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
          </div>

          {/* Editorial copy */}
          <div className="lg:col-span-7 jg-fade order-1 lg:order-2">
            <p className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] font-semibold">
              Tentang
            </p>
            <h2 className="mt-3 font-display font-bold text-[#19507E] text-3xl sm:text-4xl lg:text-[56px] leading-[1.05] tracking-tight">
              Kenapa JasaGo ada.
            </h2>

            <div className="mt-8 space-y-5 max-w-2xl">
              <p className="font-body text-lg text-[#19507E] leading-[1.7]">
                JasaGo lahir dari satu masalah yang kita semua kenal: sulitnya
                menemukan tukang yang bisa dipercaya. Harga yang tak jelas,
                janji yang tak ditepati, dan rasa was-was membiarkan orang
                asing masuk ke rumah.
              </p>
              <p className="font-body text-lg text-[#5165AF] leading-[1.7]">
                Kami membangun JasaGo untuk menghapus keraguan itu — memilih
                dan memverifikasi setiap teknisi, menjaga pembayaran Anda
                dengan aman hingga pekerjaan tuntas, dan memberi satu harga
                yang jelas sejak awal.
              </p>
              <p className="font-body text-lg text-[#5165AF] leading-[1.7] italic">
                Karena memanggil jasa seharusnya menenangkan, bukan membuat
                cemas.
              </p>
            </div>

            {/* Closing tagline */}
            <div className="mt-12 pt-10 border-t border-[#DCE6F4]">
              <p className="font-display font-bold text-[#0C4FAB] text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
                &ldquo;Terpercaya sejak ketukan pertama.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
