import type { Metadata } from "next";
import { Phone, Mail, Send, Share2, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { hotel } from "@/lib/data";

export const metadata: Metadata = { title: "Contact — The Moon Kampot Boutique" };

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    hotel.mapsEmbedQuery
  )}&output=embed`;

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-3">
        Contact
      </p>
      <h1 className="font-display text-4xl text-sand md:text-5xl max-w-xl mb-14">
        Get in touch
      </h1>

      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-8">
          <ul className="space-y-5">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-sand text-sm">{hotel.address}</p>
                <a
                  href={hotel.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-gold hover:text-gold-soft"
                >
                  Open in Google Maps
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-gold shrink-0" />
              <a href={`tel:${hotel.phone1.replace(/\s/g, "")}`} className="text-sand text-sm hover:text-gold">
                {hotel.phone1}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-gold shrink-0" />
              <a href={`tel:${hotel.phone2.replace(/\s/g, "")}`} className="text-sand text-sm hover:text-gold">
                {hotel.phone2}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-gold shrink-0" />
              <a href={`mailto:${hotel.email}`} className="text-sand text-sm hover:text-gold">
                {hotel.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Send className="h-5 w-5 text-gold shrink-0" />
              <a href={hotel.telegram} target="_blank" rel="noopener noreferrer" className="text-sand text-sm hover:text-gold">
                Message on Telegram
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Share2 className="h-5 w-5 text-gold shrink-0" />
              <a href={hotel.facebook} target="_blank" rel="noopener noreferrer" className="text-sand text-sm hover:text-gold">
                Facebook page
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-gold shrink-0" />
              <p className="text-sand text-sm">
                Check-in {hotel.checkIn} · Check-out {hotel.checkOut}
              </p>
            </li>
          </ul>

          <div className="overflow-hidden rounded-2xl border border-river-light/40 h-64">
            <iframe
              src={mapSrc}
              title="The Moon Kampot Boutique location"
              className="h-full w-full grayscale-[30%] contrast-[1.1]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
