import { z } from "zod";
import type { Listing } from "./listings";

const endpoint = "https://dev-api.welvors.com/api/admin/events/get-all-list";
const text = z.string().nullish();
const count = z.number().int().nonnegative().nullish();
const price = z.union([z.number(), z.string()]).nullish();
const person = z.object({ name: text, fullName: text });

const eventSchema = z.object({
  eventId: z.string(),
  title: z.string(),
  status: z.string(),
  businessDetailsId: text,
  organizer: z.object({ brandName: text, legalName: text, city: text }).nullish(),
  host: person.nullish(),
  assignedHosts: z.array(person.extend({ host: person.nullish() })).nullish(),
  category: z.object({ label: text, icon: text }).nullish(),
  tripType: text,
  pickupCity: text,
  organizerVenue: z.object({ name: text, city: text }).nullish(),
  venueName: text,
  fullAddress: text,
  destinationPlace: text,
  destinationArea: text,
  dates: z.array(z.object({ isPrimary: z.boolean().optional(), startDate: text, timezone: text })).nullish(),
  startDate: text,
  timezone: text,
  ticketsBooked: z.object({ men: count, women: count, total: count }).nullish(),
  waitlistCount: count,
  totalCapacity: count,
  menCapacity: count,
  womenCapacity: count,
  otherCapacity: count,
  coupleCapacity: count,
  priceType: text,
  menEntryPrice: price,
  menDiscountedPrice: price,
  womenEntryPrice: price,
  womenDiscountedPrice: price,
  otherEntryPrice: price,
  otherDiscountedPrice: price,
  coupleEntryPrice: price,
  coupleDiscountedPrice: price,
});

const paginationSchema = z.object({
  page: z.number().int().positive(),
  limit: z.number().int().positive(),
  total: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
  hasNextPage: z.boolean(),
  hasPreviousPage: z.boolean(),
});
export type EventsPagination = z.infer<typeof paginationSchema>;

const responseSchema = z.object({
  success: z.literal(true),
  data: z.object({ items: z.array(eventSchema), pagination: paginationSchema }),
});

type EventItem = z.infer<typeof eventSchema>;

const statusLabels = new Map([
  ["SUBMITTED", "In review"],
  ["PENDING_REVIEW", "In review"],
  ["ON_SALE", "On sale"],
  ["SOLD_OUT", "Sold out"],
  ["CHANGES_REQUESTED", "Changes requested"],
]);

function getPrice(event: EventItem) {
  if (event.priceType === "FREE") return 0;
  const tiers = [
    [event.menCapacity, event.menDiscountedPrice ?? event.menEntryPrice],
    [event.womenCapacity, event.womenDiscountedPrice ?? event.womenEntryPrice],
    [event.otherCapacity, event.otherDiscountedPrice ?? event.otherEntryPrice],
    [event.coupleCapacity, event.coupleDiscountedPrice ?? event.coupleEntryPrice],
  ] as const;
  const prices = tiers.flatMap(([capacity, value]) => {
    if (capacity === 0 || value == null || String(value).trim() === "") return [];
    const amount = Number(value);
    return Number.isFinite(amount) && amount >= 0 ? [amount] : [];
  });
  return prices.length ? Math.min(...prices) : undefined;
}

function formatWhen(event: EventItem) {
  const primary = event.dates?.find((date) => date.isPrimary) ?? event.dates?.[0];
  const start = primary?.startDate ?? event.startDate;
  if (!start) return "—";
  const date = new Date(start);
  if (Number.isNaN(date.getTime())) return "—";
  const options: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" };
  try {
    return new Intl.DateTimeFormat("en-IN", { ...options, timeZone: primary?.timezone || event.timezone || "Asia/Kolkata" }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-IN", { ...options, timeZone: "UTC", timeZoneName: "short" }).format(date);
  }
}

function toListing(event: EventItem): Listing {
  const host = event.host ?? event.assignedHosts?.[0]?.host ?? event.assignedHosts?.[0];
  return {
    id: event.eventId,
    title: event.title,
    icon: event.category?.icon || (event.tripType ? "✈️" : "🎉"),
    kind: event.tripType ? "Trip" : "Event",
    format: event.category?.label || "Uncategorized",
    source: event.businessDetailsId || event.organizer ? "Partner App" : "Welvors",
    city: event.pickupCity || event.organizerVenue?.city || event.organizer?.city || "",
    host: host?.fullName || host?.name || event.organizer?.brandName || event.organizer?.legalName || "—",
    when: formatWhen(event),
    venue: event.venueName || event.organizerVenue?.name || event.destinationPlace || event.destinationArea || event.fullAddress || "—",
    price: getPrice(event),
    booked: event.ticketsBooked?.total ?? undefined,
    women: event.ticketsBooked?.women ?? undefined,
    men: event.ticketsBooked?.men ?? undefined,
    capacity: event.totalCapacity ?? undefined,
    womenCapacity: event.womenCapacity ?? undefined,
    menCapacity: event.menCapacity ?? undefined,
    waitlist: event.waitlistCount ?? undefined,
    status: statusLabels.get(event.status) ?? event.status.toLowerCase().replaceAll("_", " ").replace(/^./, (letter) => letter.toUpperCase()),
  };
}

export function parseEventsPage(payload: unknown) {
  const { data } = responseSchema.parse(payload);
  return { rows: data.items.map(toListing), pagination: data.pagination };
}

export async function fetchEventsPage(page: number, signal: AbortSignal) {
  const params = new URLSearchParams({ page: String(page), limit: "10" });
  const response = await fetch(`${endpoint}?${params}`, { signal, cache: "no-store" });
  if (!response.ok) throw new Error(`Events request failed (${response.status})`);
  return parseEventsPage(await response.json());
}
