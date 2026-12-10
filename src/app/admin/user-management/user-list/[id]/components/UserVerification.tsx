"use client";

import { useState } from "react";

import { useUserDetails } from "../hooks/useUserDetails";

import type { UserTabProps } from "../types/userDetails";

import type {
  UserVerificationData,
  VerificationDetail,
  PendingReviewItem,
} from "../types/userVerification";

import {
  TabLoading,
  TabError,
  TabEmpty,
} from "./UserTabUI";

// ==========================================
// VERIFICATION COMPONENTS
// ==========================================

import UserVerificationFlow from "./UserVerificationFlow";
import UserVerificationReview from "./UserVerificationReview";
import UserVerificationDocuments from "./UserVerificationDocuments";
import UserVerificationModal from "./UserVerificationModal";
import UserVerificationHistory from "./UserVerificationHistory";

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserVerification({
  userId,
  token,
}: UserTabProps) {
  // ========================================
  // STATES
  // ========================================

  const [selectedRecord, setSelectedRecord] =
    useState<VerificationDetail | null>(null);

  const [reviewError, setReviewError] =
    useState<string | null>(null);

  // ========================================
  // API INTEGRATION
  // ========================================

  const {
    data,
    loading,
    error,
    refresh,
  } = useUserDetails<UserVerificationData>(
    userId,
    "verification",
    {},
    token,
  );

  // ========================================
  // LOADING STATE
  // ========================================

  if (loading) {
    return <TabLoading />;
  }

  // ========================================
  // ERROR STATE
  // ========================================

  if (error) {
    return (
      <TabError
        message={error}
        onRetry={refresh}
      />
    );
  }

  // ========================================
  // EMPTY STATE
  // ========================================

  if (!data) {
    return (
      <TabEmpty message="No verification information found" />
    );
  }

  // ========================================
  // DESTRUCTURE API RESPONSE
  // ========================================

  const {
    verificationSummary,
    verificationFlow,
    pendingReviews,
    verificationDetails,
    governmentIdDetails,
    attemptHistory,
  } = data;

  // ========================================
  // HANDLE VIEW DOCUMENT
  // ========================================

  const handleViewDocument = (
    record: VerificationDetail,
  ) => {
    setReviewError(null);
    setSelectedRecord(record);
  };

  // ========================================
  // HANDLE VIEW PENDING REVIEW
  // ========================================

  const handleViewReview = (
    item: PendingReviewItem,
  ) => {
    setReviewError(null);

    const verificationId =
      item.verificationId ?? item.id;

    const record = verificationId
      ? verificationDetails.find(
          (detail) =>
            detail.id === verificationId,
        )
      : verificationDetails.find(
          (detail) =>
            item.type &&
            detail.type === item.type,
        );

    if (!record) {
      setReviewError(
        "Verification details are unavailable for this request.",
      );

      return;
    }

    setSelectedRecord(record);
  };

  // ========================================
  // HANDLE CLOSE MODAL
  // ========================================

  const handleCloseModal = () => {
    setSelectedRecord(null);
  };

  // ========================================
  // MAIN DESIGN
  // ========================================

  return (
    <div className="w-full min-w-0 space-y-4">

      {/* ===================================
          SECTION 1 - VERIFICATION FLOW
      =================================== */}

      <UserVerificationFlow
        summary={verificationSummary}
        flow={verificationFlow}
      />

      {/* ===================================
          SECTION 2 - PENDING YOUR REVIEW
      =================================== */}

      <UserVerificationReview
        pendingReviews={pendingReviews}
        onView={handleViewReview}
      />

      {/* Review Error */}

      {reviewError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3"
        >
          <p className="text-[12px] font-medium text-red-600">
            {reviewError}
          </p>

          <button
            type="button"
            onClick={() => setReviewError(null)}
            className="text-[11px] font-bold text-red-600 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ===================================
          SECTION 3 - SUBMITTED DOCUMENTS
      =================================== */}

      <UserVerificationDocuments
        documents={verificationDetails}
        governmentIdDetails={
          governmentIdDetails
        }
        completedCount={
          verificationSummary.completedCount
        }
        onView={handleViewDocument}
      />

      {/* ===================================
          SECTION 4 - ATTEMPT HISTORY
      =================================== */}

      <UserVerificationHistory
        history={attemptHistory}
      />

      {/* ===================================
          SECTION 5 - VERIFICATION MODAL
      =================================== */}

      {selectedRecord && (
        <UserVerificationModal
          record={selectedRecord}
          data={data}
          onClose={handleCloseModal}
        />
      )}

    </div>
  );
}