"use client";

import { useState } from "react";


import {
  Section,
  Photo,
} from "../EventDetailsUI";

import EventPhotoGallery from "../EventPhotoGallery";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function EventHighlights() {
  const { event } = useEventDetails();

  const [activeIndex, setActiveIndex] = useState<number | null>(
    null,
  );

  const photos = [...(event?.photos || [])]
    .filter((photo) => photo.photoType === "HIGHLIGHT")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((photo) => photo.photoUrl);

  if (!event || !photos.length) return null;

  return (
    <Section
      title="Event Highlights ✨"
      subtitle={event.highlightsCaption}
      action={
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="shrink-0 text-xs font-bold text-[#e83e68]"
        >
          View All Photos
        </button>
      }
    >
      <div
        className={`grid gap-3 ${
          photos.length === 1
            ? "grid-cols-1"
            : "grid-cols-2"
        }`}
      >
        {photos.map((photo, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="overflow-hidden rounded-2xl"
          >
            <Photo
              src={photo}
              alt={`Event highlight ${index + 1}`}
              className="h-48 w-full transition-transform duration-300 hover:scale-105 sm:h-64"
            />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <EventPhotoGallery
          photos={photos}
          title="Event Highlights"
          initialIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </Section>
  );
}