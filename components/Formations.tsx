import Image from "next/image";

type Course = {
  title: string;
  badge?: string;
  duration: string;
  price: string;
  features: string[];
  cta: string;
  primary?: boolean;
  image: string;
};

const courses: Course[] = [
  {
    title: "Prothésiste Ongulaire",
    badge: "BEST-SELLER",
    duration: "2 JOURS INTENSIFS",
    price: "300€",
    features: [
      "Pose gel + chablon",
      "Babyboomer",
      "French parfaite",
      "Finitions professionnelles",
    ],
    cta: "Réserver ma place",
    primary: true,
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80",
  },
  {
    title: "Cils : Pose Cil à Cil",
    duration: "FORMATION DÉBUTANTE",
    price: "350€",
    features: [
      "Maîtrise de la pose cil à cil",
      "Isolation parfaite",
      "Effet naturel",
      "Kit inclus",
    ],
    cta: "Réserver ma place",
    image:
      "https://images.unsplash.com/photo-1583241475880-083f84372725?w=400&q=80",
  },
  {
    title: "Cils : Volume Russe",
    duration: "FORMATION AVANCÉE",
    price: "450€",
    features: [
      "Technique volume russe",
      "Éventails faits main",
      "Mapping",
      "Kit inclus",
    ],
    cta: "Réserver ma place",
    image:
      "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400&q=80",
  },
  {
    title: "Nail Art & Décorations",
    duration: "1 JOUR",
    price: "250€",
    features: [
      "Nail art tendance",
      "Effets spéciaux",
      "Strass, chrome, babyboomer",
      "Atelier pratique",
    ],
    cta: "Réserver ma place",
    image:
      "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=400&q=80",
  },
  {
    title: "Business & Branding",
    duration: "100% EN LIGNE",
    price: "200€",
    features: [
      "Créer son activité",
      "Stratégie Instagram",
      "Tarification & clients",
      "Personal branding",
    ],
    cta: "En savoir plus",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
];

const trustItems = [
  {
    label: "Paiement en 3x sans frais",
    icon: (
      <svg
        className="w-4 h-4 text-rose-500"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18" />
      </svg>
    ),
  },
  {
    label: "Kit de démarrage inclus",
    icon: (
      <svg
        className="w-4 h-4 text-rose-500"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
  },
  {
    label: "Support après formation",
    icon: (
      <svg
        className="w-4 h-4 text-rose-500"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
      </svg>
    ),
  },
  {
    label: "Groupe privé d'entraide",
    icon: (
      <svg
        className="w-4 h-4 text-rose-500"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: "Accès à vie aux supports",
    icon: (
      <svg
        className="w-4 h-4 text-rose-500"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
  },
];

export default function Formations() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] tracking-[0.22em] text-muted font-semibold mb-3">
              NOS FORMATIONS PHARES
            </div>
            <h2 className="text-[40px] font-bold leading-tight tracking-tight">
              Des formations concrètes pour un métier{" "}
              <span className="font-italic-serif text-rose-500 font-medium">
                rentable
              </span>
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-ink/15 rounded-full px-5 py-3 text-[14px] font-medium hover:bg-black/5"
          >
            Voir toutes les formations
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        {/* Course cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {courses.map((c) => (
            <div key={c.title} className="flex flex-col">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4">
                <Image
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                  src={c.image}
                  alt={c.title}
                />
                {c.badge && (
                  <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full">
                    {c.badge}
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-[15px] mb-1">{c.title}</h3>
              <div className="text-[10px] tracking-[0.15em] text-muted font-semibold mb-2">
                {c.duration}
              </div>
              <div className="text-[22px] font-bold mb-3">{c.price}</div>
              <ul className="space-y-1 text-[12px] text-muted mb-4">
                {c.features.map((f) => (
                  <li key={f} className="flex gap-1.5">
                    <span className="text-rose-500">•</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-auto inline-flex items-center justify-center gap-1 text-[12px] font-semibold rounded-full py-2.5 ${
                  c.primary
                    ? "bg-rose-500 text-white hover:bg-rose-600"
                    : "border border-ink/15 text-ink hover:bg-black/5"
                }`}
              >
                {c.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-4 border-t border-ink/10 pt-6">
          {trustItems.map((t) => (
            <div
              key={t.label}
              className="flex items-center gap-2 text-[12px] text-muted"
            >
              {t.icon}
              {t.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
