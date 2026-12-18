"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import {
  Building2,
  ShieldCheck,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
  FileText,
} from "lucide-react";

import {
  useBusinessRegistrations,
} from "../hooks/useBusinessRegistration";

import RegistrationStatus, {
  dateText,
} from "./RegistrationStatus";

import type {
  RegistrationFilter,
  DocumentTypeFilter,
} from "../types/businessRegistration.types";

const PAGE_SIZE = 20;

export default function BusinessRegistration() {
  const router = useRouter();

  const [page, setPage] = useState(1);

  const [status, setStatus] =
    useState<RegistrationFilter>("ALL");

  const [documentType, setDocumentType] =
    useState<DocumentTypeFilter>("ALL");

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

  const {
    data,
    loading,
    error,
    refetch,
  } = useBusinessRegistrations(
    page,
    PAGE_SIZE,
    status,
    documentType,
    debouncedSearch,
  );

  const items = data?.items ?? [];

  const counts = data?.counts;

  const pagination = data?.pagination;

  // ==========================================
  // SUMMARY CARDS
  // ==========================================

  const stats = [
    {
      label: "Total documents",
      value: counts?.totalCount,
      color: "text-[#25221F]",
    },
    {
      label: "Pending",
      value: counts?.pendingCount,
      color: "text-[#B98208]",
    },
    {
      label: "Under review",
      value: counts?.underReviewCount,
      color: "text-[#4677C5]",
    },
    {
      label: "Verified",
      value: counts?.verifiedCount,
      color: "text-[#20AA68]",
    },
    {
      label: "Rejected",
      value: counts?.rejectedCount,
      color: "text-[#DC4545]",
    },
  ];

  const tabs: {
    label: string;
    value: RegistrationFilter;
    count?: number;
  }[] = [
    {
      label: "All",
      value: "ALL",
      count: counts?.totalCount,
    },
    {
      label: "Pending",
      value: "PENDING",
      count: counts?.pendingCount,
    },
    {
      label: "Under review",
      value: "UNDER_REVIEW",
      count: counts?.underReviewCount,
    },
    {
      label: "Verified",
      value: "VERIFIED",
      count: counts?.verifiedCount,
    },
    {
      label: "Rejected",
      value: "REJECTED",
      count: counts?.rejectedCount,
    },
  ];

  // ==========================================
  // OPEN DETAILS
  // ==========================================

  function openDetails(documentId: string) {
    router.push(
      `/admin/events/onboard-partners/registration/${documentId}`,
    );
  }

  return (
    <div className="space-y-5 text-[#25221F]">

      {/* HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">
            Business Registration Verification
          </h2>

          <p className="mt-1 text-sm text-[#91897E]">
            Review and verify CIN and Udyam
            registration documents.
          </p>
        </div>

        <button
          type="button"
          onClick={refetch}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-[#E8E3DA] bg-white px-3 py-2 text-xs font-semibold disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={loading ? "animate-spin" : ""}
          />

          Refresh
        </button>
      </div>

      {/* INFORMATION BANNER */}

      <div className="flex items-start gap-3 rounded-xl border border-[#EED9A4] bg-[#FBF1DC] px-5 py-4">
        <ShieldCheck
          size={21}
          className="shrink-0 text-[#B78A27]"
        />

        <p className="text-sm leading-6 text-[#66583D]">
          Verify the submitted registration certificate,
          registration number and registered business name
          against official MCA or Udyam records before
          approving the document.
        </p>
      </div>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-[#E8E3DA] bg-white shadow-sm md:grid-cols-3 xl:grid-cols-5">
        {stats.map((item) => (
          <div
            key={item.label}
            className="border-b border-r border-[#EEE9E1] px-5 py-5"
          >
            <p className={`text-2xl font-bold ${item.color}`}>
              {item.value ?? "—"}
            </p>

            <p className="mt-1 text-xs font-medium text-[#91897E]">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* TABLE CONTAINER */}

      <div className="overflow-hidden rounded-2xl border border-[#E8E3DA] bg-white shadow-sm">

        {/* TABLE HEADER */}

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <h3 className="text-base font-bold">
              Registration Documents
            </h3>

            <p className="mt-1 text-xs text-[#91897E]">
              {pagination?.totalItems ?? 0} records
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">

            {/* DOCUMENT TYPE FILTER */}

            <select
              value={documentType}
              onChange={(e) => {
                setDocumentType(
                  e.target.value as DocumentTypeFilter,
                );

                setPage(1);
              }}
              className="h-9 rounded-lg border border-[#E8E3DA] bg-[#FAF9F6] px-3 text-xs outline-none"
            >
              <option value="ALL">
                All document types
              </option>

              <option value="CIN">CIN</option>

              <option value="UDYAM">Udyam</option>
            </select>

            {/* SEARCH */}

            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A29A8D]"
              />

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search business..."
                className="h-9 w-full rounded-lg border border-[#E8E3DA] bg-[#FAF9F6] pl-9 pr-3 text-xs outline-none focus:border-[#E95279] sm:w-64"
              />
            </div>
          </div>
        </div>

        {/* STATUS FILTERS */}

        <div className="flex gap-2 overflow-x-auto border-b border-[#E8E3DA] px-5 pb-3">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => {
                setStatus(tab.value);
                setPage(1);
              }}
              className={`
                flex shrink-0 items-center gap-2
                rounded-lg px-3 py-2
                text-xs font-semibold
                ${
                  status === tab.value
                    ? "bg-[#FCE8EE] text-[#D8446A]"
                    : "text-[#81796D] hover:bg-[#F7F4EF]"
                }
              `}
            >
              {tab.label}

              {tab.count !== undefined && (
                <span className="text-[10px] opacity-75">
                  {tab.count}
                </span>
              )}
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
          <div className="flex items-center justify-center gap-2 py-20">
            <Loader2
              size={20}
              className="animate-spin text-[#E95279]"
            />

            <span className="text-sm text-[#91897E]">
              Loading registration documents...
            </span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-[#F4F1EB]">
                <tr>
                  {[
                    "Business",
                    "Document type",
                    "Registration number",
                    "Submitted",
                    "Status",
                    "Manage",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-[#91897E]"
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
                    className="hover:bg-[#FCFAF7]"
                  >

                    {/* BUSINESS */}

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#FCE8EE] text-[#E95279]">
                          {item.business?.logoUrl ? (
                            <img
                              src={item.business.logoUrl}
                              alt="Business logo"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Building2 size={19} />
                          )}
                        </div>

                        <div>
                          <p className="max-w-[250px] text-[13px] font-bold">
                            {item.business?.legalName ||
                              item.registeredName ||
                              "Unknown business"}
                          </p>

                          <p className="mt-1 text-[11px] text-[#91897E]">
                            {item.business?.brandName ||
                              item.business?.constitution ||
                              "—"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* DOCUMENT TYPE */}

                    <td className="px-5 py-4">
                      <span
                        className={`
                          rounded-md px-2.5 py-1
                          text-[11px] font-bold
                          ${
                            item.documentType === "CIN"
                              ? "bg-[#E8F0FC] text-[#4677C5]"
                              : "bg-[#E5F6EB] text-[#20A365]"
                          }
                        `}
                      >
                        {item.documentType}
                      </span>
                    </td>

                    {/* REGISTRATION NUMBER */}

                    <td className="px-5 py-4">
                      <p className="whitespace-nowrap text-xs font-semibold">
                        {item.registrationNumber}
                      </p>
                    </td>

                    {/* SUBMITTED */}

                    <td className="whitespace-nowrap px-5 py-4 text-xs">
                      {dateText(item.submittedAt)}
                    </td>

                    {/* STATUS */}

                    <td className="px-5 py-4">
                      <RegistrationStatus
                        status={item.status}
                      />
                    </td>

                    {/* MANAGE */}

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          openDetails(item.id)
                        }
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#FBF0D9] px-3 py-1.5 text-xs font-semibold text-[#B98208] hover:bg-[#F6E4BB]"
                      >
                        {item.status === "PENDING" ||
                        item.status === "UNDER_REVIEW"
                          ? "Review"
                          : "View details"}

                        <ChevronRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}

                {items.length === 0 && (
                  <tr>
                    <td colSpan={6}>
                      <div className="flex flex-col items-center gap-2 py-16">
                        <FileText
                          size={32}
                          className="text-[#C6BFB3]"
                        />

                        <p className="text-sm font-semibold">
                          No registration documents found
                        </p>

                        <p className="text-xs text-[#91897E]">
                          Try changing your filters.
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

        {pagination && !loading && !error && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEE9E1] px-5 py-3">
            <p className="text-xs text-[#91897E]">
              Showing{" "}
              {pagination.totalItems === 0
                ? 0
                : (pagination.page - 1) *
                    pagination.limit +
                  1}
              {" – "}
              {Math.min(
                pagination.page * pagination.limit,
                pagination.totalItems,
              )}{" "}
              of {pagination.totalItems} documents
            </p>

            <div className="flex items-center gap-2">
              <button
                aria-label="Previous page"
                disabled={!pagination.hasPreviousPage}
                onClick={() =>
                  setPage((prev) =>
                    Math.max(1, prev - 1),
                  )
                }
                className="rounded-lg border border-[#E8E3DA] p-1.5 disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>

              <span className="rounded-lg bg-[#FCE8EE] px-3 py-1.5 text-xs font-semibold text-[#D8446A]">
                {pagination.page} /{" "}
                {Math.max(1, pagination.totalPages)}
              </span>

              <button
                aria-label="Next page"
                disabled={!pagination.hasNextPage}
                onClick={() =>
                  setPage((prev) => prev + 1)
                }
                className="rounded-lg border border-[#E8E3DA] p-1.5 disabled:opacity-30"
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