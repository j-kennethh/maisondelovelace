import { ExternalLink, MessageCircle } from 'lucide-react';
import { CONTACT, PROPERTY } from '../config/property';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1F2421] text-[#FAF8F5]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <img
                src={PROPERTY.logoImage}
                alt={`${PROPERTY.name} emblem`}
                className="h-12 w-12 rounded-full object-cover ring-1 ring-[#B08968]/60"
              />
              <div>
                <p className="font-display text-xl font-semibold tracking-tight text-[#FAF8F5]">
                  {PROPERTY.name}
                </p>
                <p className="text-xs text-[#D8B998]">{PROPERTY.locationLabel}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#D8D3CC]">
              {PROPERTY.shortTagline}
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-14">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B998]">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#D8D3CC]">
                <li>
                  <a href="#gallery" className="transition hover:text-white">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#amenities" className="transition hover:text-white">
                    Amenities
                  </a>
                </li>
                <li>
                  <a href="#location" className="transition hover:text-white">
                    Location &amp; Rules
                  </a>
                </li>
                <li>
                  <a href="#book" className="transition hover:text-white">
                    Dates &amp; Rates
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B998]">
                Connect
              </h3>
              <div className="mt-3 flex flex-col gap-2.5 text-sm">
                <a
                  href={CONTACT.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#D8D3CC] transition hover:text-white"
                >
                  <span>Facebook Page</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                </a>
                <a
                  href={`https://m.me/${CONTACT.messengerPageId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#D8D3CC] transition hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#D8B998]" />
                  <span>Message Host</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#FAF8F5]/12 pt-6 text-xs text-[#A8A39B] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {PROPERTY.name}. All rights reserved.
          </p>
          <p className="max-w-md sm:text-right">{CONTACT.bookingNote}</p>
        </div>
      </div>
    </footer>
  );
}
