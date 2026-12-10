"use client";


import { useEventDetails } from "@/context/EventDetailsContext";
import {
  Section,
  Surface,
  formatLabel,
} from "./EventDetailsUI";

export default function EventBookingSummary() {
  const { event } = useEventDetails();

  if (!event) return null;

  const booking = event.bookingSummary;

  if (!booking) {
    return (
      <Section title="Who's Joining? 👀">
        <Surface className="p-4 text-sm text-[#85817d]">
          Seat availability is unavailable for this event.
        </Surface>
      </Section>
    );
  }

  const tickets = (booking.ticketAvailability || [])
    .filter((ticket) => ticket.isAllowed);

  return (
    <Section title="Who's Joining? 👀">
      <Surface className="space-y-4 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-[#85817d]">
            Seat availability
          </p>

          <p className="text-xs font-bold">
            {booking.totalAvailableSeats} seats available
          </p>
        </div>

        {tickets.map((ticket, index) => (
          <div
            key={ticket.ticketType}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  [
                    "bg-[#e5ebff]",
                    "bg-[#fce3eb]",
                    "bg-[#eee8fc]",
                  ][index % 3]
                }`}
              >
                {ticket.icon}
              </div>

              <span className="text-sm font-semibold">
                {ticket.label} · {ticket.displayLabel}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium">
                {ticket.availabilityLabel}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                  ticket.status === "OPEN"
                    ? "bg-[#e5f5ed] text-[#16834d]"
                    : "bg-[#fdf0df] text-[#a36b17]"
                }`}
              >
                {formatLabel(ticket.status)}
              </span>
            </div>
          </div>
        ))}

        {booking.balanceNote && (
          <p className="rounded-xl bg-[#f7f6f4] p-3 text-xs text-[#85817d]">
            {booking.balanceNote}
          </p>
        )}
      </Surface>
    </Section>
  );
}