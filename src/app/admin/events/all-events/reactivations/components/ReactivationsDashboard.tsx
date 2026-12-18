"use client";

import { fetchAllAdminEvents } from "../../eventsApi";

import { useEffect, useMemo, useState } from "react";

import { useRouter } from "next/navigation";

import {
  RefreshCw,
  CalendarDays,
  Plane,
  Clock3,
  ClipboardCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import ReactivationsTable from "./ReactivationsTable";

import { fetchReactivationsPage } from "../reactivations.service";

import type {
  ReactivationListing,
  ReactivationsPage,
} from "../reactivations.types";

import { ListingsPagination } from "../../components/ListingsPagination";

// ==========================================
// STATUS FILTERS
// ==========================================

import {
  EVENT_STATUS_TABS,
  EVENT_DATE_STATUS_TABS,
  type EventDurationType,
} from "../../eventFilters";
import EventStatusTabs from "../../components/EventStatusTabs";
import { EventsFilters, emptyFilters } from "../../components/EventsFilters";
const tabs = [
  ...EVENT_STATUS_TABS,
  { value: "PAUSED", label: "Paused" },
  ...EVENT_DATE_STATUS_TABS,
] as const;
const durations = ["ALL", "SINGLE_DAY", "MULTI_DAY"] as const;
type Duration = EventDurationType | "ALL";
type Status = (typeof tabs)[number]["value"];

// ==========================================
// PROPS
// ==========================================

interface ReactivationsDashboardProps {
  token?: string | null;
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function ReactivationsDashboard({
  token,
}: ReactivationsDashboardProps) {
  const router = useRouter();

  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState(emptyFilters);
  const { query, city } = filters;
  const [duration, setDuration] = useState<Duration>("ALL");
  const [status, setStatus] = useState<Status>("ALL");
  const [tabCounts, setCounts] = useState<
    Partial<Record<Duration, Partial<Record<Status, number>>>>
  >({});
  const [retry, setRetry] = useState(0);

  const requestKey = `${duration}-${status}-${page}-${retry}`;

  const [result, setResult] = useState<{
    key: string;
    data: ReactivationsPage | null;
    error: string | null;
  } | null>(null);

  // ========================================
  // DERIVED REQUEST STATE
  // ========================================

  const loading = result?.key !== requestKey;

  const data = loading ? null : (result?.data ?? null);

  const error = loading ? null : (result?.error ?? null);

  const rows = data?.rows;
  const needsTrending = rows?.some(row => typeof row.isTrending !== "boolean");
  const [trending, setTrending] = useState(new Map<string, boolean | undefined>());

  // Reactivations may omit the original event's trending flag.
  useEffect(() => {
    if (!needsTrending) return;
    const controller = new AbortController();
    fetchAllAdminEvents(controller.signal)
      .then(events => {
        if (!controller.signal.aborted) {
          setTrending(new Map(events.map(event => [event.id, event.isTrending])));
        }
      })
      .catch(() => {
        // Keep unknown flags disabled without blocking reactivation review.
      });
    return () => controller.abort();
  }, [needsTrending, retry]);

  // ========================================
  // FETCH REACTIVATIONS
  // ========================================

  useEffect(() => {
    const controller = new AbortController();

    async function loadReactivations() {
      try {
        const response = await fetchReactivationsPage(
          page,
          controller.signal,
          duration,
          status,
          token,
        );

        if (controller.signal.aborted) return;

        setCounts((old) => ({
          ...old,
          [duration]: { ...old[duration], [status]: response.pagination.total },
        }));
        setResult({
          key: requestKey,
          data: response,
          error: null,
        });
      } catch (err: unknown) {
        if (controller.signal.aborted) return;

        setResult({
          key: requestKey,
          data: null,
          error:
            err instanceof Error
              ? err.message
              : "Unable to load reactivations.",
        });
      }
    }

    void loadReactivations();

    return () => {
      controller.abort();
    };
  }, [page, requestKey, token, duration, status]);

  // Use pagination totals for badges, including requests beyond the current page.
  useEffect(() => {
    const controller = new AbortController();
    async function count(kind: Duration, key: Status) {
      try {
        const result = await fetchReactivationsPage(
          1,
          controller.signal,
          kind,
          key,
          token,
          1,
        );
        if (!controller.signal.aborted)
          setCounts((old) => ({
            ...old,
            [kind]: { ...old[kind], [key]: result.pagination.total },
          }));
      } catch {
        /* Leave unavailable badges blank. */
      }
    }
    for (const kind of durations)
      if (kind !== duration) void count(kind, "ALL");
    for (const tab of tabs)
      if (tab.value !== "ALL") void count(duration, tab.value);
    return () => controller.abort();
  }, [duration, retry, token]);

  // ========================================
  // SEARCH AND FILTER
  // ========================================

  const filteredRows = useMemo(() => {
    const search = query.trim().toLowerCase();

    return (rows ?? []).filter((row) => {
      const matchesSearch =
        !search ||
        [row.title, row.venue, row.organizer, row.id, row.eventId].some(
          (value) => value.toLowerCase().includes(search),
        );

      return matchesSearch && (!city || row.city === city);
    });
  }, [rows, query, city]);

  // ========================================
  // SUMMARY
  // ========================================

  const metrics = [
    {
      label: "Total requests",
      value: data?.pagination.total ?? "—",
      icon: RefreshCw,
      color: "text-[#625c56]",
      background: "bg-[#f4f1ea]",
    },
    {
      label: "Submitted · this page",
      value: rows
        ? rows.filter((row) => row.status === "SUBMITTED").length
        : "—",
      icon: Clock3,
      color: "text-[#a07822]",
      background: "bg-[#fff3d9]",
    },
    {
      label: "Under review · this page",
      value: rows
        ? rows.filter((row) => row.status === "UNDER_REVIEW").length
        : "—",
      icon: ClipboardCheck,
      color: "text-[#365c9c]",
      background: "bg-[#e8efff]",
    },
    {
      label: "Approved · this page",
      value: rows
        ? rows.filter((row) => row.status === "APPROVED").length
        : "—",
      icon: CheckCircle2,
      color: "text-[#216b4a]",
      background: "bg-[#e3f6ed]",
    },
  ];

  // ========================================
  // MANAGE REACTIVATION
  // ========================================

  function handleManage(row: ReactivationListing) {
    router.push(
      `/admin/events/all-events/${encodeURIComponent(row.id)}?type=reactivation`,
    );
  }

  // ========================================
  // RESET FILTERS
  // ========================================

  function handleReset() {
    setFilters(emptyFilters);
    setPage(1);
    setStatus("ALL");
  }

  function handleDurationChange(value: Duration) {
    if (value !== duration) {
      setDuration(value);
      handleReset();
    }
  }
  function handleExport() {
    const records = [
      [
        "Request ID",
        "Event ID",
        "Title",
        "Organizer",
        "City",
        "Venue",
        "Schedule",
        "Status",
      ],
      ...filteredRows.map((r) => [
        r.id,
        r.eventId,
        r.title,
        r.organizer,
        r.city,
        r.venue,
        r.proposedDate,
        r.status,
      ]),
    ];
    const csv = records
      .map((record) =>
        record
          .map(
            (value) =>
              '"' +
              value.replace(/^(?=\s*[=+@-])/, "'").replaceAll('"', '""') +
              '"',
          )
          .join(","),
      )
      .join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
    );
    link.download = "reactivations.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  }
  function handleRefresh() {
    setRetry((previous) => previous + 1);
  }

  return (
    <div className="min-w-0 space-y-4 text-[#25211e]">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {durations.map((item) => {
          const Icon =
            item === "ALL"
              ? RefreshCw
              : item === "SINGLE_DAY"
                ? CalendarDays
                : Plane;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={duration === item}
              onClick={() => handleDurationChange(item)}
              className={`flex items-center gap-3 rounded-2xl border p-5 text-left ${duration === item ? "border-[#d75076] bg-[#fce8ee]" : "border-[#e9e5df] bg-white"}`}
            >
              <Icon className="text-[#b93f62]" size={24} />
              <span className="flex-1">
                <span className="block text-lg font-bold">
                  {item === "ALL"
                    ? "All Reactivations"
                    : item === "SINGLE_DAY"
                      ? "Single Day Events"
                      : "Multi Day Trips"}
                </span>
                <span className="text-sm text-[#68635e]">
                  Reactivation requests
                </span>
              </span>
              <span className="rounded-lg bg-white px-3 py-2 font-bold">
                {tabCounts[item]?.ALL ?? "—"}
              </span>
            </button>
          );
        })}
      </div>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#e9e5df] bg-[#e9e5df] shadow-sm xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.label}
              className="flex items-center justify-between gap-3 bg-white px-5 py-4"
            >
              <div>
                <p className="text-2xl font-bold tabular-nums">
                  {metric.value}
                </p>

                <p className="mt-1 text-xs font-medium text-[#68635e]">
                  {metric.label}
                </p>
              </div>

              <div
                className={`rounded-xl p-3 ${metric.background} ${metric.color}`}
              >
                <Icon size={21} />
              </div>
            </div>
          );
        })}
      </div>

      {/* TABLE CONTAINER */}

      <section className="overflow-hidden rounded-2xl border border-[#e9e5df] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#e9e5df] px-5 py-4">
          <div>
            <h2 className="text-lg font-bold">
              {duration === "ALL"
                ? "All reactivations"
                : duration === "SINGLE_DAY"
                  ? "Single day events"
                  : "Multi day trips"}
            </h2>
            <p className="mt-1 text-xs text-[#68635e]">
              Review reactivation requests. Search, city and export apply to
              this page.
            </p>
          </div>
          <button
            type="button"
            disabled={loading}
            onClick={handleRefresh}
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
        <EventStatusTabs
          tabs={tabs}
          selectedStatus={status}
          statusCounts={tabCounts[duration] ?? {}}
          onStatusChange={(value) => {
            setStatus(value);
            setPage(1);
            setFilters(emptyFilters);
          }}
        />
        <EventsFilters
          category="All"
          onCategory={() => {}}
          filters={filters}
          onFilters={setFilters}
          rows={rows ?? []}
          pending={0}
          onExport={handleExport}
          canExport={filteredRows.length > 0}
        />
        {/* LOADING */}

        {loading && (
          <div className="flex min-h-[250px] flex-col items-center justify-center gap-3 border-t border-[#e9e5df]">
            <RefreshCw size={24} className="animate-spin text-[#d75076]" />

            <p className="text-sm text-[#68635e]">
              Loading reactivation requests...
            </p>
          </div>
        )}

        {/* ERROR */}

        {!loading && error && (
          <div className="flex min-h-[250px] flex-col items-center justify-center gap-3 border-t border-[#e9e5df] p-5 text-center">
            <AlertCircle size={30} className="text-red-500" />

            <p className="font-semibold">Unable to load reactivations</p>

            <p className="text-sm text-[#68635e]">{error}</p>

            <button
              type="button"
              onClick={handleRefresh}
              className="rounded-xl bg-[#22201e] px-4 py-2 text-sm font-semibold text-white"
            >
              Try again
            </button>
          </div>
        )}

        {/* TABLE */}

        {!loading && !error && (
          <>
            <ReactivationsTable
              showTrending
              onUpdated={(id, value) =>
                setResult((old) =>
                  old?.data
                    ? {
                        ...old,
                        data: {
                          ...old.data,
                          rows: old.data.rows.map((row) =>
                            row.eventId === id
                              ? { ...row, isTrending: value }
                              : row,
                          ),
                        },
                      }
                    : old,
                )
              }
              rows={filteredRows.map(row => ({
                ...row,
                isTrending: row.isTrending ?? trending.get(row.eventId),
              }))}
              onManage={handleManage}
              onReset={handleReset}
            />

            {data?.pagination && (
              <ListingsPagination
                pagination={data.pagination}
                onPage={setPage}
              />
            )}
          </>
        )}
      </section>
    </div>
  );
}
