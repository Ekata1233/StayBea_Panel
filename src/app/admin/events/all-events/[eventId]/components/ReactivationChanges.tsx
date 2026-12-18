"use client";

import {
  RefreshCw,
  CalendarDays,
  CalendarClock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Clock3,
} from "lucide-react";

import {
  useEventDetails,
} from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  Field,
  FieldGrid,
  StatusBadge,
  formatDateTime,
} from "./EventDetailsUI";

import type {
  EventDate,
  ReactivationProposedDate,
} from "../types/eventDetails.types";

// ============================================
// DATE FORMAT
// ============================================

function dateText(
  value?: string | null,
  timezone = "Asia/Kolkata",
) {
  if (!value) return "—";

  return formatDateTime(value, timezone);
}

// ============================================
// SCHEDULE CARD
// ============================================

function ScheduleCard({
  date,
  type,
}: {
  date: EventDate | ReactivationProposedDate;

  type: "original" | "proposed" | "published";
}) {
  const timezone =
    date.timezone || "Asia/Kolkata";

  const styles = {
    original:
      "border-[#e8e3de] bg-[#fafafa]",

    proposed:
      "border-amber-200 bg-amber-50/50",

    published:
      "border-green-200 bg-green-50/50",
  };

  return (
    <div
      className={`space-y-4 rounded-xl border p-4 ${styles[type]}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-[#e83e68]" />

          <span className="text-sm font-bold">
            {date.isPrimary
              ? "Primary date"
              : "Additional date"}
          </span>
        </div>

        {type === "proposed" ? (
          <span className="rounded-lg bg-amber-100 px-2 py-1 text-xs font-bold text-amber-800">
            Proposed
          </span>
        ) : (
          "status" in date && (
            <StatusBadge status={date.status} />
          )
        )}
      </div>

      <FieldGrid>
        <Field
          label="Start date & time"
          value={dateText(
            date.startDateTime,
            timezone,
          )}
        />

        <Field
          label="End date & time"
          value={dateText(
            date.endDateTime,
            timezone,
          )}
        />

        <Field
          label="Gate opens at"
          value={dateText(
            date.gateOpensAt,
            timezone,
          )}
        />

        <Field
          label="Timezone"
          value={timezone}
        />

        {"isBookingEnabled" in date && (
          <Field
            label="Booking enabled"
            value={date.isBookingEnabled}
          />
        )}

        {"bookingOpensAt" in date &&
          date.bookingOpensAt && (
            <Field
              label="Booking opens"
              value={dateText(
                date.bookingOpensAt,
                timezone,
              )}
            />
          )}

        {"bookingClosesAt" in date &&
          date.bookingClosesAt && (
            <Field
              label="Booking closes"
              value={dateText(
                date.bookingClosesAt,
                timezone,
              )}
            />
          )}
      </FieldGrid>
    </div>
  );
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function ReactivationChanges() {
  const {
    event,
    isReactivation,
    reactivation,
    reviewStatus,
  } = useEventDetails();

  if (
    !isReactivation ||
    !event ||
    !reactivation
  ) {
    return null;
  }

  const originalDates =
    event.originalDates ?? [];

  const proposedDates =
    event.proposedDates ?? [];

  const publishedDates =
    event.publishedDates ?? [];

  return (
    <Section
      title="Event Reactivation"
      subtitle="Review the reactivation request and updated event schedule."
    >
      <div className="space-y-5">
        {/* REACTIVATION OVERVIEW */}

        <Surface className="overflow-hidden">
          <div className="border-b border-[#f4dce4] bg-[#fff3f7] p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="rounded-2xl bg-[#fce3eb] p-4 text-[#e83e68]">
                <RefreshCw className="h-7 w-7" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold">
                  Reactivation request
                </h3>

                <p className="mt-1 text-sm text-[#85817d]">
                  {event.title}
                </p>
              </div>

              <StatusBadge
                status={
                  reviewStatus ?? "UNKNOWN"
                }
              />
            </div>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            {/* STATUS TRANSITION */}

            <div className="grid grid-cols-1 items-center gap-3 rounded-xl border border-[#e8e3de] bg-[#fafafa] p-4 sm:grid-cols-[1fr_auto_1fr]">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Previous event status
                </p>

                <StatusBadge
                  status={
                    reactivation.previousEventStatus
                  }
                />
              </div>

              <ArrowRight className="hidden h-5 w-5 text-gray-400 sm:block" />

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Reactivation status
                </p>

                <StatusBadge
                  status={reactivation.status}
                />
              </div>
            </div>

            {/* REQUEST INFORMATION */}

            <FieldGrid>
              <Field
                label="Reactivation ID"
                value={reactivation.id}
              />

              <Field
                label="Original event ID"
                value={reactivation.eventId}
              />

              <Field
                label="Current event status"
                value={event.status}
              />

              <Field
                label="Event type"
                value={
                  event.eventDurationType ===
                  "MULTI_DAY"
                    ? "Multi-day trip"
                    : "Single-day event"
                }
              />

              <Field
                label="Created at"
                value={dateText(
                  reactivation.createdAt,
                )}
              />

              <Field
                label="Submitted at"
                value={dateText(
                  reactivation.submittedAt,
                )}
              />

              <Field
                label="Reviewed at"
                value={dateText(
                  reactivation.reviewedAt,
                )}
              />

              <Field
                label="Approved at"
                value={dateText(
                  reactivation.approvedAt,
                )}
              />

              <Field
                label="Published at"
                value={dateText(
                  reactivation.publishedAt,
                )}
              />

              <Field
                label="Rejected at"
                value={dateText(
                  reactivation.rejectedAt,
                )}
              />

              <Field
                label="Last updated"
                value={dateText(
                  reactivation.updatedAt,
                )}
              />

              {reactivation.pausedAt && (
                <Field
                  label="Paused at"
                  value={dateText(
                    reactivation.pausedAt,
                  )}
                />
              )}

              {reactivation.expiredAt && (
                <Field
                  label="Expired at"
                  value={dateText(
                    reactivation.expiredAt,
                  )}
                />
              )}

              {reactivation.completedAt && (
                <Field
                  label="Completed at"
                  value={dateText(
                    reactivation.completedAt,
                  )}
                />
              )}

              {reactivation.cancelledAt && (
                <Field
                  label="Cancelled at"
                  value={dateText(
                    reactivation.cancelledAt,
                  )}
                />
              )}
            </FieldGrid>

            {/* REJECTION REASON */}

            {reactivation.rejectionReason && (
              <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />

                <div>
                  <p className="text-sm font-bold text-red-700">
                    Rejection reason
                  </p>

                  <p className="mt-1 text-sm text-red-600">
                    {reactivation.rejectionReason}
                  </p>
                </div>
              </div>
            )}

            {reactivation.pauseReason && (
              <Field
                label="Pause reason"
                value={reactivation.pauseReason}
              />
            )}

            {reactivation.cancellationReason && (
              <Field
                label="Cancellation reason"
                value={
                  reactivation.cancellationReason
                }
              />
            )}
          </div>
        </Surface>

        {/* ORIGINAL VS PROPOSED SCHEDULE */}

        <Surface className="space-y-5 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#fce3eb] p-3 text-[#e83e68]">
              <CalendarClock className="h-6 w-6" />
            </div>

            <div>
              <h3 className="font-bold">
                Event schedule comparison
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Compare existing dates with the
                requested reactivation schedule.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {/* ORIGINAL DATES */}

            <div className="min-w-0 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold">
                  Original event dates
                </h4>

                <span className="rounded-lg bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-600">
                  {originalDates.length} dates
                </span>
              </div>

              {originalDates.length > 0 ? (
                originalDates.map((date) => (
                  <ScheduleCard
                    key={date.id}
                    date={date}
                    type="original"
                  />
                ))
              ) : (
                <div className="rounded-xl border border-dashed p-5 text-center text-sm text-gray-500">
                  Original event dates are unavailable.
                </div>
              )}
            </div>

            {/* PROPOSED DATES */}

            <div className="min-w-0 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold">
                  Proposed reactivation dates
                </h4>

                <span className="rounded-lg bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700">
                  {proposedDates.length} dates
                </span>
              </div>

              {proposedDates.length > 0 ? (
                proposedDates.map((date) => (
                  <ScheduleCard
                    key={date.id}
                    date={date}
                    type="proposed"
                  />
                ))
              ) : (
                <div className="rounded-xl border border-dashed p-5 text-center text-sm text-gray-500">
                  No proposed dates available.
                </div>
              )}
            </div>
          </div>
        </Surface>

        {/* PUBLISHED DATES */}

        <Surface className="space-y-4 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div
              className={`rounded-xl p-3 ${
                publishedDates.length
                  ? "bg-green-100 text-green-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {publishedDates.length ? (
                <CheckCircle2 className="h-6 w-6" />
              ) : (
                <Clock3 className="h-6 w-6" />
              )}
            </div>

            <div>
              <h3 className="font-bold">
                Published reactivation dates
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Dates published through this
                reactivation request.
              </p>
            </div>
          </div>

          {publishedDates.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {publishedDates.map((date) => (
                <ScheduleCard
                  key={date.id}
                  date={date}
                  type="published"
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              No dates have been published through
              this reactivation request yet.
            </div>
          )}
        </Surface>
      </div>
    </Section>
  );
}