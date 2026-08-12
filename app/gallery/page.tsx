import type { Metadata } from "next";

export const metadata: Metadata = { title: "Gallery — The Moon Kampot Boutique" };

const categories = [
  { label: "Exterior", tone: "from-river-light to-night" },
  { label: "Rooms", tone: "from-gold-soft/30 to-river" },
  { label: "Pool", tone: "from-sage/40 to-night" },
  { label: "Riverside", tone: "from-river to-night-deep" },
  { label: "Food & drink", tone: "from-gold/30 to-river" },
  { label: "Sunset", tone: "from-gold-soft/40 to-river-light" },
  { label: "Garden", tone: "from-sage/30 to-night" },
  { label: "Balcony views", tone: "from-river-light to-river" },
  { label: "Lounge bar", tone: "from-night to-river" },
];

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-3">
        Gallery
      </p>
      <h1 className="font-display text-4xl text-sand md:text-5xl max-w-xl mb-4">
        A look around the property
      </h1>
      <p className="text-sand-dim max-w-lg mb-14 leading-relaxed">
        Photos coming soon — this gallery is ready for real property images
        once uploaded.
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {categories.map((c, i) => (
          <div
            key={c.label}
            className={`group relative aspect-square overflow-hidden rounded-xl border border-river-light/40 bg-gradient-to-br ${c.tone} ${
              i % 5 === 0 ? "col-span-2 row-span-2 aspect-auto" : ""
            }`}
          >
            <div className="absolute inset-0 flex items-end p-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-sand bg-night/50 backdrop-blur px-2.5 py-1 rounded-full">
                {c.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
