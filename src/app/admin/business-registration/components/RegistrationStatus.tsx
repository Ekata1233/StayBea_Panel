import type {
  RegistrationStatus as Status,
} from "../types/businessRegistration.types";

const STATUS_CONFIG: Record<
  Status,
  {
    label: string;
    className: string;
    dot: string;
  }
> = {
  PENDING: {
    label: "Pending",
    className: "bg-[#FBF0D9] text-[#B98208]",
    dot: "bg-[#D6A12F]",
  },

  UNDER_REVIEW: {
    label: "Under review",
    className: "bg-[#E8F0FC] text-[#4677C5]",
    dot: "bg-[#4677C5]",
  },

  VERIFIED: {
    label: "Verified",
    className: "bg-[#E5F6EB] text-[#20A365]",
    dot: "bg-[#20A365]",
  },

  REJECTED: {
    label: "Rejected",
    className: "bg-[#FDE8E8] text-[#DC4545]",
    dot: "bg-[#DC4545]",
  },
};

export default function RegistrationStatus({
  status,
}: {
  status: Status;
}) {
  const config = STATUS_CONFIG[status] ?? {
    label: status,
    className: "bg-gray-100 text-gray-600",
    dot: "bg-gray-400",
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        whitespace-nowrap rounded-full
        px-2.5 py-1 text-[11px] font-semibold
        ${config.className}
      `}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${config.dot}`}
      />

      {config.label}
    </span>
  );
}

// ==========================================
// DATE FORMATTER
// ==========================================

export function dateText(
  value?: string | null,
) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

// ==========================================
// FILE SIZE FORMATTER
// ==========================================

export function fileSizeText(
  bytes?: number | null,
) {
  if (bytes == null) return "—";

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}