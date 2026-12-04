import { Download } from "lucide-react";
import type { Listing } from "../listings";

export const categories = ["All", "Events", "Trips", "Partner App", "Needs review"] as const;
export type Category = (typeof categories)[number];
export const emptyFilters = { query: "", city: "", format: "", status: "" };
export type Filters = typeof emptyFilters;

const categoryIcons = { All: "", Events: "🎉", Trips: "✈️", "Partner App": "", "Needs review": "⏳" };

export function EventsFilters({ category, onCategory, filters, onFilters, rows, pending, onExport, canExport }: {
  category: Category;
  onCategory: (category: Category) => void;
  filters: Filters;
  onFilters: (filters: Filters) => void;
  rows: Listing[];
  pending: number;
  onExport: () => void;
  canExport: boolean;
}) {
  const selectFields = [
    { key: "city", label: "All cities" },
    { key: "format", label: "All formats" },
    { key: "status", label: "All statuses" },
  ] as const;

  return (
    <div className="flex flex-wrap items-center gap-3 p-4">
      <div role="group" aria-label="Listing category" className="flex flex-wrap gap-1">
        {categories.map((item) => (
          <button key={item} type="button" aria-pressed={category === item} onClick={() => onCategory(item)}
            className={`rounded-xl px-3 py-2.5 text-sm font-semibold ${category === item ? "bg-[#22201e] text-white" : "text-[#625c56] hover:bg-[#f5f2ec]"}`}>
            {categoryIcons[item] && <span aria-hidden="true" className="mr-1">{categoryIcons[item]}</span>}
            {item}{item === "Needs review" && <span className="ml-1 tabular-nums">{pending}</span>}
          </button>
        ))}
      </div>
      <input type="search" title="Search this page" aria-label="Search listings by title, venue, or ID" placeholder="Search title or venue..."
        value={filters.query} onChange={(event) => onFilters({ ...filters, query: event.target.value })}
        className="min-w-40 flex-1 rounded-xl border border-[#e7e1d8] bg-[#f5f2ec] px-3 py-2.5 text-sm placeholder:text-[#706960]" />
      {selectFields.map(({ key, label }) => (
        <select key={key} aria-label={key === "city" ? "City" : key === "format" ? "Format" : "Status"} value={filters[key]}
          onChange={(event) => onFilters({ ...filters, [key]: event.target.value })}
          className="max-w-full rounded-xl border border-[#e7e1d8] bg-white py-2.5 pl-3 pr-6 text-sm font-semibold">
          <option value="">{label}</option>
          {Array.from(new Set([filters[key], ...rows.map((row) => row[key])].filter(Boolean))).sort().map((option) => <option key={option}>{option}</option>)}
        </select>
      ))}
      <button type="button" disabled={!canExport} onClick={onExport}
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#e7e1d8] px-3 py-2.5 text-sm font-semibold hover:bg-[#f5f2ec] disabled:opacity-50">
        <Download size={15} aria-hidden="true" /> Export
      </button>
    </div>
  );
}
