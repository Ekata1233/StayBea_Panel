"use client";

import { MapPin, Sparkles } from "lucide-react";


import {
  Section,
  Surface,
  Photo,
  TagList,
} from "../EventDetailsUI";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function EventWhyJoin() {
  const { event } = useEventDetails();

  if (!event) return null;

  const venue = event.venue;

  return (
    <Section title="Why join this event 💗">
      {venue?.whySpecial?.map((item, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-xl bg-[#fdf0f4] px-4 py-3 text-sm font-medium"
        >
          <Sparkles className="h-5 w-5 shrink-0 text-orange-400" />

          {item}
        </div>
      ))}

      <Surface className="flex flex-col overflow-hidden sm:flex-row">
        {venue && (
          <Photo
            src={venue.photoUrl}
            alt={venue.venueName}
            className="h-48 w-full sm:h-auto sm:min-h-36 sm:w-40"
          />
        )}

        <div className="min-w-0 flex-1 space-y-2 p-4">
          <h3 className="font-bold">
            {venue?.venueName || event.title}
          </h3>

          {venue?.fullAddress && (
            <p className="flex items-start gap-1 text-xs text-[#e83e68]">
              <MapPin className="h-3.5 w-3.5 shrink-0" />

              {venue.fullAddress}
            </p>
          )}

          <p className="whitespace-pre-line text-sm leading-relaxed text-[#85817d]">
            {event.about}
          </p>

          <TagList items={venue?.tags} />
        </div>
      </Surface>
    </Section>
  );
}