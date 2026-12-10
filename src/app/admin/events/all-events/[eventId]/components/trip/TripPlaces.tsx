"use client";

import { MapPin } from "lucide-react";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  Photo,
  TagList,
} from "../EventDetailsUI";

export default function TripPlaces() {
  const { event } = useEventDetails();

  const places = [...(event?.tripDetails?.places || [])]
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (!event) return null;

  return (
    <Section title="Why join this trip 💗">
      {!places.length ? (
        <Surface className="p-4 text-sm text-[#85817d]">
          {event.about || "No trip places provided."}
        </Surface>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place, index) => (
            <Surface
              key={place.id}
              className="overflow-hidden"
            >
              <div className="relative">
                <Photo
                  src={place.photoUrl}
                  alt={place.name}
                  className="h-44 w-full"
                />

                <span className="absolute right-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-xs font-bold text-white">
                  {index + 1}/{places.length}
                </span>

                <div className="absolute -bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-md">
                  {place.icon || "📍"}
                </div>
              </div>

              <div className="space-y-3 px-4 pb-5 pt-7">
                <h3 className="text-base font-bold">
                  {place.name}
                </h3>

                {place.when && (
                  <p className="flex items-center gap-1 text-xs font-semibold text-[#e83e68]">
                    <MapPin className="h-3.5 w-3.5" />

                    {place.when}
                  </p>
                )}

                <p className="text-sm text-[#85817d]">
                  {Array.isArray(place.whySpecial)
                    ? place.whySpecial.join(" · ")
                    : place.whySpecial}
                </p>

                <TagList items={place.tags} />
              </div>
            </Surface>
          ))}
        </div>
      )}
    </Section>
  );
}