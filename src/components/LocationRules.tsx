import { Clock, ExternalLink, MapPin, ShieldCheck } from 'lucide-react';
import { HOUSE_RULES, LOCATION, SCHEDULE } from '../config/property';

export function LocationRules() {
  return (
    <section
      id="location"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Location / Map Column */}
        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9C6644]">
            Location
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#1F2421] sm:text-4xl">
            {LOCATION.heading}
          </h2>
          <p className="mt-3 flex items-start gap-2 text-sm text-[#4A504B] sm:text-base">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#9C6644]" />
            <span>{LOCATION.addressSummary}</span>
          </p>

          <div className="mt-6 overflow-hidden rounded-3xl border border-[#E7DBCF] bg-[#EAE2D7] shadow-sm">
            <iframe
              title="Maison de Lovelace Map Location"
              src={LOCATION.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[16/10] w-full border-0"
              allowFullScreen
            />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[#6A6F6B] sm:max-w-md">
              {LOCATION.directionsNote}
            </p>
            <a
              href={LOCATION.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#B08968] bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-[#9C6644] transition hover:bg-[#9C6644] hover:text-[#FAF8F5] sm:text-sm"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* House Rules & Check-in / Check-out Column */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9C6644]">
            Good to Know
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#1F2421] sm:text-4xl">
            House Rules
          </h2>

          {/* Check-in / Check-out Cards */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#E7DBCF] bg-white p-4">
              <div className="flex items-center gap-2 text-[#9C6644]">
                <Clock className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Check-in
                </span>
              </div>
              <p className="mt-2 font-display text-2xl font-semibold text-[#1F2421]">
                {SCHEDULE.checkInTime}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E7DBCF] bg-white p-4">
              <div className="flex items-center gap-2 text-[#9C6644]">
                <Clock className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Check-out
                </span>
              </div>
              <p className="mt-2 font-display text-2xl font-semibold text-[#1F2421]">
                {SCHEDULE.checkOutTime}
              </p>
            </div>
          </div>

          {/* Rules List */}
          <div className="mt-5 rounded-3xl border border-[#E7DBCF] bg-white p-5 sm:p-6">
            <ul className="space-y-4">
              {HOUSE_RULES.map((rule) => (
                <li key={rule.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F2EDE5] text-[#9C6644]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1F2421]">
                      {rule.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#5C5852] sm:text-[0.82rem]">
                      {rule.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
