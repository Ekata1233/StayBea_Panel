"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
  type ReactNode,
} from "react";
import { EventDetails, ReviewEventInput, ReviewStatus } from "@/app/admin/events/all-events/[eventId]/types/eventDetails.types";
import { getApiError, getEventDetailsApi, reviewEventApi } from "@/app/admin/events/all-events/[eventId]/services/eventDetails.service";



// ============================================
// NOTIFICATION TYPE
// ============================================

interface EventNotification {
  type: "success" | "error";
  message: string;
}

// ============================================
// CONTEXT INTERFACE
// ============================================

interface EventDetailsContextType {
  eventId: string;

  event: EventDetails | null;

  loading: boolean;

  error: string | null;

  reviewLoading: ReviewStatus | null;

  notification: EventNotification | null;

  fetchEventDetails: () => Promise<void>;

  reviewEvent: (
    input: ReviewEventInput,
  ) => Promise<boolean>;

  clearNotification: () => void;
}

// ============================================
// PROVIDER PROPS
// ============================================

interface EventDetailsProviderProps {
  eventId: string;

  children: ReactNode;
}

// ============================================
// CREATE CONTEXT
// ============================================

const EventDetailsContext =
  createContext<EventDetailsContextType | undefined>(
    undefined,
  );

// ============================================
// CONTEXT PROVIDER
// ============================================

