"use client";

import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  Building2,
  UserRound,
  FileText,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock3,
  Loader2,
  AlertCircle,
  RefreshCw,
  ClipboardCheck,
  X,
} from "lucide-react";

import {
  useBusinessRegistrationDetails,
} from "../hooks/useBusinessRegistration";

import {
  reviewBusinessRegistration,
  getBusinessRegistrationDetails,
} from "../services/businessRegistration.service";

import RegistrationStatus, {
  dateText,
  fileSizeText,
} from "./RegistrationStatus";

import type {
  ReviewRegistrationPayload,
} from "../types/businessRegistration.types";

// ==========================================
// COMMON UI STYLES
// ==========================================

const INPUT_CLASS = `
  h-10 w-full rounded-lg
  border border-[#E8E3DA]
  bg-[#FAF9F6] px-3
  text-sm outline-none
  focus:border-[#E95279]
  disabled:opacity-60
`;

const TEXTAREA_CLASS = `
  w-full rounded-lg
  border border-[#E8E3DA]
  bg-[#FAF9F6] px-3 py-3
  text-sm outline-none
  focus:border-[#E95279]
`;

// ==========================================
// SECTION CARD
// ==========================================

function SectionCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E8E3DA] bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-[#EEE9E1] px-5 py-4">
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
// INFORMATION FIELD
// ==========================================

function InfoField({
  label,
  value,
}: {
  label: string;
  value?: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] font-medium text-[#91897E]">
        {label}
      </p>

      <div className="mt-1 break-words text-[13px] font-semibold text-[#25221F]">
        {value ?? "—"}
      </div>
    </div>
  );
}

// ==========================================
// FORM FIELD
// ==========================================

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold text-[#665E54]">
        {label}

        {required && (
          <span className="ml-1 text-red-500">
            *
          </span>
        )}
      </span>

      {children}
    </label>
  );
}

// ==========================================
// FORM STATE
// ==========================================

