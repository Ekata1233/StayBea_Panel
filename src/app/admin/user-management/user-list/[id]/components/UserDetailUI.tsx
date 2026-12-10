"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, Copy, Check } from "lucide-react";

export const cardClass =
  "overflow-hidden rounded-[14px] border border-[#E6E0D8] bg-white shadow-[0_3px_12px_rgba(40,30,20,0.045)]";

// ==========================================
// FORMAT HELPERS
// ==========================================

export const formatText = (
  value?: string | null
): string => {
  if (!value?.trim()) return "—";

  const labels: Record<string, string> = {
    MEN: "Man",
    WOMEN: "Woman",
    NON_BINARY: "Non-binary",
    TRANS_MAN: "Trans man",
    TRANS_WOMAN: "Trans woman",
    VIP_ELITE: "VIP Elite",
    PAID_ONLY: "Paid members only",
  };

  if (labels[value]) {
    return labels[value];
  }

  if (value === value.toUpperCase()) {
    return value
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );
  }

  return value;
};

export const formatDate = (
  value?: string | null,
  includeTime = false
): string => {
  if (!value) return "—";

  if (/^\d{2}-\d{2}-\d{4}$/.test(value)) {
    const [day, month, year] =
      value.split("-");

    value = `${year}-${month}-${day}T00:00:00`;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  if (includeTime) {
    return date.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const formatNumber = (
  value?: number | null
): string => {
  if (value == null) return "—";

  return new Intl.NumberFormat("en-IN").format(
    value
  );
};

export const formatList = (
  values?: string[] | null
): string => {
  if (!values?.length) return "—";

  return values.map(formatText).join(", ");
};

// ==========================================
// STATUS BADGE
// ==========================================

export type BadgeColor =
  | "green"
  | "gray"
  | "pink"
  | "red"
  | "amber"
  | "purple"
  | "blue";

const BADGE_COLORS: Record<
  BadgeColor,
  string
> = {
  green: "bg-[#E3F5EC] text-[#15A963]",
  gray: "bg-[#EEEAE2] text-[#625E57]",
  pink: "bg-[#FCE7EE] text-[#E84F78]",
  red: "bg-[#FDE8E8] text-[#E45151]",
  amber: "bg-[#FBF0D8] text-[#B88413]",
  purple: "bg-[#EEE9FF] text-[#7958E8]",
  blue: "bg-[#E8F1FF] text-[#3978CC]",
};

export function StatusBadge({
  children,
  color = "gray",
  dot = false,
}: {
  children: ReactNode;
  color?: BadgeColor;
  dot?: boolean;
}) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-bold leading-none ${BADGE_COLORS[color]}`}
    >
      {dot && (
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
      )}

      {children}
    </span>
  );
}

// ==========================================
// BOOLEAN BADGE
// ==========================================

export function BooleanBadge({
  value,
  trueLabel = "Yes",
  falseLabel = "No",
  trueColor = "green",
  falseColor = "gray",
}: {
  value?: boolean | null;
  trueLabel?: string;
  falseLabel?: string;
  trueColor?: BadgeColor;
  falseColor?: BadgeColor;
}) {
  if (value == null) {
    return <StatusBadge>—</StatusBadge>;
  }

  return (
    <StatusBadge
      color={value ? trueColor : falseColor}
    >
      {value ? trueLabel : falseLabel}
    </StatusBadge>
  );
}

// ==========================================
// ACCOUNT STATUS
// ==========================================

export function AccountStatusBadge({
  status,
}: {
  status?: string | null;
}) {
  const color: BadgeColor =
    status === "ACTIVE"
      ? "green"
      : status === "DELETED" ||
          status === "SUSPENDED"
        ? "red"
        : status === "PAUSED"
          ? "amber"
          : "gray";

  return (
    <StatusBadge color={color} dot>
      {formatText(status)}
    </StatusBadge>
  );
}

// ==========================================
// DETAIL CARD
// ==========================================

export function DetailCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={cardClass}>
      <div className="flex min-h-[48px] flex-wrap items-center justify-between gap-2 border-b border-[#E9E3DB] px-4 py-3">
        <h2 className="text-[14px] font-bold text-[#292724]">
          {title}
        </h2>

        {action}
      </div>

      <div className="p-4 sm:p-[18px]">
        {children}
      </div>
    </section>
  );
}

// ==========================================
// SECTION HEADING
// ==========================================

export function SectionHeading({
  icon,
  children,
}: {
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center gap-1.5 border-b border-[#E9E3DB] pb-2 text-[10px] font-bold uppercase tracking-[0.05em] text-[#DF416C]">
      {icon}
      {children}
    </div>
  );
}

// ==========================================
// INFO FIELD
// ==========================================

export function InfoField({
  label,
  value,
  fullWidth = false,
}: {
  label: string;
  value?: ReactNode;
  fullWidth?: boolean;
}) {
  return (
    <div
      className={`min-w-0 ${
        fullWidth ? "col-span-full" : ""
      }`}
    >
      <p className="mb-1 text-[10px] font-bold uppercase leading-tight tracking-[0.025em] text-[#918B82]">
        {label}
      </p>

      <div className="whitespace-pre-wrap break-words text-[12px] font-semibold leading-relaxed text-[#292724] [overflow-wrap:anywhere]">
        {value == null || value === ""
          ? "—"
          : value}
      </div>
    </div>
  );
}

// ==========================================
// INFO GRID
// ==========================================

export function InfoGrid({
  children,
  columns = 3,
}: {
  children: ReactNode;
  columns?: 2 | 3 | 4;
}) {
  const gridClass =
    columns === 4
      ? "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
      : columns === 3
        ? "grid-cols-2 sm:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2";

  return (
    <div
      className={`grid ${gridClass} gap-x-5 gap-y-3.5`}
    >
      {children}
    </div>
  );
}

// ==========================================
// FLAG ROW
// ==========================================

export function FlagRow({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5">
      <span className="text-[12px] font-medium text-[#57524D]">
        {label}
      </span>

      <div className="shrink-0 text-right text-[12px] font-semibold">
        {value}
      </div>
    </div>
  );
}

// ==========================================
// EMPTY STATE
// ==========================================

export function EmptyState({
  message,
}: {
  message: string;
}) {
  return (
    <div className="rounded-lg border border-dashed border-[#E6E0D8] bg-[#FCFAF7] px-4 py-6 text-center text-[12px] text-[#918B82]">
      {message}
    </div>
  );
}

// ==========================================
// COLLAPSIBLE METADATA
// ==========================================

export function Metadata({
  title = "Technical details",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <details className="group mt-3 rounded-lg border border-[#E9E3DB] bg-[#FAF8F5]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-[11px] font-semibold text-[#777168] [&::-webkit-details-marker]:hidden">
        {title}

        <ChevronDown
          size={14}
          className="transition group-open:rotate-180"
        />
      </summary>

      <div className="border-t border-[#E9E3DB] p-3">
        {children}
      </div>
    </details>
  );
}

// ==========================================
// COPYABLE VALUE
// ==========================================

export function CopyValue({
  value,
}: {
  value?: string | null;
}) {
  const [copied, setCopied] =
    useState(false);

  if (!value) return <>—</>;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        value
      );

      setCopied(true);

      window.setTimeout(
        () => setCopied(false),
        1500
      );
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-start gap-2">
      <span className="min-w-0 break-all">
        {value}
      </span>

      <button
        type="button"
        onClick={handleCopy}
        title={copied ? "Copied" : "Copy"}
        aria-label={copied ? "Copied" : "Copy value"}
        className="shrink-0 rounded p-1 text-[#918B82] hover:bg-[#EEEAE2]"
      >
        {copied ? (
          <Check
            size={12}
            className="text-green-600"
          />
        ) : (
          <Copy size={12} />
        )}
      </button>
    </div>
  );
}

// ==========================================
// PROFILE AVATAR
// ==========================================

export function ProfileAvatar({
  photo,
  name,
  size = 88,
}: {
  photo?: string | null;
  name?: string | null;
  size?: number;
}) {
  const [failed, setFailed] =
    useState(false);

  const initials =
    name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) =>
        word[0]?.toUpperCase()
      )
      .join("") || "U";

  return (
    <div
      style={{
        width: size,
        height: size,
      }}
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#FCE7EF] text-2xl font-bold text-[#D94B75]"
    >
      {photo && !failed ? (
        <Image
          src={photo}
          alt={name || "Member profile"}
          fill
          sizes={`${size}px`}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        initials
      )}
    </div>
  );
}

// ==========================================
// PROGRESS BAR
// ==========================================

export function ProgressBar({
  value,
}: {
  value?: number | null;
}) {
  if (value == null) {
    return (
      <p className="text-[11px] text-[#918B82]">
        Completion unavailable
      </p>
    );
  }

  const percentage = Math.min(
    100,
    Math.max(0, value)
  );

  return (
    <div className="mt-3">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11px] font-medium text-[#918B82]">
          Profile completion
        </span>

        <span className="text-[12px] font-bold text-[#15A963]">
          {percentage}%
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-[#F1EDE7]">
        <div
          className="h-full rounded-full bg-[#19AF70] transition-all"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}