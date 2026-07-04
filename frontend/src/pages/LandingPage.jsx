import { useEffect } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import CaraKerja from "@/components/landing/CaraKerja";
import Layanan from "@/components/landing/Layanan";
import KenapaJasaGo from "@/components/landing/KenapaJasaGo";
import Tentang from "@/components/landing/Tentang";
import NilaiKami from "@/components/landing/NilaiKami";
import JadiMitra from "@/components/landing/JadiMitra";
import SocialProof from "@/components/landing/SocialProof";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";
import ScrollProgress from "@/components/landing/ScrollProgress";
import FloatingHelp from "@/components/landing/FloatingHelp";

export default function LandingPage() {
  useEffect(() => {
    const els = document.querySelectorAll(".jg-fade");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      data-testid="landing-page"
      className="min-h-screen bg-[#F6F8FC] text-[#19507E] antialiased"
    >
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <CaraKerja />
        <Layanan />
        <KenapaJasaGo />
        <Tentang />
        <NilaiKami />
        <JadiMitra />
        <SocialProof />
        <FAQ />
      </main>
      <Footer />
      <FloatingHelp />
    </div>
  );
}
