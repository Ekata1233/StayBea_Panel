"use client";

import type { ReactNode } from "react";

import {
  CalendarDays,
  Clock3,
  MapPin,
  Users,
} from "lucide-react";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Surface,
  MapLink,
} from "./EventDetailsUI";

function QuickItem({
  icon,
  title,
  description,
  children,
}: {
  icon: ReactNode;
  title: string;
  description?: string | null;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-[#e8e3de] p-4 sm:p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fce3eb] text-[#e83e68]">
        {icon}
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-bold">
          {title}
        </h3>

        {description && (
          <p className="mt-1 text-xs leading-relaxed text-[#85817d]">
            {description}
          </p>
        )}

        {children}
      </div>
    </div>
  );
}

export default function EventQuickInfo() {
  const { event } = useEventDetails();

  if (!event) return null;

  const isTrip = event.eventDurationType === "MULTI_DAY";

  const selectedDate =
    event.dates?.find(
      (date) => date.id === event.selectedEventDateId,
    ) ||
    event.dates?.find((date) => date.isPrimary) ||
    event.dates?.[0];

  const start = event.startDateTime || selectedDate?.startDateTime;
  const end = event.endDateTime || selectedDate?.endDateTime;

  const timezone =
    event.timezone ||
    selectedDate?.timezone ||
    "Asia/Kolkata";

  function format(
    value: string | null | undefined,
    options: Intl.DateTimeFormatOptions,
  ) {
    if (!value) return null;

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return null;

    try {
      return new Intl.DateTimeFormat("en-IN", {
        ...options,
        timeZone: timezone,
      }).format(date);
    } catch {
      return null;
    }
  }

  const dateLabel = format(start, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  const startTime = format(start, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const endTime = format(end, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const minutes =
    start && end
      ? Math.round(
          (new Date(end).getTime() -
            new Date(start).getTime()) / 60000,
        )
      : 0;

  const duration =
    Number.isFinite(minutes) && minutes > 0
      ? `${Math.floor(minutes / 60)} hr ${minutes % 60} mins`
      : null;

  return (
    <Surface className="overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-[#e8e3de]">
        <QuickItem
          icon={<CalendarDays className="h-5 w-5" />}
          title={dateLabel || "Date unavailable"}
          description={format(start, { weekday: "long" })}
        />

        <QuickItem
          icon={<Clock3 className="h-5 w-5" />}
          title={
            startTime && endTime
              ? `${startTime} – ${endTime}`
              : startTime || "Time unavailable"
          }
          description={
            isTrip && event.tripDetails?.totalDays
              ? `${event.tripDetails.totalDays} days`
              : duration
          }
        />

        <QuickItem
          icon={<MapPin className="h-5 w-5" />}
          title={
            (isTrip
              ? event.tripDetails?.destinationPlace
              : event.venue?.venueName) ||
            "Location unavailable"
          }
          description={
            isTrip
              ? event.tripDetails?.destinationArea
              : event.venue?.fullAddress
          }
        >
          {!isTrip && (
            <MapLink
              url={event.venue?.googleMapsLink}
              label="Tap for map"
            />
          )}
        </QuickItem>

        <QuickItem
          icon={<Users className="h-5 w-5" />}
          title={`${event.totalCapacity ?? 0} Total Capacity`}
          description={
            event.priceType === "PER_COUPLE"
              ? `${event.coupleCapacity ?? 0} Couples`
              : `${event.menCapacity ?? 0} Men · ${event.womenCapacity ?? 0} Women · ${event.otherCapacity ?? 0} Other`
          }
        />
      </div>
    </Surface>
  );
}