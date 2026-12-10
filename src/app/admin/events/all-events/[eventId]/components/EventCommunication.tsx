"use client";

import type { ReactNode } from "react";

import {
  Shirt,
  MessageCircle,
  Bell,
  Backpack,
  CalendarDays,
} from "lucide-react";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  TagList,
  formatLabel,
  formatDateTime,
} from "./EventDetailsUI";

function CommunicationItem({
  icon,
  color,
  title,
  description,
  children,
}: {
  icon: ReactNode;
  color: string;
  title: string;
  description?: string | null;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className={`shrink-0 rounded-xl p-3 ${color}`}>
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="text-sm font-bold">
          {title}
        </h4>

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

export default function EventCommunication() {
  const { event } = useEventDetails();

  if (!event) return null;

  const timezone = event.timezone || "Asia/Kolkata";

  function addToCalendar() {
    const start = event?.startDateTime;
    const end = event?.endDateTime;

    if (!event || !start || !end) return;

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime())
    ) {
      return;
    }

    function toICS(date: Date) {
      return date
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}Z$/, "Z");
    }

    function escapeICS(value: string) {
      return value
        .replace(/\\/g, "\\\\")
        .replace(/\r?\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
    }

    const location =
      event.venue?.fullAddress ||
      event.tripDetails?.destinationPlace ||
      "";

    const content = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Welvors//Event Calendar//EN",
      "BEGIN:VEVENT",
      `UID:${escapeICS(event.id)}@welvors.com`,
      `DTSTAMP:${toICS(new Date())}`,
      `DTSTART:${toICS(startDate)}`,
      `DTEND:${toICS(endDate)}`,
      `SUMMARY:${escapeICS(event.title)}`,
      `DESCRIPTION:${escapeICS(event.tagline || "")}`,
      `LOCATION:${escapeICS(location)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([content], {
      type: "text/calendar;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `welvors-${event.id}.ics`;

    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <Section
      title="Before You Go 🗓️"
      subtitle="Everything you need for your event"
    >
      <Surface className="space-y-5 p-4 sm:p-5">
        <CommunicationItem
          icon={<Shirt className="h-5 w-5 text-[#e83e68]" />}
          color="bg-[#fce3eb]"
          title="Dress Code"
          description={formatLabel(event.dressCode)}
        />

        {!!event.whatToBring?.length && (
          <CommunicationItem
            icon={<Backpack className="h-5 w-5 text-blue-500" />}
            color="bg-[#e5effc]"
            title="What to Bring"
          >
            <div className="mt-3">
              <TagList items={event.whatToBring} />
            </div>
          </CommunicationItem>
        )}

        {event.groupChatTitle && (
          <CommunicationItem
            icon={<MessageCircle className="h-5 w-5 text-purple-500" />}
            color="bg-[#eee8fc]"
            title={event.groupChatTitle}
            description={event.groupChatDescription}
          >
            {event.groupChatOpensAt && (
              <p className="mt-2 text-xs text-[#85817d]">
                Opens on{" "}
                {formatDateTime(
                  event.groupChatOpensAt,
                  timezone,
                )}
              </p>
            )}
          </CommunicationItem>
        )}

        {(event.reminderTitle ||
          event.reminderDescription ||
          !!event.reminderTimes?.length) && (
          <CommunicationItem
            icon={<Bell className="h-5 w-5 text-orange-500" />}
            color="bg-[#fff0d9]"
            title={event.reminderTitle || "Event reminders"}
            description={event.reminderDescription}
          >
            {!!event.reminderTimes?.length && (
              <div className="mt-3 flex flex-wrap gap-2">
                {event.reminderTimes.map((time, index) => (
                  <span
                    key={index}
                    className="rounded-md bg-[#fff0d9] px-2 py-1 text-xs text-[#98703a]"
                  >
                    {formatDateTime(time, timezone)}
                  </span>
                ))}
              </div>
            )}
          </CommunicationItem>
        )}

        {event.startDateTime && event.endDateTime && (
          <button
            type="button"
            onClick={addToCalendar}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#e8e3de] px-4 py-3 text-sm font-semibold transition hover:bg-[#f7f6f4]"
          >
            <CalendarDays className="h-4 w-4" />

            Add to calendar
          </button>
        )}
      </Surface>
    </Section>
  );
}