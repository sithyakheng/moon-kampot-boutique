import type { Metadata } from "next";
import MoonRipple from "@/components/MoonRipple";
import { hotel } from "@/lib/data";

export const metadata: Metadata = { title: "About — The Moon Kampot Boutique" };

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      <MoonRipple className="pointer-events-none absolute -left-24 top-10 h-96 w-96 opacity-20" />
      <div className="relative mx-auto max-w-3xl px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-3">
          About
        </p>
        <h1 className="font-display text-4xl text-sand md:text-5xl mb-8">
          Downtown Kampot, across from the river
        </h1>

        <div className="space-y-6 text-sand-dim leading-relaxed">
          <p>
            The Moon Kampot Boutique sits on the main riverside street in the
            heart of Kampot, where the town meets the river and, further off,
            the silhouette of Bokor Mountain. It's the kind of location that
            does the decorating for you — every room is placed to catch
            either a sunrise over the water or a sunset behind the hills.
          </p>
          <p>
            Twenty rooms make up the property: a handful of khmer wooden
            bungalows set low in the garden, a traditional Khmer house raised
            on stilts in the old riverside style, and fourteen rooms in the
            main boutique building overlooking the pool. None of them try to
            be identical — the idea was always variety within one calm,
            riverside mood.
          </p>
          <p>
            Guests are a short stroll from Kampot's riverside promenade, the
            Kampong Bay Fountain, and the Kampot Provincial Museum. In the
            evenings, the lounge bar and two in-house restaurants keep things
            easy — you don't have to leave the property to eat well.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-river-light/30 pt-10 sm:grid-cols-4">
          {[
            { value: hotel.roomCount, label: "Rooms" },
            { value: hotel.rating, label: "Google rating" },
            { value: hotel.stars, label: "Star hotel" },
            { value: "2", label: "Restaurants" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl text-gold-soft">{s.value}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-sand-dim mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
