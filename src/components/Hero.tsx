"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Parallax-like subtle movement on mouse
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      const shapes = heroRef.current.querySelectorAll(".parallax-shape");
      shapes.forEach((shape, i) => {
        const factor = (i + 1) * 0.3;
        (shape as HTMLElement).style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
    >
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#2D2D2D] to-[#3a3a3a]" />
      <div className="absolute inset-0 animate-gradient bg-gradient-to-tr from-accent/10 via-transparent to-accent/5" />

      {/* Geometric CSS art */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large circle */}
        <div
          className="parallax-shape absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full border border-white/5 animate-float-slow"
        />
        {/* Medium circle with accent */}
        <div
          className="parallax-shape absolute top-1/4 -left-20 w-[400px] h-[400px] rounded-full bg-accent/5 animate-float"
        />
        {/* Small accent circle */}
        <div
          className="parallax-shape absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-accent/10 blur-xl"
        />
        {/* Diagonal line */}
        <div
          className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent rotate-12"
        />
        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Accent square */}
        <div
          className="parallax-shape absolute bottom-32 left-1/4 w-24 h-24 border border-accent/20 rotate-45 animate-float-slow"
        />
        {/* Gradient orb */}
        <div
          className="parallax-shape absolute top-1/3 right-1/3 w-72 h-72 rounded-full bg-gradient-to-br from-accent/8 to-transparent blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="mb-6">
          <span className="inline-block text-accent text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-6 border border-accent/30 px-5 py-2 rounded-full">
            7/24 Çekici Hizmeti
          </span>
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-[2.75rem] md:text-[4rem] lg:text-[5rem] font-bold text-white leading-[1.05] tracking-[-0.03em] mb-8">
          Ankara Oto
          <br />
          <span className="text-accent">Kurtarma</span>
        </h1>
        <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto leading-relaxed font-[family-name:var(--font-inter)] font-normal mb-12">
          Ankara&apos;nın her noktasına hızlı ve güvenilir oto kurtarma hizmeti.
          Aracınız güvende, siz huzurda.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+905304354834"
            className="inline-flex items-center justify-center bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Hemen Ara
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center border border-white/20 text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-300"
          >
            Hizmetlerimiz
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/30 text-xs uppercase tracking-widest">Aşağı Kaydır</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </section>
  );
}
