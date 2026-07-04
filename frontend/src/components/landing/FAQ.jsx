import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Bagaimana cara pembayarannya?",
    a: "Setelah menerima harga all-in, Anda melakukan pembayaran di muka melalui transfer bank atau QRIS ke rekening platform JasaGo. Dana tersebut kami jaga (escrow) sampai pekerjaan dinyatakan selesai — baru kemudian kami teruskan ke teknisi.",
  },
  {
    q: "Apakah dana saya aman?",
    a: "Ya. Dana Anda tidak langsung diterima teknisi. Platform menahan pembayaran hingga Anda mengonfirmasi pekerjaan tuntas. Jika ada masalah, dana masih berada di sisi kami sehingga bisa kami tangani.",
  },
  {
    q: "Bagaimana jika teknisi tidak datang?",
    a: "Kami segera carikan teknisi pengganti pada hari yang sama atau hari terdekat. Jika Anda memilih tidak melanjutkan, seluruh dana yang Anda bayarkan akan dikembalikan penuh.",
  },
  {
    q: "Di mana area layanannya?",
    a: "Saat ini JasaGo melayani kota Medan dan sekitarnya (Deli Serdang, Binjai). Cakupan area akan terus kami perluas seiring bertambahnya mitra teknisi terverifikasi.",
  },
  {
    q: "Bagaimana cara jadi mitra teknisi?",
    a: "Daftar melalui tombol \u2018Daftar jadi mitra teknisi\u2019. Anda mengisi data diri dan keahlian, lalu tim kami akan memverifikasi identitas dan portofolio sebelum mengaktifkan akun mitra Anda.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      data-testid="section-faq"
      className="relative py-20 md:py-32"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mx-auto text-center jg-fade">
          <p className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] font-semibold">
            Pertanyaan
          </p>
          <h2 className="mt-3 font-display font-bold text-[#19507E] text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight">
            Yang biasa ditanyakan sebelum memesan.
          </h2>
          <p className="mt-4 font-body text-base text-[#5165AF] leading-relaxed">
            Kalau ada yang belum terjawab di sini, tim kami siap membantu langsung.
          </p>
        </div>

        <div className="mt-12 md:mt-16 jg-fade">
          <Accordion
            type="single"
            collapsible
            className="bg-white border border-[#DCE6F4] rounded-3xl divide-y divide-[#DCE6F4] overflow-hidden"
            data-testid="faq-accordion"
          >
            {FAQS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                data-testid={`faq-item-${i + 1}`}
                className="border-b-0 px-6 md:px-8"
              >
                <AccordionTrigger className="font-display font-semibold text-[#19507E] text-lg md:text-xl py-6 hover:no-underline text-left [&[data-state=open]>svg]:text-[#0C4FAB]">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="font-body text-[15.5px] text-[#5165AF] leading-[1.75] pb-6 pr-2">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
