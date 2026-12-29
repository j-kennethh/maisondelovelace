import type { ComponentType } from 'react';
import {
  Car,
  ShowerHead,
  Sofa,
  Sunrise,
  Trees,
  UtensilsCrossed,
  Waves,
  Wifi,
} from 'lucide-react';
import { AMENITIES, type AmenityItem } from '../config/property';

const ICON_MAP: Record<AmenityItem['icon'], ComponentType<{ className?: string }>> = {
  sofa: Sofa,
  wifi: Wifi,
  kitchen: UtensilsCrossed,
  parking: Car,
  balcony: Sunrise,
  lawn: Trees,
  shower: ShowerHead,
  pool: Waves,
};

export function Amenities() {
  return (
    <section
      id="amenities"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9C6644]">
          Comforts &amp; Spaces
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-[#1F2421] sm:text-4xl">
          Everything You Need to Unwind
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#4A504B] sm:text-base">
          Thoughtfully prepared spaces for slow mornings, shared family meals, and warm tropical evenings.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {AMENITIES.map((amenity) => {
          const Icon = ICON_MAP[amenity.icon];
          return (
            <div
              key={amenity.id}
              className="group rounded-2xl border border-[#E7DBCF] bg-white/80 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B08968]/70 hover:bg-white hover:shadow-[0_14px_30px_-20px_rgba(156,102,68,0.45)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2EDE5] text-[#9C6644] transition-colors duration-300 group-hover:bg-[#9C6644] group-hover:text-[#FAF8F5]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-[#1F2421]">
                {amenity.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A504B]">
                {amenity.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
