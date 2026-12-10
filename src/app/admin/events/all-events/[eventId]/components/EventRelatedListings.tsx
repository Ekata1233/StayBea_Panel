"use client";

import Link from "next/link";

import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Users,
} from "lucide-react";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  Photo,
  StatusBadge,
} from "./EventDetailsUI";

export default function EventRelatedListings() {
  const { event } = useEventDetails();

  const relatedEvents = event?.relatedEvents || [];

  if (!relatedEvents.length) return null;

  return (
    <Section
      title="You Might Also Like ✨"
      subtitle="Discover more experiences you may enjoy."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {relatedEvents.map((relatedEvent) => {
          const href =
            `/admin/events/all-events/${encodeURIComponent(relatedEvent.id)}`;

          return (
            <Surface
              key={relatedEvent.id}
              className="overflow-hidden"
            >
              <Link
                href={href}
                className="relative block overflow-hidden"
              >
                <Photo
                  src={relatedEvent.photoUrl}
                  alt={relatedEvent.title}
                  className="h-44 w-full transition-transform duration-300 hover:scale-105"
                />

                {relatedEvent.date && (
                  <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-[10px] font-bold text-white">
                    {relatedEvent.date}
                  </span>
                )}

                <span className="absolute right-3 top-3 rounded-full bg-white p-2">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>

              <div className="space-y-3 p-4">
                <h3 className="line-clamp-2 text-base font-bold">
                  {relatedEvent.title}
                </h3>

                <p className="flex items-center gap-2 text-xs text-[#85817d]">
                  <CalendarDays className="h-4 w-4 text-[#e83e68]" />

                  {[relatedEvent.day, relatedEvent.date]
                    .filter(Boolean)
                    .join(" · ") || "Date unavailable"}
                </p>

                <p className="flex items-center gap-2 text-xs text-[#85817d]">
                  <Clock3 className="h-4 w-4 text-[#e83e68]" />

                  {[relatedEvent.startTime, relatedEvent.endTime]
                    .filter(Boolean)
                    .join(" – ") || "Time unavailable"}
                </p>

                <p className="flex items-center gap-2 text-xs text-[#85817d]">
                  <Users className="h-4 w-4 text-[#e83e68]" />

                  {relatedEvent.totalCapacity ?? 0} guest capacity
                </p>

                <div className="flex items-center justify-between gap-2 border-t border-[#e8e3de] pt-3">
                  <StatusBadge
                    status={
                      relatedEvent.eventDateStatus ||
                      relatedEvent.status
                    }
                  />

                  <Link
                    href={href}
                    className="flex items-center gap-1 text-xs font-bold text-[#e83e68]"
                  >
                    View event

                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </Surface>
          );
        })}
      </div>
    </Section>
  );
}