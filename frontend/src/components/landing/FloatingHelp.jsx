import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Phone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function FloatingHelp() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1400);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div
      data-testid="floating-help"
      className="fixed bottom-6 left-6 z-40 max-w-[calc(100vw-3rem)]"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[300px] bg-white rounded-3xl border border-[#DCE6F4] shadow-[0_30px_60px_-20px_rgba(12,79,171,0.35)] overflow-hidden"
          >
            <div className="bg-gradient-to-br from-[#3686E1] to-[#0C4FAB] p-5 text-white relative">
              <button
                onClick={() => setOpen(false)}
                aria-label="Tutup"
                data-testid="floating-help-close"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
              >
                <X size={14} />
              </button>
              <div className="flex items-center gap-2 text-xs text-white/85 font-body">
                <span className="jg-pulse-dot" />
                Kami online sekarang
              </div>
              <p className="mt-3 font-display font-bold text-lg leading-snug">
                Ada yang bisa kami bantu?
              </p>
              <p className="mt-1 font-body text-[13px] text-white/85">
                Rata-rata dijawab dalam 2 menit.
              </p>
            </div>
            <div className="p-4 space-y-2 bg-white">
              <a
                href="https://wa.me/6281200000000"
                target="_blank"
                rel="noreferrer"
                data-testid="floating-help-wa"
                className="group flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-[#DCE6F4] hover:border-[#648ADA] hover:bg-[#F6F8FC] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB]">
                    <MessageCircle size={18} />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-sm text-[#19507E]">
                      Chat WhatsApp
                    </p>
                    <p className="font-body text-[12px] text-[#5165AF]">
                      Balasan tercepat
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={14}
                  className="text-[#5165AF] group-hover:text-[#0C4FAB] group-hover:translate-x-0.5 transition-all"
                />
              </a>
              <a
                href="tel:+6281200000000"
                data-testid="floating-help-call"
                className="group flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-[#DCE6F4] hover:border-[#648ADA] hover:bg-[#F6F8FC] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center text-[#0C4FAB]">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="font-display font-semibold text-sm text-[#19507E]">
                      Telepon langsung
                    </p>
                    <p className="font-body text-[12px] text-[#5165AF] tabular-nums">
                      +62 812 0000 0000
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={14}
                  className="text-[#5165AF] group-hover:text-[#0C4FAB] group-hover:translate-x-0.5 transition-all"
                />
              </a>
              <Link
                to="/ajukan"
                onClick={() => setOpen(false)}
                data-testid="floating-help-ajukan"
                className="mt-1 flex items-center justify-center gap-2 w-full bg-[#0C4FAB] hover:bg-[#19507E] text-white font-body font-semibold text-sm px-4 py-3 rounded-full transition"
              >
                Ajukan jasa sekarang
                <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        data-testid="floating-help-toggle"
        aria-label={open ? "Tutup bantuan" : "Buka bantuan"}
        aria-expanded={open}
        initial={{ opacity: 0, y: 40, scale: 0.7 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative inline-flex items-center gap-3 bg-[#0C4FAB] hover:bg-[#19507E] text-white pl-4 pr-5 py-3.5 rounded-full shadow-[0_20px_40px_-12px_rgba(12,79,171,0.55)] transition-colors"
      >
        <span className="relative w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
          {open ? <X size={16} /> : <MessageCircle size={16} />}
          {!open && (
            <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#22c55e] ring-2 ring-[#0C4FAB]" />
            </span>
          )}
        </span>
        <span className="font-body font-semibold text-sm hidden sm:inline">
          {open ? "Tutup" : "Butuh bantuan?"}
        </span>
      </motion.button>
    </div>
  );
}
