import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_IMAGES,
  PROPERTY,
  type GalleryCategory,
} from '../config/property';

export function AboutGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  // Keep lightbox navigation smooth & keyboard accessible
  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredImages.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredImages.length) % filteredImages.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredImages.length]);

  const activeImage =
    lightboxIndex !== null ? filteredImages[lightboxIndex] : null;

  return (
    <>
      {/* About Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9C6644]">
              About the Villa
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#1F2421] sm:text-4xl">
              {PROPERTY.aboutHeading}
            </h2>
            <div className="mt-5 h-0.5 w-14 bg-[#B08968]" />
            <div className="mt-6 space-y-4 text-[0.975rem] leading-relaxed text-[#4A504B]">
              {PROPERTY.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2.5 text-xs font-medium text-[#5A4B3E]">
              {[
                'Wrap-Around Balcony',
                'Expansive Lawn',
                'Gated Parking',
                'Private Pool',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E7DBCF] bg-[#F2EDE5]/80 px-3.5 py-1.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 sm:gap-4 lg:col-span-7">
            <div className="col-span-7 overflow-hidden rounded-2xl bg-[#EAE2D7] shadow-md">
              <img
                src={PROPERTY.aboutImages.primary.src}
                alt={PROPERTY.aboutImages.primary.alt}
                className="aspect-[3/4] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-3 pt-6 sm:gap-4 sm:pt-10">
              <div className="overflow-hidden rounded-2xl bg-[#EAE2D7] shadow-md">
                <img
                  src={PROPERTY.aboutImages.secondary.src}
                  alt={PROPERTY.aboutImages.secondary.alt}
                  className="aspect-[3/4] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="rounded-2xl border border-[#E7DBCF] bg-[#F2EDE5] p-4 sm:p-5">
                <p className="font-display text-sm italic text-[#1F2421] sm:text-base">
                  “Entire villa reserved exclusively for your family &amp; guests.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section
        id="gallery"
        className="scroll-mt-20 border-t border-[#E7DBCF]/70 bg-[#F4EFE8]/60 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9C6644]">
                Photo Gallery
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                Inside Maison de Lovelace
              </h2>
              <p className="mt-2 max-w-lg text-sm text-[#4A504B] sm:text-base">
                Tap any photo to open the full-screen gallery view.
              </p>
            </div>

            {/* Category filter pills */}
            <div
              role="tablist"
              aria-label="Filter gallery photos"
              className="flex flex-wrap gap-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setLightboxIndex(null);
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm ${
                      isActive
                        ? 'bg-[#1F2421] text-[#FAF8F5] shadow-sm'
                        : 'border border-[#DDD2C5] bg-[#FAF8F5] text-[#4A504B] hover:border-[#B08968] hover:text-[#1F2421]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive masonry grid */}
          <div className="mt-10 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
            {filteredImages.map((image, idx) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-[#E7DBCF]/60 text-left shadow-sm transition-all duration-300 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9C6644]"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="block h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2421]/80 via-[#1F2421]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 opacity-0 transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
                  <div>
                    <p className="font-display text-base font-medium text-[#FAF8F5]">
                      {image.title}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5]/20 text-[#FAF8F5] backdrop-blur-sm">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141715]/92 p-4 backdrop-blur-sm animate-fade-in sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF8F5]/12 text-[#FAF8F5] transition hover:bg-[#FAF8F5]/25"
          >
            <X className="h-5 w-5" />
          </button>

          {filteredImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredImages.length) %
                      filteredImages.length,
                  );
                }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF8F5]/12 text-[#FAF8F5] transition hover:bg-[#FAF8F5]/25 sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
                }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF8F5]/12 text-[#FAF8F5] transition hover:bg-[#FAF8F5]/25 sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="relative flex max-h-[90vh] max-w-4xl flex-col items-center animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[72vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 max-w-xl text-center">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D8B998]">
                {lightboxIndex + 1} / {filteredImages.length}
              </p>
              <h3 className="mt-1 font-display text-xl font-medium text-[#FAF8F5]">
                {activeImage.title}
              </h3>
              <p className="mt-1 text-sm text-[#E7DBCF]/85">
                {activeImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
