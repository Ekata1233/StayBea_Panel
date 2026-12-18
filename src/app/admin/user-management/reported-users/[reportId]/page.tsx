"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowLeft, CheckCircle, Clock, XCircle } from "lucide-react";
import { getReport, reviewReport, route, type Report } from "../reports";
import { Badge, Person, card, date, label, useReportData } from "../shared";

const actions = [
  {
    status: "UNDER_REVIEW",
    title: "Under review",
    Icon: Clock,
    color: "bg-blue-700",
  },
  { status: "REJECTED", title: "Reject", Icon: XCircle, color: "bg-red-700" },
  {
    status: "VERIFIED",
    title: "Verify",
    Icon: CheckCircle,
    color: "bg-emerald-700",
  },
] as const;
function Review({ report, onSaved }: { report: Report; onSaved: () => void }) {
  const [note, setNote] = useState(report.adminNote ?? "");
  const [pending, setPending] = useState<(typeof actions)[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isActionDisabled = (status: Report["status"]) =>
    report.status === "VERIFIED" ||
    report.status === "REJECTED" ||
    report.status === status;

  async function confirmReview() {
    if (
      !pending ||
      isActionDisabled(pending.status) ||
      saving ||
      !dialog.current?.open
    )
      return;
    dialog.current.close();
    setSaving(true);
    try {
      await reviewReport(report.id, pending.status, note.trim());
      onSaved();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save review.");
      setSaving(false);
    }
  }

  return (
    <section className={card + " space-y-4 p-6"}>
      <h2 className="text-xl font-bold">Review report</h2>
      <label className="block text-sm font-semibold">
        Admin note (optional)
        <textarea
          rows={4}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          disabled={saving}
          placeholder="Add a note about your decision"
          className="mt-2 block w-full rounded-xl border border-[#ded8ce] p-4 font-normal"
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-3">
        {actions.map((action) => (
          <button
            key={action.status}
            type="button"
            disabled={saving || isActionDisabled(action.status)}
            onClick={() => {
              setError("");
              setPending(action);
              dialog.current?.showModal();
            }}
            className={
              action.color +
              " flex items-center justify-center gap-3 rounded-xl p-4 text-sm font-semibold text-white hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-40"
            }
          >
            <action.Icon size={18} aria-hidden="true" />
            {action.title}
          </button>
        ))}
      </div>
      {saving && <p role="status">Saving review…</p>}
      {error && (
        <p role="alert" className="text-red-700">
          {error}
        </p>
      )}
      <dialog
        ref={dialog}
        aria-labelledby="review-question"
        onClose={() => setPending(null)}
        className="m-auto w-[92%] max-w-md rounded-2xl bg-white p-6 shadow-xl backdrop:bg-black/40"
      >
        <h3 id="review-question" className="text-xl font-bold">
          {pending?.status === "UNDER_REVIEW"
            ? "Mark this report as under review?"
            : pending?.title + " this report?"}
        </h3>
        <p className="mt-3 text-sm text-[#756e64]">
          Confirm to save this decision and the optional admin note.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="rounded-xl border px-4 py-2"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!pending || saving}
            onClick={confirmReview}
            className={
              (pending?.color ?? "bg-blue-700") +
              " rounded-xl px-4 py-2 font-semibold text-white disabled:opacity-50"
            }
          >
            Confirm
          </button>
        </div>
      </dialog>
    </section>
  );
}
export default function Details() {
  const { reportId } = useParams<{ reportId: string }>();
  const { data: r, feedback, reload } = useReportData(reportId, getReport);
  const [saved, setSaved] = useState("");
  return (
    <>
      <Link
        href={route}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#9e3655]"
      >
        <ArrowLeft size={16} />
        Back to reports
      </Link>
      {saved === reportId && (
        <p
          role="status"
          className="rounded-xl bg-emerald-50 p-4 text-emerald-800"
        >
          Review saved.
        </p>
      )}
      {!r ? (
        feedback
      ) : (
        <>
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-bold">Report details</h1>
              <p className="mt-1 break-all text-sm text-[#756e64]">{r.id}</p>
            </div>
            <Badge status={r.status} />
          </header>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                title: "Reported member",
                member: r.reportedUser,
                id: r.reportedId,
              },
              { title: "Reported by", member: r.reporter, id: r.reporterId },
            ].map((p) => (
              <section key={p.title} className={card + " p-6"}>
                <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#756e64]">
                  {p.title}
                </h2>
                <Person member={p.member} id={p.id} details />
              </section>
            ))}
          </div>
          <section className={card}>
            <div className="space-y-3 p-6">
              <h2 className="text-xl font-bold">{label(r.reason)}</h2>
              <p className="whitespace-pre-wrap break-words leading-7">
                {r.description || "No description provided."}
              </p>
              <p className="text-sm font-semibold">
                Block requested · {r.alsoBlock ? "Yes" : "No"}
              </p>
            </div>
            <dl className="grid gap-5 bg-[#f6f3ed] p-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Submitted", date(r.createdAt)],
                ["Last updated", date(r.updatedAt)],
                ["Reviewed", date(r.reviewedAt)],
                ["Reviewed by", r.reviewedBy || "—"],
              ].map(([key, value]) => (
                <div key={key}>
                  <dt className="mb-1 text-[#756e64]">{key}</dt>
                  <dd className="break-words font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <Review
            key={r.id}
            report={r}
            onSaved={() => {
              setSaved(r.id);
              reload();
            }}
          />
        </>
      )}
    </>
  );
}
