import { useEffect, useMemo, useState } from 'react';
import { DayPicker, type DateRange } from 'react-day-picker';
import { format, startOfToday } from 'date-fns';
import {
  AlertCircle,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  Users,
  X,
} from 'lucide-react';
import {
  MAX_GUESTS,
  MIN_GUESTS,
  PRICING_TIERS,
} from '../config/property';
import {
  buildMessengerMessage,
  buildMessengerUrl,
  calculateNights,
  formatPHP,
  getBlockedDateObjects,
  getTierForGuests,
  rangeIncludesBlockedDate,
} from '../utils/booking';

export function BookingSection() {
  const today = useMemo(() => startOfToday(), []);
  const blockedDates = useMemo(() => getBlockedDateObjects(), []);

  const [range, setRange] = useState<DateRange | undefined>(undefined);
  const [guests, setGuests] = useState<number>(4);
  const [guestName, setGuestName] = useState<string>('');
  const [rangeError, setRangeError] = useState<string | null>(null);
  const [isWideScreen, setIsWideScreen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );

  // Confirmation modal state
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [preparedMessage, setPreparedMessage] = useState('');
  const [messengerUrl, setMessengerUrl] = useState('');
  const [clipboardCopied, setClipboardCopied] = useState<boolean>(false);
  const [copyAgainDone, setCopyAgainDone] = useState<boolean>(false);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsWideScreen(e.matches);
    setIsWideScreen(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!confirmationOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmationOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [confirmationOpen]);

  const activeTier = useMemo(() => getTierForGuests(guests), [guests]);
  const nights = calculateNights(range?.from, range?.to);
  const hasValidRange = Boolean(range?.from && range?.to && nights > 0);
  const estimatedTotal = nights * activeTier.nightlyRate;

  const handleSelectRange = (nextRange: DateRange | undefined) => {
    setRangeError(null);

    if (!nextRange?.from) {
      setRange(undefined);
      return;
    }

    if (nextRange.from && nextRange.to) {
      if (rangeIncludesBlockedDate(nextRange.from, nextRange.to, blockedDates)) {
        setRangeError(
          'Your selected stay includes unavailable dates. Please choose a date range around the crossed-out dates.',
        );
        // Reset cleanly so the user can pick again immediately
        setRange({ from: nextRange.to, to: undefined });
        return;
      }
    }

    setRange(nextRange);
  };

  const handleSendViaMessenger = async () => {
    if (!hasValidRange || !range?.from || !range?.to) {
      setRangeError('Please select both a check-in and check-out date first.');
      return;
    }

    const message = buildMessengerMessage({
      guestName,
      checkIn: range.from,
      checkOut: range.to,
      nights,
      guests,
      tier: activeTier,
      estimatedTotal,
    });
    const url = buildMessengerUrl(message);

    setPreparedMessage(message);
    setMessengerUrl(url);
    setCopyAgainDone(false);

    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(message);
        copied = true;
      }
    } catch {
      copied = false;
    }

    setClipboardCopied(copied);
    setConfirmationOpen(true);

    // Open Facebook Messenger in a new tab
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyAgain = async () => {
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setClipboardCopied(true);
      setCopyAgainDone(true);
      setTimeout(() => setCopyAgainDone(false), 2500);
    } catch {
      // Fallback selection copy for older/restricted browsers
      const textarea = document.getElementById(
        'booking-summary-textarea',
      ) as HTMLTextAreaElement | null;
      if (textarea) {
        textarea.focus();
        textarea.select();
        try {
          const ok = document.execCommand('copy');
          if (ok) {
            setClipboardCopied(true);
            setCopyAgainDone(true);
            setTimeout(() => setCopyAgainDone(false), 2500);
          }
        } catch {
          // Leave text selected so user can press Ctrl+C / Copy
        }
      }
    }
  };

  return (
    <section
      id="book"
      className="scroll-mt-20 border-y border-[#E7DBCF]/80 bg-[#F2EDE5]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9C6644]">
            Rates &amp; Availability
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#1F2421] sm:text-4xl">
            Plan Your Stay
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A504B] sm:text-base">
            Pick your preferred dates and group size for an instant estimate, then send your booking request straight to our host on Messenger.
          </p>
        </div>

        {/* Tiered nightly rate reference pills */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PRICING_TIERS.map((tier) => {
            const isActive = tier.id === activeTier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => {
                  // Move guest count inside chosen tier if currently outside
                  if (guests < tier.minGuests || guests > tier.maxGuests) {
                    setGuests(tier.minGuests);
                  }
                }}
                className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#9C6644] bg-[#1F2421] text-[#FAF8F5] shadow-md'
                    : 'border-[#E2D6C8] bg-[#FAF8F5] text-[#1F2421] hover:border-[#B08968]'
                }`}
              >
                <p
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    isActive ? 'text-[#D8B998]' : 'text-[#9C6644]'
                  }`}
                >
                  {tier.label}
                </p>
                <p className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                  {formatPHP(tier.nightlyRate)}
                </p>
                <p
                  className={`text-xs ${
                    isActive ? 'text-[#E7DBCF]/80' : 'text-[#6A6F6B]'
                  }`}
                >
                  per night
                </p>
              </button>
            );
          })}
        </div>

        {/* Main interactive booking grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Calendar Panel */}
          <div className="rounded-3xl border border-[#E7DBCF] bg-white p-5 shadow-sm sm:p-7 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8DE] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EDE5] text-[#9C6644]">
                  <Calendar className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#1F2421]">
                    Select Check-in &amp; Check-out
                  </h3>
                  <p className="text-xs text-[#6A6F6B]">
                    Past and already-booked dates are disabled.
                  </p>
                </div>
              </div>
              {range?.from && (
                <button
                  type="button"
                  onClick={() => {
                    setRange(undefined);
                    setRangeError(null);
                  }}
                  className="rounded-full px-3 py-1.5 text-xs font-semibold text-[#9C6644] transition hover:bg-[#F2EDE5]"
                >
                  Clear dates
                </button>
              )}
            </div>

            <div className="overflow-x-auto pb-1">
              <DayPicker
                mode="range"
                selected={range}
                onSelect={handleSelectRange}
                numberOfMonths={isWideScreen ? 2 : 1}
                disabled={[{ before: today }, ...blockedDates]}
                modifiers={{ blocked: blockedDates }}
                modifiersClassNames={{ blocked: 'rdp-blocked' }}
                className="rdp-lovelace"
                showOutsideDays={false}
              />
            </div>

            {/* Inline alert if user picks across blocked dates */}
            {rangeError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#D4A685] bg-[#FDF5EE] px-4 py-3 text-xs leading-relaxed text-[#7E4A2C] sm:text-sm"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6644]" />
                <span>{rangeError}</span>
              </div>
            )}

            {/* Calendar legend */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-5 border-t border-[#EFE8DE] pt-4 text-xs text-[#6A6F6B]">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#9C6644]" />
                Selected
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#F0E6DA]" />
                Stay nights
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full border border-[#D7C4B4] bg-[#F6EFE8]" />
                <span className="line-through decoration-[#B08968]">
                  Unavailable
                </span>
              </span>
            </div>
          </div>

          {/* Guest details & Price breakdown panel */}
          <div className="rounded-3xl border border-[#E7DBCF] bg-white p-5 shadow-sm sm:p-7 lg:col-span-5 lg:sticky lg:top-24">
            {/* Check-in / Check-out preview */}
            <div className="grid grid-cols-2 divide-x divide-[#E7DBCF] overflow-hidden rounded-2xl border border-[#E7DBCF] bg-[#FAF8F5]">
              <div className="p-3.5 sm:p-4">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#9C6644]">
                  Check-in
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1F2421]">
                  {range?.from ? format(range.from, 'MMM d, yyyy') : 'Select date'}
                </p>
              </div>
              <div className="p-3.5 sm:p-4">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#9C6644]">
                  Check-out
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1F2421]">
                  {range?.to ? format(range.to, 'MMM d, yyyy') : 'Select date'}
                </p>
              </div>
            </div>

            {/* Guest selector */}
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#E7DBCF] bg-[#FAF8F5] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <Users className="h-4.5 w-4.5 text-[#9C6644]" />
                <div>
                  <p className="text-sm font-semibold text-[#1F2421]">
                    Guests (pax)
                  </p>
                  <p className="text-xs text-[#6A6F6B]">
                    Tier: {activeTier.label} ({formatPHP(activeTier.nightlyRate)}/night)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(MIN_GUESTS, g - 1))}
                  disabled={guests <= MIN_GUESTS}
                  aria-label="Decrease guests"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D7C9B9] bg-white text-[#1F2421] transition hover:border-[#9C6644] hover:text-[#9C6644] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span
                  aria-live="polite"
                  className="w-7 text-center text-base font-semibold tabular-nums text-[#1F2421]"
                >
                  {guests}
                </span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                  disabled={guests >= MAX_GUESTS}
                  aria-label="Increase guests"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D7C9B9] bg-white text-[#1F2421] transition hover:border-[#9C6644] hover:text-[#9C6644] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Optional Guest Name */}
            <div className="mt-4">
              <label
                htmlFor="guest-name-input"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5852]"
              >
                Guest Name <span className="font-normal normal-case tracking-normal text-[#878178]">(optional)</span>
              </label>
              <input
                id="guest-name-input"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g., Maria Santos"
                maxLength={80}
                className="w-full rounded-xl border border-[#DDD2C5] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1F2421] placeholder:text-[#9A938A] transition focus:border-[#9C6644] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B08968]/25"
              />
            </div>

            {/* Live Pricing Breakdown */}
            <div className="mt-6 space-y-3 rounded-2xl bg-[#F8F4EE] p-4 sm:p-5">
              <div className="flex items-center justify-between text-sm text-[#4A504B]">
                <span>Rate ({activeTier.label})</span>
                <span className="font-medium tabular-nums text-[#1F2421]">
                  {formatPHP(activeTier.nightlyRate)} / night
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-[#4A504B]">
                <span>Length of stay</span>
                <span className="font-medium tabular-nums text-[#1F2421]">
                  {hasValidRange
                    ? `${nights} ${nights === 1 ? 'night' : 'nights'}`
                    : '—'}
                </span>
              </div>
              {hasValidRange && (
                <div className="flex items-center justify-between text-xs text-[#6A6F6B]">
                  <span>
                    {formatPHP(activeTier.nightlyRate)} × {nights}{' '}
                    {nights === 1 ? 'night' : 'nights'}
                  </span>
                  <span className="tabular-nums">
                    {formatPHP(estimatedTotal)}
                  </span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-[#E2D6C8] pt-3">
                <span className="text-sm font-semibold text-[#1F2421]">
                  Estimated Total
                </span>
                <span className="font-display text-2xl font-semibold tabular-nums text-[#9C6644]">
                  {hasValidRange ? formatPHP(estimatedTotal) : '₱0'}
                </span>
              </div>
            </div>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={handleSendViaMessenger}
              disabled={!hasValidRange}
              className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#9C6644] px-6 py-4 text-sm font-semibold tracking-wide text-[#FAF8F5] shadow-md transition-all duration-200 hover:bg-[#855436] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08968] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#CBBBA9] disabled:shadow-none"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              <span>Send Booking via Messenger</span>
            </button>

            <p className="mt-3 text-center text-xs leading-relaxed text-[#6A6F6B]">
              {hasValidRange
                ? 'Copies your booking summary and opens Facebook Messenger. No payment is taken here.'
                : 'Select check-in and check-out dates on the calendar to unlock Messenger booking.'}
            </p>
          </div>
        </div>
      </div>

      {/* Booking Confirmation Modal */}
      {confirmationOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2421]/65 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setConfirmationOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border border-[#E7DBCF] bg-[#FAF8F5] p-6 shadow-2xl animate-scale-in sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setConfirmationOpen(false)}
              aria-label="Close confirmation dialog"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#5C5852] transition hover:bg-[#EAE2D7] hover:text-[#1F2421]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                  clipboardCopied
                    ? 'bg-[#E3EFE6] text-[#2F6A41]'
                    : 'bg-[#F5E6D8] text-[#9C6644]'
                }`}
              >
                {clipboardCopied ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Copy className="h-5 w-5" />
                )}
              </span>
              <div>
                <h3
                  id="booking-modal-title"
                  className="font-display text-xl font-semibold text-[#1F2421]"
                >
                  {clipboardCopied ? 'Ready to Send!' : 'Copy & Paste into Messenger'}
                </h3>
                <p className="text-xs text-[#6A6F6B]">
                  {clipboardCopied
                    ? 'Message copied to your clipboard.'
                    : 'Clipboard access was blocked—use Copy Again below.'}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#3A403C]">
              Your booking details have been copied! Simply paste them into Messenger to confirm availability, payment, and key collection with our host.
            </p>

            {/* Fallback read-only textarea */}
            <div className="mt-4">
              <label
                htmlFor="booking-summary-textarea"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#6A6F6B]"
              >
                Booking Summary Message
              </label>
              <textarea
                id="booking-summary-textarea"
                readOnly
                value={preparedMessage}
                rows={9}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full resize-none rounded-2xl border border-[#DDD2C5] bg-white p-3.5 font-mono text-xs leading-relaxed text-[#1F2421] focus:border-[#9C6644] focus:outline-none sm:text-[0.8rem]"
              />
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleCopyAgain}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#B08968] bg-white px-5 py-3 text-sm font-semibold text-[#9C6644] transition hover:bg-[#F2EDE5]"
              >
                {copyAgainDone ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Again</span>
                  </>
                )}
              </button>
              <a
                href={messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#9C6644] px-5 py-3 text-sm font-semibold text-[#FAF8F5] shadow-sm transition hover:bg-[#855436]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Open Messenger</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
