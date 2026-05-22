import Image from "next/image";

const products = [
  {
    title: "Kit Prothésiste",
    subtitle: "Complet",
    price: "89,90€",
    img: "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=300&q=80",
  },
  {
    title: "Kit Cil à Cil",
    subtitle: "Complet",
    price: "69,90€",
    img: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=300&q=80",
  },
  {
    title: "Lampe UV/LED",
    subtitle: "Professionnelle",
    price: "49,90€",
    img: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=300&q=80",
  },
];

const benefits = [
  "Formations 100% pratiques",
  "Format intensif & efficace",
  "Petits groupes",
  "Formateurs expérimentés",
  "Certification incluse",
  "Suivi personnalisé",
  "Financement en plusieurs fois",
];

const avatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=80",
];

const CheckIcon = () => (
  <svg
    className="w-4 h-4 text-rose-500 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export default function ThreeColumns() {
  return (
    <section className="bg-white pb-20">
      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-3 gap-6">
        {/* Results */}
        <div>
          <div className="text-[11px] tracking-[0.22em] text-muted font-semibold mb-3">
            RÉSULTATS RÉELS
          </div>
          <h3 className="text-[22px] font-bold leading-tight mb-5">
            Elles ont changé de vie grâce à nos formations
          </h3>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] mb-4">
            <div className="absolute inset-0 grid grid-cols-2">
              <div className="relative">
                <Image
                  fill
                  sizes="200px"
                  className="object-cover"
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&q=80"
                  alt="Avant"
                />
              </div>
              <div className="relative">
                <Image
                  fill
                  sizes="200px"
                  className="object-cover"
                  src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&q=80"
                  alt="Après"
                />
              </div>
            </div>
            <div className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded-full text-[10px] font-semibold">
              AVANT
            </div>
            <div className="absolute top-3 right-3 bg-rose-500 text-white px-2 py-1 rounded-full text-[10px] font-semibold">
              APRÈS
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
              </svg>
            </div>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[12px] font-medium border border-ink/15 rounded-full px-3 py-2 mr-3"
          >
            Voir tous les témoignages
          </a>
          <span className="inline-flex items-center gap-2 text-[12px] text-muted">
            <div className="flex -space-x-1.5">
              {avatars.map((src, i) => (
                <div
                  key={i}
                  className="w-5 h-5 rounded-full ring-2 ring-white bg-cover bg-center"
                  style={{ backgroundImage: `url('${src}')` }}
                />
              ))}
            </div>
            +2500 élèves satisfaites
          </span>
        </div>

        {/* Boutique */}
        <div>
          <div className="text-[11px] tracking-[0.22em] text-muted font-semibold mb-3">
            BOUTIQUE PROFESSIONNELLE
          </div>
          <h3 className="text-[22px] font-bold leading-tight mb-5">
            Tout le matériel pour réussir
          </h3>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {products.map((p) => (
              <div key={p.title}>
                <div className="relative aspect-square rounded-2xl bg-rose-50 overflow-hidden mb-2">
                  <Image
                    fill
                    sizes="120px"
                    className="object-cover"
                    src={p.img}
                    alt={p.title}
                  />
                </div>
                <div className="text-[11px] font-semibold leading-tight">
                  {p.title}
                </div>
                <div className="text-[10px] text-muted">{p.subtitle}</div>
                <div className="flex items-center justify-between mt-1">
                  <div className="text-[13px] font-bold">{p.price}</div>
                  <button
                    aria-label="Ajouter au panier"
                    className="w-6 h-6 rounded-full bg-ink text-white flex items-center justify-center"
                  >
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      viewBox="0 0 24 24"
                    >
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <a
            href="#"
            className="inline-flex items-center justify-center w-full gap-2 border border-ink/15 rounded-full py-3 text-[13px] font-semibold hover:bg-black/5"
          >
            Voir toute la boutique
          </a>
        </div>

        {/* Why us */}
        <div className="bg-rose-50/70 rounded-3xl p-6">
          <div className="text-[11px] tracking-[0.22em] text-muted font-semibold mb-3">
            POURQUOI NOUS CHOISIR ?
          </div>
          <ul className="space-y-3 mb-5">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-2 text-[13px]">
                <CheckIcon /> {b}
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="inline-flex items-center justify-center w-full gap-2 bg-rose-500 hover:bg-rose-600 text-white text-[13px] font-semibold rounded-full py-3"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M22 16.92V21a1 1 0 0 1-1.1 1A19 19 0 0 1 2 4.1 1 1 0 0 1 3 3h4a1 1 0 0 1 1 .75l1 3.5a1 1 0 0 1-.3 1L7 9.5a16 16 0 0 0 7.5 7.5l1.3-1.7a1 1 0 0 1 1-.3l3.5 1a1 1 0 0 1 .75 1z" />
            </svg>
            Réserver un appel
          </a>
        </div>
      </div>
    </section>
  );
}
