import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function PlaceholderPage({ title, subtitle, testId }) {
  return (
    <div
      data-testid={testId}
      className="min-h-screen flex items-center justify-center px-6 bg-[#F6F8FC]"
    >
      <div className="max-w-xl w-full text-center">
        <p className="font-body text-xs uppercase tracking-[0.24em] text-[#3686E1] mb-4">
          JasaGo
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#19507E] leading-tight">
          {title}
        </h1>
        <p className="mt-5 font-body text-base sm:text-lg text-[#5165AF] leading-relaxed">
          {subtitle}
        </p>
        <Link
          to="/"
          data-testid="placeholder-back-home"
          className="mt-10 inline-flex items-center gap-2 text-[#0C4FAB] hover:text-[#19507E] font-body font-semibold transition-colors"
        >
          <ArrowLeft size={18} />
          Kembali ke beranda
        </Link>
      </div>
    </div>
  );
}
