"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-28 lg:py-36 bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left column — Contact info + form */}
          <div className="reveal">
            <span className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-semibold">
              İletişim
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-text mt-4 mb-8">
              Bize Ulaşın
            </h2>

            {/* Contact details */}
            <div className="space-y-5 mb-12">
              {/* Phone */}
              <a
                href="tel:+905304354834"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Telefon</p>
                  <p className="font-semibold text-text group-hover:text-accent transition-colors">
                    0530 435 48 34
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Hizmet Bölgesi</p>
                  <p className="font-semibold text-text">Ankara Geneli</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Çalışma Saatleri</p>
                  <p className="font-semibold text-text">7/24 Hizmet</p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Adınız Soyadınız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-text placeholder:text-text-muted/60 transition-all duration-200"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Telefon Numaranız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-text placeholder:text-text-muted/60 transition-all duration-200"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Mesajınız..."
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-text placeholder:text-text-muted/60 transition-all duration-200 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.02] hover:shadow-xl hover:brightness-110 transition-all duration-300"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* Right column — Google Maps embed */}
          <div className="reveal reveal-delay-1">
            <div className="relative w-full h-full min-h-[400px] lg:min-h-0 rounded-2xl overflow-hidden border border-neutral-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d195884.26820645498!2d32.62170365!3d39.9035557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34f190a9cea8f%3A0xd3862ea8248d08a0!2sAnkara%2C%20T%C3%BCrkiye!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ankara Oto Kurtarma Konum"
              />
              {/* Accent border top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-accent z-10" />
              {/* Bottom overlay with business info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 z-10">
                <p className="font-[family-name:var(--font-playfair)] text-white font-semibold text-lg">
                  Ankara Oto Kurtarma
                </p>
                <p className="text-white/70 text-sm mt-1">
                  Ankara Geneli &middot; 7/24 Hizmet
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
