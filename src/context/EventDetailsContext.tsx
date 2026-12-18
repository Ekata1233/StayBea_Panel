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

import type {
  EventDetails,
  EventDetailsMode,
  EventReactivation,
  ReviewEventInput,
  ReviewStatus,
} from "@/app/admin/events/all-events/[eventId]/types/eventDetails.types";

import {
  getApiError,
  getEventDetailsApi,
  reviewEventApi,
} from "@/app/admin/events/all-events/[eventId]/services/eventDetails.service";

// ============================================
// NOTIFICATION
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

  originalEventId: string | null;

  reactivationId: string | null;

  mode: EventDetailsMode;

  isReactivation: boolean;

  reactivation: EventReactivation | null;

  reviewStatus: string | null;

  reviewRejectionReason: string | null;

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

  mode?: EventDetailsMode;

  token?: string | null;

  children: ReactNode;
}

// ============================================
// CREATE CONTEXT
// ============================================

const EventDetailsContext =
  createContext<
    EventDetailsContextType | undefined
  >(undefined);

// ============================================
// CONTEXT PROVIDER
// ============================================

export function EventDetailsProvider({
  eventId,
  mode = "event",
  token,
  children,
}: EventDetailsProviderProps) {
  // ==========================================
  // STATES
  // ==========================================

  const [event, setEvent] =
    useState<EventDetails | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [reviewLoading, setReviewLoading] =
    useState<ReviewStatus | null>(null);

  const [notification, setNotification] =
    useState<EventNotification | null>(null);

  // ==========================================
  // EVENT MODE
  // ==========================================

  const isReactivation =
    mode === "reactivation";

  const reactivation =
    isReactivation
      ? event?.reactivation ?? null
      : null;

  // ==========================================
  // IDS
  // ==========================================

  const originalEventId =
    isReactivation
      ? reactivation?.eventId ??
        event?.id ??
        null
      : eventId;

  const reactivationId =
    isReactivation
      ? eventId
      : null;

  // ==========================================
  // REVIEW STATUS
  // ==========================================

  const reviewStatus = isReactivation
    ? reactivation?.status ??
      event?.reactivationStatus ??
      null
    : event?.status ?? null;

  const reviewRejectionReason =
    isReactivation
      ? reactivation?.rejectionReason ?? null
      : event?.rejectionReason ?? null;

  // ==========================================
  // REFS
  // ==========================================

  const abortControllerRef =
    useRef<AbortController | null>(null);

  const mutationRef = useRef(false);

  const mountedRef = useRef(true);

  // ==========================================
  // CLEAR NOTIFICATION
  // ==========================================

  const clearNotification = useCallback(() => {
    setNotification(null);
  }, []);

  // ==========================================
  // FETCH DETAILS
  // ==========================================

  const fetchEventDetails = useCallback(
    async (): Promise<void> => {
      if (!mountedRef.current) return;

      if (!eventId.trim()) {
        setError(
          isReactivation
            ? "Reactivation ID is required."
            : "Event ID is required.",
        );

        setLoading(false);

        return;
      }

      abortControllerRef.current?.abort();

      const controller = new AbortController();

      abortControllerRef.current = controller;

      try {
        setLoading(true);

        setError(null);

        const response =
          await getEventDetailsApi(
            eventId,
            controller.signal,
            mode,
            token,
          );

        if (
          controller.signal.aborted ||
          !mountedRef.current ||
          abortControllerRef.current !== controller
        ) {
          return;
        }

        setEvent(response);

        console.log("[EVENT DETAILS] Success:", {
          mode,

          eventId: response.id,

          eventDurationType:
            response.eventDurationType,

          eventStatus: response.status,

          reactivationId:
            response.reactivationId,

          reactivationStatus:
            response.reactivationStatus,
        });
      } catch (err: unknown) {
        if (
          controller.signal.aborted ||
          !mountedRef.current ||
          abortControllerRef.current !== controller
        ) {
          return;
        }

        const message = getApiError(err);

        setError(message);

        console.error(
          "[EVENT DETAILS] Error:",
          message,
        );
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
    },
    [
      eventId,
      mode,
      isReactivation,
      token,
    ],
  );

  // ==========================================
  // REVIEW EVENT / REACTIVATION
  // ==========================================

  const reviewEvent = useCallback(
    async (
      input: ReviewEventInput,
    ): Promise<boolean> => {
      if (
        mutationRef.current ||
        !mountedRef.current ||
        loading ||
        error
      ) {
        return false;
      }

      const reviewId =
        isReactivation
          ? reactivationId
          : originalEventId;

      if (!reviewId) {
        setNotification({
          type: "error",
          message: "Review ID is missing.",
        });

        return false;
      }

      // ======================================
      // VALIDATE CURRENT STATUS
      // ======================================

      const canReview =
        reviewStatus === "SUBMITTED" ||
        reviewStatus === "UNDER_REVIEW";

      if (!canReview) {
        setNotification({
          type: "error",

          message:
            "Review actions are not available for the current status.",
        });

        return false;
      }

      if (
        input.status === "UNDER_REVIEW" &&
        reviewStatus !== "SUBMITTED"
      ) {
        setNotification({
          type: "error",

          message:
            "Only submitted requests can be moved under review.",
        });

        return false;
      }

      // ======================================
      // VALIDATE PAYLOAD
      // ======================================

      let payload: ReviewEventInput;

      if (input.status === "REJECTED") {
        const rejectionReason =
          input.rejectionReason.trim();

        if (!rejectionReason) {
          setNotification({
            type: "error",

            message:
              "Please enter a rejection reason.",
          });

          return false;
        }

        payload = {
          status: "REJECTED",
          rejectionReason,
        };
      } else {
        payload = {
          status: input.status,
        };
      }

      mutationRef.current = true;

      try {
        setReviewLoading(input.status);

        setNotification(null);

        const response =
          await reviewEventApi(
            reviewId,
            payload,
            mode,
            token,
          );

        if (!mountedRef.current) {
          return true;
        }

        // ====================================
        // SUCCESS NOTIFICATION
        // ====================================

        const entityName =
          isReactivation
            ? "Reactivation request"
            : "Event";

        const successMessages: Record<
          ReviewStatus,
          string
        > = {
          APPROVED:
            `${entityName} approved successfully.`,

          UNDER_REVIEW:
            `${entityName} moved under review successfully.`,

          REJECTED:
            `${entityName} rejected successfully.`,
        };

        setNotification({
          type: "success",

          message:
            response.message ||
            successMessages[input.status],
        });

        // Refresh actual backend data

        await fetchEventDetails();

        return true;
      } catch (err: unknown) {
        const message = getApiError(err);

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
    [
      mode,
      token,
      isReactivation,
      reactivationId,
      originalEventId,
      reviewStatus,
      loading,
      error,
      fetchEventDetails,
    ],
  );

  // ==========================================
  // INITIAL FETCH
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

        originalEventId,

        reactivationId,

        mode,

        isReactivation,

        reactivation,

        reviewStatus,

        reviewRejectionReason,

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
        originalEventId,
        reactivationId,
        mode,
        isReactivation,
        reactivation,
        reviewStatus,
        reviewRejectionReason,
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

  if (!context) {
    throw new Error(
      "useEventDetails must be used within an EventDetailsProvider",
    );
  }

  return context;
}