"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  Download,
  Loader2,
} from "lucide-react";

import {
  getCommitmentDashboard,
} from "../services/commitment.service";

import type {
  CommitmentDashboardData,
  ExclusivePair,
} from "../types/commitment.types";

import CommitmentStats from "./CommitmentStats";
import CommitmentIntent from "./CommitmentIntent";
import ExclusivityRequests from "./ExclusivityRequests";
import ExclusivePairsTable from "./ExclusivePairsTable";

import {
  CommitmentLoading,
  CommitmentError,
  dateText,
  labelText,
} from "./CommitmentUI";

const PAGE_SIZE = 10;

// ======================================================
// CSV VALUE
// ======================================================

function csvValue(value: unknown) {
  let text = String(value ?? "");

  // Prevent spreadsheet formula injection.

  if (/^[\s]*[=+\-@]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

// ======================================================
// EXPORT CSV
// ======================================================

function downloadCsv(items: ExclusivePair[]) {
  const headers = [
    "Relationship ID",
    "User 1",
    "User 2",
    "City",
    "Relationship Type",
    "Since",
    "Ended At",
    "Duration Days",
    "Verification",
    "Status",
  ];

  const rows = items.map((pair) => [
    pair.id,
    pair.user1.fullName,
    pair.user2.fullName,
    pair.city,
    labelText(pair.tag),
    dateText(pair.startedAt),
    dateText(pair.endedAt),
    pair.durationDays,
    labelText(pair.verificationStatus),
    labelText(pair.status),
  ]);

  const csv = [headers, ...rows]
    .map((row) =>
      row.map(csvValue).join(","),
    )
    .join("\r\n");

  const blob = new Blob(
    ["\uFEFF", csv],
    {
      type: "text/csv;charset=utf-8;",
    },
  );

  const url = URL.createObjectURL(blob);

  const link =
    document.createElement("a");

  link.href = url;

  link.download =
    `commitment-pairs-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

// ======================================================
// DASHBOARD
// ======================================================

export default function CommitmentDashboard() {
  const [data, setData] =
    useState<CommitmentDashboardData | null>(
      null,
    );

  const [page, setPage] = useState(1);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [retry, setRetry] = useState(0);

  const [exporting, setExporting] =
    useState(false);

  const [exportError, setExportError] =
    useState<string | null>(null);

  // ====================================================
  // FETCH DASHBOARD
  // ====================================================

  useEffect(() => {
    const controller =
      new AbortController();

    async function fetchDashboard() {
      setLoading(true);
      setError(null);

      try {
        const result =
          await getCommitmentDashboard(
            page,
            PAGE_SIZE,
            controller.signal,
          );

        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Unable to fetch commitment data",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchDashboard();

    return () => controller.abort();
  }, [page, retry]);

  // ====================================================
  // EXPORT ALL PAIRS
  // ====================================================

  const handleExport = async () => {
    if (exporting) return;

    setExporting(true);
    setExportError(null);

    try {
      const exportLimit = 100;

      const first =
        await getCommitmentDashboard(
          1,
          exportLimit,
        );

      const pairs = [...first.items];

      for (
        let currentPage = 2;
        currentPage <=
          first.pagination.totalPages;
        currentPage++
      ) {
        const result =
          await getCommitmentDashboard(
            currentPage,
            exportLimit,
          );

        pairs.push(...result.items);
      }

      // Remove duplicate IDs if records
      // change during paginated export.

      const uniquePairs = Array.from(
        new Map(
          pairs.map((pair) => [
            pair.id,
            pair,
          ]),
        ).values(),
      );

      downloadCsv(uniquePairs);
    } catch (err) {
      setExportError(
        err instanceof Error
          ? err.message
          : "Unable to export commitments",
      );
    } finally {
      setExporting(false);
    }
  };

  // ====================================================
  // UI
  // ====================================================

  return (
    <div className="min-h-screen bg-[#F8F7F3] p-4 text-[#20201C] md:p-5">
      <div className="mx-auto max-w-[1600px] space-y-5">
        {/* PAGE HEADER */}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[19px] font-bold tracking-[-0.4px] text-[#191916]">
              Commitment Management
            </h1>

            <p className="mt-1 text-[11px] text-[#918D83]">
              Exclusive pairs, exclusivity
              requests & intent — self-set
              & mutual, admin observes only
            </p>
          </div>

          <button
            onClick={handleExport}
            disabled={
              exporting ||
              !data ||
              data.pagination.total === 0
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E3E0D8] bg-white px-3 py-2 text-[11px] font-semibold text-[#252521] transition hover:bg-[#F1EFE8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {exporting ? (
              <Loader2
                size={13}
                className="animate-spin"
              />
            ) : (
              <Download size={13} />
            )}

            {exporting
              ? "Exporting..."
              : "Export"}
          </button>
        </div>

        {/* EXPORT ERROR */}

        {exportError && (
          <div
            role="alert"
            className="rounded-lg border border-[#F2D5D5] bg-[#FDECEC] px-3 py-2 text-xs text-[#B84C55]"
          >
            {exportError}
          </div>
        )}

        {/* INITIAL LOADING */}

        {loading && !data && (
          <CommitmentLoading />
        )}

        {/* ERROR */}

        {error && (
          <CommitmentError
            message={error}
            onRetry={() =>
              setRetry((value) => value + 1)
            }
          />
        )}

        {/* DASHBOARD DATA */}

        {data && !error && (
          <>
            {/* FOUR STAT CARDS */}

            <CommitmentStats
              stats={data.stats}
            />

            {/* INTENT AND REQUESTS */}

            <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
              <CommitmentIntent
                data={data.commitmentIntent}
              />

              <ExclusivityRequests
                data={data.exclusivityRequests}
              />
            </div>

            {/* EXCLUSIVE PAIRS TABLE */}

            <ExclusivePairsTable
              data={data}
              loading={loading}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  );
}