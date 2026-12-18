"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import {
  CalendarDays,
  Plane,
  RefreshCw,
  Loader2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

import {
  fetchAllAdminEvents,
  fetchEventsPage,
  type AdminListing,
  type EventsPagination,
} from "../eventsApi";

import type { Listing } from "../listings";
import { ALL_STATUS_TABS, getEventApiFilters, type EventDurationType, type EventFilterKey, type EventTabCounts } from "../eventFilters";
import EventStatusTabs from "./EventStatusTabs";
import {
  EventsFilters,
  emptyFilters,
  type Category,
  type Filters,
} from "./EventsFilters";

import {
  EventsSummary,
  ReviewBanner,
} from "./EventsSummary";

import { EventsTable } from "./EventsTable";

import {
  ListingsPagination,
} from "./ListingsPagination";
import ReactivationsDashboard from "../reactivations/components/ReactivationsDashboard";


// ============================================
// TYPES
// ============================================

type DashboardTab =
  | "events"
  | "reactivations";

const PAGE_SIZE = 20;

const durations = ["ALL", "SINGLE_DAY", "MULTI_DAY"] as const;
type Duration = EventDurationType | "ALL";

// ============================================
// REVIEW STATUS HELPERS
// ============================================

function needsReview(row: Listing): boolean {
  return [
    "In review",
    "Submitted",
    "Under review",
    "Pending review",
  ].includes(row.status);
}

function changesRequested(row: Listing): boolean {
  return [
    "Changes requested",
    "Rejected",
  ].includes(row.status);
}

// ============================================
// CSV HELPER
// ============================================