export function EventDetailsProvider({
  eventId,
  children,
}: EventDetailsProviderProps) {
  // ==========================================
  // STATES
  // ==========================================

  const [event, setEvent] =
    useState<EventDetails | null>(null);

  const [loading, setLoading] =
    useState<boolean>(true);

  const [error, setError] =
    useState<string | null>(null);

  const [reviewLoading, setReviewLoading] =
    useState<ReviewStatus | null>(null);

  const [notification, setNotification] =
    useState<EventNotification | null>(null);

  // ==========================================
  // REFS
  // ==========================================

  const abortControllerRef =
    useRef<AbortController | null>(null);

  const mutationRef = useRef<boolean>(false);

  const mountedRef = useRef<boolean>(true);

  // ==========================================
  // CLEAR NOTIFICATION
  // ==========================================

  const clearNotification = useCallback(() => {
    setNotification(null);
  }, []);

  // ==========================================
  // GET EVENT DETAILS
  // ==========================================

  const fetchEventDetails =
    useCallback(async (): Promise<void> => {
      if (!mountedRef.current) return;

      if (!eventId?.trim()) {
        setError("Event ID is required.");

        setLoading(false);

        return;
      }

      // Cancel previous GET request

      abortControllerRef.current?.abort();

      const controller = new AbortController();

      abortControllerRef.current = controller;

      try {
        setLoading(true);

        setError(null);

        console.log(
          "[EVENT DETAILS] Fetching event:",
          eventId,
        );

        const response =
          await getEventDetailsApi(
            eventId,
            controller.signal,
          );

        // Ignore cancelled or outdated requests

        if (
          controller.signal.aborted ||
          !mountedRef.current ||
          abortControllerRef.current !== controller
        ) {
          return;
        }

        setEvent(response);

        console.log(
          "[EVENT DETAILS] Successfully fetched:",
          response.id,
        );

        console.log(
          "[EVENT DETAILS] Event type:",
          response.eventDurationType,
        );

        console.log(
          "[EVENT DETAILS] Event status:",
          response.status,
        );
      } catch (err: unknown) {
        if (
          controller.signal.aborted ||
          !mountedRef.current ||
          abortControllerRef.current !== controller
        ) {
          return;
        }

        const message = getApiError(err);

        console.error(
          "[EVENT DETAILS] Error:",
          message,
        );

        setError(message);
      } finally {
        if (
          !controller.signal.aborted &&
          mountedRef.current &&
          abortControllerRef.current === controller
        ) {
          setLoading(false);

          abortControllerRef.current = null;
        }
      }
    }, [eventId]);

  // ==========================================
  // REVIEW EVENT
  // ==========================================

  const reviewEvent = useCallback(
    async (
      input: ReviewEventInput,
    ): Promise<boolean> => {
      // Prevent duplicate API requests

      if (
        mutationRef.current ||
        !mountedRef.current
      ) {
        return false;
      }

      // ======================================
      // VALIDATE EVENT ID
      // ======================================

      if (!eventId?.trim()) {
        setNotification({
          type: "error",
          message: "Event ID is required.",
        });

        return false;
      }

      // ======================================
      // VALIDATE REVIEW STATUS
      // ======================================

      const allowedStatuses: ReviewStatus[] = [
        "APPROVED",
        "UNDER_REVIEW",
        "REJECTED",
      ];

      if (
        !allowedStatuses.includes(input.status)
      ) {
        setNotification({
          type: "error",
          message: "Invalid review status.",
        });

        return false;
      }

      // ======================================
      // VALIDATE REJECTION REASON
      // ======================================

      if (
        input.status === "REJECTED" &&
        !input.rejectionReason?.trim()
      ) {
        setNotification({
          type: "error",
          message:
            "Please enter a rejection reason.",
        });

        return false;
      }

      // ======================================
      // PREPARE REQUEST PAYLOAD
      // ======================================

      const payload: ReviewEventInput =
        input.status === "REJECTED"
          ? {
              status: "REJECTED",

              rejectionReason:
                input.rejectionReason.trim(),
            }
          : {
              status: input.status,
            };

      // ======================================
      // START REVIEW REQUEST
      // ======================================

      mutationRef.current = true;

      try {
        setReviewLoading(input.status);

        setNotification(null);

        console.log(
          "[EVENT REVIEW] Event ID:",
          eventId,
        );

        console.log(
          "[EVENT REVIEW] Requested status:",
          input.status,
        );

        // Call review API

        const response = await reviewEventApi(
          eventId,
          payload,
        );

        if (!mountedRef.current) {
          return true;
        }

        // ====================================
        // SUCCESS MESSAGE
        // ====================================

        const successMessages: Record<
          ReviewStatus,
          string
        > = {
          APPROVED:
            "Event approved successfully.",

          UNDER_REVIEW:
            "Event moved under review successfully.",

          REJECTED:
            "Event rejected successfully.",
        };

        setNotification({
          type: "success",

          message:
            response.message ||
            successMessages[input.status],
        });

        console.log(
          "[EVENT REVIEW] Successfully updated:",
          input.status,
        );

        // ====================================
        // REFRESH EVENT DETAILS
        // ====================================

        await fetchEventDetails();

        return true;
      } catch (err: unknown) {
        const message = getApiError(err);

        console.error(
          "[EVENT REVIEW] Error:",
          message,
        );

        if (mountedRef.current) {
          setNotification({
            type: "error",

            message,
          });
        }

        return false;
      } finally {
        mutationRef.current = false;

        if (mountedRef.current) {
          setReviewLoading(null);
        }
      }
    },
    [eventId, fetchEventDetails],
  );

  // ==========================================
  // INITIAL FETCH & CLEANUP
  // ==========================================

  useEffect(() => {
    mountedRef.current = true;

    void fetchEventDetails();

    return () => {
      mountedRef.current = false;

      abortControllerRef.current?.abort();

      abortControllerRef.current = null;
    };
  }, [fetchEventDetails]);

  // ==========================================
  // AUTO CLEAR NOTIFICATION
  // ==========================================

  useEffect(() => {
    if (!notification) return;

    const timeout = window.setTimeout(() => {
      setNotification(null);
    }, 5000);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [notification]);

  // ==========================================
  // CONTEXT VALUE
  // ==========================================

  const value =
    useMemo<EventDetailsContextType>(
      () => ({
        eventId,

        event,

        loading,

        error,

        reviewLoading,

        notification,

        fetchEventDetails,

        reviewEvent,

        clearNotification,
      }),
      [
        eventId,
        event,
        loading,
        error,
        reviewLoading,
        notification,
        fetchEventDetails,
        reviewEvent,
        clearNotification,
      ],
    );

  // ==========================================
  // RETURN PROVIDER
  // ==========================================

  return (
    <EventDetailsContext.Provider value={value}>
      {children}
    </EventDetailsContext.Provider>
  );
}

// ============================================
// CUSTOM CONTEXT HOOK
// ============================================

export function useEventDetails(): EventDetailsContextType {
  const context = useContext(
    EventDetailsContext,
  );

  if (context === undefined) {
    throw new Error(
      "useEventDetails must be used within an EventDetailsProvider",
    );
  }

  return context;
}