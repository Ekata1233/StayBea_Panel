"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  Building2,
  UserRound,
  FileText,
  ExternalLink,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Copy,
  X,
} from "lucide-react";

import {
  useOrganizerAgreementDetails,
} from "../hooks/useOrganizerAgreements";

import {
  reviewOrganizerAgreement,
} from "../services/organizerAgreement.service";

import AgreementStatus, {
  dateText,
  formatLabel,
  signingMethodText,
} from "./AgreementStatus";

import type {
  ReviewAgreementPayload,
} from "../types/organizerAgreement.types";

// ==========================================
// REUSABLE SECTION CARD
// ==========================================

function SectionCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      className="
        overflow-hidden rounded-xl
        border border-[#E8E3DA]
        bg-white shadow-sm
      "
    >
      <div
        className="
          flex items-center gap-2.5
          border-b border-[#EEE9E1]
          px-5 py-3.5
        "
      >
        <span className="text-[#E95279]">
          {icon}
        </span>

        <h2 className="text-sm font-bold">
          {title}
        </h2>
      </div>

      <div className="p-5">
        {children}
      </div>
    </section>
  );
}

// ==========================================
// REUSABLE DETAIL FIELD
// ==========================================

function DetailField({
  label,
  value,
}: {
  label: string;
  value?: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-[11px] font-medium text-[#91897E]">
        {label}
      </p>

      <div className="break-words text-[13px] font-medium leading-5">
        {value ?? "—"}
      </div>
    </div>
  );
}

// ==========================================
// PDF DOCUMENT CARD
// ==========================================

function DocumentCard({
  title,
  description,
  url,
  hash,
  onPreview,
}: {
  title: string;
  description: string;
  url: string | null;
  hash: string | null;
  onPreview: (url: string, title: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const [copyError, setCopyError] = useState(false);

  const safeUrl = (() => {
    if (!url) return null;

    try {
      const parsed = new URL(url);

      return parsed.protocol === "https:"
        ? parsed.href
        : null;
    } catch {
      return null;
    }
  })();

  const copyHash = async () => {
    if (!hash) return;

    try {
      await navigator.clipboard.writeText(hash);
      setCopied(true);
      setCopyError(false);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <div
      className="
        rounded-xl border border-[#E8E3DA]
        bg-[#FCFAF7] p-4
      "
    >
      <div className="flex flex-wrap items-center gap-3">
        <div
          className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl bg-[#FCE8EE]
            text-[#E95279]
          "
        >
          <FileText size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">
            {title}
          </p>

          <p className="mt-1 text-xs text-[#91897E]">
            {description}
          </p>
        </div>

        {safeUrl ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPreview(safeUrl, title)}
              className="
                rounded-lg border border-[#E8E3DA]
                bg-white px-3 py-2 text-xs
                font-semibold hover:bg-[#F4F1EB]
              "
            >
              Preview
            </button>

            <a
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title}`}
              className="
                rounded-lg bg-[#FCE8EE]
                p-2 text-[#D8446A]
              "
            >
              <ExternalLink size={15} />
            </a>
          </div>
        ) : (
          <span className="text-xs text-[#91897E]">
            Not available
          </span>
        )}
      </div>

      {hash && (
        <div
          className="
            mt-4 rounded-lg
            border border-[#EEE9E1]
            bg-white p-3
          "
        >
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-[#91897E]">
              Document SHA-256 hash
            </span>

            <button
              onClick={copyHash}
              className="flex items-center gap-1 text-[11px] text-[#E95279]"
            >
              {copied ? (
                <CheckCircle2 size={12} />
              ) : (
                <Copy size={12} />
              )}

              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <p className="break-all font-mono text-[10px] leading-5 text-[#81796D]">
            {hash}
          </p>

          {copyError && (
            <p className="mt-1 text-xs text-red-500">
              Unable to copy. Select the hash manually.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ==========================================
// MAIN DETAILS COMPONENT
// ==========================================

export default function OrganizerAgreementDetails({
  agreementId,
}: {
  agreementId: string;
}) {
  const router = useRouter();

  const { data, loading, error, refetch } =
    useOrganizerAgreementDetails(agreementId);

  const [preview, setPreview] = useState<{
    url: string;
    title: string;
  } | null>(null);

  const [remarks, setRemarks] = useState("");

  const [rejectionReason, setRejectionReason] =
    useState("");

  const [showReject, setShowReject] = useState(false);

  const [confirmed, setConfirmed] = useState(false);

  const [actionLoading, setActionLoading] =
    useState(false);

  const [actionError, setActionError] = useState("");

  const [actionSuccess, setActionSuccess] =
    useState("");

  // ==========================================
  // REVIEW ACTION
  // ==========================================

  const handleReview = async (
    status: ReviewAgreementPayload["status"],
  ) => {
    if (!data || actionLoading) return;

    if (
      data.status !== "SUBMITTED" &&
      data.status !== "UNDER_REVIEW"
    ) {
      return;
    }

    if (
      status === "APPROVED" &&
      (!confirmed ||
        !data.signedPdfUrl ||
        !data.hasAcceptedAgreement)
    ) {
      setActionError(
        "Verify the signed agreement and acceptance before approving.",
      );

      return;
    }

    if (
      status === "REJECTED" &&
      !rejectionReason.trim()
    ) {
      setActionError("Please enter a rejection reason.");
      return;
    }

    try {
      setActionLoading(true);
      setActionError("");
      setActionSuccess("");

      await reviewOrganizerAgreement(agreementId, {
        status,

        ...(remarks.trim()
          ? { adminRemarks: remarks.trim() }
          : {}),

        ...(status === "REJECTED"
          ? { rejectionReason: rejectionReason.trim() }
          : {}),
      });

      setActionSuccess(
        status === "APPROVED"
          ? "Agreement approved successfully."
          : status === "REJECTED"
            ? "Agreement rejected successfully."
            : "Agreement marked as under review.",
      );

      setShowReject(false);
      setConfirmed(false);
      setRemarks("");
      setRejectionReason("");

      refetch();
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : "Failed to review agreement",
      );
    } finally {
      setActionLoading(false);
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading && !data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-2">
        <Loader2
          size={22}
          className="animate-spin text-[#E95279]"
        />

        <span className="text-sm text-[#91897E]">
          Loading agreement details...
        </span>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error || !data) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <AlertCircle
          size={32}
          className="text-red-400"
        />

        <p className="text-sm text-red-500">
          {error || "Agreement not found"}
        </p>

        <button
          onClick={refetch}
          className="text-sm font-semibold text-[#E95279]"
        >
          Try again
        </button>

        <button
          onClick={() =>
router.push("/admin/event/onboard-partners")          }
          className="text-xs text-[#91897E]"
        >
          Back to agreements
        </button>
      </div>
    );
  }

  const business = data.business;

  const canReview =
    data.status === "SUBMITTED" ||
    data.status === "UNDER_REVIEW";

  const busy = actionLoading || loading;

  return (
    <div className="space-y-5 text-[#25221F]">

      {/* BACK BUTTON */}

      <button
  onClick={() =>
   router.push("/admin/events/onboard-partners")
  }
  className="
    flex items-center gap-2
    text-xs font-semibold
    text-[#81796D] hover:text-[#E95279]
  "
>
  <ArrowLeft size={15} />
  Back to agreements
</button>

      {/* MAIN HEADER */}

      <div
        className="
          flex flex-wrap items-center
          justify-between gap-4 rounded-xl
          border border-[#E8E3DA]
          bg-white p-5 shadow-sm
        "
      >
        <div className="flex items-center gap-4">
          <div
            className="
              flex h-12 w-12 shrink-0
              items-center justify-center
              rounded-xl bg-[#FCE8EE]
              text-[#E95279]
            "
          >
            <Building2 size={24} />
          </div>

          <div>
            <h1 className="text-lg font-bold">
              {data.businessLegalName}
            </h1>

            <p className="mt-1 text-xs text-[#91897E]">
              {data.title}
            </p>
          </div>
        </div>

        <AgreementStatus status={data.status} />
      </div>

      {/* ATTENTION SECTION */}

      {data.status === "REJECTED" && (
        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertCircle
            size={19}
            className="shrink-0 text-red-500"
          />

          <div>
            <p className="text-sm font-semibold text-red-700">
              Agreement rejected
            </p>

            <p className="mt-1 text-xs leading-5 text-red-600">
              {data.rejectionReason ||
                "No rejection reason provided."}
            </p>
          </div>
        </div>
      )}

      {data.status === "SUBMITTED" && (
        <div className="flex gap-3 rounded-xl border border-[#EED9A4] bg-[#FBF1DC] p-4">
          <Clock3
            size={19}
            className="shrink-0 text-[#B98208]"
          />

          <div>
            <p className="text-sm font-semibold text-[#9D711B]">
              Awaiting admin verification
            </p>

            <p className="mt-1 text-xs leading-5 text-[#81704F]">
              The organizer has submitted an agreement.
              Review the signed document before approving.
            </p>
          </div>
        </div>
      )}

      {/* MAIN CONTENT GRID */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* LEFT SIDE */}

        <div className="space-y-5 xl:col-span-2">

          {/* BUSINESS INFORMATION */}

          <SectionCard
            title="Business information"
            icon={<Building2 size={17} />}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <DetailField
                label="Legal name"
                value={business.legalName}
              />

              <DetailField
                label="Trade name"
                value={business.tradeName}
              />

              <DetailField
                label="Brand name"
                value={business.brandName}
              />

              <DetailField
                label="Constitution"
                value={formatLabel(business.constitution)}
              />

              <DetailField
                label="GST number"
                value={business.gstNumber}
              />

              <DetailField
                label="Business status"
                value={
                  <span
                    className={
                      business.status === "ACTIVE"
                        ? "text-[#20AA68]"
                        : "text-[#B98208]"
                    }
                  >
                    {formatLabel(business.status)}
                  </span>
                }
              />

              <DetailField
                label="State"
                value={business.state}
              />

              <DetailField
                label="Registered pincode"
                value={business.registeredPincode}
              />

              <div className="sm:col-span-2">
                <DetailField
                  label="Registered business address"
                  value={business.principalPlace}
                />
              </div>
            </div>
          </SectionCard>

          {/* AGREEMENT DOCUMENTS */}

          <SectionCard
            title="Agreement documents"
            icon={<FileText size={17} />}
          >
            <div className="space-y-3">
              <DocumentCard
                title="Original agreement"
                description="Original PDF generated by Welvors"
                url={data.originalPdfUrl}
                hash={data.originalPdfHash}
                onPreview={(url, title) =>
                  setPreview({ url, title })
                }
              />

              <DocumentCard
                title="Signed agreement"
                description="Signed PDF submitted by the organizer"
                url={data.signedPdfUrl}
                hash={data.signedPdfHash}
                onPreview={(url, title) =>
                  setPreview({ url, title })
                }
              />
            </div>
          </SectionCard>

          {/* AGREEMENT CONTENT */}

          <SectionCard
            title="Agreement content"
            icon={<FileText size={17} />}
          >
            <div className="overflow-hidden rounded-lg border border-[#E8E3DA]">
              <iframe
                title="Agreement content"
                sandbox=""
                referrerPolicy="no-referrer"
                className="h-[400px] w-full bg-white"
                srcDoc={`
                  <!DOCTYPE html>
                  <html>
                    <head>
                      <meta charset="UTF-8" />
                      <meta
                        http-equiv="Content-Security-Policy"
                        content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none';"
                      />
                      <style>
                        body {
                          font-family: Arial, sans-serif;
                          padding: 20px;
                          color: #39342D;
                          font-size: 13px;
                          line-height: 1.8;
                        }
                        h1 {
                          font-size: 20px;
                          margin-bottom: 16px;
                        }
                        h2 {
                          font-size: 15px;
                          margin-top: 22px;
                        }
                        p {
                          margin-bottom: 12px;
                        }
                      </style>
                    </head>
                    <body>
                      ${data.content || "No agreement content"}
                    </body>
                  </html>
                `}
              />
            </div>
          </SectionCard>
        </div>

        {/* RIGHT SIDE */}

        <div className="space-y-5">

          {/* SIGNATORY */}

          <SectionCard
            title="Signatory information"
            icon={<UserRound size={17} />}
          >
            <div className="space-y-4">
              <DetailField
                label="Signatory name"
                value={data.signatoryName}
              />

              <DetailField
                label="Designation"
                value={data.designation}
              />

              <DetailField
                label="Signing method"
                value={
                  signingMethodText(data.signingMethod)
                }
              />
            </div>
          </SectionCard>

          {/* ACCEPTANCE */}

          <SectionCard
            title="Agreement acceptance"
            icon={<ShieldCheck size={17} />}
          >
            <div
              className={`
                flex items-center gap-2
                rounded-lg p-3 text-xs font-semibold
                ${data.hasAcceptedAgreement
                  ? "bg-[#E3F6EB] text-[#1BA561]"
                  : "bg-[#FBF0D9] text-[#B98208]"}
              `}
            >
              {data.hasAcceptedAgreement ? (
                <CheckCircle2 size={16} />
              ) : (
                <Clock3 size={16} />
              )}

              {data.hasAcceptedAgreement
                ? "Agreement accepted"
                : "Agreement not accepted"}
            </div>

            <div className="mt-4 space-y-4">
              <DetailField
                label="Accepted on"
                value={dateText(data.acceptedAt)}
              />

              <DetailField
                label="Submitted on"
                value={dateText(data.submittedAt)}
              />
            </div>
          </SectionCard>

          {/* TIMELINE */}

          <SectionCard
            title="Agreement timeline"
            icon={<Clock3 size={17} />}
          >
            <div className="space-y-5">
              {[
                {
                  label: "Agreement generated",
                  date: data.createdAt,
                },
                {
                  label: "Agreement accepted",
                  date: data.acceptedAt,
                },
                {
                  label: "Agreement submitted",
                  date: data.submittedAt,
                },
                {
                  label: "Admin verification",
                  date: data.verifiedAt,
                },
              ].map((step) => (
                <div
                  key={step.label}
                  className="flex items-start gap-3"
                >
                  {step.date ? (
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#20AA68]"
                    />
                  ) : (
                    <Clock3
                      size={17}
                      className="mt-0.5 shrink-0 text-[#C6BFB3]"
                    />
                  )}

                  <div>
                    <p className="text-xs font-semibold">
                      {step.label}
                    </p>

                    <p className="mt-1 text-[11px] text-[#91897E]">
                      {step.date
                        ? dateText(step.date)
                        : "Pending"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* ADMIN INFORMATION */}

          <SectionCard
            title="Admin verification"
            icon={<ShieldCheck size={17} />}
          >
            <div className="space-y-4">
              <DetailField
                label="Current status"
                value={
                  <AgreementStatus status={data.status} />
                }
              />

              <DetailField
                label="Verified on"
                value={dateText(data.verifiedAt)}
              />

              <DetailField
                label="Verified by"
                value={data.verifiedBy}
              />

              <DetailField
                label="Admin remarks"
                value={data.adminRemarks}
              />

              <DetailField
                label="Rejection reason"
                value={data.rejectionReason}
              />

              <DetailField
                label="Last updated"
                value={dateText(data.updatedAt)}
              />
            </div>
          </SectionCard>
        </div>
      </div>

      {/* ADMIN REVIEW ACTIONS */}

      {canReview && (
        <SectionCard
          title="Review agreement"
          icon={<ShieldCheck size={18} />}
        >
          <div className="space-y-4">

            <p className="text-xs leading-5 text-[#91897E]">
              Compare the original and signed agreement.
              Verify the signatory, business information
              and agreement acceptance.
            </p>

            <label
              className="
                flex cursor-pointer items-start gap-3
                rounded-lg border border-[#E8E3DA]
                bg-[#FAF9F6] p-4
              "
            >
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) =>
                  setConfirmed(e.target.checked)
                }
                className="mt-0.5 h-4 w-4 accent-[#E95279]"
              />

              <span className="text-xs font-medium leading-5">
                I have manually verified the signed agreement,
                business information and signatory details.
              </span>
            </label>

            <div>
              <label className="mb-2 block text-xs font-semibold">
                Admin remarks (optional)
              </label>

              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Enter verification remarks..."
                rows={3}
                className="
                  w-full resize-y rounded-lg
                  border border-[#E8E3DA]
                  bg-[#FAF9F6] p-3 text-sm
                  outline-none focus:border-[#E95279]
                "
              />
            </div>

            {showReject && (
              <div>
                <label className="mb-2 block text-xs font-semibold text-red-600">
                  Rejection reason *
                </label>

                <textarea
                  value={rejectionReason}
                  onChange={(e) =>
                    setRejectionReason(e.target.value)
                  }
                  placeholder="Explain why the agreement is rejected..."
                  rows={3}
                  className="
                    w-full rounded-lg
                    border border-red-200
                    bg-red-50 p-3 text-sm
                    outline-none focus:border-red-400
                  "
                />
              </div>
            )}

            {actionError && (
              <p role="alert" className="text-xs text-red-600">
                {actionError}
              </p>
            )}

            <div className="flex flex-wrap justify-end gap-3">
              {showReject ? (
                <>
                  <button
                    disabled={busy}
                    onClick={() => {
                      setShowReject(false);
                      setActionError("");
                    }}
                    className="
                      rounded-lg border border-[#E8E3DA]
                      px-4 py-2.5 text-xs font-semibold
                    "
                  >
                    Cancel
                  </button>

                  <button
                    disabled={busy}
                    onClick={() => handleReview("REJECTED")}
                    className="
                      rounded-lg bg-red-600
                      px-4 py-2.5 text-xs
                      font-semibold text-white
                      disabled:opacity-50
                    "
                  >
                    Confirm rejection
                  </button>
                </>
              ) : (
                <>
                  <button
                    disabled={busy}
                    onClick={() => setShowReject(true)}
                    className="
                      rounded-lg border border-red-200
                      bg-red-50 px-4 py-2.5
                      text-xs font-semibold text-red-600
                      disabled:opacity-50
                    "
                  >
                    Reject agreement
                  </button>

                  {data.status === "SUBMITTED" && (
                    <button
                      disabled={busy}
                      onClick={() =>
                        handleReview("UNDER_REVIEW")
                      }
                      className="
                        rounded-lg bg-[#FBF0D9]
                        px-4 py-2.5 text-xs
                        font-semibold text-[#B98208]
                        disabled:opacity-50
                      "
                    >
                      Mark under review
                    </button>
                  )}

                  <button
                    disabled={
                      busy ||
                      !confirmed ||
                      !data.signedPdfUrl ||
                      !data.hasAcceptedAgreement
                    }
                    onClick={() => handleReview("APPROVED")}
                    className="
                      flex items-center gap-2
                      rounded-lg bg-[#20A66A]
                      px-4 py-2.5 text-xs
                      font-semibold text-white
                      hover:bg-[#198D59]
                      disabled:opacity-40
                    "
                  >
                    {busy ? (
                      <Loader2
                        size={15}
                        className="animate-spin"
                      />
                    ) : (
                      <CheckCircle2 size={15} />
                    )}

                    Approve agreement
                  </button>
                </>
              )}
            </div>
          </div>
        </SectionCard>
      )}

      {actionSuccess && (
        <div
          role="status"
          className="rounded-lg bg-[#E3F6EB] p-4 text-sm text-[#1BA561]"
        >
          {actionSuccess}
        </div>
      )}

      {/* INTERNAL RECORD INFORMATION */}

      <SectionCard
        title="Record information"
        icon={<FileText size={16} />}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <DetailField
            label="Organizer agreement ID"
            value={data.id}
          />

          <DetailField
            label="Agreement template ID"
            value={data.agreementId}
          />

          <DetailField
            label="Partner ID"
            value={data.partnerId}
          />

          <DetailField
            label="Business ID"
            value={data.businessId}
          />
        </div>
      </SectionCard>

      {/* PDF PREVIEW MODAL */}

      {preview && (
        <div
          className="
            fixed inset-0 z-[99999]
            flex items-center justify-center
            bg-black/60 p-4 backdrop-blur-sm
          "
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={preview.title}
            className="
              flex h-[90vh] w-full max-w-6xl
              flex-col overflow-hidden
              rounded-2xl bg-white shadow-xl
            "
          >
            <div
              className="
                flex items-center justify-between
                gap-3 border-b border-[#E8E3DA]
                px-5 py-4
              "
            >
              <div className="flex items-center gap-2">
                <FileText
                  size={19}
                  className="text-[#E95279]"
                />

                <h3 className="text-sm font-bold">
                  {preview.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={preview.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold text-[#E95279]"
                >
                  Open PDF
                  <ExternalLink size={15} />
                </a>

                <button
                  aria-label="Close PDF preview"
                  onClick={() => setPreview(null)}
                  className="rounded-lg bg-[#F4F1EB] p-2"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <iframe
              src={preview.url}
              title={preview.title}
              referrerPolicy="no-referrer"
              className="min-h-0 w-full flex-1"
            />

            <p className="border-t px-5 py-2 text-xs text-[#91897E]">
              If the PDF preview is unavailable, use Open PDF.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}