export default function PromoBar() {
  return (
    <div className="bg-ink text-white text-[12px] tracking-wide">
      <div className="max-w-[1400px] mx-auto px-6 py-2.5 flex items-center justify-center gap-3">
        <span className="inline-flex items-center gap-2 bg-rose-500 text-white px-2.5 py-1 rounded-full text-[11px] font-semibold">
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
          OFFRE DE LANCEMENT
        </span>
        <span className="opacity-90">
          -10% sur toutes nos formations jusqu&apos;au 31 Mai !
        </span>
        <a
          href="#"
          className="underline underline-offset-2 opacity-90 hover:opacity-100"
        >
          Découvrir l&apos;offre
        </a>
      </div>
    </div>
  );
}
