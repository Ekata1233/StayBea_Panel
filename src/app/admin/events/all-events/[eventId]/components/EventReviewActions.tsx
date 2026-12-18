"use client";

import { useState } from "react";

import {
  ClipboardCheck,
  CheckCircle2,
  Clock3,
  XCircle,
  Loader2,
} from "lucide-react";

import {
  useEventDetails,
} from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  StatusBadge,
} from "./EventDetailsUI";

import EventRejectModal from "./EventRejectModal";

// ============================================
// REVIEW ACTIONS
// ============================================

export default function EventReviewActions() {
  const {
    event,

    isReactivation,

    reviewStatus,

    reviewRejectionReason,

    reviewEvent,

    reviewLoading,

    loading,

    error,
  } = useEventDetails();

  const [rejectOpen, setRejectOpen] =
    useState(false);

  const [confirmStatus, setConfirmStatus] =
    useState<
      "APPROVED" | "UNDER_REVIEW" | null
    >(null);

  if (!event) return null;

  // ==========================================
  // CURRENT REVIEW STATUS
  // ==========================================

  const currentStatus =
    reviewStatus ?? "UNKNOWN";

  const canReview =
    currentStatus === "SUBMITTED" ||
    currentStatus === "UNDER_REVIEW";

  const isBusy = Boolean(
    loading || reviewLoading || error,
  );

  const entityName = isReactivation
    ? "Reactivation"
    : "Event";

  // ==========================================
  // CONFIRM REVIEW
  // ==========================================

  async function handleConfirm() {
    if (
      !confirmStatus ||
      isBusy ||
      !canReview
    ) {
      return;
    }

    const success =
      await reviewEvent({
        status: confirmStatus,
      });

    if (success) {
      setConfirmStatus(null);
    }
  }

  // ==========================================
  // REJECT REQUEST
  // ==========================================

  async function handleReject(
    reason: string,
  ): Promise<boolean> {
    const success =
      await reviewEvent({
        status: "REJECTED",

        rejectionReason: reason,
      });

    if (success) {
      setRejectOpen(false);
    }

    return success;
  }

  return (
    <Section
      title="Admin Review & Approval"
      subtitle={
        isReactivation
          ? "Review the proposed reactivation schedule before taking action."
          : "Review the submitted event information before taking action."
      }
    >
      <Surface className="space-y-5 p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-[#fce3eb] p-4 text-[#e83e68]">
            <ClipboardCheck className="h-7 w-7" />
          </div>

          <div>
            <h3 className="text-lg font-bold">
              {isReactivation
                ? "Review reactivation request"
                : "Review event submission"}
            </h3>

            <p className="mt-1 text-sm text-[#85817d]">
              {isReactivation
                ? "Verify the proposed dates, timings and existing event information."
                : "Verify the content, pricing, schedule and safety information."}
            </p>
          </div>
        </div>

        {/* CURRENT STATUS */}

        <div className="flex items-center justify-between rounded-xl bg-[#f7f6f4] p-4">
          <span className="text-sm font-medium">
            {isReactivation
              ? "Reactivation status"
              : "Current status"}
          </span>

          <StatusBadge
            status={currentStatus}
          />
        </div>

        {/* REJECTION REASON */}

        {reviewRejectionReason && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="text-sm font-bold text-red-700">
              Previous rejection reason
            </p>

            <p className="mt-2 text-sm text-red-600">
              {reviewRejectionReason}
            </p>
          </div>
        )}

        {/* ACTION BUTTONS */}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* APPROVE */}

          <button
            type="button"
            disabled={!canReview || isBusy}
            onClick={() =>
              setConfirmStatus("APPROVED")
            }
            className="flex flex-col items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-5 font-semibold text-green-700 transition hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {reviewLoading === "APPROVED" ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <CheckCircle2 className="h-6 w-6" />
            )}

            Approve {entityName}
          </button>

          {/* UNDER REVIEW */}

          <button
            type="button"
            disabled={
              currentStatus !== "SUBMITTED" ||
              isBusy
            }
            onClick={() =>
              setConfirmStatus("UNDER_REVIEW")
            }
            className="flex flex-col items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-5 font-semibold text-amber-700 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {reviewLoading ===
            "UNDER_REVIEW" ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <Clock3 className="h-6 w-6" />
            )}

            Under Review
          </button>

          {/* REJECT */}

          <button
            type="button"
            disabled={!canReview || isBusy}
            onClick={() =>
              setRejectOpen(true)
            }
            className="flex flex-col items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-5 font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {reviewLoading === "REJECTED" ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <XCircle className="h-6 w-6" />
            )}

            Reject {entityName}
          </button>
        </div>

        {!canReview && (
          <p className="text-xs text-[#85817d]">
            Review actions are available for
            submitted and under-review requests.
          </p>
        )}

        {/* CONFIRMATION */}

        {confirmStatus && (
          <div className="space-y-4 rounded-xl border border-[#e8e3de] bg-[#fafafa] p-4">
            <h4 className="font-bold">
              {confirmStatus === "APPROVED"
                ? `Confirm ${entityName.toLowerCase()} approval?`
                : `Move ${entityName.toLowerCase()} to under review?`}
            </h4>

            <p className="text-sm text-gray-500">
              Confirm that you want to update
              this request status.
            </p>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={isBusy}
                onClick={() =>
                  setConfirmStatus(null)
                }
                className="rounded-xl border px-4 py-2 text-sm font-semibold"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={!canReview || isBusy}
                onClick={() =>
                  void handleConfirm()
                }
                className="rounded-xl bg-[#e83e68] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                {reviewLoading
                  ? "Updating..."
                  : "Confirm"}
              </button>
            </div>
          </div>
        )}
      </Surface>

      {/* EXISTING REJECT MODAL */}

      {rejectOpen && (
        <EventRejectModal
          loading={
            reviewLoading === "REJECTED"
          }
          onClose={() =>
            setRejectOpen(false)
          }
          onConfirm={handleReject}
        />
      )}
    </Section>
  );
}