"use client";

import { useEffect, useRef } from "react";

import {
  X,
  ShieldCheck,
  Info,
} from "lucide-react";

import type {
  VerificationDetail,
  UserVerificationData,
} from "../types/userVerification";

import {
  VERIFICATION_CONFIG,
  getVerificationStatus,
  formatVerificationText,
  formatVerificationDate,
} from "../utils/verification.utils";

interface Props {
  record: VerificationDetail;
  data: UserVerificationData;
  onClose: () => void;
}

export default function UserVerificationModal({
  record,
  data,
  onClose,
}: Props) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const config =
    VERIFICATION_CONFIG[record.type];

  const Icon =
    config?.icon ?? ShieldCheck;

  const status =
    getVerificationStatus(
      record.status,
    );

  const governmentId =
    record.type === "GOVERNMENT_ID"
      ? data.governmentIdDetails
      : null;

  const detail =
    governmentId ??
    (record.type === "FACE_VERIFICATION"
      ? data.faceVerification
      : record.type ===
          "VIDEO_VERIFICATION"
        ? data.videoVerification
        : null) ??
    record;

  const management =
    data.verificationManagement.items.find(
      (item) =>
        item.type === record.type,
    );

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    return () => {
      dialog?.close();
    };
  }, []);

  // ========================================
  // DETAIL FIELDS
  // ========================================

  const fields = [
    {
      label: "Verification type",
      value: detail.title,
    },
    {
      label: "Phone number",
      value: record.phoneNumber,
    },
    {
      label: "Document type",
      value: governmentId?.documentType
        ? formatVerificationText(
            governmentId.documentType,
          )
        : null,
    },
    {
      label: "Verified name",
      value: governmentId?.verifiedName,
    },
    {
      label: "Submitted name",
      value: governmentId?.submittedName,
    },
    {
      label: "Provider",
      value: detail.provider
        ? formatVerificationText(
            detail.provider,
          )
        : null,
    },
    {
      label: "Verification method",
      value: record.method
        ? formatVerificationText(
            record.method,
          )
        : null,
    },
    {
      label: "Earned points",
      value: detail.points,
    },
    {
      label: "Maximum points",
      value: detail.maxPoints,
    },
    {
      label: "Started at",
      value: detail.startedAt
        ? formatVerificationDate(
            detail.startedAt,
            true,
          )
        : null,
    },
    {
      label: "Verified at",
      value: detail.verifiedAt
        ? formatVerificationDate(
            detail.verifiedAt,
            true,
          )
        : null,
    },
    {
      label: "Expires at",
      value: detail.expiresAt
        ? formatVerificationDate(
            detail.expiresAt,
            true,
          )
        : null,
    },
    {
      label: "Member since",
      value: record.memberSince
        ? formatVerificationDate(
            record.memberSince,
          )
        : null,
    },
    {
      label: "Government ID photo",
      value: governmentId
        ? governmentId.hasGovernmentIdPhoto
          ? "Available"
          : "Not available"
        : null,
    },
    {
      label: "Manual submission",
      value: governmentId
        ? governmentId.hasManualSubmission
          ? "Yes"
          : "No"
        : null,
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="verification-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-32px)] max-w-[620px] overflow-y-auto rounded-[18px] border border-[#E6E0D8] bg-white p-0 shadow-xl backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
    >

      {/* Header */}

      <div className="flex items-center justify-between border-b border-[#E6E0D8] px-5 py-4">

        <div className="flex items-center gap-3">

          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F1EB]"
            style={{
              color:
                config?.color ??
                "#918B82",
            }}
          >
            <Icon size={23} />
          </div>

          <div>

            <h3
              id="verification-modal-title"
              className="text-[15px] font-bold text-[#292724]"
            >
              {record.title}
            </h3>

            <p className="mt-0.5 text-[11px] text-[#918B82]">
              Verification details
            </p>

          </div>

        </div>

        <button
          autoFocus
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="rounded-lg p-2 text-[#918B82] hover:bg-[#F4F1EB]"
        >
          <X size={19} />
        </button>

      </div>

      {/* Body */}

      <div className="space-y-4 p-5">

        {/* Status */}

        <div className="flex items-center justify-between rounded-xl bg-[#F8F6F1] p-3">

          <span className="text-[12px] font-semibold text-[#57524D]">
            Verification status
          </span>

          <span
            className={`rounded-lg px-3 py-1 text-[11px] font-bold ${status.badge}`}
          >
            {status.label}
          </span>

        </div>

        {/* Fields */}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

          {fields
            .filter(
              (field) =>
                field.value != null &&
                field.value !== "",
            )
            .map((field) => (
              <div
                key={field.label}
                className="rounded-xl border border-[#E6E0D8] p-3"
              >

                <p className="text-[11px] font-medium text-[#918B82]">
                  {field.label}
                </p>

                <p className="mt-1 break-words text-[13px] font-bold text-[#292724]">
                  {field.value}
                </p>

              </div>
            ))}

        </div>

        {/* Rejection Reason */}

        {detail.rejectionReason && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3">

            <p className="text-[12px] font-bold text-red-600">
              Rejection reason
            </p>

            <p className="mt-1 text-[12px] text-red-500">
              {detail.rejectionReason}
            </p>

          </div>
        )}

        {/* Management Permissions */}

        {management && (
          <div className="rounded-xl border border-[#E6E0D8] p-4">

            <h4 className="mb-3 text-[13px] font-bold text-[#292724]">
              Verification management
            </h4>

            {[
              {
                label: "Manual review",
                allowed:
                  management.eligibleForManualReview,
              },
              {
                label: "Reverification",
                allowed:
                  management.eligibleForReverification,
              },
              {
                label: "Revocation",
                allowed:
                  management.eligibleForRevocation,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between border-b border-[#E6E0D8] py-2 last:border-b-0"
              >

                <span className="text-[12px] text-[#57524D]">
                  {item.label}
                </span>

                <span
                  className={`text-[11px] font-bold ${
                    item.allowed
                      ? "text-[#18AA68]"
                      : "text-[#918B82]"
                  }`}
                >
                  {item.allowed
                    ? "Eligible"
                    : "Not eligible"}
                </span>

              </div>
            ))}

          </div>
        )}

        {/* Document Information */}

        {governmentId?.hasGovernmentIdPhoto && (
          <div className="flex items-start gap-2 rounded-lg bg-[#E9F1FF] p-3 text-[#3978CC]">

            <Info
              size={16}
              className="mt-0.5 shrink-0"
            />

            <p className="text-[11px]">
              Government ID photo is available.
              Secure document viewing requires
              a separate authorized endpoint.
            </p>

          </div>
        )}

      </div>

      {/* Footer */}

      <div className="flex justify-end border-t border-[#E6E0D8] px-5 py-3">

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-[#E0D9CF] px-5 py-2 text-[12px] font-bold text-[#292724] hover:bg-[#F8F6F1]"
        >
          Close
        </button>

      </div>

    </dialog>
  );
}