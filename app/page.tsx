"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Star, ArrowRight, MapPin } from "lucide-react";
import MoonRipple from "@/components/MoonRipple";
import AmenityGrid from "@/components/AmenityGrid";
import RoomCard from "@/components/RoomCard";
import { hotel, rooms } from "@/lib/data";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, var(--color-river-light) 0%, var(--color-night) 55%), linear-gradient(180deg, var(--color-night) 0%, var(--color-night-deep) 100%)",
          }}
        />
        <MoonRipple className="pointer-events-none absolute -right-16 -top-10 h-[420px] w-[420px] opacity-70 md:h-[520px] md:w-[520px]" />

        <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-32 md:pt-32 md:pb-40">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-6">
              Krong Kampot, Cambodia
            </p>
            <h1 className="font-display text-5xl leading-[1.05] text-sand md:text-7xl">
              Riverside rooms
              <br />
              under a <span className="italic text-gold-soft">Kampot moon</span>
            </h1>
            <p className="mt-6 max-w-lg text-sand-dim leading-relaxed">
              Twenty rooms along the Kampot River — wooden bungalows, a
              traditional Khmer stilt house, and boutique hotel rooms — all
              facing the water by day and Bokor Mountain by dusk.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${hotel.phone1.replace(/\s/g, "")}`}
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-transform hover:-translate-y-0.5"
              >
                Check availability
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 rounded-full border border-sand-dim/30 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-sand transition-colors hover:border-gold hover:text-gold"
              >
                View rooms
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-river-light/40 pt-8">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-gold text-gold" />
                <span className="font-mono text-sm text-sand">{hotel.rating}</span>
                <span className="font-mono text-xs text-sand-dim">
                  ({hotel.reviewCount} reviews)
                </span>
              </div>
              <div className="flex items-center gap-2 text-sand-dim">
                <MapPin className="h-4 w-4 text-gold" />
                <span className="font-mono text-xs">{hotel.stars}-star boutique · {hotel.roomCount} rooms</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-3">
            What's included
          </p>
          <h2 className="font-display text-3xl text-sand md:text-4xl mb-10 max-w-md">
            Everything you need, nothing you don't
          </h2>
          <AmenityGrid />
        </motion.div>
      </section>

      {/* ROOMS PREVIEW */}
      <section className="mx-auto max-w-6xl px-6 py-24 border-t border-river-light/30">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="flex flex-wrap items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-3">
              Stay
            </p>
            <h2 className="font-display text-3xl text-sand md:text-4xl">
              Three ways to sleep by the river
            </h2>
          </div>
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-gold hover:text-gold-soft transition-colors"
          >
            All rooms <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {rooms.map((room, i) => (
            <motion.div
              key={room.slug}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
            >
              <RoomCard room={room} index={i} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="border-t border-river-light/30 bg-night-deep">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <p className="font-display italic text-2xl text-gold-soft md:text-3xl">
            "Sunrise over the river, sunset behind the mountain."
          </p>
          <a
            href={`tel:${hotel.phone1.replace(/\s/g, "")}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-ink transition-transform hover:-translate-y-0.5"
          >
            Call {hotel.phone1}
          </a>
        </div>
      </section>
    </>
  );
}
