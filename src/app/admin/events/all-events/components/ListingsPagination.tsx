import { ChevronLeft, ChevronRight } from "lucide-react";
import type { EventsPagination } from "../eventsApi";

export function ListingsPagination({ pagination, onPage }: {
  pagination: EventsPagination;
  onPage: (page: number) => void;
}) {
  const { page, total, totalPages, hasPreviousPage, hasNextPage } = pagination;
  const buttonStyle = "inline-flex items-center gap-1 rounded-xl border border-[#e7e1d8] px-3 py-2 font-semibold hover:bg-[#f5f2ec] disabled:opacity-40";

  return (
    <nav aria-label="Listings pagination" className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e9e5df] px-5 py-4 text-sm">
      <p className="text-[#68635e]">{total} total listings</p>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" disabled={!hasPreviousPage} onClick={() => onPage(page - 1)} className={buttonStyle}>
          <ChevronLeft size={16} aria-hidden="true" /> Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button type="button" disabled={!hasNextPage} onClick={() => onPage(page + 1)} className={buttonStyle}>
          Next <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
