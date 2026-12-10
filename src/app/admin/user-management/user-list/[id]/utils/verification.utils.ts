import {
  Smartphone,
  IdCard,
  ScanFace,
  Video,
} from "lucide-react";

import type {
  VerificationType,
} from "../types/userVerification";

// ==========================================
// VERIFICATION CONFIGURATION
// ==========================================

export const VERIFICATION_CONFIG = {
  PHONE_VERIFICATION: {
    level: "L1",
    title: "Phone",
    icon: Smartphone,
    color: "#3978CC",
  },

  GOVERNMENT_ID: {
    level: "L2",
    title: "Identity",
    icon: IdCard,
    color: "#C58A36",
  },

  FACE_VERIFICATION: {
    level: "L3",
    title: "Face",
    icon: ScanFace,
    color: "#18AA68",
  },

  VIDEO_VERIFICATION: {
    level: "L4",
    title: "Video",
    icon: Video,
    color: "#8262CF",
  },
} satisfies Record<
  VerificationType,
  {
    level: string;
    title: string;
    icon: typeof Smartphone;
    color: string;
  }
>;

// ==========================================
// VERIFIED STATUS
// ==========================================

export function isVerified(
  status?: string | null,
) {
  return (
    status === "VERIFIED" ||
    status === "APPROVED"
  );
}

// ==========================================
// STATUS DESIGN
// ==========================================

export function getVerificationStatus(
  status?: string | null,
) {
  switch (status) {
    case "VERIFIED":
    case "APPROVED":
      return {
        label: "Verified",
        flowLabel: "Passed",
        badge:
          "bg-[#E2F5EA] text-[#18AA68]",
        circle:
          "bg-[#27AC68] text-white",
      };

    case "UNDER_REVIEW":
      return {
        label: "In review",
        flowLabel: "In review",
        badge:
          "bg-[#FFF0D7] text-[#B98016]",
        circle:
          "bg-[#EBA43A] text-white",
      };

    case "IN_PROGRESS":
      return {
        label: "In progress",
        flowLabel: "In progress",
        badge:
          "bg-[#E9F1FF] text-[#3978CC]",
        circle:
          "bg-[#3978CC] text-white",
      };

    case "PENDING":
      return {
        label: "Pending",
        flowLabel: "Pending",
        badge:
          "bg-[#FFF0D7] text-[#B98016]",
        circle:
          "bg-[#EBA43A] text-white",
      };

    case "REJECTED":
    case "FAILED":
      return {
        label:
          status === "FAILED"
            ? "Failed"
            : "Rejected",
        flowLabel:
          status === "FAILED"
            ? "Failed"
            : "Rejected",
        badge:
          "bg-[#FDECEC] text-[#DC4545]",
        circle:
          "bg-[#E34D4D] text-white",
      };

    case "EXPIRED":
      return {
        label: "Expired",
        flowLabel: "Expired",
        badge:
          "bg-[#F2EEE8] text-[#918B82]",
        circle:
          "bg-[#E6E0D8] text-[#918B82]",
      };

    case "LOCKED":
      return {
        label: "Locked",
        flowLabel: "Locked",
        badge:
          "bg-[#F2EEE8] text-[#918B82]",
        circle:
          "bg-[#E6E0D8] text-[#918B82]",
      };

    default:
      return {
        label: status
          ? formatVerificationText(status)
          : "Not started",

        flowLabel: status
          ? formatVerificationText(status)
          : "Not started",

        badge:
          "bg-[#F2EEE8] text-[#918B82]",
        circle:
          "bg-[#E6E0D8] text-[#918B82]",
      };
  }
}

// ==========================================
// FORMAT TEXT
// ==========================================

export function formatVerificationText(
  value?: string | null,
) {
  if (!value) return "—";

  const labels: Record<string, string> = {
    GRIDLINES: "Gridlines",
    AADHAAR: "Aadhaar",
    OTP: "OTP",
    API: "API",
    PAN: "PAN",
    GOVERNMENT_ID: "Government ID",
  };

  if (labels[value]) {
    return labels[value];
  }

  return value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) =>
      character.toUpperCase(),
    );
}

// ==========================================
// FORMAT DATE
// ==========================================

export function formatVerificationDate(
  value?: string | null,
  includeTime = false,
) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",

      ...(includeTime
        ? {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }
        : {}),
    },
  ).format(date);
}