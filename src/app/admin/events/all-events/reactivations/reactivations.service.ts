import { API_BASE_URL } from "@/utils/api";

import {
  getEventApiFilters,
  resolvePublishedStatus,
  type EventDurationType,
  type EventFilterKey,
} from "../eventFilters";

import type {
  ReactivationItem,
  ReactivationListing,
  ReactivationsPage,
  ReactivationsResponse,
} from "./reactivations.types";

// ==========================================
// DATE FORMAT
// ==========================================

function formatDate(
  value?: string | null,
  timezone = "Asia/Kolkata",
): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };

  try {
    return new Intl.DateTimeFormat("en-IN", {
      ...options,
      timeZone: timezone,
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en-IN", {
      ...options,
      timeZone: "UTC",
      timeZoneName: "short",
    }).format(date);
  }
}

// ==========================================
// NORMALIZE RESPONSE
// ==========================================

function toReactivationListing(
  item: ReactivationItem,
): ReactivationListing {
  const event = item.event;

  const organizer = item.organizer ?? event?.organizer;

  // ========================================
  // REACTIVATION DATES
  // ========================================

  const dates = Array.isArray(item.dates)
    ? item.dates
    : Array.isArray(item.proposedDates)
      ? item.proposedDates
      : [];

  const primaryDate =
    dates.find((date) => date.isPrimary) ?? dates[0];

  const publishedDate =
    item.publishedDates?.find((date) => date.isPrimary) ??
    item.publishedDates?.[0];

  const dateStatus =
    item.eventDateStatus ??
    publishedDate?.status ??
    primaryDate?.status;

  // ========================================
  // REACTIVATION ID
  // ========================================

  const reactivationId = item.reactivationId ?? item.id;

  if (!reactivationId) {
    throw new Error(
      "Reactivation ID is missing in the API response.",
    );
  }

  // ========================================
  // ORIGINAL EVENT ID
  // ========================================

  const eventId =
    item.eventId ?? event?.eventId ?? event?.id;

  if (!eventId) {
    throw new Error("Original event ID is missing.");
  }

  const durationType =
    item.eventDurationType ?? event?.eventDurationType;

  // ========================================
  // NORMALIZED TABLE DATA
  // ========================================

  return {
    id: reactivationId,

    city:
      event?.pickupCity ||
      event?.organizerVenue?.city ||
      organizer?.city ||
      "",

    venue:
      event?.venueName ||
      event?.organizerVenue?.name ||
      event?.destinationPlace ||
      "",

    isTrending: event?.isTrending,

    eventId,

    title: event?.title ?? item.title ?? "Untitled event",

    icon:
      event?.category?.icon ||
      (durationType === "MULTI_DAY" ? "✈️" : "🎉"),

    format:
      durationType === "MULTI_DAY"
        ? "Multi-day trip"
        : durationType === "SINGLE_DAY"
          ? "Single-day event"
          : "—",

    organizer:
      organizer?.brandName || organizer?.legalName || "—",

    previousStatus:
      item.previousEventStatus ?? "UNKNOWN",

    status: resolvePublishedStatus(
      (item.status ?? item.reactivationStatus ?? "UNKNOWN")
        .trim()
        .toUpperCase(),
      dateStatus,
    ),

    proposedDate: formatDate(
      primaryDate?.startDateTime,
      primaryDate?.timezone || "Asia/Kolkata",
    ),

    submittedAt: formatDate(item.submittedAt),

    totalCapacity: event?.totalCapacity ?? null,

    rejectionReason: item.rejectionReason ?? null,
  };
}

// ==========================================
// GET REACTIVATIONS LIST
// ==========================================

export async function fetchReactivationsPage(
  page: number,
  signal: AbortSignal,
  duration: EventDurationType | "ALL",
  status: EventFilterKey | "PAUSED",
  token?: string | null,
  limit = 50,
): Promise<ReactivationsPage> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  // ========================================
  // API FILTERS
  // ========================================

  const filters = getEventApiFilters(
    duration,
    status === "PAUSED" ? "ALL" : status,
  );

  if (filters.eventDurationType) {
    params.set(
      "eventDurationType",
      filters.eventDurationType,
    );
  }

  if (status === "PAUSED") {
    params.set("status", status);
  } else if (filters.status) {
    params.set("status", filters.status);
  }

  if (filters.eventDateStatus) {
    params.set(
      "eventDateStatus",
      filters.eventDateStatus,
    );
  }

  // ========================================
  // API ENDPOINT
  // ========================================

  const endpoint = `${API_BASE_URL}/api/admin/event-reactivations/get-all?${params.toString()}`;

  // ========================================
  // API REQUEST
  // ========================================

  const response = await fetch(endpoint, {
    method: "GET",

    signal,

    cache: "no-store",

    headers: {
      Accept: "application/json",

      ...(token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {}),
    },
  });

  const payload =
    (await response.json()) as ReactivationsResponse;

  if (!response.ok || !payload?.success) {
    throw new Error(
      payload?.message ||
        `Unable to fetch reactivations (${response.status})`,
    );
  }

  // ========================================
  // VALIDATE DATA
  // ========================================

  if (!Array.isArray(payload.data)) {
    throw new Error("Invalid reactivation list response.");
  }

  // ========================================
  // VALIDATE PAGINATION
  // ========================================

  if (
    !payload.pagination ||
    typeof payload.pagination.page !== "number" ||
    typeof payload.pagination.limit !== "number" ||
    typeof payload.pagination.total !== "number" ||
    typeof payload.pagination.totalPages !== "number" ||
    typeof payload.pagination.hasNextPage !== "boolean" ||
    typeof payload.pagination.hasPreviousPage !== "boolean"
  ) {
    throw new Error(
      "Invalid reactivation pagination response.",
    );
  }

  const rows = payload.data.map(toReactivationListing);

  return {
    rows,
    pagination: payload.pagination,
  };
}