"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Search,
  RefreshCw,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from "lucide-react";

import {
  useOrganizerAgreements,
} from "../hooks/useOrganizerAgreements";

import AgreementStatus, {
  dateText,
  signingMethodText,
} from "./AgreementStatus";

import type {
  AgreementFilter,
  AgreementCounts,
} from "../types/organizerAgreement.types";

const PAGE_SIZE = 20;

const EMPTY_COUNTS: AgreementCounts = {
  pendingCount: 0,
  submittedCount: 0,
  underReviewCount: 0,
  approvedCount: 0,
  rejectedCount: 0,
  totalCount: 0,
};

export default function OrganizerAgreements() {
  const router = useRouter();

  const [page, setPage] = useState(1);

  const [status, setStatus] =
    useState<AgreementFilter>("ALL");

  const [search, setSearch] = useState("");

  const [debouncedSearch, setDebouncedSearch] =
    useState("");

  // ==========================================
  // SEARCH DEBOUNCE
  // ==========================================

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const { data, loading, error, refetch } =
    useOrganizerAgreements(
      page,
      PAGE_SIZE,
      status,
      debouncedSearch,
    );

  const counts = data?.counts ?? EMPTY_COUNTS;

  const items = data?.items ?? [];

  const pagination = data?.pagination;

  // ==========================================
  // SUMMARY CARDS
  // ==========================================

  const stats = [
    {
      label: "Total agreements",
      value: counts.totalCount,
      color: "text-[#222222]",
    },
    {
      label: "Pending",
      value: counts.pendingCount,
      color: "text-[#81796D]",
    },
    {
      label: "Submitted",
      value: counts.submittedCount,
      color: "text-[#E39B2C]",
    },
    {
      label: "Under review",
      value: counts.underReviewCount,
      color: "text-[#E39B2C]",
    },
    {
      label: "Approved",
      value: counts.approvedCount,
      color: "text-[#20AA68]",
    },
    {
      label: "Rejected",
      value: counts.rejectedCount,
      color: "text-[#DC4545]",
    },
  ];

  const tabs: {
    label: string;
    value: AgreementFilter;
    count: number;
  }[] = [
    {
      label: "All",
      value: "ALL",
      count: counts.totalCount,
    },
    {
      label: "Pending",
      value: "PENDING",
      count: counts.pendingCount,
    },
    {
      label: "Submitted",
      value: "SUBMITTED",
      count: counts.submittedCount,
    },
    {
      label: "Under review",
      value: "UNDER_REVIEW",
      count: counts.underReviewCount,
    },
    {
      label: "Approved",
      value: "APPROVED",
      count: counts.approvedCount,
    },
    {
      label: "Rejected",
      value: "REJECTED",
      count: counts.rejectedCount,
    },
  ];

const openDetails = (agreementId: string) => {
  router.push(
    `/admin/events/onboard-partners/${agreementId}`,
  );
};

  return (
    <div className="space-y-5 text-[#25221F]">

      {/* PAGE HEADER */}

      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Organizer Agreements
          </h1>

          <p className="mt-1 text-sm text-[#91897E]">
            Manage and verify organizer partnership agreements.
          </p>
        </div>

        <button
          type="button"
          onClick={refetch}
          disabled={loading}
          className="
            flex items-center gap-2 rounded-lg
            border border-[#E8E3DA] bg-white
            px-3 py-2 text-xs font-semibold
            hover:bg-[#F8F6F2]
            disabled:opacity-50
          "
        >
          <RefreshCw
            size={14}
            className={loading ? "animate-spin" : ""}
          />

          Refresh
        </button>
      </div>

      {/* INFORMATION BANNER */}

      <div
        className="
          flex items-start gap-3 rounded-xl
          border border-[#EED9A4]
          bg-[#FBF1DC] px-5 py-4
        "
      >
        <ShieldCheck
          size={20}
          className="mt-0.5 shrink-0 text-[#B78A27]"
        />

        <p className="text-sm leading-6 text-[#66583D]">
          Review the original and signed partnership
          agreements, verify the signatory and business
          information, and approve eligible organizers.
        </p>
      </div>

      {/* SUMMARY CARDS */}

      <div
        className="
          grid grid-cols-2 overflow-hidden
          rounded-2xl border border-[#E8E3DA]
          bg-white shadow-sm
          md:grid-cols-3 xl:grid-cols-6
        "
      >
        {stats.map((item, index) => (
          <div
            key={item.label}
            className={`
              px-5 py-5
              ${index !== stats.length - 1
                ? "border-r border-[#EEE9E1]"
                : ""}
            `}
          >
            <p
              className={`text-2xl font-bold ${item.color}`}
            >
              {loading && !data ? "—" : item.value}
            </p>

            <p className="mt-1 text-xs font-medium text-[#91897E]">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* MAIN TABLE CONTAINER */}

      <div
        className="
          overflow-hidden rounded-2xl
          border border-[#E8E3DA]
          bg-white shadow-sm
        "
      >

        {/* TABLE HEADER */}

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-3 px-5 py-4
          "
        >
          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold">
              Agreements
            </h2>

            <span className="text-xs text-[#91897E]">
              {pagination?.totalItems ?? 0} records
            </span>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={15}
              className="
                absolute left-3 top-1/2
                -translate-y-1/2 text-[#A29A8D]
              "
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search agreements..."
              className="
                h-9 w-full rounded-lg
                border border-[#E8E3DA]
                bg-[#FAF9F6] pl-9 pr-3
                text-xs outline-none
                focus:border-[#E95279]
              "
            />
          </div>
        </div>

        {/* STATUS TABS */}

        <div
          className="
            flex gap-2 overflow-x-auto
            border-b border-[#E8E3DA]
            px-5 pb-3
          "
        >
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => {
                setStatus(tab.value);
                setPage(1);
              }}
              className={`
                flex shrink-0 items-center gap-1.5
                rounded-lg px-3 py-2
                text-xs font-semibold transition
                ${status === tab.value
                  ? "bg-[#FCE8EE] text-[#D8446A]"
                  : "text-[#81796D] hover:bg-[#F7F4EF]"}
              `}
            >
              {tab.label}

              <span className="text-[10px] opacity-75">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* ERROR STATE */}

        {error ? (
          <div className="flex flex-col items-center gap-3 py-16">
            <AlertCircle
              size={30}
              className="text-red-400"
            />

            <p className="text-sm text-red-500">
              {error}
            </p>

            <button
              onClick={refetch}
              className="text-xs font-semibold text-[#E95279]"
            >
              Try again
            </button>
          </div>
        ) : loading ? (

          /* LOADING STATE */

          <div className="flex items-center justify-center gap-2 py-20">
            <Loader2
              size={20}
              className="animate-spin text-[#E95279]"
            />

            <span className="text-sm text-[#91897E]">
              Loading agreements...
            </span>
          </div>
        ) : (

          /* AGREEMENTS TABLE */

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-[#F4F1EB]">
                <tr>
                  {[
                    "Organizer",
                    "Signatory",
                    "Signing method",
                    "Submitted",
                    "Status",
                    "Manage",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="
                        whitespace-nowrap px-5 py-3
                        text-[11px] font-semibold
                        uppercase tracking-wider
                        text-[#91897E]
                      "
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#EEE9E1]">
                {items.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-[#FCFAF7]"
                  >

                    {/* ORGANIZER */}

                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div
                          className="
                            flex h-9 w-9 shrink-0
                            items-center justify-center
                            rounded-lg bg-[#FCE8EE]
                            text-[#E95279]
                          "
                        >
                          <FileText size={17} />
                        </div>

                        <div>
                          <p className="max-w-[250px] text-[13px] font-bold">
                            {item.businessLegalName}
                          </p>

                          <p className="mt-0.5 text-[11px] text-[#91897E]">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* SIGNATORY */}

                    <td className="px-5 py-3.5">
                      <p className="text-[13px] font-medium">
                        {item.signatoryName || "—"}
                      </p>

                      <p className="mt-0.5 text-[11px] text-[#91897E]">
                        {item.designation || "—"}
                      </p>
                    </td>

                    {/* SIGNING METHOD */}

                    <td className="px-5 py-3.5">
                      <span
                        className="
                          inline-flex rounded-md
                          bg-[#F4F1EB] px-2.5 py-1
                          text-[11px] font-medium
                          text-[#776E61]
                        "
                      >
                        {signingMethodText(item.signingMethod)}
                      </span>
                    </td>

                    {/* SUBMITTED DATE */}

                    <td className="whitespace-nowrap px-5 py-3.5">
                      <p className="text-[13px]">
                        {dateText(item.submittedAt)}
                      </p>

                      <p className="mt-0.5 text-[11px] text-[#91897E]">
                        Created {dateText(item.createdAt)}
                      </p>
                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-3.5">
                      <AgreementStatus status={item.status} />
                    </td>

                    {/* MANAGE */}

                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => openDetails(item.id)}
                        className="
                          inline-flex items-center gap-2
                          rounded-lg bg-[#FBF0D9]
                          px-3 py-1.5 text-xs
                          font-semibold text-[#B98208]
                          transition hover:bg-[#F6E4BB]
                        "
                      >
                        {item.status === "SUBMITTED" ||
                        item.status === "UNDER_REVIEW"
                          ? "Review"
                          : "View details"}

                        <ChevronRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}

                {/* EMPTY STATE */}

                {items.length === 0 && (
                  <tr>
                    <td colSpan={6}>
                      <div className="flex flex-col items-center gap-2 py-16">
                        <FileText
                          size={32}
                          className="text-[#C6BFB3]"
                        />

                        <p className="text-sm font-semibold">
                          No agreements found
                        </p>

                        <p className="text-xs text-[#91897E]">
                          Try changing your search or status.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* PAGINATION */}

        {pagination && !error && !loading && (
          <div
            className="
              flex flex-wrap items-center
              justify-between gap-3
              border-t border-[#EEE9E1]
              px-5 py-3
            "
          >
            <p className="text-xs text-[#91897E]">
              Showing{" "}
              {pagination.totalItems === 0
                ? 0
                : (pagination.page - 1) *
                    pagination.limit + 1}
              {" – "}
              {Math.min(
                pagination.page * pagination.limit,
                pagination.totalItems,
              )}
              {" of "}
              {pagination.totalItems} agreements
            </p>

            <div className="flex items-center gap-2">
              <button
                aria-label="Previous page"
                disabled={!pagination.hasPreviousPage}
                onClick={() =>
                  setPage((prev) => Math.max(1, prev - 1))
                }
                className="
                  rounded-lg border border-[#E8E3DA]
                  p-1.5 disabled:opacity-30
                  hover:bg-[#F7F4EF]
                "
              >
                <ChevronLeft size={16} />
              </button>

              <span
                className="
                  rounded-lg bg-[#FCE8EE]
                  px-3 py-1.5 text-xs
                  font-semibold text-[#D8446A]
                "
              >
                {pagination.page} /{" "}
                {Math.max(1, pagination.totalPages)}
              </span>

              <button
                aria-label="Next page"
                disabled={!pagination.hasNextPage}
                onClick={() => setPage((prev) => prev + 1)}
                className="
                  rounded-lg border border-[#E8E3DA]
                  p-1.5 disabled:opacity-30
                  hover:bg-[#F7F4EF]
                "
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}