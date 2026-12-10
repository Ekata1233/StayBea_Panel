"use client";

import type { ReactNode } from "react";

import {
  LoaderCircle,
  AlertCircle,
  Inbox,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { cardClass } from "./UserDetailUI";

export const filterClass =
  "h-9 rounded-lg border border-[#E6E0D8] bg-white px-3 text-[12px] font-medium text-[#57524D] outline-none focus:border-[#E95179]";

export const tableClass =
  "w-full min-w-[650px] text-left";

export const thClass =
  "bg-[#F7F4EF] px-4 py-3 text-[10px] font-bold uppercase tracking-wide text-[#918B82]";

export const tdClass =
  "border-b border-[#E6E0D8] px-4 py-3 text-[12px] text-[#292724]";

export function labelText(value: string) {
  return value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function numberText(
  value: number | null | undefined,
) {
  return value == null
    ? "—"
    : new Intl.NumberFormat("en-IN").format(
        value,
      );
}

export function dateText(
  value: string | null | undefined,
  timezone = "Asia/Kolkata",
) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: timezone,
  }).format(date);
}

// ==========================================
// SECTION CARD
// ==========================================

export function SectionCard({
  title,
  count,
  action,
  children,
}: {
  title: string;
  count?: number;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      className={`${cardClass} min-w-0 overflow-hidden`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E0D8] px-4 py-3.5">
        <div className="flex items-center gap-2">
          <h3 className="text-[14px] font-bold text-[#292724]">
            {title}
          </h3>

          {count != null && (
            <span className="rounded-full bg-[#F2EEE8] px-2 py-0.5 text-[10px] font-bold text-[#918B82]">
              {count}
            </span>
          )}
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

// ==========================================
// STAT CARD
// ==========================================

export function StatCard({
  label,
  value,
  icon,
  color = "#292724",
}: {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  color?: string;
}) {
  return (
    <div className={`${cardClass} p-4`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-bold uppercase tracking-wide text-[#918B82]">
          {label}
        </p>

        {icon && (
          <span style={{ color }}>
            {icon}
          </span>
        )}
      </div>

      <div
        style={{ color }}
        className="mt-2 text-[23px] font-bold"
      >
        {value}
      </div>
    </div>
  );
}

// ==========================================
// STATUS BADGE
// ==========================================

export function TabStatus({
  status,
  text,
}: {
  status?: string | null;
  text?: string;
}) {
  const value =
    status?.toUpperCase() ?? "";

  const green = [
    "ACTIVE",
    "VERIFIED",
    "APPROVED",
    "SUCCESS",
    "CONFIRMED",
    "PAID",
    "UNLOCKED",
    "MATCHED",
  ].includes(value);

  const red = [
    "FAILED",
    "REJECTED",
    "CANCELLED",
    "BLOCKED",
  ].includes(value);

  const amber = [
    "PENDING",
    "PAYMENT_PENDING",
    "UNDER_REVIEW",
    "REFUND_PENDING",
    "LOCKED",
    "PARTIALLY_CANCELLED",
  ].includes(value);

  const color = green
    ? "bg-[#E7F6EE] text-[#18AA68]"
    : red
      ? "bg-[#FDECEC] text-[#DC4545]"
      : amber
        ? "bg-[#FFF4DF] text-[#B98016]"
        : "bg-[#F0EDE8] text-[#77716A]";

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${color}`}
    >
      {text ||
        (status ? labelText(status) : "—")}
    </span>
  );
}

// ==========================================
// LOADING
// ==========================================

export function TabLoading() {
  return (
    <div
      className={`${cardClass} flex min-h-[250px] items-center justify-center`}
    >
      <LoaderCircle
        size={28}
        className="animate-spin text-[#E95179]"
      />
    </div>
  );
}

// ==========================================
// ERROR
// ==========================================

export function TabError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      className={`${cardClass} flex min-h-[220px] flex-col items-center justify-center p-5 text-center`}
    >
      <AlertCircle
        size={30}
        className="text-red-500"
      />

      <p className="mt-3 text-[13px] font-semibold">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-lg bg-[#E95179] px-4 py-2 text-xs font-bold text-white"
      >
        Try again
      </button>
    </div>
  );
}

// ==========================================
// EMPTY STATE
// ==========================================

export function TabEmpty({
  message = "No records found",
}: {
  message?: string;
}) {
  return (
    <div className="flex min-h-[160px] flex-col items-center justify-center p-5">
      <Inbox
        size={28}
        className="text-[#B5ADA2]"
      />

      <p className="mt-2 text-[12px] font-medium text-[#918B82]">
        {message}
      </p>
    </div>
  );
}

// ==========================================
// PAGINATION
// ==========================================

export function TabPagination({
  page,
  totalPages,
  totalItems,
  onChange,
}: {
  page: number;
  totalPages: number;
  totalItems?: number;
  onChange: (page: number) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E0D8] px-4 py-3">
      <span className="text-[11px] text-[#918B82]">
        {totalItems != null &&
          `${totalItems} records · `}

        Page {page} of{" "}
        {Math.max(1, totalPages)}
      </span>

      <div className="flex gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className="flex items-center gap-1 rounded-lg border border-[#E6E0D8] px-3 py-1.5 text-[11px] font-semibold disabled:opacity-40"
        >
          <ChevronLeft size={14} />
          Previous
        </button>

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          className="flex items-center gap-1 rounded-lg border border-[#E6E0D8] px-3 py-1.5 text-[11px] font-semibold disabled:opacity-40"
        >
          Next
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}