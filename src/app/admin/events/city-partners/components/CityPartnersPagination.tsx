"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  useCityPartners,
} from "@/context/CityPartnersContext";

export default function CityPartnersPagination() {
  const {
    page,
    setPage,
    pageSize,
    totalPages,
    totalItems,
    loading,
  } = useCityPartners();

  if (loading && totalItems === 0) {
    return null;
  }

  if (totalItems === 0) {
    return null;
  }

  const start =
    (page - 1) * pageSize + 1;

  const end = Math.min(
    page * pageSize,
    totalItems,
  );

  const firstVisiblePage = Math.max(
    1,
    Math.min(
      page - 2,
      totalPages - 4,
    ),
  );

  const visiblePages = Array.from(
    {
      length: Math.min(5, totalPages),
    },
    (_, index) =>
      firstVisiblePage + index,
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e7e1d7] px-5 py-4 sm:px-6">

      <p className="text-sm text-[#91897e]">
        Showing{" "}

        <span className="font-semibold text-[#201f1d]">
          {start}–{end}
        </span>

        {" "}of{" "}

        <span className="font-semibold text-[#201f1d]">
          {totalItems}
        </span>

        {" "}partners
      </p>

      {totalPages > 1 && (
        <div className="flex items-center gap-1.5">

          <button
            type="button"
            onClick={() => setPage(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e7e1d7] bg-white transition hover:bg-[#f4f1ea] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {visiblePages.map((number) => (
            <button
              key={number}
              type="button"
              onClick={() => setPage(number)}
              aria-current={
                page === number
                  ? "page"
                  : undefined
              }
              className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold transition ${
                page === number
                  ? "bg-[#e9537a] text-white"
                  : "border border-[#e7e1d7] bg-white text-[#91897e] hover:bg-[#f4f1ea]"
              }`}
            >
              {number}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages}
            aria-label="Next page"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e7e1d7] bg-white transition hover:bg-[#f4f1ea] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

        </div>
      )}

    </div>
  );
}