function escapeCsv(value: unknown): string {
  let text = String(value ?? "");

  // Prevent spreadsheet formula injection

  if (/^[\s]*[=+\-@]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

// ============================================
// MAIN DASHBOARD
// ============================================

export default function EventsDashboard() {
  const router = useRouter();

  const searchParams = useSearchParams();

  // ==========================================
  // ACTIVE MAIN TAB
  // ==========================================

  const activeTab: DashboardTab =
    searchParams.get("tab") === "reactivations"
      ? "reactivations"
      : "events";

  // ==========================================
  // NORMAL EVENT STATES
  // ==========================================

  const [duration, setDuration] = useState<Duration>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<EventFilterKey>("ALL");


  function handleDurationChange(next: Duration) {
    if (next === duration) return;
    setDuration(next);
    setPage(1);
    setSelectedStatus("ALL");
    setCategory("All");
    setFilters({ ...emptyFilters });
  }

  function handleStatusChange(next: EventFilterKey) {
    if (next === selectedStatus && category === "All") return;
    setSelectedStatus(next);
    setCategory("All");
    setPage(1);
    setFilters(previous => ({ ...previous, status: "" }));
  }

  function handleTrendingUpdated(eventId: string, value: boolean) {
    setData(previous => ({
      ...previous,
      rows: previous.rows.map(row => row.id === eventId ? { ...row, isTrending: value } : row),
    }));
  }

  const [category, setCategory] =
    useState<Category>("All");

  const [filters, setFilters] =
    useState<Filters>({ ...emptyFilters });

  const [page, setPage] =
    useState<number>(1);

  const [data, setData] =
    useState<{ rows: AdminListing[] }>({ rows: [] });

  const [loading, setLoading] =
    useState<boolean>(true);

  const [error, setError] =
    useState<string | null>(null);

  const [refreshKey, setRefreshKey] =
    useState<number>(0);

  // ==========================================
  // CHANGE MAIN TAB
  // ==========================================

  function handleTabChange(tab: DashboardTab) {
    const params = new URLSearchParams(
      searchParams.toString(),
    );

    if (tab === "reactivations") {
      params.set("tab", "reactivations");
    } else {
      params.delete("tab");
    }

    const query = params.toString();

    router.replace(
      query
        ? `/admin/events/all-events?${query}`
        : "/admin/events/all-events",
      {
        scroll: false,
      },
    );
  }

  // ==========================================
  // FETCH NORMAL EVENTS
  // ==========================================

  useEffect(() => {
    // Do not fetch normal events when
    // reactivation tab is active.

    if (activeTab !== "events") return;

    const controller = new AbortController();

    let isActive = true;

    async function loadEvents() {
      try {
        setLoading(true);

        setError(null);

        const records = await fetchAllAdminEvents(
          controller.signal,
          getEventApiFilters(duration, selectedStatus),
        );
        if (!isActive || controller.signal.aborted) return;
        setData({ rows: records });
      } catch (err: unknown) {
        if (
          !isActive ||
          controller.signal.aborted
        ) {
          return;
        }

        const message =
          err instanceof Error
            ? err.message
            : "Unable to fetch events.";

        console.error(
          "[EVENTS DASHBOARD] Error:",
          message,
        );

        setError(message);
      } finally {
        if (
          isActive &&
          !controller.signal.aborted
        ) {
          setLoading(false);
        }
      }
    }

    void loadEvents();

    return () => {
      isActive = false;

      controller.abort();
    };
  }, [activeTab, refreshKey, duration, selectedStatus]);

  const [tabCounts, setTabCounts] = useState<Partial<Record<Duration, EventTabCounts>>>({});

  useEffect(() => {
    if (activeTab !== "events") return;
    const controller = new AbortController();
    async function count(kind: Duration, key: EventFilterKey) {
      try {
        const { pagination } = await fetchEventsPage(
          1, controller.signal, getEventApiFilters(kind, key), 1,
        );
        if (!controller.signal.aborted) {
          setTabCounts(previous => ({
            ...previous,
            [kind]: { ...previous[kind], [key]: pagination.total },
          }));
        }
      } catch {
        // A missing badge should not block the list.
      }
    }
    for (const kind of durations) void count(kind, "ALL");
    for (const tab of ALL_STATUS_TABS) {
      if (tab.value !== "ALL") void count(duration, tab.value);
    }
    return () => controller.abort();
  }, [activeTab, duration, refreshKey]);

  const rows = data.rows;

  // ==========================================
  // REVIEW COUNTS
  // ==========================================

  const pendingCount = useMemo(() => {
    return rows.filter(needsReview).length;
  }, [rows]);

  const changesCount = useMemo(() => {
    return rows.filter(changesRequested).length;
  }, [rows]);

  // ==========================================
  // CATEGORY FILTER
  // ==========================================

  const categoryRows = useMemo(() => {
    switch (category) {
      case "Events":
        return rows.filter(
          (row) => row.kind === "Event",
        );

      case "Trips":
        return rows.filter(
          (row) => row.kind === "Trip",
        );

      case "Partner App":
        return rows.filter(
          (row) => row.source === "Partner App",
        );

      case "Needs review":
        return rows.filter(needsReview);

      case "All":
      default:
        return rows;
    }
  }, [rows, category]);

  // ==========================================
  // SEARCH & OTHER FILTERS
  // ==========================================

  const filteredRows = useMemo(() => {
    const query = filters.query
      .trim()
      .toLowerCase();

    return categoryRows.filter((row) => {
      // Search title, venue, ID and host

      const searchableText = [
        row.title,
        row.id,
        row.venue,
        row.host,
        row.city,
        row.format,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query ||
        searchableText.includes(query);

      // City

      const matchesCity =
        !filters.city ||
        row.city === filters.city;

      // Event format

      const matchesFormat =
        !filters.format ||
        row.format === filters.format;

      return matchesSearch && matchesCity && matchesFormat;
    });
  }, [categoryRows, filters]);

  const total = filteredRows.length;
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(1, totalPages));
  const pagination: EventsPagination = { page: currentPage, limit: PAGE_SIZE, total, totalPages, hasNextPage: currentPage < totalPages, hasPreviousPage: currentPage > 1 };
  const pageRows = filteredRows.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);


  // ==========================================
  // CHANGE CATEGORY
  // ==========================================

  function handleCategoryChange(
    nextCategory: Category,
  ) {
    setPage(1);
    setCategory(nextCategory);

    setFilters({ ...emptyFilters });
  }

  // ==========================================
  // CHANGE FILTERS
  // ==========================================

  function handleFiltersChange(
    nextFilters: Filters,
  ) {
    setPage(1);
    setFilters(nextFilters);
  }

  // ==========================================
  // RESET FILTERS
  // ==========================================

  function handleResetFilters() {
    setSelectedStatus("ALL");
    setPage(1);
    setCategory("All");

    setFilters({ ...emptyFilters });
  }

  // ==========================================
  // REFRESH
  // ==========================================

  function handleRefresh() {
    setRefreshKey(
      (previous) => previous + 1,
    );
  }

  // ==========================================
  // PAGINATION
  // ==========================================

  function handlePageChange(nextPage: number) {
    if (
      nextPage < 1 ||
      nextPage > pagination.totalPages ||
      loading
    ) {
      return;
    }

    setPage(nextPage);
  }

  // ==========================================
  // NORMAL EVENT DETAILS
  // ==========================================

  function handleManage(row: Listing) {
    router.push(
      `/admin/events/all-events/${encodeURIComponent(
        row.id,
      )}`,
    );
  }

  // ==========================================
  // OPEN REVIEW QUEUE
  // ==========================================

  function handleOpenReviewQueue() {
    setPage(1);
    setSelectedStatus("ALL");
    setCategory("Needs review");

    setFilters({ ...emptyFilters });
  }

  // ==========================================
  // CSV EXPORT
  // ==========================================

  function handleExport() {
    if (!filteredRows.length) return;

    const headers = [
      "Event ID",
      "Title",
      "Type",
      "Format",
      "Source",
      "City",
      "Host",
      "Date and Time",
      "Venue",
      "Entry Price",
      "Seats Booked",
      "Total Capacity",
      "Women Booked",
      "Women Capacity",
      "Men Booked",
      "Men Capacity",
      "Waitlist",
      "Status",
    ];

    const csvRows = filteredRows.map((row) => [
      row.id,
      row.title,
      row.kind,
      row.format,
      row.source,
      row.city,
      row.host,
      row.when,
      row.venue,
      row.price,
      row.booked,
      row.capacity,
      row.women,
      row.womenCapacity,
      row.men,
      row.menCapacity,
      row.waitlist,
      row.status,
    ]);

    const csv = [
      headers.map(escapeCsv).join(","),

      ...csvRows.map((row) =>
        row.map(escapeCsv).join(","),
      ),
    ].join("\r\n");

    const blob = new Blob(
      ["\uFEFF", csv],
      {
        type: "text/csv;charset=utf-8;",
      },
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `welvors-events-filtered.csv`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  // ==========================================
  // MAIN TAB STYLES
  // ==========================================

  const tabClass = (tab: DashboardTab) =>
    `inline-flex items-center justify-center gap-2
     rounded-xl px-4 py-3 text-sm font-semibold
     transition-all duration-200
     ${
       activeTab === tab
         ? "bg-[#25211e] text-white shadow-sm"
         : "bg-white text-[#68635e] hover:bg-[#f5f2ec]"
     }`;

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main className="min-h-screen min-w-0 bg-[#faf9f7] text-[#25211e]">

      <div className="mx-auto w-full space-y-5 p-4 sm:p-5 lg:p-6">

        {/* ================================== */}
        {/* PAGE HEADER */}
        {/* ================================== */}

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Events &amp; trips
            </h1>

            <p className="mt-1.5 text-sm text-[#68635e]">
              Manage event listings, trips and
              reactivation requests.
            </p>
          </div>

          {activeTab === "events" && (
            <button
              type="button"
              disabled={loading}
              onClick={handleRefresh}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e7e1d8] bg-white px-4 py-2.5 text-sm font-semibold transition hover:bg-[#f5f2ec] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={
                  loading ? "animate-spin" : ""
                }
              />

              Refresh
            </button>
          )}

        </div>

        {/* ================================== */}
        {/* MAIN DASHBOARD TABS */}
        {/* ================================== */}

        <div
          role="group"
          aria-label="Event dashboard type"
          className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#e9e5df] bg-white p-2 shadow-sm"
        >

          {/* NORMAL EVENTS */}

          <button
            type="button"
            aria-pressed={
              activeTab === "events"
            }
            onClick={() =>
              handleTabChange("events")
            }
            className={tabClass("events")}
          >
            <CalendarDays size={18} />

            All Events &amp; Trips
          </button>

          {/* REACTIVATION EVENTS */}

          <button
            type="button"
            aria-pressed={
              activeTab === "reactivations"
            }
            onClick={() =>
              handleTabChange("reactivations")
            }
            className={tabClass("reactivations")}
          >
            <RotateCcw size={18} />

            Reactivation Requests
          </button>

        </div>

        {/* ================================== */}
        {/* NORMAL EVENTS DASHBOARD */}
        {/* ================================== */}

        {activeTab === "events" && (
          <>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {durations.map(item => {
                const Icon = item === "MULTI_DAY" ? Plane : CalendarDays;
                return <button key={item} type="button" aria-pressed={duration === item}
                  onClick={() => handleDurationChange(item)}
                  className={`flex items-center gap-3 rounded-2xl border p-5 text-left ${duration === item ? "border-[#d75076] bg-[#fce8ee]" : "border-[#e9e5df] bg-white"}`}>
                  <Icon className="text-[#b93f62]" size={24}/>
                  <span className="flex-1"><span className="block text-lg font-bold">{item === "ALL" ? "All Events" : item === "SINGLE_DAY" ? "Single Day Events" : "Multi Day Trips"}</span><span className="text-sm text-[#68635e]">Event listings</span></span>
                  <span className="rounded-lg bg-white px-3 py-2 font-bold">{tabCounts[item]?.ALL ?? "—"}</span>
                </button>;
              })}
            </div>

            {/* SUMMARY CARDS */}

            {!loading && !error && (
              <EventsSummary
                rows={pageRows}
                live={true}
              />
            )}

            {/* REVIEW BANNER */}

            {!loading &&
              !error &&
              pendingCount > 0 && (
                <ReviewBanner
                  count={pendingCount}
                  changes={changesCount}
                  onOpen={handleOpenReviewQueue}
                />
              )}

            {/* MAIN TABLE CONTAINER */}

            <section className="min-w-0 overflow-hidden rounded-2xl border border-[#e9e5df] bg-white shadow-sm">

              {/* TABLE HEADER */}

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e9e5df] px-5 py-4">

                <div>
                  <h2 className="text-lg font-bold">
                    {duration === "ALL" ? "All Events" : duration === "SINGLE_DAY" ? "Single day events" : "Multi day trips"}
                  </h2>

                  <p className="mt-1 text-xs text-[#68635e]">
                    View and manage normal events
                    and multi-day trips.
                  </p>
                </div>

              </div>
              <EventStatusTabs tabs={ALL_STATUS_TABS} selectedStatus={selectedStatus} statusCounts={tabCounts[duration] ?? {}} onStatusChange={handleStatusChange} />


              {/* FILTERS */}

              <EventsFilters
                category={category}
                onCategory={handleCategoryChange}
                filters={filters}
                onFilters={handleFiltersChange}
                rows={categoryRows}
                pending={pendingCount}
                onExport={handleExport}
                canExport={
                  !loading &&
                  !error &&
                  filteredRows.length > 0
                }
              />

              {/* LOADING STATE */}

              {loading ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center border-t border-[#e9e5df] px-5">

                  <Loader2 className="h-9 w-9 animate-spin text-[#e83e68]" />

                  <p className="mt-4 text-sm font-medium text-[#68635e]">
                    Loading event listings...
                  </p>

                </div>
              ) : error ? (

                /* ERROR STATE */

                <div className="flex min-h-[320px] flex-col items-center justify-center border-t border-[#e9e5df] px-5 text-center">

                  <div className="rounded-full bg-red-50 p-4">
                    <AlertCircle className="h-8 w-8 text-red-500" />
                  </div>

                  <h3 className="mt-4 text-lg font-bold">
                    Unable to load events
                  </h3>

                  <p className="mt-2 max-w-md text-sm text-[#68635e]">
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={handleRefresh}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#e83e68] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d7325c]"
                  >
                    <RefreshCw size={15} />

                    Try again
                  </button>

                </div>
              ) : (

                /* NORMAL EVENTS TABLE */

                <>

                  <EventsTable
                    rows={pageRows}
                    onManage={handleManage}
                    onReset={handleResetFilters}
                    duration={duration}
                    onTrendingUpdated={handleTrendingUpdated}
                  />

                  {/* PAGINATION */}

                  {pagination.total > 0 && (
                    <ListingsPagination
                      pagination={pagination}
                      onPage={handlePageChange}
                    />
                  )}

                  {/* FILTER INFORMATION */}

                  <div className="border-t border-[#e9e5df] px-5 py-3 text-xs text-[#85817d]">
                    Showing {pageRows.length} of {total} matching listings.
                  </div>

                </>

              )}

            </section>

          </>
        )}

        {/* ================================== */}
        {/* REACTIVATION DASHBOARD */}
        {/* ================================== */}

        {activeTab === "reactivations" && (
          <ReactivationsDashboard />
        )}

      </div>

    </main>
  );
}