import type {
  OrganizerAgreementStatus,
  AgreementSigningMethod,
} from "../types/organizerAgreement.types";

const STATUS_CONFIG: Record<
  OrganizerAgreementStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Pending",
    className: "bg-[#F1EEE8] text-[#81796D]",
  },
  SUBMITTED: {
    label: "Submitted",
    className: "bg-[#FBF0D9] text-[#B98208]",
  },
  UNDER_REVIEW: {
    label: "Reviewing",
    className: "bg-[#FFF1DB] text-[#C17C12]",
  },
  APPROVED: {
    label: "Approved",
    className: "bg-[#E3F6EB] text-[#1BA561]",
  },
  REJECTED: {
    label: "Rejected",
    className: "bg-[#FDE8E8] text-[#DC4545]",
  },
};

export default function AgreementStatus({
  status,
}: {
  status: OrganizerAgreementStatus;
}) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`
        inline-flex items-center whitespace-nowrap
        rounded-lg px-2.5 py-1
        text-xs font-semibold
        ${config.className}
      `}
    >
      {config.label}
    </span>
  );
}

export function signingMethodText(
  method: AgreementSigningMethod | null,
) {
  switch (method) {
    case "MANUAL_SIGNATURE":
      return "Manual signature";

    case "AADHAAR_ESIGN":
      return "Aadhaar eSign";

    case "DSC":
      return "Digital signature";

    default:
      return "Not selected";
  }
}

export function dateText(value?: string | null) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export function formatLabel(value?: string | null) {
  if (!value) return "—";

  return value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}