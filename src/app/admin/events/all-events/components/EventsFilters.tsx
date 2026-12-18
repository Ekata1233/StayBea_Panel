"use client";
import { Download } from "lucide-react";
import type { Listing } from "../listings";
export const categories = ["All", "Events", "Trips", "Partner App", "Needs review"] as const;
export type Category = (typeof categories)[number];
export const emptyFilters = { query: "", city: "", format: "", status: "" };
export type Filters = typeof emptyFilters;
export function EventsFilters({ category, onCategory, filters, onFilters, rows, onExport, canExport }: {
  category: Category; onCategory: (category: Category) => void; filters: Filters;
  onFilters: (filters: Filters) => void; rows: Pick<Listing, "city">[]; pending: number;
  onExport: () => void; canExport: boolean;
}) {
  return <div className="flex flex-wrap items-center gap-3 p-4">
    {category !== "All" && <button type="button" onClick={() => onCategory("All")} className="rounded-xl border px-3 py-2 text-sm">Clear {category} filter</button>}
    <input type="search" title="Search this page" aria-label="Search listings by title, venue, or ID" placeholder="Search title or venue..." value={filters.query} onChange={event => onFilters({...filters, query: event.target.value})} className="min-w-40 flex-1 rounded-xl border border-[#e7e1d8] bg-white px-3 py-2.5 text-sm"/>
    <select aria-label="City" value={filters.city} onChange={event => onFilters({...filters, city: event.target.value})} className="rounded-xl border border-[#e7e1d8] bg-white px-3 py-2.5 text-sm font-semibold">
      <option value="">All cities</option>
      {Array.from(new Set([filters.city,...rows.map(row => row.city)].filter(Boolean))).sort().map(city => <option key={city} value={city}>{city}</option>)}
    </select>
    <button type="button" disabled={!canExport} onClick={onExport} className="inline-flex items-center gap-1.5 rounded-xl border border-[#e7e1d8] px-3 py-2.5 text-sm font-semibold hover:bg-[#f5f2ec] disabled:opacity-50"><Download size={15} aria-hidden="true"/> Export</button>
  </div>;
}
