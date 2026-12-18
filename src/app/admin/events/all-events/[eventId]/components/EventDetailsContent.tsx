"use client";

import Link from "next/link";

import {
  ArrowLeft,
  AlertCircle,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";

import {
  useEventDetails,
} from "@/context/EventDetailsContext";

import EventDetailsHeader from "./EventDetailsHeader";
import EventQuickInfo from "./EventQuickInfo";
import EventPricing from "./EventPricing";
import EventReviewActions from "./EventReviewActions";

import ReactivationChanges from "./ReactivationChanges";

import SingleDayEventDetails from "./single-day/SingleDayEventDetails";
import MultiDayEventDetails from "./trip/MultiDayEventDetails";

import {
  StatusBadge,
  Section,
  Surface,
  Field,
  FieldGrid,
  formatDateTime,
  JsonDetails,
} from "./EventDetailsUI";

// ============================================
// EVENT DETAILS CONTENT
// ============================================

export default function EventDetailsContent() {
  const {
    event,

    isReactivation,

    reviewStatus,

    loading,

    error,

    notification,

    clearNotification,

    fetchEventDetails,
  } = useEventDetails();

  const backUrl =
    "/admin/events/all-events";

  // ==========================================
  // LOADING
  // ==========================================

  if (loading && !event) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#fafafa]">
        <Loader2 className="h-9 w-9 animate-spin text-[#e83e68]" />

        <p className="mt-4 text-sm text-gray-500">
          {isReactivation
            ? "Loading reactivation details..."
            : "Loading event details..."}
        </p>
      </div>
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================

  if (!event) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5">
        <AlertCircle className="h-12 w-12 text-red-500" />

        <h2 className="mt-4 text-xl font-bold">
          {isReactivation
            ? "Unable to load reactivation"
            : "Unable to load event"}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error ||
            "Event details are unavailable."}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={backUrl}
            className="rounded-xl border px-5 py-3 text-sm font-semibold"
          >
            Back to events
          </Link>

          <button
            type="button"
            onClick={() =>
              void fetchEventDetails()
            }
            className="rounded-xl bg-[#e83e68] px-5 py-3 text-sm font-semibold text-white"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // EVENT TYPE
  // ==========================================

  const isMultiDay =
    event.eventDurationType === "MULTI_DAY";

  // ==========================================
  // CURRENT REVIEW STATUS
  // ==========================================

  const displayStatus = isReactivation
    ? reviewStatus ?? "UNKNOWN"
    : event.status;

  // ==========================================
  // MAIN PAGE
  // ==========================================

  return (
    <main className="min-h-screen min-w-0 bg-[#fafafa] text-[#181818]">
      {/* ADMIN HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8e3de] bg-white px-4 py-4 sm:px-6">
        <Link
          href={backUrl}
          className="inline-flex items-center gap-2 text-sm font-semibold transition hover:text-[#e83e68]"
        >
          <ArrowLeft className="h-4 w-4" />

          Back to events &amp; trips
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          {isReactivation && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#fce3eb] px-3 py-1.5 text-xs font-bold text-[#b93f62]">
              <RefreshCw className="h-3.5 w-3.5" />

              Reactivation
            </span>
          )}

          <StatusBadge
            status={displayStatus}
          />

          <button
            type="button"
            disabled={loading}
            onClick={() =>
              void fetchEventDetails()
            }
            aria-label="Refresh event details"
            className="rounded-lg border p-2.5 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                loading
                  ? "animate-spin"
                  : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* NOTIFICATION */}

      {notification && (
        <div
          role="status"
          className={`fixed right-5 top-20 z-50 flex max-w-[90vw] items-center gap-4 rounded-xl border p-4 shadow-lg ${
            notification.type === "success"
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          <p className="text-sm font-medium">
            {notification.message}
          </p>

          <button
            type="button"
            onClick={clearNotification}
            aria-label="Close notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* EXISTING HERO CAROUSEL */}

      <EventDetailsHeader key={event.id} />

      {/* PAGE CONTENT */}

      <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-5 sm:px-6 lg:px-8">
        {/* ERROR MESSAGE */}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* REACTIVATION INFORMATION */}

        {isReactivation && (
          <ReactivationChanges />
        )}

        {/* DATE, TIME, LOCATION, CAPACITY */}

        <EventQuickInfo />

        {/* SINGLE DAY / MULTI DAY DETAILS */}

        {isMultiDay ? (
          <MultiDayEventDetails
            key={event.id}
          />
        ) : (
          <SingleDayEventDetails
            key={event.id}
          />
        )}

        {/* ADMIN PRICING */}

        <EventPricing />

        {/* NORMAL EVENT SCHEDULE */}

        {!isReactivation && (
          <Section title="Event Schedule">
            <Surface className="space-y-3 p-4">
              {event.dates?.length ? (
                event.dates.map((date) => (
                  <div
                    key={date.id}
                    className="space-y-3 rounded-xl border border-[#e8e3de] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold">
                        {date.isPrimary
                          ? "Primary event date"
                          : "Additional event date"}
                      </span>

                      <StatusBadge
                        status={date.status}
                      />
                    </div>

                    <FieldGrid>
                      <Field
                        label="Start date"
                        value={formatDateTime(
                          date.startDateTime,
                          date.timezone ||
                            "Asia/Kolkata",
                        )}
                      />

                      <Field
                        label="End date"
                        value={formatDateTime(
                          date.endDateTime,
                          date.timezone ||
                            "Asia/Kolkata",
                        )}
                      />

                      <Field
                        label="Gate opens at"
                        value={
                          date.gateOpensAt
                            ? formatDateTime(
                                date.gateOpensAt,
                                date.timezone ||
                                  "Asia/Kolkata",
                              )
                            : "Not provided"
                        }
                      />

                      <Field
                        label="Booking enabled"
                        value={
                          date.isBookingEnabled
                        }
                      />
                    </FieldGrid>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">
                  No scheduled event dates
                  available.
                </p>
              )}
            </Surface>
          </Section>
        )}

        {/* RATINGS & REVIEWS */}

        <Section title="Ratings & Reviews">
          <Surface className="space-y-4 p-5">
            <FieldGrid>
              <Field
                label="Average rating"
                value={
                  event.averageRating ?? 0
                }
              />

              <Field
                label="Total reviews"
                value={
                  event.totalReviews ?? 0
                }
              />

              <Field
                label="Total likes"
                value={
                  event.totalLikes ?? 0
                }
              />

              <Field
                label="Published at"
                value={
                  event.publishedAt
                    ? formatDateTime(
                        event.publishedAt,
                      )
                    : "Not published or unavailable"
                }
              />
            </FieldGrid>

            <JsonDetails
              items={
                event.ratingAndReviews?.reviews
              }
            />
          </Surface>
        </Section>

        {/* ADMIN REVIEW ACTIONS */}

        <EventReviewActions />
      </div>
    </main>
  );
}