"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Props {
  page: number;
  limit: number;
  totalPages: number;
  totalItems: number;
  onChange: (page: number) => void;
}

export default function UserGiftsPagination({
  page,
  limit,
  totalPages,
  totalItems,
  onChange,
}: Props) {
  const start =
    totalItems === 0
      ? 0
      : (page - 1) * limit + 1;

  const end = Math.min(
    page * limit,
    totalItems,
  );

  // Maximum 5 visible page numbers

  const startPage = Math.max(
    1,
    Math.min(page - 2, totalPages - 4),
  );

  const endPage = Math.min(
    totalPages,
    startPage + 4,
  );

  const pages = Array.from(
    {
      length: Math.max(
        0,
        endPage - startPage + 1,
      ),
    },
    (_, index) => startPage + index,
  );

  const buttonClass =
    "flex h-7 min-w-7 items-center justify-center rounded-md border border-[#E6E0D8] px-1.5 text-[11px] font-semibold transition-colors hover:bg-[#F4F1EB] disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E0D8] bg-white px-4 py-2.5">

      {/* RECORD COUNT */}

      <p className="text-[11px] text-[#918B82]">
        Showing{" "}
        <span className="font-semibold text-[#292724]">
          {start}–{end}
        </span>
        {" "}of{" "}
        <span className="font-semibold text-[#292724]">
          {totalItems}
        </span>
      </p>

      {/* PAGINATION BUTTONS */}

      <div className="flex items-center gap-1">

        {/* PREVIOUS */}

        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className={buttonClass}
        >
          <ChevronLeft size={14} />
        </button>

        {/* PAGE NUMBERS */}

        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            aria-label={`Page ${pageNumber}`}
            aria-current={
              page === pageNumber
                ? "page"
                : undefined
            }
            onClick={() => onChange(pageNumber)}
            className={`
              flex h-7 min-w-7 items-center
              justify-center rounded-md border
              px-1.5 text-[11px] font-semibold
              transition-colors
              ${
                page === pageNumber
                  ? "border-[#292724] bg-[#292724] text-white"
                  : "border-[#E6E0D8] bg-white text-[#918B82] hover:bg-[#F4F1EB]"
              }
            `}
          >
            {pageNumber}
          </button>
        ))}

        {/* NEXT */}

        <button
          type="button"
          aria-label="Next page"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          className={buttonClass}
        >
          <ChevronRight size={14} />
        </button>

      </div>

    </div>
  );
}