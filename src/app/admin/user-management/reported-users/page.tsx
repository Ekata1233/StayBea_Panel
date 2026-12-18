"use client";
import Link from "next/link";
import { useState } from "react";
import { Eye, Search } from "lucide-react";
import { listReports, route, statuses } from "./reports";
import {
  Badge,
  Person,
  button,
  card,
  date,
  label,
  useReportData,
} from "./shared";

export default function Reports() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data, feedback } = useReportData(page, listReports);
  const query = search.trim().toLowerCase();
  const rows = data?.data.filter((r) =>
    [
      r.id,
      r.reporterId,
      r.reportedId,
      r.reporter?.fullName,
      r.reportedUser?.fullName,
      label(r.reason),
      label(r.status),
    ].some((value) => value?.toLowerCase().includes(query)),
  );
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Moderation</h1>
          <p className="text-[#756e64]">
            {data ? data.pagination.total + " total reports" : "User reports"}
          </p>
        </div>
        <label className="flex w-full items-center gap-3 rounded-xl border border-[#ded8ce] bg-white px-4 py-3 sm:w-96">
          <Search size={18} />
          <input
            type="search"
            aria-label="Search this page"
            placeholder="Search this page by name, ID or reason"
            className="min-w-0 flex-1 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </header>
      {!data ? (
        feedback
      ) : (
        <>
          <section>
            <h2 className="mb-2 text-sm font-semibold text-[#756e64]">
              Status on this page
            </h2>
            <div
              className={
                card +
                " grid grid-cols-2 divide-x divide-[#eee8df] sm:grid-cols-4"
              }
            >
              {statuses.map((status) => (
                <div key={status} className="p-5">
                  <p className="mb-2 text-2xl font-bold">
                    {data.data.filter((r) => r.status === status).length}
                  </p>
                  <Badge status={status} />
                </div>
              ))}
            </div>
          </section>
          <section className={card}>
            <h2 className="p-6 text-xl font-bold">Reported members</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[940px] text-left text-sm">
                <thead className="bg-[#f6f3ed] text-xs uppercase tracking-wider text-[#746c62]">
                  <tr>
                    {[
                      "Member",
                      "Reason",
                      "Reported by",
                      "Block requested",
                      "When",
                      "Status",
                      "Action",
                    ].map((x) => (
                      <th key={x} className="px-4 py-4">
                        {x}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows?.map((r) => (
                    <tr
                      key={r.id}
                      className="border-t border-[#eee8df] hover:bg-[#fcfaf6] [&>td]:p-4"
                    >
                      <td>
                        <Person member={r.reportedUser} id={r.reportedId} />
                      </td>
                      <td>
                        {label(r.reason)}
                        <p className="text-xs text-[#756e64]" title={r.id}>
                          #{r.id.slice(0, 8)}
                        </p>
                      </td>
                      <td>{r.reporter?.fullName || r.reporterId}</td>
                      <td>{r.alsoBlock ? "Yes" : "No"}</td>
                      <td>{date(r.createdAt)}</td>
                      <td>
                        <Badge status={r.status} />
                      </td>
                      <td>
                        <Link
                          className={button}
                          href={route + "/" + encodeURIComponent(r.id)}
                          aria-label={"View report " + r.id}
                        >
                          <Eye size={15} />
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!rows?.length && (
              <p className="p-8 text-center">
                {query
                  ? "No matching reports on this page."
                  : "No reports found."}
              </p>
            )}
            <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-[#eee8df] p-4 text-sm">
              <span className="mr-auto">
                Page {page} of {Math.max(1, data.pagination.totalPages)}
              </span>
              <button
                className={button}
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
              <button
                className={button}
                disabled={page >= data.pagination.totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </footer>
          </section>
        </>
      )}
    </>
  );
}
