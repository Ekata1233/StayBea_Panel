"use client";

import type { ReactNode } from "react";

import {
  ImageIcon,
  ChevronDown,
  MapPin,
} from "lucide-react";
import Image from "next/image";

export function formatLabel(value?: string | null) {
  if (!value) return "Not provided";

  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatMoney(
  value?: string | number | null,
) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) return "—";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDateTime(
  value?: string | null,
  timezone = "Asia/Kolkata",
) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: timezone,
    }).format(date);
  } catch {
    return value;
  }
}

export function safeUrl(value?: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function Section({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string | null;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#181818] sm:text-xl">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1 text-xs leading-relaxed text-[#85817d] sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>

        {action}
      </div>

      {children}
    </section>
  );
}

export function Surface({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-[#e8e3de] bg-white shadow-[0_3px_12px_rgba(0,0,0,0.045)] ${className}`}
    >
      {children}
    </div>
  );
}

export function Photo({
  src,
  alt,
  className = "",
}: {
  src?: string | null;
  alt?: string | null;
  className?: string;
}) {
  const url = safeUrl(src);

  if (!url) {
    return (
      <div
        className={`flex items-center justify-center bg-[#f0eeeb] text-gray-400 ${className}`}
      >
        <ImageIcon className="h-7 w-7" />
      </div>
    );
  }

  return (
     <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={url}
        alt={alt || "Event photo"}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className={
          className.includes("object-contain")
            ? "object-contain"
            : "object-cover"
        }
        loading="lazy"
      />
    </div>
  );
}

export function TagList({
  items,
}: {
  items?: string[] | null;
}) {
  if (!items?.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="rounded-md bg-[#f2efeb] px-2.5 py-1 text-xs font-medium text-[#625c56]"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function InfoTile({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value?: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-[#f7f6f4] p-3">
      <span className="text-lg">{icon}</span>

      <div className="min-w-0">
        <p className="text-xs font-semibold text-[#25211e]">
          {label}
        </p>

        <div className="mt-1 break-words text-xs leading-relaxed text-[#85817d]">
          {value ?? "Not provided"}
        </div>
      </div>
    </div>
  );
}

export function Accordion({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <details className="group border-b border-[#eee9e4] last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        {title}

        <ChevronDown className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
      </summary>

      <div className="px-4 pb-4 text-sm leading-relaxed text-[#77716b]">
        {children}
      </div>
    </details>
  );
}

export function MapLink({
  url,
  label = "Get directions",
}: {
  url?: string | null;
  label?: string;
}) {
  const href = safeUrl(url);

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-semibold text-[#e83e68]"
    >
      <MapPin className="h-4 w-4" />
      {label}
    </a>
  );
}

export function EmptyState({
  message = "No information available.",
}: {
  message?: string;
}) {
  return (
    <Surface className="p-6 text-center text-sm text-gray-500">
      {message}
    </Surface>
  );
}

// Compatibility helpers for existing admin components.

export function SectionCard({
  title,
  subtitle,
  icon: Icon,
  children,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <Section title={title} subtitle={subtitle}>
      <Surface className="p-5">
        {Icon && (
          <Icon className="mb-3 h-5 w-5 text-[#e83e68]" />
        )}

        {children}
      </Surface>
    </Section>
  );
}

export function Field({
  label,
  value,
}: {
  label: string;
  value?: ReactNode;
}) {
  return (
    <div className="rounded-xl bg-[#f7f6f4] p-3">
      <p className="text-xs text-gray-500">{label}</p>

      <div className="mt-1 break-words text-sm font-semibold">
        {value === null || value === undefined || value === ""
          ? "Not provided"
          : typeof value === "boolean"
            ? value ? "Yes" : "No"
            : value}
      </div>
    </div>
  );
}

export function FieldGrid({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {children}
    </div>
  );
}

export function TextList({
  items,
}: {
  items?: string[] | null;
}) {
  if (!items?.length) return null;

  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="text-sm leading-relaxed">
          • {item}
        </li>
      ))}
    </ul>
  );
}

export function PhotoGrid({
  photos,
}: {
  photos?: string[] | null;
}) {
  if (!photos?.length) return null;

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {photos.map((photo, index) => (
        <Photo
          key={index}
          src={photo}
          alt={`Photo ${index + 1}`}
          className="h-36 w-full rounded-xl"
        />
      ))}
    </div>
  );
}

export function StatusBadge({
  status,
}: {
  status: string;
}) {
  const color =
    ["APPROVED", "PUBLISHED", "OPEN", "SCHEDULED"].includes(status)
      ? "bg-green-50 text-green-700"
      : ["REJECTED", "CANCELLED"].includes(status)
        ? "bg-red-50 text-red-700"
        : status === "UNDER_REVIEW"
          ? "bg-amber-50 text-amber-700"
          : "bg-gray-100 text-gray-700";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}>
      {formatLabel(status)}
    </span>
  );
}

export function SubHeading({
  children,
}: {
  children: ReactNode;
}) {
  return <h3 className="text-sm font-bold">{children}</h3>;
}

export function JsonDetails({
  items,
}: {
  items?: unknown[] | null;
}) {
  if (!items?.length) return null;

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <pre
          key={index}
          className="overflow-auto whitespace-pre-wrap break-words rounded-xl bg-gray-50 p-3 text-xs"
        >
          {JSON.stringify(item, null, 2)}
        </pre>
      ))}
    </div>
  );
}