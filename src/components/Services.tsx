const services = [
  {
    title: "Oto Çekici Hizmeti",
    description:
      "Aracınızı istediğiniz noktadan güvenle alıp, dilediğiniz adrese teslim ediyoruz. Binek, SUV ve hafif ticari araçlar için profesyonel çekici hizmeti sunuyoruz.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
  },
  {
    title: "Yol Yardımı",
    description:
      "Akü takviyesi, lastik değişimi, yakıt ikmali ve yerinde arıza müdahalesi. Yolda kaldığınız yere en hızlı şekilde ulaşıp sorununuzu çözüyoruz.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-3.04a1.125 1.125 0 010-1.94l5.1-3.04a1.125 1.125 0 011.16 0l5.1 3.04c.586.35.586 1.19 0 1.94l-5.1 3.04a1.125 1.125 0 01-1.16 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75c.621 0 1.125-.504 1.125-1.125V8.625M12 12.75c-.621 0-1.125-.504-1.125-1.125V8.625m2.25 4.125l5.1 3.04a1.125 1.125 0 010 1.94l-5.1 3.04a1.125 1.125 0 01-1.16 0l-5.1-3.04a1.125 1.125 0 010-1.94l5.1-3.04" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 12a9.75 9.75 0 11-19.5 0 9.75 9.75 0 0119.5 0z" />
      </svg>
    ),
  },
  {
    title: "Kaza Sonrası Kurtarma",
    description:
      "Kaza anında hızlı müdahale ve profesyonel kurtarma işlemi. Hasarlı aracınızı olay yerinden güvenle alarak servise veya istediğiniz lokasyona taşıyoruz.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 lg:py-36 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20 reveal">
          <span className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-semibold">
            Hizmetler
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-text mt-4">
            Neler Sunuyoruz?
          </h2>
          <p className="text-text-muted text-[1.125rem] mt-4 max-w-2xl mx-auto leading-relaxed">
            Ankara genelinde 7/24 profesyonel oto kurtarma ve yol yardımı
            hizmetleri sunuyoruz.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group relative bg-white border border-neutral-200 rounded-2xl p-8 lg:p-10 hover:-translate-y-1.5 hover:shadow-xl hover:border-accent/40 transition-all duration-300 cursor-default overflow-hidden`}
            >
              {/* Subtle background accent gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors duration-300" />
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white group-hover:scale-110 transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="font-semibold text-lg text-text mb-3">
                  {service.title}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 reveal">
          <p className="text-text-muted mb-6">
            Farklı bir hizmete mi ihtiyacınız var? Hemen bize ulaşın.
          </p>
          <a
            href="tel:+905304354834"
            className="inline-flex items-center justify-center bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Bizi Arayın
          </a>
        </div>
      </div>
    </section>
  );
}
