import Image from "next/image";

const features = [
  {
    title: "Formations intensives",
    desc: "Apprenez vite, maîtrisez l'essentiel.",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M12 2L4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
      </svg>
    ),
  },
  {
    title: "Certification reconnue",
    desc: "Attestations à la fin de la formation.",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M12 15l-2 5 2-1 2 1-2-5z" />
        <circle cx="12" cy="9" r="6" />
      </svg>
    ),
  },
  {
    title: "Accompagnement",
    desc: "Suivi, conseils et communauté privée.",
    icon: (
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M21 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M17 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const stats = [
  { value: "+2500", label: "Élèves formées" },
  { value: "98%", label: "Taux de satisfaction" },
  { value: "100%", label: "De réussite" },
];

const avatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=80",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&q=80",
];

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-cream via-rose-50/50 to-white">
      <div className="max-w-[1400px] mx-auto px-6 pt-12 pb-20 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
        {/* Left content */}
        <div>
          <span className="inline-flex items-center gap-2 bg-white border border-rose-200 text-rose-700 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em]">
            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
            DEVENEZ EXPERTE
          </span>

          <h1 className="mt-6 text-[64px] leading-[1.05] font-bold tracking-[-0.02em]">
            Prothésiste
            <br />
            <span className="font-italic-serif text-rose-500 font-medium">
              Ongulaire
            </span>{" "}
            <span className="font-bold">&amp; Experte</span>
            <br />
            <span className="font-bold">Cils</span>
          </h1>

          <p className="mt-6 text-muted text-[16px] leading-relaxed max-w-xl">
            Formations professionnelles 100% pratiques, accessibles et
            rentables.
          </p>

          {/* Features */}
          <div className="mt-8 flex flex-wrap gap-6">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-3 max-w-[210px]">
                <div className="shrink-0 w-9 h-9 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
                  {f.icon}
                </div>
                <div>
                  <div className="text-[13px] font-semibold">{f.title}</div>
                  <div className="text-[11px] text-muted leading-snug">
                    {f.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-[15px] font-semibold rounded-full px-6 py-3.5 shadow-lg shadow-rose-500/25 transition-colors"
            >
              Voir nos formations
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white border border-ink/10 hover:border-ink/30 text-ink text-[15px] font-semibold rounded-full px-6 py-3.5 transition-colors"
            >
              Réserver un appel
            </a>
          </div>

          {/* Reviews */}
          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-2">
              {avatars.map((src, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full ring-2 ring-white bg-cover bg-center"
                  style={{ backgroundImage: `url('${src}')` }}
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-[13px]">
                <div className="flex text-rose-500">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-3.5 h-3.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 1l2.6 6 6.4.5-4.9 4.2 1.5 6.3L10 14.8 4.4 18l1.5-6.3L1 7.5 7.4 7z" />
                    </svg>
                  ))}
                </div>
                <span className="font-semibold ml-1">4,9/5</span>
              </div>
              <div className="text-[12px] text-muted">
                +2500 élèves déjà formées avec succès
              </div>
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative">
          <div className="relative aspect-[4/5] w-full rounded-[28px] overflow-hidden bg-rose-100">
            <Image
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=80"
              alt="Modèle"
            />
          </div>

          {/* Stat cards */}
          <div className="hidden md:flex absolute -right-3 top-6 flex-col gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white/95 backdrop-blur rounded-2xl px-4 py-3 shadow-soft min-w-[140px]"
              >
                <div className="text-[20px] font-bold text-rose-500">
                  {s.value}
                </div>
                <div className="text-[10px] text-muted leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Featured course card */}
          <div className="absolute -bottom-6 -left-4 md:left-auto md:-right-6 md:bottom-8 bg-white rounded-2xl p-3 shadow-soft border border-black/5 flex items-center gap-3 max-w-[300px]">
            <div
              className="w-16 h-16 rounded-xl bg-rose-100 bg-cover bg-center shrink-0"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1604654894611-6973b376cbde?w=200&q=80')",
              }}
            />
            <div className="flex-1">
              <div className="text-[9px] tracking-[0.18em] text-muted font-semibold">
                FORMATION PROTHÉSISTE ONGULAIRE
              </div>
              <div className="text-[10px] text-muted mb-1">2 jours intensifs</div>
              <div className="flex items-center justify-between">
                <div className="text-[22px] font-bold">300€</div>
                <button
                  aria-label="Voir"
                  className="w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
