import { differenceInCalendarDays, format, parseISO, isSameDay } from 'date-fns';
import {
  BLOCKED_DATES,
  CONTACT,
  PRICING_TIERS,
  PROPERTY,
  type PricingTier,
} from '../config/property';

/**
 * Parses `BLOCKED_DATES` strings ("YYYY-MM-DD") into local Date objects
 * safe from UTC timezone shifts.
 */
export function getBlockedDateObjects(dateStrings: string[] = BLOCKED_DATES): Date[] {
  return dateStrings
    .map((str) => {
      try {
        return parseISO(str);
      } catch {
        return null;
      }
    })
    .filter((d): d is Date => d !== null && !Number.isNaN(d.getTime()));
}

/** Formats a number as Philippine Pesos (₱), e.g., ₱15,000 */
export function formatPHP(amount: number): string {
  return `₱${amount.toLocaleString('en-PH')}`;
}

/** Returns the matching pricing tier for a given guest count (pax). */
export function getTierForGuests(pax: number): PricingTier {
  const tier = PRICING_TIERS.find(
    (item) => pax >= item.minGuests && pax <= item.maxGuests,
  );
  return tier ?? PRICING_TIERS[PRICING_TIERS.length - 1];
}

/** Returns true if a range [start, end] includes any blocked date. */
export function rangeIncludesBlockedDate(
  start: Date,
  end: Date,
  blockedDates: Date[],
): boolean {
  const startTime = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate(),
  ).getTime();
  const endTime = new Date(
    end.getFullYear(),
    end.getMonth(),
    end.getDate(),
  ).getTime();

  return blockedDates.some((blocked) => {
    const blockedTime = new Date(
      blocked.getFullYear(),
      blocked.getMonth(),
      blocked.getDate(),
    ).getTime();
    return blockedTime >= startTime && blockedTime <= endTime;
  });
}

export function isDateBlocked(date: Date, blockedDates: Date[]): boolean {
  return blockedDates.some((blocked) => isSameDay(date, blocked));
}

export function calculateNights(checkIn?: Date, checkOut?: Date): number {
  if (!checkIn || !checkOut) return 0;
  return Math.max(0, differenceInCalendarDays(checkOut, checkIn));
}

export interface BookingSummaryPayload {
  guestName: string;
  checkIn: Date;
  checkOut: Date;
  nights: number;
  guests: number;
  tier: PricingTier;
  estimatedTotal: number;
}

export function buildMessengerMessage(payload: BookingSummaryPayload): string {
  const displayName = payload.guestName.trim() || 'Guest (not specified)';
  const checkInStr = format(payload.checkIn, 'MMMM d, yyyy (EEE)');
  const checkOutStr = format(payload.checkOut, 'MMMM d, yyyy (EEE)');

  return [
    `Hello ${PROPERTY.name}! I would like to inquire about booking the villa.`,
    '',
    `Guest Name: ${displayName}`,
    `Check-in: ${checkInStr}`,
    `Check-out: ${checkOutStr}`,
    `Nights: ${payload.nights} ${payload.nights === 1 ? 'night' : 'nights'}`,
    `Guests (Pax): ${payload.guests} (${payload.tier.label})`,
    `Nightly Rate: ${formatPHP(payload.tier.nightlyRate)} / night`,
    `Estimated Total: ${formatPHP(payload.estimatedTotal)}`,
    '',
    'Could you please confirm availability, payment details, and key collection? Thank you!',
  ].join('\n');
}

export function buildMessengerUrl(message: string): string {
  return `https://m.me/${CONTACT.messengerPageId}?text=${encodeURIComponent(message)}`;
}
