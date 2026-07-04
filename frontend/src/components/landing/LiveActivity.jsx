import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const EVENTS = [
  "Sari di Medan Baru baru saja memesan Servis AC",
  "Ridho memberi rating 5★ untuk teknisi ledeng",
  "Andini di Padang Bulan mengajukan Kebersihan Rumah",
  "Teknisi Budi menyelesaikan perbaikan listrik",
  "Nia mengajukan servis mesin cuci di Sunggal",
];

export default function LiveActivity() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % EVENTS.length), 3800);
    return () => clearInterval(t);
  }, []);

  return (
    <motion.div
      data-testid="live-activity"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mt-6 inline-flex items-center gap-3 bg-white border border-[#DCE6F4] rounded-full pl-2 pr-5 py-1.5 shadow-[0_10px_30px_-14px_rgba(12,79,171,0.25)] max-w-full w-full sm:w-[420px]"
    >
      <span className="w-7 h-7 rounded-full bg-[#F6F8FC] border border-[#DCE6F4] flex items-center justify-center shrink-0">
        <span className="jg-pulse-dot" />
      </span>
      <div className="relative h-5 overflow-hidden flex-1 min-w-0">
        <AnimatePresence mode="wait">
          <motion.span
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 font-body text-[13px] text-[#19507E] whitespace-nowrap overflow-hidden text-ellipsis"
          >
            {EVENTS[i]}
          </motion.span>
        </AnimatePresence>
      </div>
      <Sparkles size={14} className="text-[#3686E1] shrink-0" />
    </motion.div>
  );
}
