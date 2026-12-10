"use client";

import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";

import { useEventDetails } from "@/context/EventDetailsContext";

import { Photo } from "./EventDetailsUI";
import EventPhotoGallery from "./EventPhotoGallery";

export default function EventDetailsHeader() {
  const { event } = useEventDetails();

  const [activeIndex, setActiveIndex] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);

  if (!event) return null;

  const eventPhotos = [...(event.photos || [])]
    .filter((photo) => photo.photoType === "EVENT")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((photo) => photo.photoUrl);

  const photos = eventPhotos.length
    ? eventPhotos
    : event.coverPhoto
      ? [event.coverPhoto]
      : [];

  const index = Math.min(
    activeIndex,
    Math.max(photos.length - 1, 0),
  );

  function nextPhoto() {
    if (!photos.length) return;

    setActiveIndex((previous) =>
      (previous + 1) % photos.length,
    );
  }

  function previousPhoto() {
    if (!photos.length) return;

    setActiveIndex((previous) =>
      (previous - 1 + photos.length) % photos.length,
    );
  }

  return (
    <>
      <section className="relative h-[260px] overflow-hidden bg-[#29232a] sm:h-[320px] lg:h-[380px]">
        <Photo
          src={photos[index]}
          alt={event.title}
          className="absolute inset-0 h-full w-full"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

        <div className="absolute inset-x-0 top-0 mx-auto flex max-w-[1200px] items-center justify-end gap-2 px-5 py-5">
          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            disabled={!photos.length}
            className="flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-black disabled:opacity-50"
          >
            <Images className="h-4 w-4" />
            View photos
          </button>
        </div>

        {photos.length > 0 && (
          <span className="absolute right-5 top-20 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white">
            {index + 1}/{photos.length}
          </span>
        )}

        {photos.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={previousPhoto}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-black shadow"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Next photo"
              onClick={nextPhoto}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-black shadow"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <div className="absolute inset-x-0 bottom-10 mx-auto max-w-[1200px] px-6 sm:px-12">
          {event.category && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              {event.category.icon} {event.category.label}
            </span>
          )}

          <h1 className="mt-3 max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {event.title}
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90">
            {event.tagline}
          </p>
        </div>

        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
          {photos.map((_, photoIndex) => (
            <button
              key={photoIndex}
              type="button"
              aria-label={`Show photo ${photoIndex + 1}`}
              onClick={() => setActiveIndex(photoIndex)}
              className={`h-1.5 rounded-full transition-all ${
                index === photoIndex
                  ? "w-6 bg-white"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {galleryOpen && (
        <EventPhotoGallery
          photos={photos}
          title={event.title}
          initialIndex={index}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </>
  );
}