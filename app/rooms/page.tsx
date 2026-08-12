import type { Metadata } from "next";
import RoomCard from "@/components/RoomCard";
import { rooms, hotel } from "@/lib/data";

export const metadata: Metadata = { title: "Rooms — The Moon Kampot Boutique" };

export default function RoomsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-3">
        {hotel.roomCount} rooms · $27–$60
      </p>
      <h1 className="font-display text-4xl text-sand md:text-5xl max-w-xl mb-4">
        Bungalow, stilt house, or riverside room
      </h1>
      <p className="text-sand-dim max-w-lg mb-14 leading-relaxed">
        Every room looks out on either the Kampot River or Bokor Mountain.
        Check-in from {hotel.checkIn}, check-out by {hotel.checkOut}.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {rooms.map((room, i) => (
          <RoomCard key={room.slug} room={room} index={i} />
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-gold/30 bg-river/20 p-8 text-center">
        <p className="font-display text-xl text-sand mb-2">
          Ready to book your stay?
        </p>
        <p className="text-sand-dim text-sm mb-6">
          Call, email, or message us on Telegram — we'll confirm availability directly.
        </p>
        <a
          href={`tel:${hotel.phone1.replace(/\s/g, "")}`}
          className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-ink"
        >
          Call {hotel.phone1}
        </a>
      </div>
    </div>
  );
}
