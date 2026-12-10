"use client";

import {
  AlertTriangle,
  ShieldCheck,
  Eye,
} from "lucide-react";

import type {
  PendingReviews,
  PendingReviewItem,
} from "../types/userVerification";

import {
  formatVerificationDate,
  formatVerificationText,
} from "../utils/verification.utils";

interface Props {
  pendingReviews: PendingReviews;

  onView: (
    item: PendingReviewItem,
  ) => void;
}

export default function UserVerificationReview({
  pendingReviews,
  onView,
}: Props) {
  if (
    !pendingReviews.hasPendingReview &&
    pendingReviews.totalPending === 0 &&
    pendingReviews.items.length === 0
  ) {
    return null;
  }

  return (
    <section className="overflow-hidden rounded-[18px] border border-[#EBA43A] bg-white shadow-sm">

      {/* Header */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E2C9] bg-[#FBF1DC] px-5 py-4">

        <div className="flex items-center gap-1.5">

          <AlertTriangle size={16} />

          <h3 className="text-[15px] font-bold text-[#292724]">
            Pending your review
          </h3>

        </div>

        <span className="text-[12px] text-[#918B82]">
          {pendingReviews.totalPending} pending
          request(s)
        </span>

      </div>

      {/* Review Records */}

      {pendingReviews.items.length === 0 ? (
        <p className="p-5 text-[12px] text-[#918B82]">
          Pending review details are unavailable.
        </p>
      ) : (
        pendingReviews.items.map(
          (item, index) => (
            <div
              key={
                item.id ??
                item.verificationId ??
                index
              }
              className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E0D8] px-5 py-4 last:border-b-0"
            >

              <div className="flex items-center gap-4">

                {/* Icon */}

                <div className="flex h-[56px] w-[80px] shrink-0 flex-col items-center justify-center rounded-xl bg-[#34343E]">

                  <ShieldCheck
                    size={24}
                    className="text-[#63B5F6]"
                  />

                  <span className="mt-1 text-[8px] font-bold uppercase text-white">
                    Review
                  </span>

                </div>

                {/* Information */}

                <div>

                  <h4 className="text-[14px] font-bold text-[#292724]">
                    {item.title ||
                      (item.type
                        ? formatVerificationText(
                            item.type,
                          )
                        : "Verification request")}
                  </h4>

                  <p className="mt-1 text-[12px] text-[#918B82]">
                    {item.description ||
                      "Awaiting admin review"}
                  </p>

                  {(item.submittedAt ||
                    item.createdAt) && (
                    <p className="mt-1 text-[11px] text-[#918B82]">
                      Submitted{" "}
                      {formatVerificationDate(
                        item.submittedAt ??
                          item.createdAt,
                        true,
                      )}
                    </p>
                  )}

                </div>

              </div>

              {/* Review Action */}

              <button
                type="button"
                onClick={() => onView(item)}
                className="flex h-8 items-center gap-1.5 rounded-lg border border-[#E0D9CF] px-3 text-[12px] font-bold text-[#292724] hover:border-[#E95179] hover:text-[#E95179]"
              >
                <Eye size={14} />

                View request
              </button>

            </div>
          ),
        )
      )}

    </section>
  );
}