import type {
  ReactivationListing,
} from "../reactivations.types";

// ==========================================
// STATUS STYLES
// ==========================================

const statusStyles: Record<string, string> = {
  DRAFT:
    "bg-[#f1efec] text-[#625c56]",

  SUBMITTED:
    "bg-[#fff3d9] text-[#785819]",

  UNDER_REVIEW:
    "bg-[#e8efff] text-[#365c9c]",

  APPROVED:
    "bg-[#e3f6ed] text-[#216b4a]",

  REJECTED:
    "bg-[#fce9ee] text-[#a12d4c]",

  PUBLISHED:
    "bg-[#e3f6ed] text-[#216b4a]",

  EXPIRED:
    "bg-[#f1efec] text-[#625c56]",

  COMPLETED:
    "bg-[#eee8fc] text-[#6446b6]",

  CANCELLED:
    "bg-[#fce9ee] text-[#a12d4c]",

  PAUSED:
    "bg-[#fff3d9] text-[#785819]",
};

function formatStatus(status: string) {
  return status
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase(),
    );
}

function StatusChip({
  status,
}: {
  status: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1 text-xs font-bold ${
        statusStyles[status] ??
        "bg-[#f1efec] text-[#625c56]"
      }`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />

      {formatStatus(status)}
    </span>
  );
}

// ==========================================
// TABLE PROPS
// ==========================================

import TrendingToggle from "../../components/TrendingToggle";
interface ReactivationsTableProps {
  showTrending: boolean;
  onUpdated: (id:string,value:boolean)=>void;
  rows: ReactivationListing[];

  onManage: (
    row: ReactivationListing,
  ) => void;

  onReset: () => void;
}

// ==========================================
// REACTIVATION TABLE
// ==========================================

export default function ReactivationsTable({
  rows,
  showTrending, onUpdated, onManage,
  onReset,
}: ReactivationsTableProps) {
  return (
    <div
      role="region"
      aria-label="Event reactivation listings"
      tabIndex={0}
      className="overflow-x-auto border-t border-[#e9e5df]"
    >
      <table className="w-full min-w-[1100px] text-left text-sm">

        {/* TABLE HEADER */}

        <thead className="bg-[#f4f1ea] text-xs uppercase tracking-wider text-[#6c645b]">

          <tr>
            {[
              "Listing",
              "Organizer",
              "Proposed schedule",
              "Submitted at",
              "Previous status",
              "Request status",
              ...(showTrending ? ["Trending"] : []), "Action",
            ].map((heading) => (
              <th
                scope="col"
                key={heading}
                className="whitespace-nowrap px-4 py-4 first:pl-5"
              >
                {heading}
              </th>
            ))}
          </tr>

        </thead>

        {/* TABLE BODY */}

        <tbody className="divide-y divide-[#eeebe5]">

          {rows.map((row) => (
            <tr
              key={row.id}
              className="transition hover:bg-[#fdfbf8]"
            >

              {/* EVENT TITLE */}

              <th
                scope="row"
                className="px-4 py-4 pl-5 text-left font-normal"
              >
                <div className="flex min-w-[215px] items-center gap-3">

                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fce8ee] text-xl"
                  >
                    {row.icon}
                  </span>

                  <div className="min-w-0">

                    <div className="font-bold">
                      {row.title}
                    </div>

                    <div className="mt-1 text-xs text-[#68635e]">
                      {row.format}
                    </div>

                    <div
                      title={row.id}
                      className="mt-1 font-mono text-[10px] text-[#8b8279]"
                    >
                      ID: {row.id.slice(0, 8)}...
                    </div>

                  </div>

                </div>
              </th>

              {/* ORGANIZER */}

              <td className="px-4 py-4">
                <div className="max-w-[190px] text-xs font-semibold">
                  {row.organizer}<div className="text-xs text-[#68635e]">{row.city}</div>
                </div>

                <span className="mt-1 inline-block rounded-md bg-[#eee8fc] px-1.5 py-0.5 text-[10px] font-bold text-[#6446b6]">
                  Partner App
                </span>
              </td>

              {/* PROPOSED DATE */}

              <td className="px-4 py-4">
                <div className="whitespace-nowrap text-xs font-bold">
                  {row.proposedDate}<div className="text-xs text-[#68635e]">{row.venue}</div>
                </div>

                <div className="mt-1 text-xs text-[#68635e]">
                  Capacity: {row.totalCapacity ?? "—"}
                </div>
              </td>

              {/* SUBMITTED DATE */}

              <td className="whitespace-nowrap px-4 py-4 text-xs font-medium text-[#625c56]">
                {row.submittedAt}
              </td>

              {/* PREVIOUS EVENT STATUS */}

              <td className="px-4 py-4">
                <StatusChip
                  status={row.previousStatus}
                />
              </td>

              {/* REACTIVATION STATUS */}

              <td className="px-4 py-4">
                <StatusChip status={row.status} />

                {row.rejectionReason && (
                  <p
                    title={row.rejectionReason}
                    className="mt-1 max-w-[150px] truncate text-[11px] text-[#a12d4c]"
                  >
                    {row.rejectionReason}
                  </p>
                )}
              </td>

              {/* MANAGE */}

              {showTrending && <td className="px-4 py-4"><TrendingToggle eventId={row.eventId} isTrending={row.isTrending} onUpdated={onUpdated}/></td>}
              <td className="py-4 pl-2 pr-5 text-right">
                <button
                  type="button"
                  aria-label={`Manage ${row.title} reactivation`}
                  onClick={() => onManage(row)}
                  className="rounded-xl border border-[#e7e1d8] px-3 py-2 text-sm font-bold transition hover:bg-[#f5f2ec]"
                >
                  Manage
                </button>
              </td>

            </tr>
          ))}

          {/* EMPTY STATE */}

          {rows.length === 0 && (
            <tr>
              <td
                colSpan={showTrending ? 8 : 7}
                className="px-5 py-12 text-center"
              >
                <p className="font-semibold">
                  No reactivation requests found.
                </p>

                <button
                  type="button"
                  onClick={onReset}
                  className="mt-2 text-sm font-semibold text-[#a73555] underline"
                >
                  Clear filters
                </button>
              </td>
            </tr>
          )}

        </tbody>

      </table>
    </div>
  );
}