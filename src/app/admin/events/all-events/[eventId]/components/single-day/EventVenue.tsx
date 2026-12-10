"use client";

import { Navigation } from "lucide-react";


import {
  Section,
  Surface,
  Photo,
  InfoTile,
  safeUrl,
} from "../EventDetailsUI";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function EventVenue() {
  const { event } = useEventDetails();

  const venue = event?.venue;

  if (!venue) return null;

  const mapUrl = safeUrl(venue.googleMapsLink);

  return (
    <Section title="Where Are We Meeting? 📍">
      <Surface className="space-y-4 p-4">
        <div className="flex items-center gap-4">
          <Photo
            src={venue.photoUrl}
            alt={venue.venueName || "Event venue"}
            className="h-24 w-24 shrink-0 rounded-xl"
          />

          <div className="min-w-0 space-y-2">
            <h3 className="text-base font-bold">
              {venue.venueName || "Event venue"}
            </h3>

            <p className="text-xs leading-relaxed text-[#85817d]">
              {venue.fullAddress}
            </p>

            {venue.distanceFromCity && (
              <span className="inline-block rounded-full border border-[#e8e3de] px-3 py-1 text-xs font-medium">
                🚗 {venue.distanceFromCity}
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <InfoTile
            icon="📍"
            label="Meeting Point"
            value={venue.exactMeetingPoint}
          />

          <InfoTile
            icon="🏛️"
            label="Landmark"
            value={venue.landmark}
          />

          <InfoTile
            icon="🅿️"
            label="Parking"
            value={venue.parking}
          />

          <InfoTile
            icon="🚌"
            label="Public Transport"
            value={venue.publicTransport}
          />
        </div>

        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#202020] px-4 py-3 text-sm font-semibold text-white"
          >
            <Navigation className="h-4 w-4" />

            Get Directions
          </a>
        )}
      </Surface>
    </Section>
  );
}