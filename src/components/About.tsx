export default function About() {
  return (
    <section id="about" className="py-28 lg:py-36 bg-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text column (60%) */}
          <div className="lg:col-span-3 reveal">
            <span className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-semibold">
              Hakkımızda
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-text mt-4 mb-8">
              Ankara&apos;nın Güvenilir
              <br />
              Oto Kurtarma Ekibi
            </h2>
            <div className="space-y-6 text-[1.125rem] leading-[1.8] text-text-muted">
              <p>
                Yılların verdiği tecrübe ve profesyonellikle, Ankara&apos;nın dört bir
                yanında araç sahiplerine en hızlı şekilde ulaşıyoruz. Yolda
                kaldığınızda, aracınız arızalandığında ya da kaza sonrası yardıma
                ihtiyaç duyduğunuzda tek bir telefon yeter.
              </p>
              <p>
                Ekibimiz her biri alanında uzman, deneyimli sürücülerden oluşur.
                Modern çekici filomuz sayesinde binek araçlardan ağır vasıtalara
                kadar her türlü aracı güvenle taşıyoruz. Amacımız sizin
                huzurunuz — çünkü yolda kalmak zaten yeterince stresli.
              </p>
              <p>
                Ankara genelinde 7 gün 24 saat hizmetinizdeyiz. Gece gündüz fark
                etmez, biz her zaman bir telefon kadar yakınız.
              </p>
            </div>
          </div>

          {/* Decorative column (40%) */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="relative">
              {/* Abstract composition */}
              <div className="relative w-full aspect-square max-w-sm mx-auto">
                {/* Background shape */}
                <div className="absolute inset-4 rounded-3xl bg-surface" />
                {/* Accent circle */}
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-accent/15" />
                {/* Rating display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <span className="font-[family-name:var(--font-playfair)] text-[6rem] font-bold text-primary leading-none">
                    4
                  </span>
                  <div className="flex gap-1 mt-3 mb-2">
                    {[1, 2, 3, 4].map((i) => (
                      <svg key={i} className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <svg className="w-6 h-6 text-text-muted/30" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <span className="text-text-muted text-sm tracking-wider uppercase">
                    Google Puanı
                  </span>
                </div>
                {/* Bottom accent line */}
                <div className="absolute bottom-8 left-12 right-12 h-px bg-accent/30" />
                {/* Small decorative square */}
                <div className="absolute bottom-0 left-0 w-16 h-16 border border-accent/20 rotate-12" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
