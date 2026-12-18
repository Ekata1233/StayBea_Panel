import { resolvePublishedStatus } from "./eventFilters";
﻿import { z } from "zod";

import type { Listing } from "./listings";

import type { EventApiFilters } from "./eventFilters";

import { API_BASE_URL } from "@/utils/api";

// ======================================================
// API CONFIGURATION
// ======================================================

const BASE_URL = API_BASE_URL
  .replace(/\/+$/, "")
  .replace(/\/api$/, "");

const endpoint =
  `${BASE_URL}/api/admin/events/get-all-list`;

const adminEndpoint =
  `${BASE_URL}/api/admin/events`;

// ======================================================
// COMMON SCHEMAS
// ======================================================

const text = z.string().nullish();

const count = z.number().int().nonnegative().nullish();

const price = z.union([
  z.number(),
  z.string(),
]).nullish();

const person = z.object({
  name: text,
  fullName: text,
});

// ======================================================
// EVENT SCHEMA
// ======================================================

const eventSchema = z.object({
  eventId: z.string(),
  title: z.string(),

  // EVENT STATUS
  status: z.string().nullish(),

  eventStatus: z.string().nullish(),

  // EVENT DURATION
  eventDurationType: z
    .enum(["SINGLE_DAY", "MULTI_DAY"])
    .nullish(),

  // EVENT DATE STATUS
  eventDateStatus: z.string().nullish(),

  // TRENDING STATUS
  isTrending: z.boolean().nullish(),

  // EXISTING FIELDS
  businessDetailsId: text,

  organizer: z
    .object({
      brandName: text,
      legalName: text,
      city: text,
    })
    .nullish(),

  host: person.nullish(),

  assignedHosts: z
    .array(
      person.extend({
        host: person.nullish(),
      }),
    )
    .nullish(),

  category: z
    .object({
      label: text,
      icon: text,
    })
    .nullish(),

  tripType: text,

  pickupCity: text,

  organizerVenue: z
    .object({
      name: text,
      city: text,
    })
    .nullish(),

  venueName: text,

  fullAddress: text,

  destinationPlace: text,

  destinationArea: text,

  dates: z
    .array(
      z.object({
        isPrimary: z.boolean().optional(),

        startDate: text,

        timezone: text,

        // NEW DATE STATUS FIELD
        status: text,
      }),
    )
    .nullish(),

  startDate: text,

  timezone: text,

  ticketsBooked: z
    .object({
      men: count,
      women: count,
      total: count,
    })
    .nullish(),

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

// ======================================================
// PAGINATION SCHEMA
// ======================================================

const paginationSchema = z.object({
  page: z.number().int().positive(),

  limit: z.number().int().positive(),

  total: z.number().int().nonnegative(),

  totalPages: z.number().int().nonnegative(),

  hasNextPage: z.boolean(),

  hasPreviousPage: z.boolean(),
});

export type EventsPagination = z.infer<
  typeof paginationSchema
>;

// ======================================================
// RESPONSE SCHEMA
// ======================================================

const responseSchema = z.object({
  success: z.literal(true),

  data: z.object({
    items: z.array(eventSchema),

    pagination: paginationSchema,
  }),
});

type EventItem = z.infer<typeof eventSchema>;

// ======================================================
// STATUS LABELS
// ======================================================

const statusLabels = new Map([
  ["SUBMITTED", "In review"],

  ["PENDING_REVIEW", "In review"],

  ["ON_SALE", "On sale"],

  ["SOLD_OUT", "Sold out"],

  ["CHANGES_REQUESTED", "Changes requested"],
]);

// ======================================================
// GET EVENT PRICE
// ======================================================

function getPrice(event: EventItem) {
  if (event.priceType === "FREE") {
    return 0;
  }

  const tiers = [
    [
      event.menCapacity,
      event.menDiscountedPrice ??
        event.menEntryPrice,
    ],

    [
      event.womenCapacity,
      event.womenDiscountedPrice ??
        event.womenEntryPrice,
    ],

    [
      event.otherCapacity,
      event.otherDiscountedPrice ??
        event.otherEntryPrice,
    ],

    [
      event.coupleCapacity,
      event.coupleDiscountedPrice ??
        event.coupleEntryPrice,
    ],
  ] as const;

  const prices = tiers.flatMap(
    ([capacity, value]) => {
      if (
        capacity === 0 ||
        value == null ||
        String(value).trim() === ""
      ) {
        return [];
      }

      const amount = Number(value);

      return Number.isFinite(amount) &&
        amount >= 0
        ? [amount]
        : [];
    },
  );

  return prices.length
    ? Math.min(...prices)
    : undefined;
}

// ======================================================
// FORMAT EVENT DATE
// ======================================================

function formatWhen(event: EventItem) {
  const primary =
    event.dates?.find(
      (date) => date.isPrimary,
    ) ?? event.dates?.[0];

  const start =
    primary?.startDate ?? event.startDate;

  if (!start) {
    return "—";
  }

  const date = new Date(start);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  const options: Intl.DateTimeFormatOptions = {
    weekday: "short",

    day: "numeric",

    month: "short",

    hour: "numeric",

    minute: "2-digit",
  };

  try {
    return new Intl.DateTimeFormat("en-IN", {
      ...options,

      timeZone:
        primary?.timezone ||
        event.timezone ||
        "Asia/Kolkata",
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-IN", {
      ...options,

      timeZone: "UTC",

      timeZoneName: "short",
    }).format(date);
  }
}

// ======================================================
// CONVERT API EVENT TO LISTING
// ======================================================

export type AdminListing = Listing & { eventDateStatuses: string[]; dateStatusComplete: boolean };

function toListing(event: EventItem): AdminListing {
  const host =
    event.host ??
    event.assignedHosts?.[0]?.host ??
    event.assignedHosts?.[0];

  const primaryDate =
    event.dates?.find(
      (date) => date.isPrimary,
    ) ?? event.dates?.[0];

  // Resolve the raw event status without assuming it is published.
  const rawStatus = event.eventStatus ?? event.status;
  const dateStatus = event.eventDateStatus ?? primaryDate?.status;
  const resolvedStatus = rawStatus ? resolvePublishedStatus(rawStatus, dateStatus) : null;

  return {
    id: event.eventId,

    title: event.title,

    icon:
      event.category?.icon ||
      (event.tripType ? "✈️" : "🎉"),

    kind: event.tripType
      ? "Trip"
      : "Event",

    format:
      event.category?.label ||
      "Uncategorized",

    source:
      event.businessDetailsId ||
      event.organizer
        ? "Partner App"
        : "Welvors",

    city:
      event.pickupCity ||
      event.organizerVenue?.city ||
      event.organizer?.city ||
      "",

    host:
      host?.fullName ||
      host?.name ||
      event.organizer?.brandName ||
      event.organizer?.legalName ||
      "—",

    when: formatWhen(event),

    venue:
      event.venueName ||
      event.organizerVenue?.name ||
      event.destinationPlace ||
      event.destinationArea ||
      event.fullAddress ||
      "—",

    price: getPrice(event),

    booked:
      event.ticketsBooked?.total ??
      undefined,

    women:
      event.ticketsBooked?.women ??
      undefined,

    men:
      event.ticketsBooked?.men ??
      undefined,

    capacity:
      event.totalCapacity ??
      undefined,

    womenCapacity:
      event.womenCapacity ??
      undefined,

    menCapacity:
      event.menCapacity ??
      undefined,

    waitlist:
      event.waitlistCount ??
      undefined,

    // EXISTING FORMATTED STATUS

    status: resolvedStatus
      ? (statusLabels.get(resolvedStatus) ??
          resolvedStatus
            .toLowerCase()
            .replaceAll("_", " ")
            .replace(/^./, (letter) => letter.toUpperCase()))
      : "Unknown",

    // ==================================================
    // NEW FIELDS
    // ==================================================

    eventDurationType:
      event.eventDurationType ?? undefined,

    eventStatus: resolvedStatus ?? undefined,

    eventDateStatus:
      event.eventDateStatus ??
      primaryDate?.status ??
      null,

    eventDateStatuses: rawStatus === "PUBLISHED"
      ? (dateStatus ? [dateStatus.trim().toUpperCase()] : [])
      : Array.from(new Set([...(event.dates ?? []).map(date => date.status), event.eventDateStatus].filter((value): value is string => typeof value === "string"))),
    dateStatusComplete: rawStatus === "PUBLISHED" ? Boolean(dateStatus) : Array.isArray(event.dates) && event.dates.every(date => typeof date.status === "string"),
    isTrending:
      event.isTrending ?? undefined,
  };
}

// ======================================================
// PARSE EVENTS RESPONSE
// ======================================================

export function parseEventsPage(
  payload: unknown,
) {
  const { data } =
    responseSchema.parse(payload);

  return {
    rows: data.items.map(toListing),

    pagination: data.pagination,
  };
}

// ======================================================
// BUILD EVENTS LIST URL
// ======================================================

export function buildEventsListUrl(
  page: number,

  filters: Partial<EventApiFilters>,

  limit = 20,
): string {
  const params = new URLSearchParams({
    page: String(page),

    limit: String(limit),
  });

  if (filters.eventDurationType) params.set("eventDurationType", filters.eventDurationType);

  // EVENT LEVEL STATUS

  if (filters.status) {
    params.set(
      "status",
      filters.status,
    );
  }

  // EVENT DATE LEVEL STATUS

  if (filters.status === "PUBLISHED") {
    params.set("eventDateStatus", "SCHEDULED");
  } else if (filters.eventDateStatus) {
    params.set(
      "eventDateStatus",
      filters.eventDateStatus,
    );
  }

  return `${endpoint}?${params.toString()}`;
}

// ======================================================
// GET ALL EVENTS
// ======================================================

export async function fetchEventsPage(
  page: number,

  signal: AbortSignal,

  filters: Partial<EventApiFilters> = {},
  limit = 20,
) {
  const url = buildEventsListUrl(
    page,
    filters,
    limit,
  );

  const response = await fetch(url, {
    method: "GET",

    signal,

    cache: "no-store",

    credentials: "include",

    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Events request failed (${response.status})`,
    );
  }

  return parseEventsPage(
    await response.json(),
  );
}

// ======================================================
// UPDATE EVENT TRENDING STATUS
// ======================================================

export async function updateEventTrending(
  eventId: string,

  isTrending: boolean,

  authHeaders: HeadersInit = {},
): Promise<void> {
  const headers = new Headers(
    authHeaders,
  );

  headers.set(
    "Content-Type",
    "application/json",
  );

  headers.set(
    "Accept",
    "application/json",
  );

  const response = await fetch(
    `${adminEndpoint}/${encodeURIComponent(eventId)}/trending`,
    {
      method: "PATCH",

      credentials: "include",

      cache: "no-store",

      headers,

      body: JSON.stringify({
        isTrending,
      }),
    },
  );

  const result = await response
    .json()
    .catch(() => null);

  if (
    !response.ok ||
    result?.success === false
  ) {
    throw new Error(
      result?.message ||
        `Unable to update trending status (${response.status})`,
    );
  }
}

// Load all matching pages for search and export.
export async function fetchAllAdminEvents(signal: AbortSignal, filters: EventApiFilters = {}): Promise<AdminListing[]> {
  const records = new Map<string, AdminListing>();
  let page = 1;
  while (true) {
    const result = await fetchEventsPage(page, signal, filters, 50);
    if (result.pagination.page !== page) throw new Error("Unexpected API page number");
    const before = records.size;
    for (const row of result.rows) records.set(row.id, row);
    if (!result.pagination.hasNextPage && page >= result.pagination.totalPages) break;
    if (records.size === before || page >= 1000) throw new Error("Unable to retrieve every event page");
    page += 1;
  }
  return Array.from(records.values());
}
