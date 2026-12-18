"use client";
import { useCallback, useState } from "react";
import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight, Eye } from "lucide-react";
import { API_BASE_URL } from "@/utils/api";
import type { UserTabProps } from "../types/userDetails";
import {
  route,
  type Report,
  type Member,
} from "../../../reported-users/reports";
import {
  Badge,
  Person,
  button,
  card,
  date,
  label,
  useReportData,
} from "../../../reported-users/shared";

type ReportedUser = Pick<Member, "id" | "fullName" | "photo"> & {
  report: Pick<Report, "id" | "reason" | "status"> & { reportedAt: string };
};
type Result<T> = {
  success: boolean;
  message?: string;
  pagination: { total: number; totalPages: number };
  data: T[];
  totalReportedUsers?: number;
};

function useReports<T>({ userId, token }: UserTabProps, path: string) {
  const [page, setPage] = useState(1);
  const load = useCallback(
    async (page: number, signal: AbortSignal) => {
      const base = API_BASE_URL.replace(/\/+$/, "").replace(/\/api$/, "");
      const url =
        base +
        "/api/admin/reports/user/" +
        encodeURIComponent(userId) +
        path +
        "?page=" +
        page +
        "&limit=20";
      const response = await fetch(url, {
        signal,
        credentials: "include",
        cache: "no-store",
        headers: {
          Accept: "application/json",
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
      });
      const result: Result<T> | null = await response.json().catch(() => null);
      if (
        !response.ok ||
        !result?.success ||
        !Array.isArray(result.data) ||
        !result.pagination
      )
        throw new Error(result?.message || "Unable to load reports.");
      return result;
    },
    [userId, token, path],
  );
  const result = useReportData(page, load);
  return { ...result, page, setPage };
}

export default function UserReports(props: UserTabProps) {
  const [incoming, select] = useState(true);
  const received = useReports<Report>(props, "");
  const sent = useReports<ReportedUser>(props, "/reported-users");
  const { data, feedback, page, setPage } = incoming ? received : sent;
  const rows = incoming
    ? received.data?.data.map((r) => ({
        report: r,
        member: r.reporter,
        id: r.reporterId,
        when: r.createdAt,
      }))
    : sent.data?.data.map(({ report, ...user }) => ({
        report,
        member: { ...user, email: null, phoneNumber: null },
        id: user.id,
        when: report.reportedAt,
      }));
  const options = [
    {
      received: true,
      title: "Reports received",
      total: received.data?.pagination.total,
      Icon: ArrowDownLeft,
    },
    {
      received: false,
      title: "Users reported",
      total: sent.data?.totalReportedUsers ?? sent.data?.pagination.total,
      Icon: ArrowUpRight,
    },
  ];
  return (
    <div className="space-y-4 text-[#252220]">
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map(({ received, title, total, Icon }) => (
          <button
            type="button"
            key={title}
            aria-pressed={incoming === received}
            onClick={() => select(received)}
            className={
              "flex items-center gap-3 rounded-2xl border p-5 text-left shadow-sm " +
              (incoming === received
                ? "border-[#ff4774] bg-[#fff5f7]"
                : "border-[#e9e3db] bg-white hover:bg-[#fcfaf7]")
            }
          >
            <span className="rounded-full bg-[#ffe5ed] p-2 text-[#cb2856]">
              <Icon size={20} />
            </span>
            <span className="flex-1 text-sm font-semibold">{title}</span>
            <span className="text-2xl font-bold">{total ?? "—"}</span>
          </button>
        ))}
      </div>
      {!data ? (
        feedback
      ) : (
        <section className={card}>
          <h2 className="p-5 font-semibold">
            {incoming
              ? "Reports about this member"
              : "Users this member reported"}
          </h2>
          {!rows?.length ? (
            <p className="border-t border-[#eee8df] p-8 text-center text-sm text-[#756e64]">
              {incoming
                ? "No reports received."
                : "This member has not reported anyone."}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#f6f3ed] text-xs uppercase tracking-wide text-[#756e64]">
                  <tr>
                    {[
                      incoming ? "Reported by" : "Reported user",
                      "Reason",
                      "Status",
                      "Reported on",
                      "Action",
                    ].map((title) => (
                      <th key={title} className="p-4">
                        {title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ report, member, id, when }) => (
                    <tr
                      key={report.id}
                      className="border-t border-[#eee8df] hover:bg-[#fcfaf7] [&>td]:p-4"
                    >
                      <td>
                        <Person member={member} id={id} />
                      </td>
                      <td>{label(report.reason)}</td>
                      <td>
                        <Badge status={report.status} />
                      </td>
                      <td>{date(when)}</td>
                      <td>
                        <Link
                          className={button}
                          href={route + "/" + encodeURIComponent(report.id)}
                          aria-label={"View report " + report.id}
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
          )}
          {data.pagination.totalPages > 1 && (
            <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-[#eee8df] p-4 text-sm">
              <span className="mr-auto">
                Page {page} of {data.pagination.totalPages}
              </span>
              <button
                type="button"
                className={button}
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
              <button
                type="button"
                className={button}
                disabled={page >= data.pagination.totalPages}
                onClick={() => setPage(page + 1)}
              >
                Next
              </button>
            </footer>
          )}
        </section>
      )}
    </div>
  );
}
