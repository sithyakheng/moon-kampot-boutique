import {
  Wifi,
  Coffee,
  Car,
  Waves,
  Wind,
  Shirt,
  Martini,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { amenities } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  wifi: Wifi,
  coffee: Coffee,
  car: Car,
  waves: Waves,
  wind: Wind,
  shirt: Shirt,
  martini: Martini,
  utensils: Utensils,
};

export default function AmenityGrid() {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-river-light/40 bg-river-light/40 sm:grid-cols-4">
      {amenities.map((a) => {
        const Icon = iconMap[a.icon];
        return (
          <div
            key={a.label}
            className="flex flex-col items-center gap-3 bg-night px-4 py-8 text-center transition-colors hover:bg-river/40"
          >
            <Icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-sand-dim">
              {a.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
