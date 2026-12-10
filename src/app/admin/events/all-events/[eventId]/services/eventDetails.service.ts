
import axios from "axios";

import { API_BASE_URL } from "@/utils/api";

import type {
  ApiResponse,
 
  EventDetails,
 
  ReviewEventInput,
} from "../types/eventDetails.types";

// ============================================
// AXIOS INSTANCE
// ============================================

const eventApi = axios.create({
  baseURL: API_BASE_URL.replace(/\/+$/, ""),

  timeout: 30000,

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ============================================
// API ERROR HANDLER
// ============================================

export function getApiError(
  error: unknown,
): string {
  if (axios.isAxiosError(error)) {
    const response = error.response?.data;

    // Backend error message

    if (typeof response?.message === "string") {
      return response.message;
    }

    // Request timeout

    if (error.code === "ECONNABORTED") {
      return "Request timed out. Please try again.";
    }

    // Network error

    if (!error.response) {
      return "Unable to connect to the server. Please check your internet connection.";
    }

    // HTTP status errors

    switch (error.response.status) {
      case 400:
        return "Invalid request.";

      case 401:
        return "Unauthorized. Please log in again.";

      case 403:
        return "You do not have permission to perform this action.";

      case 404:
        return "Event not found.";

      case 409:
        return "This action conflicts with the current event status.";

      case 422:
        return "Validation failed.";

      case 429:
        return "Too many requests. Please try again later.";

      case 500:
        return "Internal server error. Please try again.";

      default:
        return (
          error.message ||
          "Something went wrong."
        );
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

// ============================================
// GET EVENT DETAILS
// ============================================

export async function getEventDetailsApi(
  eventId: string,
  signal?: AbortSignal,
): Promise<EventDetails> {
  const normalizedEventId = eventId.trim();

  if (!normalizedEventId) {
    throw new Error("Event ID is required.");
  }

  const response = await eventApi.get<
    ApiResponse<EventDetails>
  >(
    `/api/users-event/events/${encodeURIComponent(
      normalizedEventId,
    )}/get`,
    {
      signal,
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

  return response.data.data;
}

// ============================================
// REVIEW EVENT
// ============================================

export async function reviewEventApi(
  eventId: string,
  input: ReviewEventInput,
): Promise<ApiResponse<unknown>> {
  const normalizedEventId = eventId.trim();

  // ==========================================
  // VALIDATE EVENT ID
  // ==========================================

  if (!normalizedEventId) {
    throw new Error("Event ID is required.");
  }

  // ==========================================
  // PREPARE REQUEST BODY
  // ==========================================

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
        input.rejectionReason?.trim();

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

  // ==========================================
  // CALL REVIEW API
  // ==========================================

  const response = await eventApi.patch<
    ApiResponse<unknown>
  >(
    `/api/admin/events/${encodeURIComponent(
      normalizedEventId,
    )}/review`,
    payload,
  );

  // ==========================================
  // VALIDATE RESPONSE
  // ==========================================

  if (!response.data.success) {
    throw new Error(
      response.data.message ||
        "Unable to update event status.",
    );
  }

  return response.data;
}