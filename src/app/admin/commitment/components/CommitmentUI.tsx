"use client";

import { useState } from "react";

import {
  Loader2,
  AlertCircle,
  Heart,
  Check,
} from "lucide-react";

import type {
  CommitmentUser,
  PairVerification,
} from "../types/commitment.types";

// ======================================================
// COMMON FORMATTING
// ======================================================

export function dateText(
  value?: string | null,
) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export function numberText(value: number) {
  return new Intl.NumberFormat("en-IN").format(
    value,
  );
}

export function labelText(value?: string | null) {
  if (!value) return "—";

  return value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) =>
      char.toUpperCase(),
    );
}

// ======================================================
// USER AVATAR
// ======================================================

export function UserAvatar({
  user,
  size = 34,
}: {
  user: CommitmentUser;
  size?: number;
}) {
  const [failedUrl, setFailedUrl] =
    useState<string | null>(null);

  const initials = (user.fullName || "User")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  const showImage =
    user.photoUrl &&
    failedUrl !== user.photoUrl;

  return (
    <div
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-[#F2E8E2] font-semibold text-[#9A6B58]"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, size * 0.3),
      }}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={user.photoUrl!}
          alt={user.fullName || "User"}
          className="h-full w-full object-cover"
          loading="lazy"
          onError={() =>
            setFailedUrl(user.photoUrl)
          }
        />
      ) : (
        initials
      )}
    </div>
  );
}

// ======================================================
// PAIR AVATARS
// ======================================================

export function PairAvatars({
  user1,
  user2,
}: {
  user1: CommitmentUser;
  user2: CommitmentUser;
}) {
  return (
    <div className="flex shrink-0 items-center -space-x-2">
      <UserAvatar user={user1} />
      <UserAvatar user={user2} />
    </div>
  );
}

// ======================================================
// PAIR NAME
// ======================================================

export function PairName({
  user1,
  user2,
}: {
  user1: CommitmentUser;
  user2: CommitmentUser;
}) {
  return (
    <div className="flex items-center gap-1 whitespace-nowrap text-[12px] font-semibold text-[#20201D]">
      <span>
        {user1.fullName || "Unknown user"}
      </span>

      <Heart
        size={11}
        className="shrink-0 fill-[#D95179] text-[#D95179]"
      />

      <span>
        {user2.fullName || "Unknown user"}
      </span>
    </div>
  );
}

// ======================================================
// STATUS BADGE
// ======================================================

export function StatusBadge({
  status,
}: {
  status: string;
}) {
  const styles: Record<string, string> = {
    ACTIVE: "bg-[#E5F5EB] text-[#289563]",
    ENDED: "bg-[#ECEAE2] text-[#827F73]",
    PENDING: "bg-[#EAF0FC] text-[#416CB2]",
    ACCEPTED: "bg-[#E5F5EB] text-[#289563]",
    REJECTED: "bg-[#FDEBEC] text-[#C65A61]",
    CANCELLED: "bg-[#FDEBEC] text-[#C65A61]",
    VERIFIED: "bg-[#E5F5EB] text-[#289563]",
    EXPIRED: "bg-[#FBF1D9] text-[#A67A15]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold ${
        styles[status] ||
        "bg-[#F1F0EB] text-[#77746B]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />

      {labelText(status)}
    </span>
  );
}

// ======================================================
// PAIR VERIFICATION BADGE
// ======================================================

export function VerificationBadge({
  status,
}: {
  status: PairVerification;
}) {
  if (status === "BOTH_VERIFIED") {
    return (
      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-[#E4F5EC] px-2 py-1 text-[11px] font-semibold text-[#299664]">
        <Check size={12} strokeWidth={2.5} />
        Both verified
      </span>
    );
  }

  if (status === "ONE_VERIFIED") {
    return (
      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-[#FBF1D8] px-2 py-1 text-[11px] font-semibold text-[#A47A14]">
        ◐ One verified
      </span>
    );
  }

  return (
    <span className="inline-flex whitespace-nowrap rounded-md bg-[#F0EEE8] px-2 py-1 text-[11px] font-semibold text-[#827F75]">
      Not verified
    </span>
  );
}

// ======================================================
// LOADING
// ======================================================

export function CommitmentLoading() {
  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center gap-3">
      <Loader2
        size={26}
        className="animate-spin text-[#BF365E]"
      />

      <p className="text-xs text-[#88857B]">
        Loading commitment data...
      </p>
    </div>
  );
}

// ======================================================
// ERROR
// ======================================================

export function CommitmentError({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex min-h-[250px] flex-col items-center justify-center gap-3 rounded-xl border border-[#E7E4DB] bg-white p-5">
      <AlertCircle
        size={26}
        className="text-[#C65A61]"
      />

      <p className="text-sm font-medium text-[#252521]">
        Unable to load data
      </p>

      <p className="text-center text-xs text-[#88857B]">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-lg border border-[#E3E0D8] px-4 py-2 text-xs font-semibold hover:bg-[#F8F7F3]"
        >
          Try again
        </button>
      )}
    </div>
  );
}

// ======================================================
// EMPTY STATE
// ======================================================

export function CommitmentEmpty({
  message,
}: {
  message: string;
}) {
  return (
    <div className="flex min-h-[120px] flex-col items-center justify-center gap-2 p-5">
      <Heart
        size={22}
        className="text-[#C5BFB4]"
      />

      <p className="text-center text-xs text-[#88857B]">
        {message}
      </p>
    </div>
  );
}