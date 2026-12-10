"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import type { Listing } from "../listings";

import { useEventsPage } from "../useEventsPage";

import {
  emptyFilters,
  EventsFilters,
  type Category,
} from "./EventsFilters";

import {
  EventsSummary,
  ReviewBanner,
} from "./EventsSummary";

import { EventsTable } from "./EventsTable";

import { ListingsPagination } from "./ListingsPagination";

// ============================================
// CATEGORY FILTERS
// ============================================

const categoryMatches: Record<
  Category,
  (row: Listing) => boolean
> = {
  All: () => true,

  Events: (row) =>
    row.kind === "Event",

  Trips: (row) =>
    row.kind === "Trip",

  "Partner App": (row) =>
    row.source === "Partner App",

  "Needs review": (row) =>
    row.source === "Partner App" &&
    row.status === "In review",
};

// ============================================
// EXPORT LISTINGS CSV
// ============================================

function exportListings(rows: Listing[]) {
  const records = [
    [
      "ID",
      "Title",
      "Format",
      "Source",
      "City",
      "Host",
      "When",
      "Venue",
      "Entry from (INR)",
      "Women booked",
      "Women capacity",
      "Men booked",
      "Men capacity",
      "Waitlist",
      "Status",
    ],

    ...rows.map((row) => [
      row.id,
      row.title,
      row.format,
      row.source,
      row.city,
      row.host,
      row.when,
      row.venue,
      row.price,
      row.women,
      row.womenCapacity,
      row.men,
      row.menCapacity,
      row.waitlist,
      row.status,
    ]),
  ];

  const csv = records
    .map((record) =>
      record
        .map((value) => {
          const text = String(value ?? "");

          // Prevent CSV formula injection
          const escaped =
            typeof value === "string" &&
            /^[\t\r\n]|^\s*[=+@-]/.test(text)
              ? "'" + text
              : text;

          return `"${escaped.replaceAll(
            '"',
            '""',
          )}"`;
        })
        .join(","),
    )
    .join("\r\n");

  const blob = new Blob(["\uFEFF", csv], {
    type: "text/csv;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "events-and-trips.csv";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

// ============================================
// MAIN DASHBOARD COMPONENT
// ============================================

export default function EventsDashboard() {
  const router = useRouter();

  // ==========================================
  // STATES
  // ==========================================

  const [category, setCategory] =
    useState<Category>("All");

  const [filters, setFilters] =
    useState(emptyFilters);

  const [page, setPage] = useState(1);

  // ==========================================
  // FETCH EVENT LISTINGS
  // ==========================================

  const {
    data,
    loading,
    retry,
  } = useEventsPage(page);

  const listings = data?.rows ?? [];

  // ==========================================
  // REVIEW COUNTS
  // ==========================================

  const pending = listings.filter(
    categoryMatches["Needs review"],
  ).length;

  const changes = listings.filter(
    (row) =>
      row.source === "Partner App" &&
      row.status === "Changes requested",
  ).length;

  // ==========================================
  // SEARCH QUERY
  // ==========================================

  const query = filters.query
    .trim()
    .toLowerCase();

  // ==========================================
  // FILTER LISTINGS
  // ==========================================

  const visibleRows = listings.filter(
    (row) => {
      const matchesCategory =
        categoryMatches[category](row);

      const matchesCity =
        !filters.city ||
        row.city === filters.city;

      const matchesFormat =
        !filters.format ||
        row.format === filters.format;

      const matchesStatus =
        !filters.status ||
        row.status === filters.status;

      const matchesSearch = [
        row.title,
        row.venue,
        row.id,
      ].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query),
      );

      return (
        matchesCategory &&
        matchesCity &&
        matchesFormat &&
        matchesStatus &&
        matchesSearch
      );
    },
  );

  // ==========================================
  // CHANGE CATEGORY & RESET FILTERS
  // ==========================================

  function showCategory(
    nextCategory: Category,
  ) {
    setCategory(nextCategory);

    setFilters(emptyFilters);
  }

  // ==========================================
  // MANAGE EVENT
  // ==========================================

  function handleManage(row: Listing) {
    if (!row.id) return;

    router.push(
      `/admin/events/all-events/${encodeURIComponent(
        row.id,
      )}`,
    );
  }

  // ==========================================
  // EXPORT FILTERED LISTINGS
  // ==========================================

  function handleExport() {
    if (!visibleRows.length) return;

    exportListings(visibleRows);
  }

  // ==========================================
  // RESET FILTERS
  // ==========================================

  function handleReset() {
    setCategory("All");

    setFilters(emptyFilters);
  }

  // ==========================================
  // RENDER DASHBOARD
  // ==========================================

  return (
    <div className="min-w-0 bg-[#faf8f4] text-[#25211e]">
      {/* ====================================
          PAGE HEADER
      ===================================== */}

      <header className="border-b border-[#ebe7df] px-4 py-4 sm:px-6">
        <h1 className="text-2xl font-bold leading-tight">
          Events &amp; trips
        </h1>

        <p className="mt-1 text-sm font-medium text-[#68635e]">
          Welvors-run and Partner App listings
        </p>
      </header>

      {/* ====================================
          MAIN CONTENT
      ===================================== */}

      <div className="space-y-5 px-4 py-4 sm:px-6">
        {/* REVIEW BANNER */}

        <ReviewBanner
          count={pending}
          changes={changes}
          onOpen={() =>
            showCategory("Needs review")
          }
        />

        {/* EVENT SUMMARY */}

        <EventsSummary
          rows={visibleRows}
          live={Boolean(data)}
        />

        {/* ==================================
            EVENT LISTINGS SECTION
        =================================== */}

        <section
          aria-label="Listings"
          className="overflow-hidden rounded-2xl border border-[#e9e5df] bg-white shadow-sm"
        >
          {/* EVENT FILTERS */}

          <EventsFilters
            category={category}
            onCategory={setCategory}
            filters={filters}
            onFilters={setFilters}
            rows={listings}
            pending={pending}
            onExport={handleExport}
            canExport={
              visibleRows.length > 0
            }
          />

          {/* ================================
              LOADING STATE
          ================================= */}

          {loading ? (
            <div
              role="status"
              className="border-t border-[#e9e5df] px-5 py-16 text-center"
            >
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#e9e5df] border-t-[#a73555]" />

              <p className="mt-4 text-sm font-medium text-[#68635e]">
                Loading event listings...
              </p>
            </div>
          ) : !data ? (
            /* ==============================
                API ERROR STATE
            =============================== */

            <div
              role="alert"
              className="border-t border-[#e9e5df] px-5 py-16 text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#fce9ee]">
                <span className="text-2xl">
                  ⚠️
                </span>
              </div>

              <h3 className="text-base font-bold text-[#a12d4c]">
                Unable to load event listings
              </h3>

              <p className="mt-2 text-sm text-[#68635e]">
                Something went wrong while
                fetching events and trips.
                Please try again.
              </p>

              <button
                type="button"
                onClick={retry}
                className="mt-5 rounded-xl bg-[#a73555] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#902b49]"
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              {/* ============================
                  EVENT TABLE
              ============================= */}

              <EventsTable
                rows={visibleRows}
                onManage={handleManage}
                onReset={handleReset}
              />

              {/* ============================
                  PAGINATION
              ============================= */}

              {data.pagination.totalPages >
                0 && (
                <ListingsPagination
                  pagination={data.pagination}
                  onPage={setPage}
                />
              )}

              {/* EMPTY PAGE RECOVERY */}

              {listings.length === 0 &&
                page > 1 && (
                  <div className="border-t border-[#e9e5df] p-4 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setPage(1)
                      }
                      className="text-sm font-semibold text-[#a73555] underline"
                    >
                      Return to first page
                    </button>
                  </div>
                )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}