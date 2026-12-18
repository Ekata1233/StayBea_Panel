import axios from "axios";

import { API_BASE_URL } from "@/utils/api";

import type {
  ApiResponse,
  EventDetails,
  EventDetailsMode,
  EventReactivation,
  AdminReactivationDetails,
  ReviewEventInput,
} from "../types/eventDetails.types";

// ============================================
// AXIOS INSTANCE
// ============================================

const eventApi = axios.create({
  baseURL: API_BASE_URL
    .replace(/\/+$/, "")
    .replace(/\/api$/, ""),

  timeout: 30000,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ============================================
// AUTHORIZATION
// ============================================

function getAuthHeaders(
  token?: string | null,
): Record<string, string> {
  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
}

// ============================================
// FULL DETAILS ENDPOINT
// ============================================

export function getDetailsEndpoint(
  id: string,
  mode: EventDetailsMode = "event",
): string {
  const safeId = encodeURIComponent(id.trim());

  if (mode === "reactivation") {
    return `/api/users-event/reactivations/${safeId}/get`;
  }

  return `/api/users-event/events/${safeId}/get`;
}

// ============================================
// ADMIN REACTIVATION ENDPOINT
// ============================================

export function getAdminReactivationEndpoint(
  id: string,
): string {
  return `/api/admin/event-reactivations/${encodeURIComponent(
    id.trim(),
  )}/get`;
}

// ============================================
// REVIEW ENDPOINT
// ============================================

export function getReviewEndpoint(
  id: string,
  mode: EventDetailsMode = "event",
): string {
  const safeId = encodeURIComponent(id.trim());

  if (mode === "reactivation") {
    return `/api/admin/event-reactivations/${safeId}/review`;
  }

  return `/api/admin/events/${safeId}/review`;
}

// ============================================
// API ERROR HANDLER
// ============================================

export function getApiError(
  error: unknown,
): string {
  if (axios.isAxiosError(error)) {
    const response = error.response?.data;

    if (typeof response?.message === "string") {
      return response.message;
    }

    if (error.code === "ECONNABORTED") {
      return "Request timed out. Please try again.";
    }

    if (!error.response) {
      return "Unable to connect to the server.";
    }

    switch (error.response.status) {
      case 400:
        return "Invalid request.";

      case 401:
        return "Unauthorized. Please log in again.";

      case 403:
        return "You do not have permission to perform this action.";

      case 404:
        return "Event or reactivation request not found.";

      case 409:
        return "This action conflicts with the current event status.";

      case 422:
        return "Validation failed.";

      case 429:
        return "Too many requests. Please try again later.";

      case 500:
        return "Internal server error.";

      default:
        return error.message || "Something went wrong.";
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

// ============================================
// VALIDATE FULL EVENT DETAILS
// ============================================

function validateEventDetails(
  event: EventDetails,
): EventDetails {
  if (
    !event ||
    typeof event.id !== "string" ||
    typeof event.title !== "string" ||
    !["SINGLE_DAY", "MULTI_DAY"].includes(
      event.eventDurationType,
    ) ||
    !Array.isArray(event.photos) ||
    !Array.isArray(event.dates)
  ) {
    throw new Error(
      "The API did not return complete event details.",
    );
  }

  return event;
}

// ============================================
// GET NORMAL EVENT DETAILS
// ============================================

async function getNormalEventDetails(
  eventId: string,
  signal?: AbortSignal,
  token?: string | null,
): Promise<EventDetails> {
  const response = await eventApi.get<
    ApiResponse<EventDetails>
  >(
    getDetailsEndpoint(eventId, "event"),
    {
      signal,

      headers: getAuthHeaders(token),
    },
  );

  if (
    !response.data.success ||
    !response.data.data
  ) {
    throw new Error(
      response.data.message ||
        "Unable to fetch event details.",
    );
  }

  return validateEventDetails(
    response.data.data,
  );
}

// ============================================
// GET FULL REACTIVATION EVENT DETAILS
// ============================================

async function getReactivationEventDetails(
  reactivationId: string,
  signal?: AbortSignal,
  token?: string | null,
): Promise<EventDetails> {
  // ==========================================
  // FETCH BOTH RESPONSES
  // ==========================================

  const [
    eventResponse,
    reactivationResponse,
  ] = await Promise.all([
    eventApi.get<ApiResponse<EventDetails>>(
      getDetailsEndpoint(
        reactivationId,
        "reactivation",
      ),
      {
        signal,
        headers: getAuthHeaders(token),
      },
    ),

    eventApi.get<
      ApiResponse<AdminReactivationDetails>
    >(
      getAdminReactivationEndpoint(
        reactivationId,
      ),
      {
        signal,
        headers: getAuthHeaders(token),
      },
    ),
  ]);

  if (
    !eventResponse.data.success ||
    !eventResponse.data.data
  ) {
    throw new Error(
      eventResponse.data.message ||
        "Unable to fetch reactivation event details.",
    );
  }

  if (
    !reactivationResponse.data.success ||
    !reactivationResponse.data.data
  ) {
    throw new Error(
      reactivationResponse.data.message ||
        "Unable to fetch reactivation information.",
    );
  }

  // ==========================================
  // COMPLETE EVENT INFORMATION
  // ==========================================

  const event = validateEventDetails(
    eventResponse.data.data,
  );

  const request =
    reactivationResponse.data.data;

  if (
    request.id !== reactivationId ||
    !request.eventId
  ) {
    throw new Error(
      "Invalid reactivation details response.",
    );
  }

  // ==========================================
  // ORIGINAL EVENT INFORMATION
  // ==========================================

  const originalEvent =
    await getNormalEventDetails(
      request.eventId,
      signal,
      token,
    );

  if (originalEvent.id !== request.eventId) {
    throw new Error(
      "Original event ID does not match the reactivation request.",
    );
  }

  // ==========================================
  // REACTIVATION METADATA
  // ==========================================

  const reactivation: EventReactivation = {
    id: request.id,

    eventId: request.eventId,

    status: request.status,

    previousEventStatus:
      request.previousEventStatus,

    submittedAt: request.submittedAt,

    reviewedAt: request.reviewedAt,

    approvedAt: request.approvedAt,

    rejectedAt: request.rejectedAt,

    rejectionReason: request.rejectionReason,

    publishedAt: request.publishedAt,

    pausedAt: request.pausedAt,

    pauseReason: request.pauseReason,

    expiredAt: request.expiredAt,

    completedAt: request.completedAt,

    cancelledAt: request.cancelledAt,

    cancellationReason:
      request.cancellationReason,

    createdAt: request.createdAt,

    updatedAt: request.updatedAt,
  };

  // ==========================================
  // PROPOSED DATES
  // ==========================================

  const proposedDates =
    request.dates ??
    request.proposedDates ??
    event.proposedDates ??
    [];

  // ==========================================
  // PUBLISHED DATES
  // ==========================================

  const publishedDates =
    request.publishedDates ??
    event.publishedDates ??
    [];

  // ==========================================
  // ORIGINAL DATES
  // Exclude dates published by this request.
  // ==========================================

  const publishedDateIds = new Set(
    publishedDates.map((date) => date.id),
  );

  const originalDates =
    originalEvent.dates.filter(
      (date) =>
        date.reactivationId !== reactivationId &&
        !publishedDateIds.has(date.id),
    );

  // ==========================================
  // MERGE COMPLETE DETAILS
  // ==========================================

  const result: EventDetails = {
    ...originalEvent,

    ...event,

    id: request.eventId,

    // Keep original event status separate
    status: originalEvent.status,

    rejectionReason:
      originalEvent.rejectionReason,

    eventSource: "REACTIVATION",

    isReactivated: true,

    reactivationId: request.id,

    reactivationStatus: request.status,

    reactivation,

    originalDates,

    proposedDates,

    publishedDates,

    hasPublishedDates:
      publishedDates.length > 0,
  };

  console.log("[REACTIVATION DETAILS]", {
    eventId: result.id,

    reactivationId: result.reactivationId,

    eventStatus: result.status,

    reactivationStatus:
      result.reactivationStatus,

    originalDates: originalDates.length,

    proposedDates: proposedDates.length,

    publishedDates: publishedDates.length,
  });

  return result;
}

// ============================================
// GET EVENT / REACTIVATION DETAILS
// ============================================

export async function getEventDetailsApi(
  eventId: string,
  signal?: AbortSignal,
  mode: EventDetailsMode = "event",
  token?: string | null,
): Promise<EventDetails> {
  const normalizedId = eventId.trim();

  if (!normalizedId) {
    throw new Error(
      mode === "reactivation"
        ? "Reactivation ID is required."
        : "Event ID is required.",
    );
  }

  console.log("[EVENT DETAILS API]", {
    mode,
    id: normalizedId,
  });

  if (mode === "reactivation") {
    return getReactivationEventDetails(
      normalizedId,
      signal,
      token,
    );
  }

  return getNormalEventDetails(
    normalizedId,
    signal,
    token,
  );
}

// ============================================
// REVIEW EVENT / REACTIVATION
// ============================================

export async function reviewEventApi(
  eventId: string,
  input: ReviewEventInput,
  mode: EventDetailsMode = "event",
  token?: string | null,
): Promise<ApiResponse<unknown>> {
  const normalizedId = eventId.trim();

  if (!normalizedId) {
    throw new Error(
      mode === "reactivation"
        ? "Reactivation ID is required."
        : "Event ID is required.",
    );
  }

  let payload: ReviewEventInput;

  switch (input.status) {
    case "APPROVED":
      payload = {
        status: "APPROVED",
      };

      break;

    case "UNDER_REVIEW":
      payload = {
        status: "UNDER_REVIEW",
      };

      break;

    case "REJECTED": {
      const rejectionReason =
        input.rejectionReason.trim();

      if (!rejectionReason) {
        throw new Error(
          "Rejection reason is required.",
        );
      }

      payload = {
        status: "REJECTED",
        rejectionReason,
      };

      break;
    }

    default:
      throw new Error(
        "Invalid event review status.",
      );
  }

  const endpoint = getReviewEndpoint(
    normalizedId,
    mode,
  );

  console.log("[EVENT REVIEW API]", {
    mode,
    id: normalizedId,
    endpoint,
    status: payload.status,
  });

  const response = await eventApi.patch<
    ApiResponse<unknown>
  >(
    endpoint,
    payload,
    {
      headers: getAuthHeaders(token),
    },
  );

  if (!response.data.success) {
    throw new Error(
      response.data.message ||
        "Unable to update event status.",
    );
  }

  return response.data;
}