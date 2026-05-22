import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1604654894611-6973b376cbde?w=300&q=80",
  "https://images.unsplash.com/photo-1583241475880-083f84372725?w=300&q=80",
  "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=300&q=80",
  "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=300&q=80",
  "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=300&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80",
];

export default function Instagram() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-[11px] tracking-[0.22em] text-muted font-semibold mb-1">
              SUIVEZ-NOUS SUR INSTAGRAM
            </div>
            <div className="text-[20px] font-bold">@kbeauty.academy</div>
          </div>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {images.map((src, i) => (
            <div
              key={i}
              className="relative aspect-square rounded-2xl overflow-hidden"
            >
              <Image
                fill
                sizes="200px"
                className="object-cover"
                src={src}
                alt=""
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
