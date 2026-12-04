import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { formatEntry, type Listing } from "../listings";

export function ListingDetails({ listing, onClose }: { listing: Listing; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const fields = [
    ["Status", listing.status],
    ["Source", listing.source],
    ["City", listing.city || "—"],
    ["Host", listing.host],
    ["When", listing.when],
    ["Venue", listing.venue],
    ["Entry", formatEntry(listing.price)],
    ["Waitlist", listing.waitlist ?? "—"],
    ["Women booked", `${listing.women ?? "—"}/${listing.womenCapacity ?? "—"}`],
    ["Men booked", `${listing.men ?? "—"}/${listing.menCapacity ?? "—"}`],
  ];

  return (
    <dialog ref={dialogRef} aria-labelledby="listing-title" onCancel={onClose}
      className="max-h-[90vh] w-[calc(100%_-_2rem)] max-w-lg rounded-2xl bg-white p-6 text-[#25211e] shadow-xl backdrop:bg-black/40">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="listing-title" className="text-xl font-bold">{listing.title}</h2>
          <p className="mt-1 text-sm text-[#68635e]">{listing.id} · {listing.format}</p>
        </div>
        <button type="button" aria-label="Close listing details" onClick={onClose} className="rounded-lg p-2 hover:bg-[#f5f2ec]">
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-[#f8f6f2] p-4 text-sm">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[#68635e]">{label}</dt>
            <dd className="mt-1 font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </dialog>
  );
}
