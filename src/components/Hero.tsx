import { useState } from 'react';
import { ArrowDown, Calendar, Sparkles } from 'lucide-react';
import { PROPERTY } from '../config/property';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-gradient-to-br from-[#2B2520] via-[#4A3B30] to-[#1F2421]"
    >
      {/* Background image with graceful fallback */}
      {!imageError && (
        <img
          src={PROPERTY.heroImage}
          alt={PROPERTY.heroImageAlt}
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
        />
      )}

      {/* Fallback architectural texture if image is missing */}
      {imageError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(176,137,104,0.35),transparent_55%),linear-gradient(160deg,#2C2620_0%,#1F2421_100%)]"
        >
          <span className="font-display text-6xl tracking-widest text-[#FAF8F5]/10 sm:text-8xl">
            MdL
          </span>
        </div>
      )}

      {/* Warm boutique gradient overlay for crisp legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1A1E1B]/88 via-[#1F2421]/38 to-[#1F2421]/32"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1A1E1B]/65 via-transparent to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-32 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E7DBCF]/40 bg-[#1F2421]/45 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2E6D8] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#D8B998]" />
            <span>{PROPERTY.heroEyebrow}</span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF8F5] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Golden hours by the pool, gathered in quiet comfort.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F2EDE5]/92 sm:text-lg">
            {PROPERTY.shortTagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#book"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#9C6644] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FAF8F5] shadow-lg shadow-[#1F2421]/30 transition-all duration-200 hover:bg-[#B08968] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7DBCF]"
            >
              <Calendar className="h-4 w-4" />
              <span>Check Dates &amp; Rates</span>
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF8F5]/45 bg-[#FAF8F5]/10 px-6 py-3.5 text-sm font-medium text-[#FAF8F5] backdrop-blur-sm transition-all duration-200 hover:bg-[#FAF8F5]/20"
            >
              <span>Explore the Villa</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Subtle grounded summary bar */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#FAF8F5]/20 pt-6 sm:mt-14 sm:grid-cols-4 sm:gap-6">
          {PROPERTY.aboutHighlights.map((item) => (
            <div key={item.label}>
              <p className="font-display text-lg font-medium text-[#FAF8F5] sm:text-xl">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs tracking-wide text-[#E7DBCF]/85">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
