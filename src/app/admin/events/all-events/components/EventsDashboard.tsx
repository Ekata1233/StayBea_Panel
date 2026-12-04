"use client";

import { useState } from "react";
import { listings as sampleListings, type Listing } from "../listings";
import { useEventsPage } from "../useEventsPage";
import { emptyFilters, EventsFilters, type Category } from "./EventsFilters";
import { EventsSummary, ReviewBanner } from "./EventsSummary";
import { EventsTable } from "./EventsTable";
import { ListingDetails } from "./ListingDetails";
import { ListingsPagination } from "./ListingsPagination";

const categoryMatches: Record<Category, (row: Listing) => boolean> = {
  All: () => true,
  Events: (row) => row.kind === "Event",
  Trips: (row) => row.kind === "Trip",
  "Partner App": (row) => row.source === "Partner App",
  "Needs review": (row) => row.source === "Partner App" && row.status === "In review",
};

function exportListings(rows: Listing[]) {
  const records = [
    ["ID", "Title", "Format", "Source", "City", "Host", "When", "Venue", "Entry from (INR)", "Women booked", "Women capacity", "Men booked", "Men capacity", "Waitlist", "Status"],
    ...rows.map((row) => [
      row.id, row.title, row.format, row.source, row.city, row.host, row.when, row.venue,
      row.price, row.women, row.womenCapacity, row.men, row.menCapacity, row.waitlist, row.status,
    ]),
  ];
  const csv = records.map((record) => record.map((value) => {
    const text = String(value ?? "");
    const escaped = typeof value === "string" && (/^[\t\r\n]|^\s*[=+@-]/).test(text) ? "'" + text : text;
    return `"${escaped.replaceAll('"', '""')}"`;
  }).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "events-and-trips.csv";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function EventsDashboard() {
  const [category, setCategory] = useState<Category>("All");
  const [filters, setFilters] = useState(emptyFilters);
  const [selected, setSelected] = useState<Listing | null>(null);
  const [page, setPage] = useState(1);
  const { data, loading, retry } = useEventsPage(page);
  const showSample = !loading && !data?.rows.length;
  const listings = showSample ? sampleListings : data?.rows ?? [];
  const pending = listings.filter(categoryMatches["Needs review"]).length;
  const changes = listings.filter((row) => row.source === "Partner App" && row.status === "Changes requested").length;
  const query = filters.query.trim().toLowerCase();
  const visibleRows = listings.filter((row) =>
    categoryMatches[category](row) &&
    (!filters.city || row.city === filters.city) &&
    (!filters.format || row.format === filters.format) &&
    (!filters.status || row.status === filters.status) &&
    [row.title, row.venue, row.id].some((value) => value.toLowerCase().includes(query)),
  );

  function showCategory(nextCategory: Category) {
    setCategory(nextCategory);
    setFilters(emptyFilters);
  }

  return (
    <div className="min-w-0 bg-[#faf8f4] text-[#25211e]">
      <header className="border-b border-[#ebe7df] px-4 py-4 sm:px-6">
        <h1 className="text-2xl font-bold leading-tight">Events &amp; trips</h1>
        <p className="mt-1 text-sm font-medium text-[#68635e]">Welvors-run and Partner App listings</p>
      </header>
      <div className="space-y-5 px-4 py-4 sm:px-6">
        <ReviewBanner count={pending} changes={changes} onOpen={() => showCategory("Needs review")} />
        <EventsSummary rows={visibleRows} live={Boolean(data?.rows.length)} />
        <section aria-label="Listings" className="overflow-hidden rounded-2xl border border-[#e9e5df] bg-white shadow-sm">
          <EventsFilters category={category} onCategory={setCategory} filters={filters} onFilters={setFilters}
            rows={listings} pending={pending} onExport={() => exportListings(visibleRows)} canExport={visibleRows.length > 0} />
          {loading ? (
            <p role="status" className="border-t border-[#e9e5df] px-5 py-10 text-center text-sm">Loading listings…</p>
          ) : (
            <>
              {showSample && (
                <div role="status" className="flex flex-wrap items-center gap-3 border-t border-[#e9e5df] px-5 py-3 text-sm text-[#68635e]">
                  <span>{data === null ? "Live listings are unavailable. Showing sample listings." : "No live listings on this page. Showing sample listings."}</span>
                  {data === null && <button type="button" onClick={retry} className="font-semibold text-[#a73555] underline">Try again</button>}
                  {page > 1 && !data?.pagination.hasPreviousPage && (
                    <button type="button" onClick={() => setPage(1)} className="font-semibold underline">First page</button>
                  )}
                </div>
              )}
              <EventsTable rows={visibleRows} onManage={setSelected} onReset={() => showCategory("All")} />
              {data && data.pagination.totalPages > 0 && <ListingsPagination pagination={data.pagination} onPage={setPage} />}
            </>
          )}
        </section>
      </div>
      {selected && <ListingDetails listing={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
