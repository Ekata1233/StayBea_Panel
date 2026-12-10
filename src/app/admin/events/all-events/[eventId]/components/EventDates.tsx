"use client";

import { CalendarDays } from "lucide-react";


import {
  SectionCard,
  Field,
  FieldGrid,
  StatusBadge,
  EmptyState,
  formatDateTime,
} from "./EventDetailsUI";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function EventDates() {
  const { event } = useEventDetails();

  if (!event) return null;

  const dates = [...(event.dates ?? [])].sort(
    (a, b) =>
      Number(b.isPrimary) -
        Number(a.isPrimary) ||
      a.startDateTime.localeCompare(
        b.startDateTime,
      ),
  );

  return (
    <SectionCard
      title="Event dates & timings"
      subtitle={`${dates.length} scheduled date(s)`}
      icon={CalendarDays}
    >
      {!dates.length && (
        <EmptyState message="No event dates have been scheduled." />
      )}

      {dates.map((date, index) => {
        const timezone =
          date.timezone || "Asia/Kolkata";

        return (
          <div
            key={date.id}
            className="space-y-4 rounded-xl border border-[#e9e5df] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold">
                  Date {index + 1}
                </h3>

                {date.isPrimary && (
                  <span className="rounded-lg bg-[#eee8fc] px-2.5 py-1 text-xs font-semibold text-[#6446b6]">
                    Primary
                  </span>
                )}

                {date.isMoreDate && (
                  <span className="rounded-lg bg-[#f4f1ea] px-2.5 py-1 text-xs">
                    Additional date
                  </span>
                )}
              </div>

              <StatusBadge status={date.status} />
            </div>

            <FieldGrid>
              <Field
                label="Start date & time"
                value={formatDateTime(
                  date.startDateTime,
                  timezone,
                )}
              />

              <Field
                label="End date & time"
                value={formatDateTime(
                  date.endDateTime,
                  timezone,
                )}
              />

              <Field
                label="Gate opens at"
                value={formatDateTime(
                  date.gateOpensAt,
                  timezone,
                )}
              />

              <Field
                label="Timezone"
                value={timezone}
              />

              <Field
                label="Booking opens at"
                value={formatDateTime(
                  date.bookingOpensAt,
                  timezone,
                )}
              />

              <Field
                label="Booking closes at"
                value={formatDateTime(
                  date.bookingClosesAt,
                  timezone,
                )}
              />

              <Field
                label="Booking enabled"
                value={
                  date.isBookingEnabled
                    ? "Yes"
                    : "No"
                }
              />

              <Field
                label="Date-specific capacity"
                value={
                  date.totalGuestCapacity ??
                  "Not specified"
                }
              />
            </FieldGrid>

            <p className="break-all text-xs text-[#9c948b]">
              Date ID: {date.id}
            </p>
          </div>
        );
      })}
    </SectionCard>
  );
}