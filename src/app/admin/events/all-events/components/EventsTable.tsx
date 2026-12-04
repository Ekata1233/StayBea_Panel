import { bookedSeats, formatEntry, seatCapacity, type Listing } from "../listings";

const statusStyle: Record<string, string | undefined> = {
  "On sale": "bg-[#e3f6ed] text-[#216b4a]",
  "Sold out": "bg-[#eee8fc] text-[#6446b6]",
  "In review": "bg-[#fff3d9] text-[#785819]",
  "Changes requested": "bg-[#fce9ee] text-[#a12d4c]",
  Completed: "bg-[#f1efec] text-[#625c56]",
};

function BookingBreakdown({ listing }: { listing: Listing }) {
  const booked = bookedSeats(listing);
  const capacity = seatCapacity(listing);
  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-center gap-2 whitespace-nowrap font-bold">
        {booked != null && capacity != null && capacity > 0 ? (
          <progress aria-label="Seats booked" className="h-2 w-16 overflow-hidden rounded-full bg-[#eeeae3] [&::-moz-progress-bar]:bg-[#d75076] [&::-webkit-progress-bar]:bg-[#eeeae3] [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-gradient-to-r [&::-webkit-progress-value]:from-[#f492ad] [&::-webkit-progress-value]:to-[#d75076]" value={Math.min(booked, capacity)} max={capacity} />
        ) : (
          <span aria-hidden="true" className="h-2 w-16 rounded-full bg-[#eeeae3]" />
        )}
        {booked ?? "—"}/{capacity ?? "—"}
        {(listing.waitlist ?? 0) > 0 && <span className="rounded-lg bg-[#fff3d9] px-2 py-0.5 text-xs text-[#785819]">+{listing.waitlist} waitlist</span>}
      </div>
      <div className="whitespace-nowrap text-xs text-[#68635e]">
        <span className="text-[#aa3f5d]" aria-label={`Women: ${listing.women ?? "—"} of ${listing.womenCapacity ?? "—"}`}>♀ {listing.women ?? "—"}/{listing.womenCapacity ?? "—"}</span>
        {" · "}
        <span className="text-[#36658c]" aria-label={`Men: ${listing.men ?? "—"} of ${listing.menCapacity ?? "—"}`}>♂ {listing.men ?? "—"}/{listing.menCapacity ?? "—"}</span>
      </div>
    </div>
  );
}

export function EventsTable({ rows, onManage, onReset }: {
  rows: Listing[];
  onManage: (row: Listing) => void;
  onReset: () => void;
}) {
  return (
    <div role="region" aria-label="Event and trip listings" tabIndex={0} className="overflow-x-auto border-t border-[#e9e5df]">
      <table className="w-full min-w-[920px] text-left text-sm">
        <thead className="bg-[#f4f1ea] text-xs uppercase tracking-wider text-[#6c645b]">
          <tr>
            {["Listing", "City & host", "When & where", "Entry", "Seats · women / men", "Status"].map((heading) => (
              <th scope="col" key={heading} className="px-4 py-4 first:pl-5">{heading}</th>
            ))}
            <th scope="col" className="px-4"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#eeebe5]">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-[#fdfbf8]">
              <th scope="row" className="px-4 py-4 pl-5 text-left font-normal">
                <div className="flex min-w-[215px] items-center gap-3">
                  <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fce8ee] text-xl">{row.icon}</span>
                  <div>
                    <div className="font-bold">{row.title}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#68635e]">
                      <span>{row.id} · {row.format}</span>
                      <span className={`rounded-md px-1.5 py-0.5 font-bold ${row.source === "Welvors" ? "bg-[#fce8ee] text-[#a73555]" : "bg-[#eee8fc] text-[#6446b6]"}`}>{row.source === "Welvors" ? "✦ Welvors" : row.source}</span>
                    </div>
                  </div>
                </div>
              </th>
              <td className="px-4 py-4">
                <span className="inline-block whitespace-nowrap rounded-lg bg-[#fff3d9] px-2 py-1 text-xs font-bold text-[#785819]"><span aria-hidden="true">📍 </span>{row.city || "—"}</span>
                <div className="mt-1 text-xs text-[#68635e]">{row.host}</div>
              </td>
              <td className="px-4 py-4">
                <div className="whitespace-nowrap font-bold">{row.when}</div>
                <div className="mt-1 text-xs text-[#68635e]">{row.venue}</div>
              </td>
              <td className="whitespace-nowrap px-4 py-4 font-bold">{formatEntry(row.price)}</td>
              <td className="px-4 py-4"><BookingBreakdown listing={row} /></td>
              <td className="px-4 py-4">
                <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1 text-xs font-bold ${statusStyle[row.status] ?? "bg-[#f1efec] text-[#625c56]"}`}>
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" /> {row.status}
                </span>
              </td>
              <td className="py-4 pl-2 pr-5 text-right">
                <button type="button" aria-label={`Manage ${row.title}`} onClick={() => onManage(row)}
                  className="rounded-xl border border-[#e7e1d8] px-3 py-2 font-bold hover:bg-[#f5f2ec]">Manage</button>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr><td colSpan={7} className="px-5 py-12 text-center">
              <p className="font-semibold">No listings match your filters.</p>
              <button type="button" className="mt-2 font-semibold text-[#a73555] underline" onClick={onReset}>Clear filters</button>
            </td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
