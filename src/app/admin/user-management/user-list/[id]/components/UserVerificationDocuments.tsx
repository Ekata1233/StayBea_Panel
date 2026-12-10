"use client";

import {
  ShieldCheck,
  Zap,
  UserRound,
  Smartphone,
} from "lucide-react";

import type {
  VerificationDetail,
  GovernmentIdDetails,
} from "../types/userVerification";

import {
  VERIFICATION_CONFIG,
  getVerificationStatus,
  formatVerificationText,
  formatVerificationDate,
} from "../utils/verification.utils";

interface Props {
  documents: VerificationDetail[];

  governmentIdDetails:
    | GovernmentIdDetails
    | null;

  completedCount: number;

  onView: (
    record: VerificationDetail,
  ) => void;
}

export default function UserVerificationDocuments({
  documents,
  governmentIdDetails,
  completedCount,
  onView,
}: Props) {
  return (
    <section className="overflow-hidden rounded-[18px] border border-[#E6E0D8] bg-white shadow-sm">

      {/* Header */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E0D8] px-5 py-4">

        <h3 className="text-[15px] font-bold text-[#292724]">
          Submitted documents
        </h3>

        <div className="flex items-center gap-1.5 text-[12px] text-[#918B82]">

          <ShieldCheck size={15} />

          {completedCount} verified

        </div>

      </div>

      {/* Documents */}

      <div className="px-5 py-2">

        {documents.length === 0 && (
          <div className="py-10 text-center text-[12px] text-[#918B82]">
            No verification documents found
          </div>
        )}

        {documents.map((record) => {
          const config =
            VERIFICATION_CONFIG[record.type];

          const Icon =
            config?.icon ?? ShieldCheck;

          const status =
            getVerificationStatus(
              record.status,
            );

          const isPhone =
            record.type ===
            "PHONE_VERIFICATION";

          const isGovernmentId =
            record.type ===
            "GOVERNMENT_ID";

          const isManual =
            record.provider === "MANUAL" ||
            (isGovernmentId &&
              governmentIdDetails
                ?.hasManualSubmission ===
                true);

          const isApi =
            !!record.provider &&
            !isManual;

          const documentType =
            isGovernmentId
              ? governmentIdDetails
                  ?.documentType
              : null;

          const description = [
            documentType
              ? formatVerificationText(
                  documentType,
                )
              : null,

            record.description,

            isPhone
              ? record.phoneNumber
              : null,
          ]
            .filter(Boolean)
            .join(" · ");

          const metadata = [
            record.provider
              ? formatVerificationText(
                  record.provider,
                )
              : record.method
                ? formatVerificationText(
                    record.method,
                  )
                : null,

            record.verifiedAt
              ? `Verified ${formatVerificationDate(
                  record.verifiedAt,
                )}`
              : null,

            !record.verifiedAt &&
            record.startedAt
              ? `Started ${formatVerificationDate(
                  record.startedAt,
                )}`
              : null,
          ]
            .filter(Boolean)
            .join(" · ");

          return (
            <div
              key={record.id ?? record.type}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E0D8] py-4 last:border-b-0"
            >

              {/* Left Information */}

              <div className="flex min-w-0 flex-1 items-center gap-3.5">

                {/* Icon */}

                <div
                  className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-xl bg-[#F4F1EB]"
                  style={{
                    color:
                      config?.color ??
                      "#918B82",
                  }}
                >
                  <Icon size={23} />
                </div>

                {/* Content */}

                <div className="min-w-0">

                  <div className="flex flex-wrap items-center gap-2">

                    <h4 className="text-[13px] font-bold text-[#292724]">
                      {record.title}
                    </h4>

                    {/* OTP Badge */}

                    {isPhone &&
                      record.method ===
                        "OTP" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F1FF] px-2 py-0.5 text-[10px] font-bold text-[#3978CC]">

                          <Smartphone size={11} />

                          OTP

                        </span>
                      )}

                    {/* API Badge */}

                    {isApi && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E9F1FF] px-2 py-0.5 text-[10px] font-bold text-[#3978CC]">

                        <Zap
                          size={11}
                          className="text-[#F59E42]"
                        />

                        API

                      </span>
                    )}

                    {/* Manual Badge */}

                    {isManual && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1DF] px-2 py-0.5 text-[10px] font-bold text-[#B98016]">

                        <UserRound
                          size={11}
                          className="text-[#8262CF]"
                        />

                        Manual

                      </span>
                    )}

                  </div>

                  {/* Description */}

                  <p className="mt-0.5 break-words text-[12px] text-[#918B82]">
                    {description}
                  </p>

                  {/* Provider and Date */}

                  {metadata && (
                    <p className="mt-0.5 text-[11px] text-[#918B82]">
                      {metadata}
                    </p>
                  )}

                  {/* Trust Points */}

                  {record.points > 0 && (
                    <span className="mt-1.5 inline-flex rounded-md bg-[#E2F5EA] px-2 py-0.5 text-[10px] font-bold text-[#18AA68]">

                      Trust +{record.points}

                    </span>
                  )}

                  {/* Rejection Reason */}

                  {record.rejectionReason && (
                    <p className="mt-1.5 text-[11px] text-[#DC4545]">
                      {record.rejectionReason}
                    </p>
                  )}

                </div>

              </div>

              {/* Right Actions */}

              <div className="flex shrink-0 items-center gap-3">

                <span
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold ${status.badge}`}
                >
                  {status.label}
                </span>

                <button
                  type="button"
                  disabled={
                    record.status ===
                    "NOT_STARTED"
                  }
                  onClick={() =>
                    onView(record)
                  }
                  className="h-8 rounded-lg border border-[#E0D9CF] px-3 text-[12px] font-bold text-[#292724] transition hover:border-[#E95179] hover:text-[#E95179] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  View
                </button>

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}