const EMPTY_FORM = {
  registeredName: "",
  registeredAt: "",

  companyStatus: "",
  registrar: "",
  directorsOrPartners: "",

  enterpriseType: "",
  majorActivity: "",

  isNameMatched: false,

  adminNote: "",
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function BusinessRegistrationDetails({
  documentId,
}: {
  documentId: string;
}) {
  const router = useRouter();

  const {
    data,
    loading,
    error,
    refetch,
  } = useBusinessRegistrationDetails(documentId);

  const [form, setForm] = useState(EMPTY_FORM);

  const [submitting, setSubmitting] =
    useState(false);

  const [openingDocument, setOpeningDocument] =
    useState(false);

  const [actionError, setActionError] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  const [showReject, setShowReject] =
    useState(false);

  const [showVerifyConfirm, setShowVerifyConfirm] =
    useState(false);

  const [rejectionReason, setRejectionReason] =
    useState("");

  const [rejectionNote, setRejectionNote] =
    useState("");

  // ==========================================
  // PREFILL EXISTING DATA
  // ==========================================

  useEffect(() => {
    if (!data) return;

    const details = data.verificationDetails;

    setForm({
      registeredName: data.registeredName ?? "",

      registeredAt:
        data.registeredAt?.slice(0, 10) ?? "",

      companyStatus:
        details?.companyStatus ?? "",

      registrar:
        details?.registrar ?? "",

      directorsOrPartners:
        details?.directorsOrPartners?.join("\n") ??
        "",

      enterpriseType:
        details?.enterpriseType ?? "",

      majorActivity:
        details?.majorActivity ?? "",

      isNameMatched:
        details?.isNameMatched ?? false,

      adminNote: data.adminNote ?? "",
    });
  }, [data]);

  // ==========================================
  // UPDATE FORM
  // ==========================================

  function updateField<
    K extends keyof typeof EMPTY_FORM,
  >(
    key: K,
    value: (typeof EMPTY_FORM)[K],
  ) {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  // ==========================================
  // BACK NAVIGATION
  // ==========================================

  function goBack() {
    router.push(
      "/admin/events/onboard-partners",
    );
  }

  // ==========================================
  // SUBMIT REVIEW
  // ==========================================

  async function submitReview(
    payload: ReviewRegistrationPayload,
  ) {
    if (submitting) return;

    try {
      setSubmitting(true);
      setActionError("");
      setSuccessMessage("");

      await reviewBusinessRegistration(
        documentId,
        payload,
      );

      const messages = {
        VERIFIED:
          "Registration document verified successfully.",

        REJECTED:
          "Registration document rejected successfully.",

        UNDER_REVIEW:
          "Registration document marked as under review.",
      };

      setSuccessMessage(
        messages[payload.status],
      );

      setShowReject(false);
      setShowVerifyConfirm(false);

      refetch();
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : "Unable to review document",
      );
    } finally {
      setSubmitting(false);
    }
  }

  // ==========================================
  // VERIFY DOCUMENT
  // ==========================================

  async function handleVerify() {
    if (!data) return;

    setActionError("");

    if (
      !form.registeredName.trim() ||
      !form.registeredAt
    ) {
      setActionError(
        "Registered name and registration date are required.",
      );

      return;
    }

    if (!form.isNameMatched) {
      setActionError(
        "Confirm that the registered name matches official records before verification.",
      );

      return;
    }

    const commonPayload = {
      status: "VERIFIED" as const,

      registeredName:
        form.registeredName.trim(),

      registeredAt:
        form.registeredAt,

      isNameMatched:
        form.isNameMatched,

      adminNote:
        form.adminNote.trim() || undefined,
    };

    // ======================================
    // CIN VERIFICATION
    // ======================================

    if (data.documentType === "CIN") {
      const directorsOrPartners =
        form.directorsOrPartners
          .split(/\n|,/)
          .map((name) => name.trim())
          .filter(Boolean);

      if (
        !form.companyStatus.trim() ||
        !form.registrar.trim() ||
        directorsOrPartners.length === 0
      ) {
        setActionError(
          "Company status, registrar and directors are required for CIN verification.",
        );

        return;
      }

      await submitReview({
        ...commonPayload,

        companyStatus:
          form.companyStatus.trim(),

        registrar:
          form.registrar.trim(),

        directorsOrPartners,
      });

      return;
    }

    // ======================================
    // UDYAM VERIFICATION
    // ======================================

    if (data.documentType === "UDYAM") {
      if (
        !form.enterpriseType ||
        !form.majorActivity
      ) {
        setActionError(
          "Enterprise type and major activity are required.",
        );

        return;
      }

      await submitReview({
        ...commonPayload,

        enterpriseType:
          form.enterpriseType,

        majorActivity:
          form.majorActivity,
      });

      return;
    }

    setActionError(
      "Unsupported registration document type.",
    );
  }

  // ==========================================
  // REJECT DOCUMENT
  // ==========================================

  async function handleReject() {
    if (!rejectionReason.trim()) {
      setActionError(
        "Rejection reason is required.",
      );

      return;
    }

    await submitReview({
      status: "REJECTED",

      rejectionReason:
        rejectionReason.trim(),

      adminNote:
        rejectionNote.trim() || undefined,
    });
  }

  // ==========================================
  // OPEN FRESH SIGNED DOCUMENT URL
  // ==========================================

  async function openDocument() {
    if (openingDocument) return;

    const tab = window.open(
      "about:blank",
      "_blank",
    );

    if (!tab) {
      setActionError(
        "Please allow pop-ups to open the certificate.",
      );

      return;
    }

    tab.opener = null;

    try {
      setOpeningDocument(true);
      setActionError("");

      const latest =
        await getBusinessRegistrationDetails(
          documentId,
        );

      if (!latest.documentUrl) {
        throw new Error(
          "Document URL is not available.",
        );
      }

      const url = new URL(latest.documentUrl);

      if (url.protocol !== "https:") {
        throw new Error(
          "Invalid document URL.",
        );
      }

      tab.location.replace(url.href);
    } catch (err) {
      tab.close();

      setActionError(
        err instanceof Error
          ? err.message
          : "Unable to open document",
      );
    } finally {
      setOpeningDocument(false);
    }
  }

  // ==========================================
  // LOADING STATE
  // ==========================================

  if (loading && !data) {
    return (
      <div className="flex min-h-[400px] items-center justify-center gap-2">
        <Loader2
          size={22}
          className="animate-spin text-[#E95279]"
        />

        <span className="text-sm text-[#91897E]">
          Loading registration details...
        </span>
      </div>
    );
  }

  // ==========================================
  // ERROR STATE
  // ==========================================

  if (error || !data) {
    return (
      <div className="space-y-4">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-sm text-[#81796D]"
        >
          <ArrowLeft size={16} />
          Back to onboard partners
        </button>

        <div className="flex flex-col items-center gap-3 rounded-xl border bg-white py-20">
          <AlertCircle
            size={32}
            className="text-red-400"
          />

          <p className="text-sm text-red-500">
            {error || "Registration document not found"}
          </p>

          <button
            onClick={refetch}
            className="text-sm font-semibold text-[#E95279]"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  const business = data.business;

  const partner = business?.partner;

  const isCin = data.documentType === "CIN";

  const canReview =
    data.status === "PENDING" ||
    data.status === "UNDER_REVIEW";

  const busy = submitting || loading;

  return (
    <div className="space-y-5 text-[#25221F]">

      {/* BACK BUTTON */}

      <button
        type="button"
        onClick={goBack}
        className="flex items-center gap-2 text-xs font-semibold text-[#81796D] hover:text-[#E95279]"
      >
        <ArrowLeft size={16} />

        Back to onboard partners
      </button>

      {/* PAGE HEADER */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold">
              {isCin ? "CIN" : "Udyam"} Verification
            </h1>

            <RegistrationStatus
              status={data.status}
            />
          </div>

          <p className="mt-1 text-sm text-[#91897E]">
            {business?.legalName || "Business registration"}
          </p>
        </div>

        <button
          type="button"
          onClick={refetch}
          disabled={busy}
          className="flex items-center gap-2 rounded-lg border border-[#E8E3DA] bg-white px-3 py-2 text-xs font-semibold disabled:opacity-50"
        >
          <RefreshCw
            size={14}
            className={loading ? "animate-spin" : ""}
          />

          Refresh
        </button>
      </div>

      {/* SUCCESS MESSAGE */}

      {successMessage && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          <CheckCircle2 size={18} />

          {successMessage}
        </div>
      )}

      {/* ACTION ERROR */}

      {actionError && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          <AlertCircle size={18} />

          {actionError}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3">

        {/* LEFT SECTION */}

        <div className="space-y-5 xl:col-span-2">

          {/* BUSINESS INFORMATION */}

          <SectionCard
            title="Business Information"
            icon={<Building2 size={18} />}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#FCE8EE] text-[#E95279]">
                {business?.logoUrl ? (
                  <img
                    src={business.logoUrl}
                    alt="Business logo"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Building2 size={25} />
                )}
              </div>

              <div>
                <p className="text-sm font-bold">
                  {business?.legalName || "—"}
                </p>

                <p className="mt-1 text-xs text-[#91897E]">
                  {business?.brandName ||
                    business?.constitution ||
                    "—"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <InfoField
                label="Legal name"
                value={business?.legalName}
              />

              <InfoField
                label="Brand name"
                value={business?.brandName}
              />

              <InfoField
                label="Constitution"
                value={business?.constitution}
              />

              <InfoField
                label="Business status"
                value={business?.status}
              />

              <InfoField
                label="GST verification"
                value={business?.gstVerificationStatus}
              />

              <InfoField
                label="PAN verification"
                value={business?.panVerificationStatus}
              />

              <InfoField
                label="MCA verification"
                value={business?.mcaVerificationStatus}
              />

              <InfoField
                label="Business ID"
                value={data.businessId}
              />
            </div>
          </SectionCard>

          {/* PARTNER INFORMATION */}

          <SectionCard
            title="Organizer Information"
            icon={<UserRound size={18} />}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <InfoField
                label="Full name"
                value={partner?.fullName}
              />

              <InfoField
                label="Phone number"
                value={partner?.phoneNumber}
              />

              <InfoField
                label="Email address"
                value={partner?.email}
              />

              <InfoField
                label="Partner ID"
                value={partner?.id}
              />
            </div>
          </SectionCard>

          {/* REGISTRATION INFORMATION */}

          <SectionCard
            title="Registration Information"
            icon={<ClipboardCheck size={18} />}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <InfoField
                label="Document type"
                value={data.documentType}
              />

              <InfoField
                label="Registration number"
                value={data.registrationNumber}
              />

              <InfoField
                label="Registered name"
                value={data.registeredName}
              />

              <InfoField
                label="Registered date"
                value={dateText(data.registeredAt)}
              />

              <InfoField
                label="Verification status"
                value={
                  <RegistrationStatus
                    status={data.status}
                  />
                }
              />

              <InfoField
                label="Name matched"
                value={
                  data.verificationDetails
                    ?.isNameMatched == null
                    ? "Not verified"
                    : data.verificationDetails
                        .isNameMatched
                      ? "Yes"
                      : "No"
                }
              />
            </div>
          </SectionCard>

          {/* DOCUMENT */}

          <SectionCard
            title="Uploaded Registration Certificate"
            icon={<FileText size={18} />}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E8E3DA] bg-[#FAF9F6] p-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#FCE8EE] text-[#E95279]">
                  <FileText size={24} />
                </div>

                <div className="min-w-0">
                  <p className="break-all text-xs font-bold">
                    {data.documentName ||
                      "Registration certificate"}
                  </p>

                  <p className="mt-1 text-xs text-[#91897E]">
                    {fileSizeText(data.documentSize)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={openDocument}
                disabled={openingDocument}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FCE8EE] px-3 py-2 text-xs font-semibold text-[#D8446A] disabled:opacity-50"
              >
                {openingDocument ? (
                  <Loader2
                    size={14}
                    className="animate-spin"
                  />
                ) : (
                  <ExternalLink size={14} />
                )}

                View document
              </button>
            </div>

            <p className="mt-3 text-[11px] text-[#91897E]">
              A fresh secure document URL is requested
              whenever you open the certificate.
            </p>
          </SectionCard>

          {/* VERIFICATION FORM */}

          <SectionCard
            title={
              isCin
                ? "CIN Verification Details"
                : "Udyam Verification Details"
            }
            icon={<ShieldCheck size={18} />}
          >
            <fieldset
              disabled={!canReview || busy}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                {/* COMMON FIELDS */}

                <FormField
                  label="Registered business name"
                  required
                >
                  <input
                    value={form.registeredName}
                    onChange={(e) =>
                      updateField(
                        "registeredName",
                        e.target.value,
                      )
                    }
                    placeholder="Enter registered name"
                    className={INPUT_CLASS}
                  />
                </FormField>

                <FormField
                  label="Registration date"
                  required
                >
                  <input
                    type="date"
                    value={form.registeredAt}
                    onChange={(e) =>
                      updateField(
                        "registeredAt",
                        e.target.value,
                      )
                    }
                    className={INPUT_CLASS}
                  />
                </FormField>

                {/* CIN SPECIFIC FIELDS */}

                {isCin ? (
                  <>
                    <FormField
                      label="Company status"
                      required
                    >
                      <input
                        value={form.companyStatus}
                        onChange={(e) =>
                          updateField(
                            "companyStatus",
                            e.target.value,
                          )
                        }
                        placeholder="e.g. Active"
                        className={INPUT_CLASS}
                      />
                    </FormField>

                    <FormField
                      label="Registrar of companies"
                      required
                    >
                      <input
                        value={form.registrar}
                        onChange={(e) =>
                          updateField(
                            "registrar",
                            e.target.value,
                          )
                        }
                        placeholder="e.g. RoC Mumbai"
                        className={INPUT_CLASS}
                      />
                    </FormField>

                    <div className="md:col-span-2">
                      <FormField
                        label="Directors / Partners"
                        required
                      >
                        <textarea
                          rows={4}
                          value={form.directorsOrPartners}
                          onChange={(e) =>
                            updateField(
                              "directorsOrPartners",
                              e.target.value,
                            )
                          }
                          placeholder="Enter one director name per line"
                          className={TEXTAREA_CLASS}
                        />
                      </FormField>
                    </div>
                  </>
                ) : (
                  <>

                    {/* UDYAM SPECIFIC FIELDS */}

                    <FormField
                      label="Enterprise type"
                      required
                    >
                      <select
                        value={form.enterpriseType}
                        onChange={(e) =>
                          updateField(
                            "enterpriseType",
                            e.target.value,
                          )
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="">
                          Select enterprise type
                        </option>

                        <option value="MICRO">
                          Micro
                        </option>

                        <option value="SMALL">
                          Small
                        </option>

                        <option value="MEDIUM">
                          Medium
                        </option>
                      </select>
                    </FormField>

                    <FormField
                      label="Major activity"
                      required
                    >
                      <select
                        value={form.majorActivity}
                        onChange={(e) =>
                          updateField(
                            "majorActivity",
                            e.target.value,
                          )
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="">
                          Select major activity
                        </option>

                        <option value="MANUFACTURING">
                          Manufacturing
                        </option>

                        <option value="SERVICES">
                          Services
                        </option>
                      </select>
                    </FormField>
                  </>
                )}
              </div>

              {/* NAME MATCH VERIFICATION */}

              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8E3DA] bg-[#FAF9F6] p-4">
                <input
                  type="checkbox"
                  checked={form.isNameMatched}
                  onChange={(e) =>
                    updateField(
                      "isNameMatched",
                      e.target.checked,
                    )
                  }
                  className="mt-1 h-4 w-4 accent-[#E95279]"
                />

                <div>
                  <p className="text-sm font-semibold">
                    Registered name matches official records
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#91897E]">
                    Confirm only after checking the
                    certificate and official registration
                    records.
                  </p>
                </div>
              </label>

              {/* ADMIN NOTE */}

              <FormField label="Admin note">
                <textarea
                  rows={4}
                  value={form.adminNote}
                  onChange={(e) =>
                    updateField(
                      "adminNote",
                      e.target.value,
                    )
                  }
                  placeholder="Enter verification remarks..."
                  className={TEXTAREA_CLASS}
                />
              </FormField>
            </fieldset>

            {/* REVIEW ACTIONS */}

            {canReview && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEE9E1] pt-5">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => {
                      setActionError("");
                      setShowReject(true);
                    }}
                    className="flex items-center gap-2 rounded-lg bg-[#FDE8E8] px-4 py-2.5 text-xs font-semibold text-[#DC4545] disabled:opacity-50"
                  >
                    <XCircle size={16} />

                    Reject
                  </button>

                  {data.status === "PENDING" && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        submitReview({
                          status: "UNDER_REVIEW",
                        })
                      }
                      className="flex items-center gap-2 rounded-lg bg-[#E8F0FC] px-4 py-2.5 text-xs font-semibold text-[#4677C5] disabled:opacity-50"
                    >
                      <Clock3 size={16} />

                      Under review
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    setActionError("");
                    setShowVerifyConfirm(true);
                  }}
                  className="flex items-center gap-2 rounded-lg bg-[#20A365] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#198C55] disabled:opacity-50"
                >
                  {submitting ? (
                    <Loader2
                      size={16}
                      className="animate-spin"
                    />
                  ) : (
                    <CheckCircle2 size={16} />
                  )}

                  Verify document
                </button>
              </div>
            )}
          </SectionCard>
        </div>

        {/* RIGHT SECTION */}

        <div className="space-y-5">

          {/* VERIFICATION SUMMARY */}

          <SectionCard
            title="Verification Summary"
            icon={<ShieldCheck size={18} />}
          >
            <div className="space-y-5">
              <InfoField
                label="Current status"
                value={
                  <RegistrationStatus
                    status={data.status}
                  />
                }
              />

              <InfoField
                label="Registration type"
                value={data.documentType}
              />

              <InfoField
                label="Registration number"
                value={data.registrationNumber}
              />

              <InfoField
                label="Verified by"
                value={data.verifiedById}
              />

              <InfoField
                label="Verified at"
                value={dateText(data.verifiedAt)}
              />
            </div>
          </SectionCard>

          {/* TIMELINE */}

          <SectionCard
            title="Document Timeline"
            icon={<Clock3 size={18} />}
          >
            <div className="space-y-5 border-l border-[#E8E3DA] pl-4">
              <InfoField
                label="Created"
                value={dateText(data.createdAt)}
              />

              <InfoField
                label="Submitted"
                value={dateText(data.submittedAt)}
              />

              <InfoField
                label="Last updated"
                value={dateText(data.updatedAt)}
              />

              <InfoField
                label="Verified"
                value={dateText(data.verifiedAt)}
              />
            </div>
          </SectionCard>

          {/* REJECTION REASON */}

          {data.rejectionReason && (
            <SectionCard
              title="Rejection Reason"
              icon={<AlertCircle size={18} />}
            >
              <div className="rounded-lg bg-red-50 p-3 text-sm leading-6 text-red-600">
                {data.rejectionReason}
              </div>
            </SectionCard>
          )}

          {/* ADMIN REMARKS */}

          {data.adminNote && (
            <SectionCard
              title="Admin Remarks"
              icon={<FileText size={18} />}
            >
              <p className="whitespace-pre-wrap text-sm leading-6 text-[#665E54]">
                {data.adminNote}
              </p>
            </SectionCard>
          )}
        </div>
      </div>

      {/* REJECTION MODAL */}

      {showReject && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Reject registration document"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">
                Reject Registration
              </h2>

              <button
                type="button"
                aria-label="Close"
                disabled={submitting}
                onClick={() =>
                  setShowReject(false)
                }
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-2 text-sm text-[#91897E]">
              Provide a clear reason for rejecting the
              submitted registration certificate.
            </p>

            <div className="mt-5 space-y-4">
              <FormField
                label="Rejection reason"
                required
              >
                <textarea
                  rows={4}
                  value={rejectionReason}
                  onChange={(e) =>
                    setRejectionReason(e.target.value)
                  }
                  placeholder="Enter rejection reason..."
                  className={TEXTAREA_CLASS}
                />
              </FormField>

              <FormField label="Admin note">
                <textarea
                  rows={3}
                  value={rejectionNote}
                  onChange={(e) =>
                    setRejectionNote(e.target.value)
                  }
                  placeholder="Additional instructions..."
                  className={TEXTAREA_CLASS}
                />
              </FormField>

              {actionError && (
                <p className="text-xs text-red-600">
                  {actionError}
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  setShowReject(false)
                }
                className="rounded-lg border border-[#E8E3DA] px-4 py-2 text-sm font-semibold"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={
                  submitting ||
                  !rejectionReason.trim()
                }
                onClick={handleReject}
                className="rounded-lg bg-[#DC4545] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {submitting
                  ? "Rejecting..."
                  : "Confirm rejection"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VERIFY CONFIRMATION MODAL */}

      {showVerifyConfirm && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Confirm registration verification"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E5F6EB] text-[#20A365]">
              <ShieldCheck size={25} />
            </div>

            <h2 className="mt-4 text-lg font-bold">
              Verify {data.documentType} document?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#91897E]">
              Confirm that you have checked the uploaded
              certificate against official records and
              verified the registered business information.
            </p>

            {actionError && (
              <p className="mt-3 text-xs text-red-600">
                {actionError}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  setShowVerifyConfirm(false)
                }
                className="rounded-lg border border-[#E8E3DA] px-4 py-2 text-sm font-semibold"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={handleVerify}
                className="rounded-lg bg-[#20A365] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {submitting
                  ? "Verifying..."
                  : "Confirm verification"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}