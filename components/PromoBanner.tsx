import Image from "next/image";

const images = [
  {
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=300&q=80",
    offset: "",
  },
  {
    src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&q=80",
    offset: "mt-6",
  },
  {
    src: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=300&q=80",
    offset: "",
  },
  {
    src: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=300&q=80",
    offset: "mt-6",
  },
];

const CheckIcon = () => (
  <svg
    className="w-3 h-3 text-rose-500"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    viewBox="0 0 24 24"
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export default function PromoBanner() {
  return (
    <section className="bg-rose-100/60">
      <div className="max-w-[1400px] mx-auto px-6 py-14 grid lg:grid-cols-[1.1fr_1.4fr_0.5fr] gap-8 items-center">
        {/* Left content */}
        <div>
          <div className="text-[10px] tracking-[0.22em] text-muted font-semibold mb-3">
            3 JOURS POUR CHANGER TON AVENIR
          </div>
          <h3 className="text-[34px] font-bold leading-tight mb-3">
            Formation{" "}
            <span className="font-italic-serif font-medium text-rose-600">
              Prothésiste Ongulaire
            </span>
          </h3>
          <div className="mb-5">
            <span className="text-[36px] font-bold">300€</span>
            <span className="text-[14px] text-muted ml-2">
              au lieu de <span className="line-through">350€</span>
            </span>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-[14px] font-semibold rounded-full px-6 py-3 shadow-lg shadow-rose-500/30"
          >
            Réserver maintenant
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
          <div className="mt-4 flex items-center gap-4 text-[11px] text-muted">
            <span className="flex items-center gap-1">
              <CheckIcon /> Support inclus
            </span>
            <span className="flex items-center gap-1">
              <CheckIcon /> Certification
            </span>
          </div>
          <div className="mt-2 text-[10px] text-muted">
            Places limitées par session (5 personnes max).
          </div>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden aspect-[3/4] ${img.offset}`}
            >
              <Image
                fill
                sizes="200px"
                className="object-cover"
                src={img.src}
                alt=""
              />
            </div>
          ))}
        </div>

        {/* Sticker */}
        <div className="flex justify-center">
          <div className="w-32 h-32 rounded-full bg-rose-200 text-rose-700 flex flex-col items-center justify-center text-center -rotate-[8deg] shadow-soft">
            <div className="text-[10px] font-semibold tracking-[0.15em]">
              OFFRE SPÉCIALE
            </div>
            <div className="text-[36px] font-bold leading-none my-1">-50€</div>
            <div className="text-[9px] tracking-wider">JUSQU&apos;AU 31 MAI</div>
          </div>
        </div>
      </div>
    </section>
  );
}
