const columns = [
  {
    title: "FORMATIONS",
    links: [
      "Prothésiste Ongulaire",
      "Cil à Cil",
      "Volume Russe",
      "Nail Art",
      "Toutes les formations",
    ],
  },
  {
    title: "INFORMATIONS",
    links: [
      "À propos",
      "Financement",
      "Conditions générales",
      "FAQ",
      "Contact",
    ],
  },
  {
    title: "BOUTIQUE",
    links: ["Kits Ongles", "Kits Cils", "Matériel", "Soins & Accessoires"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-[1400px] mx-auto px-6 py-14 grid md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="font-serif text-2xl font-semibold">K</span>
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold tracking-[0.2em]">
                BEAUTY
              </span>
              <span className="block text-[11px] tracking-[0.32em] text-white/60">
                ACADEMY
              </span>
            </span>
          </div>
          <p className="text-[12px] text-white/60 leading-relaxed max-w-[240px]">
            La référence des formations beauté : ongles, cils &amp; business.
          </p>
          <div className="mt-5 flex gap-2">
            {["instagram", "twitter", "tiktok"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <span className="w-3 h-3 rounded-sm bg-white/80" />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {columns.map((c) => (
          <div key={c.title}>
            <div className="text-[12px] font-semibold tracking-[0.18em] text-white/70 mb-4">
              {c.title}
            </div>
            <ul className="space-y-2 text-[13px] text-white/70">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Newsletter */}
        <div>
          <div className="text-[12px] font-semibold tracking-[0.18em] text-white/70 mb-4">
            REJOINS NOTRE COMMUNAUTÉ
          </div>
          <form className="flex bg-white/10 rounded-full p-1">
            <input
              type="email"
              placeholder="Contact, nouveautés, offres exclusives..."
              className="flex-1 bg-transparent text-[12px] text-white px-3 py-2 outline-none placeholder:text-white/40"
            />
            <button
              type="submit"
              className="bg-rose-500 hover:bg-rose-600 text-white text-[12px] font-semibold rounded-full px-4 py-2"
            >
              Rejoindre
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/40">
          <div>© 2025 K Beauty Academy. Tous droits réservés.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">
              Mentions légales
            </a>
            <a href="#" className="hover:text-white">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-white">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
