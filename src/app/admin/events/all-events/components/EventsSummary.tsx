import { ArrowRight } from "lucide-react";
import { bookedSeats, formatPrice, type Listing } from "../listings";

export function ReviewBanner({ count, changes, onOpen }: {
  count: number;
  changes: number;
  onOpen: () => void;
}) {
  return (
    <section className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-[#f0e2be] bg-[#fff6e4] px-5 py-4 text-sm text-[#725520]">
      <strong><span aria-hidden="true">⏳ </span>{count} partner listings waiting for review</strong>
      <p>Partners see “In review” until you approve · SLA 24h · {changes} sent back for changes</p>
      <button type="button" onClick={onOpen} className="ml-auto inline-flex items-center gap-2 font-semibold hover:underline">
        Open review queue <ArrowRight size={15} aria-hidden="true" />
      </button>
    </section>
  );
}

export function EventsSummary({ rows, live }: { rows: Listing[]; live: boolean }) {
  const seats = rows.reduce((total, row) => total + (bookedSeats(row) ?? 0), 0);
  const women = rows.reduce((total, row) => total + (row.women ?? 0), 0);
  const revenue = rows.reduce((total, row) => total + (row.price ?? 0) * (bookedSeats(row) ?? 0), 0);
  const hasSeatCounts = rows.every((row) => bookedSeats(row) != null);
  const hasWomenCounts = rows.every((row) => row.women != null);
  const metrics = [
    ["Listings shown", rows.length],
    ["On sale now", rows.filter((row) => row.status === "On sale").length],
    ["Seats booked", hasSeatCounts ? seats : "—"],
    ["Women in bookings", !hasSeatCounts || !hasWomenCounts ? "—" : seats ? `${Math.round(women / seats * 100)}%` : "0%"],
    [live ? "Ticket revenue (sample)" : "Ticket revenue", live ? "₹11.1L" : revenue >= 100000 ? `₹${(revenue / 100000).toFixed(1)}L` : formatPrice(revenue)],
    [live ? "Mutual matches 💞 (sample)" : "Mutual matches 💞", live ? 12 : rows.reduce((total, row) => total + (row.matches ?? 0), 0)],
  ];

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#e9e5df] bg-[#e9e5df] shadow-sm sm:grid-cols-3 xl:grid-cols-6">
      {metrics.map(([label, value], index) => (
        <div key={label} className="flex flex-col-reverse gap-1 bg-white px-5 py-4 xl:py-5">
          <dt className="text-sm font-medium text-[#68635e]">{label}</dt>
          <dd className={`text-2xl font-bold tabular-nums ${index === 5 ? "text-[#b93f62]" : ""}`}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
