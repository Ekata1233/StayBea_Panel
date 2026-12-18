"use client";

import type { EventDurationType } from "../eventFilters";

import {
  bookedSeats,
  formatEntry,
  seatCapacity,
  type Listing,
} from "../listings";

import TrendingToggle from "./TrendingToggle";

// ======================================================
// EVENT STATUS STYLES
// ======================================================

const statusStyle: Record<string, string | undefined> = {
  Draft: "bg-[#f1efec] text-[#625c56]",

  Submitted: "bg-blue-50 text-blue-700",

  "Under review": "bg-amber-50 text-amber-700",

  "Under Review": "bg-amber-50 text-amber-700",

  "In review": "bg-[#fff3d9] text-[#785819]",

  Approved: "bg-teal-50 text-teal-700",

  Published: "bg-green-50 text-green-700",

  Rejected: "bg-red-50 text-red-700",

  Paused: "bg-orange-50 text-orange-700",

  Scheduled: "bg-indigo-50 text-indigo-700",

  Cancelled: "bg-red-50 text-red-700",

  Completed: "bg-emerald-50 text-emerald-700",

  Expired: "bg-gray-100 text-gray-600",

  "On sale": "bg-[#e3f6ed] text-[#216b4a]",

  "Sold out": "bg-[#eee8fc] text-[#6446b6]",

  "Changes requested": "bg-[#fce9ee] text-[#a12d4c]",
};

// ======================================================
// EVENT DATE STATUS STYLES
// ======================================================

const dateStatusStyle: Record<string, string> = {
  SCHEDULED: "bg-indigo-50 text-indigo-700",

  CANCELLED: "bg-red-50 text-red-700",

  COMPLETED: "bg-emerald-50 text-emerald-700",

  EXPIRED: "bg-gray-100 text-gray-600",
};

// ======================================================
// FORMAT STATUS LABEL
// ======================================================

function formatStatusLabel(status: string) {
  return status
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/^./, (letter) => letter.toUpperCase());
}

// ======================================================
// BOOKING BREAKDOWN
// EXISTING LOGIC UNCHANGED
// ======================================================

