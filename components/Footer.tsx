import Link from "next/link";
import { Phone, Mail, Send, Share2, MapPin } from "lucide-react";
import { hotel, nav } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-river-light/40 bg-night-deep">
      <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl text-sand">
            The Moon <span className="italic text-gold-soft">Kampot Boutique</span>
          </p>
          <p className="mt-3 text-sm text-sand-dim leading-relaxed max-w-xs">
            Riverside rooms facing Bokor Mountain, in the heart of Kampot.
          </p>
          <div className="mt-4 flex items-center gap-2 font-mono text-xs text-gold">
            <span>★ {hotel.rating}</span>
            <span className="text-sand-dim">· {hotel.reviewCount} reviews · {hotel.stars}-star</span>
          </div>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-sage mb-4">
            Explore
          </p>
          <ul className="space-y-2 text-sm text-sand-dim">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-sage mb-4">
            Reach us
          </p>
          <ul className="space-y-3 text-sm text-sand-dim">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" />
              <a href={hotel.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                {hotel.address}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold shrink-0" />
              <a href={`tel:${hotel.phone1.replace(/\s/g, "")}`} className="hover:text-gold transition-colors">
                {hotel.phone1}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold shrink-0" />
              <a href={`mailto:${hotel.email}`} className="hover:text-gold transition-colors">
                {hotel.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Send className="h-4 w-4 text-gold shrink-0" />
              <a href={hotel.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                Telegram
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Share2 className="h-4 w-4 text-gold shrink-0" />
              <a href={hotel.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-river-light/30 py-5 text-center font-mono text-[11px] uppercase tracking-[0.15em] text-sand-dim/60">
        © {new Date().getFullYear()} The Moon Kampot Boutique
      </div>
    </footer>
  );
}
