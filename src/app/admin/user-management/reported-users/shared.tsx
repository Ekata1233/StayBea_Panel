import { useState, useEffect } from "react";
import type { Member, Status } from "./reports";
export const card =
  "overflow-hidden rounded-2xl border border-[#e9e4db] bg-white shadow-sm";
export const button =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#e5ded4] bg-white px-4 py-2 text-sm font-semibold hover:bg-[#faf6f1] disabled:opacity-50";
export function label(text?: string | null) {
  return text
    ? text[0].toUpperCase() + text.slice(1).toLowerCase().replace(/_/g, " ")
    : "Unspecified";
}
export function date(value: string | null) {
  return value
    ? new Date(value).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "—";
}
export function Badge({ status }: { status: Status }) {
  const styles = {
    PENDING: "bg-amber-50 text-amber-800",
    UNDER_REVIEW: "bg-blue-50 text-blue-800",
    VERIFIED: "bg-emerald-50 text-emerald-800",
    REJECTED: "bg-red-50 text-red-700",
  };
  return (
    <span
      className={
        "inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold " +
        styles[status]
      }
    >
      {label(status)}
    </span>
  );
}
export function Person({
  member,
  id,
  details = false,
}: {
  member: Member | null;
  id: string;
  details?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f8e9eb] font-bold text-[#a83c5d]">
        {member?.photo && !failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.photo}
            alt=""
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        ) : (
          member?.fullName?.[0] || "?"
        )}
      </div>
      <div className="min-w-0 break-words">
        <strong>{member?.fullName || "Unknown member"}</strong>
        <p title={id} className="break-all text-xs text-[#766e65]">
          {details ? id : id.slice(0, 8)}
        </p>
        {details && (
          <div className="mt-3 text-sm leading-6">
            <p>{member?.email || "No email"}</p>
            <p>{member?.phoneNumber || "No phone number"}</p>
          </div>
        )}
      </div>
    </div>
  );
}
export function useReportData<K extends string | number, T>(
  key: K,
  load: (key: K, signal: AbortSignal) => Promise<T>,
) {
  const [attempt, retry] = useState(0);
  const [state, set] = useState<{
    key: K;
    attempt: number;
    data?: T;
    error?: string;
  }>();
  useEffect(() => {
    const c = new AbortController();
    load(key, c.signal)
      .then((data) => {
        if (!c.signal.aborted) set({ key, attempt, data });
      })
      .catch((e) => {
        if (!c.signal.aborted)
          set({ key, attempt, error: e.message || "Unable to load reports." });
      });
    return () => c.abort();
  }, [key, load, attempt]);
  const current =
    state?.key === key && state.attempt === attempt ? state : null;
  return {
    data: current?.data,
    feedback: (
      <div className={card + " p-8 text-center"} role="status">
        {current?.error ? (
          <>
            {current.error}{" "}
            <button className={button} onClick={() => retry((n) => n + 1)}>
              Retry
            </button>
          </>
        ) : (
          "Loading…"
        )}
      </div>
    ),
    reload: () => retry((n) => n + 1),
  };
}
