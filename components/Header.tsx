const navItems = [
  { label: "Accueil", active: true },
  { label: "Formations", hasDropdown: true },
  { label: "Boutique" },
  { label: "À propos" },
  { label: "Avis élèves" },
  { label: "Blog" },
  { label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-[1400px] mx-auto px-6 h-[76px] flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className="font-serif text-2xl font-semibold tracking-wide">
            K
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold tracking-[0.2em]">
              BEAUTY
            </span>
            <span className="block text-[11px] tracking-[0.32em] text-muted">
              ACADEMY
            </span>
          </span>
        </a>

        {/* Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-[14px] font-medium">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-1 ${
                item.active ? "text-ink" : "text-ink/80 hover:text-ink"
              }`}
            >
              {item.active ? (
                <span className="border-b-2 border-ink pb-1">{item.label}</span>
              ) : (
                item.label
              )}
              {item.hasDropdown && (
                <svg
                  className="w-3 h-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              )}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <button
            aria-label="Recherche"
            className="w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center"
          >
            <svg
              className="w-[18px] h-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </button>
          <button
            aria-label="Panier"
            className="relative w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center"
          >
            <svg
              className="w-[18px] h-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              2
            </span>
          </button>
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-[14px] font-semibold rounded-full px-5 py-2.5 transition-colors"
          >
            Réserver un appel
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
      </div>
    </header>
  );
}
