const reviews = [
  {
    text: "Gece 2'de aradım, 20 dakika içinde geldiler. Aracımı güvenle servise bıraktılar. Çok profesyonel ve ilgili bir ekip, kesinlikle tavsiye ederim.",
    name: "Mehmet Yılmaz",
    label: "Google Yorumu",
  },
  {
    text: "Ankara'da birçok çekici firmayı denedim ama bu kadar hızlı ve güvenilir hizmet veren başka bulamadım. Fiyatları da gayet makul. Teşekkürler!",
    name: "Ayşe Kara",
    label: "Google Yorumu",
  },
  {
    text: "Kaza sonrası çok zor bir anımda yardımıma koştular. Hem aracımı hem de beni sakinleştirdiler. Gerçekten işini seven bir ekip, ellerine sağlık.",
    name: "Burak Demir",
    label: "Google Yorumu",
  },
];

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className || "w-4 h-4 text-accent"} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-28 lg:py-36 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Rating header */}
        <div className="text-center mb-20 reveal">
          <span className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-semibold">
            Yorumlar
          </span>
          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="font-[family-name:var(--font-playfair)] text-[6rem] font-bold text-primary leading-none">
              4
            </span>
            <div className="text-left">
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} className="w-6 h-6 text-accent" />
                ))}
                <StarIcon className="w-6 h-6 text-neutral-300" />
              </div>
              <p className="text-text-muted text-sm">Google üzerinden</p>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl shadow-sm p-8 relative`}
            >
              {/* Quote mark */}
              <svg
                className="absolute top-6 right-6 w-10 h-10 text-accent opacity-20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>
              <p className="text-text italic leading-relaxed mb-6 pr-8">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-text text-sm">
                    {review.name}
                  </p>
                  <p className="text-text-muted text-xs">{review.label}</p>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <StarIcon key={s} className="w-3.5 h-3.5 text-accent" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