function BookingBreakdown({
  listing,
}: {
  listing: Listing;
}) {
  const booked = bookedSeats(listing);

  const capacity = seatCapacity(listing);

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-center gap-2 whitespace-nowrap font-bold">

        {booked != null &&
        capacity != null &&
        capacity > 0 ? (
          <progress
            aria-label="Seats booked"
            className="
              h-2 w-16 overflow-hidden rounded-full
              bg-[#eeeae3]
              [&::-moz-progress-bar]:bg-[#d75076]
              [&::-webkit-progress-bar]:bg-[#eeeae3]
              [&::-webkit-progress-value]:rounded-full
              [&::-webkit-progress-value]:bg-gradient-to-r
              [&::-webkit-progress-value]:from-[#f492ad]
              [&::-webkit-progress-value]:to-[#d75076]
            "
            value={Math.min(booked, capacity)}
            max={capacity}
          />
        ) : (
          <span
            aria-hidden="true"
            className="h-2 w-16 rounded-full bg-[#eeeae3]"
          />
        )}

        {booked ?? "—"}/{capacity ?? "—"}

        {(listing.waitlist ?? 0) > 0 && (
          <span className="rounded-lg bg-[#fff3d9] px-2 py-0.5 text-xs text-[#785819]">
            +{listing.waitlist} waitlist
          </span>
        )}
      </div>

      <div className="whitespace-nowrap text-xs text-[#68635e]">

        <span
          className="text-[#aa3f5d]"
          aria-label={`Women: ${
            listing.women ?? "—"
          } of ${listing.womenCapacity ?? "—"}`}
        >
          ♀ {listing.women ?? "—"}/
          {listing.womenCapacity ?? "—"}
        </span>

        {" · "}

        <span
          className="text-[#36658c]"
          aria-label={`Men: ${
            listing.men ?? "—"
          } of ${listing.menCapacity ?? "—"}`}
        >
          ♂ {listing.men ?? "—"}/
          {listing.menCapacity ?? "—"}
        </span>

      </div>
    </div>
  );
}

// ======================================================
// EVENT STATUS BADGE
// ======================================================

function EventStatusBadge({
  listing,
}: {
  listing: Listing;
}) {
  const eventDateStatus =
    listing.eventDateStatus?.toUpperCase();

  // ==========================================
  // PRIORITY EVENT DATE STATUSES
  // ==========================================

  const dateStatusLabels: Record<string, string> = {
    CANCELLED: "Cancelled",
    COMPLETED: "Completed",
    EXPIRED: "Expired",
  };

  // ==========================================
  // RESOLVE SINGLE DISPLAY STATUS
  // ==========================================

  const displayStatus =
    (eventDateStatus
      ? dateStatusLabels[eventDateStatus]
      : undefined) ??
    listing.status;

  // ==========================================
  // STATUS STYLE
  // ==========================================

  const style =
    statusStyle[displayStatus] ??
    "bg-gray-100 text-gray-600";

  // ==========================================
  // DISPLAY ONLY ONE BADGE
  // ==========================================

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        whitespace-nowrap rounded-lg
        px-2.5 py-1.5
        text-xs font-semibold
        ${style}
      `}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />

      {displayStatus}
    </span>
  );
}

// ======================================================
// COMPONENT PROPS
// ======================================================

interface EventsTableProps {
  rows: Listing[];

  onManage: (row: Listing) => void;

  onReset: () => void;

  duration: EventDurationType | "ALL";

  onTrendingUpdated: (
    eventId: string,
    value: boolean,
  ) => void;

  authHeaders?: HeadersInit;
}

// ======================================================
// EVENTS TABLE
// ======================================================

export function EventsTable({
  rows,
  onManage,
  onReset,
  duration,
  onTrendingUpdated,
  authHeaders,
}: EventsTableProps) {

  const showTrending = duration === "ALL" || duration === "SINGLE_DAY" || duration === "MULTI_DAY";

  // DYNAMIC COLUMN COUNT

  const totalColumns =
    showTrending ? 8 : 7;

  return (
    <div
      role="region"
      aria-label="Event and trip listings"
      tabIndex={0}
      className="overflow-x-auto border-t border-[#e9e5df]"
    >
      <table
        className={`
          w-full text-left text-sm
          ${
            showTrending
              ? "min-w-[1100px]"
              : "min-w-[920px]"
          }
        `}
      >

        {/* ========================================== */}
        {/* TABLE HEADER */}
        {/* ========================================== */}

        <thead className="bg-[#f4f1ea] text-xs uppercase tracking-wider text-[#6c645b]">

          <tr>

            {[
              "Listing",
              "City & host",
              "When & where",
              "Entry",
              "Seats · women / men",
              "Status",
            ].map((heading) => (
              <th
                scope="col"
                key={heading}
                className="px-4 py-4 first:pl-5"
              >
                {heading}
              </th>
            ))}

            {/* NEW TRENDING COLUMN */}

            {showTrending && (
              <th
                scope="col"
                className="whitespace-nowrap px-4 py-4"
              >
                Trending
              </th>
            )}

            {/* ACTION COLUMN */}

            <th scope="col" className="px-4">
              <span className="sr-only">
                Actions
              </span>
            </th>

          </tr>

        </thead>

        {/* ========================================== */}
        {/* TABLE BODY */}
        {/* ========================================== */}

        <tbody className="divide-y divide-[#eeebe5]">

          {rows.map((row) => (
            <tr
              key={row.id}
              className="hover:bg-[#fdfbf8]"
            >

              {/* ================================== */}
              {/* LISTING */}
              {/* ================================== */}

              <th
                scope="row"
                className="px-4 py-4 pl-5 text-left font-normal"
              >
                <div className="flex min-w-[215px] items-center gap-3">

                  <span
                    aria-hidden="true"
                    className="
                      grid h-11 w-11 shrink-0
                      place-items-center rounded-xl
                      bg-[#fce8ee] text-xl
                    "
                  >
                    {row.icon}
                  </span>

                  <div>

                    <div className="font-bold">
                      {row.title}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#68635e]">

                      <span>
                        {row.id} · {row.format}
                      </span>

                      <span
                        className={`
                          rounded-md px-1.5 py-0.5
                          font-bold
                          ${
                            row.source === "Welvors"
                              ? "bg-[#fce8ee] text-[#a73555]"
                              : "bg-[#eee8fc] text-[#6446b6]"
                          }
                        `}
                      >
                        {row.source === "Welvors"
                          ? "✦ Welvors"
                          : row.source}
                      </span>

                    </div>

                  </div>

                </div>
              </th>

              {/* ================================== */}
              {/* CITY & HOST */}
              {/* ================================== */}

              <td className="px-4 py-4">

                <span className="inline-block whitespace-nowrap rounded-lg bg-[#fff3d9] px-2 py-1 text-xs font-bold text-[#785819]">

                  <span aria-hidden="true">
                    📍{" "}
                  </span>

                  {row.city || "—"}

                </span>

                <div className="mt-1 text-xs text-[#68635e]">
                  {row.host}
                </div>

              </td>

              {/* ================================== */}
              {/* WHEN & WHERE */}
              {/* ================================== */}

              <td className="px-4 py-4">

                <div className="whitespace-nowrap font-bold">
                  {row.when}
                </div>

                <div className="mt-1 text-xs text-[#68635e]">
                  {row.venue}
                </div>

              </td>

              {/* ================================== */}
              {/* ENTRY PRICE */}
              {/* ================================== */}

              <td className="whitespace-nowrap px-4 py-4 font-bold">
                {formatEntry(row.price)}
              </td>

              {/* ================================== */}
              {/* BOOKING BREAKDOWN */}
              {/* ================================== */}

              <td className="px-4 py-4">

                <BookingBreakdown
                  listing={row}
                />

              </td>

              {/* ================================== */}
              {/* EVENT STATUS & DATE STATUS */}
              {/* ================================== */}

              <td className="px-4 py-4">

                <EventStatusBadge
                  listing={row}
                />

              </td>

              {/* ================================== */}
              {/* NEW TRENDING TOGGLE */}
              {/* ONLY SINGLE DAY EVENTS */}
              {/* ================================== */}

              {showTrending && (
                <td className="px-4 py-4">

                  <TrendingToggle
                      eventId={row.id}
                      isTrending={row.isTrending}
                      authHeaders={authHeaders}
                      onUpdated={onTrendingUpdated}
                    />

                </td>
              )}

              {/* ================================== */}
              {/* MANAGE BUTTON */}
              {/* EXISTING LOGIC UNCHANGED */}
              {/* ================================== */}

              <td className="py-4 pl-2 pr-5 text-right">

                <button
                  type="button"
                  aria-label={`Manage ${row.title}`}
                  onClick={() => onManage(row)}
                  className="
                    rounded-xl border border-[#e7e1d8]
                    px-3 py-2 font-bold
                    hover:bg-[#f5f2ec]
                  "
                >
                  Manage
                </button>

              </td>

            </tr>
          ))}

          {/* ====================================== */}
          {/* EMPTY STATE */}
          {/* ====================================== */}

          {rows.length === 0 && (
            <tr>

              <td
                colSpan={totalColumns}
                className="px-5 py-12 text-center"
              >

                <p className="font-semibold">
                  No listings match your filters.
                </p>

                <button
                  type="button"
                  className="mt-2 font-semibold text-[#a73555] underline"
                  onClick={onReset}
                >
                  Clear filters
                </button>

              </td>

            </tr>
          )}

        </tbody>

      </table>
    </div>
  );
}