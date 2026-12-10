"use client";

import { useState } from "react";

import { Sparkles } from "lucide-react";

import {
  Surface,
  Photo,
} from "../EventDetailsUI";

import EventPhotoGallery from "../EventPhotoGallery";

interface Props {
  photos?: string[] | null;
  dayNumber: number;
}

export default function TripDayHighlights({
  photos = [],
  dayNumber,
}: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(
    null,
  );

  if (!photos?.length) return null;

  const visiblePhotos = photos.slice(0, 5);

  return (
    <Surface className="space-y-4 p-4">
      <div className="flex items-center justify-between">
        <h4 className="flex items-center gap-2 font-bold">
          <Sparkles className="h-5 w-5 text-orange-400" />

          Today&apos;s highlights
        </h4>

        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="text-xs text-[#85817d]"
        >
          {photos.length} photos
        </button>
      </div>

      <div
        className={`grid gap-2 ${
          visiblePhotos.length === 1
            ? "grid-cols-1"
            : "grid-cols-2 sm:grid-cols-4"
        }`}
      >
        {visiblePhotos.map((photo, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`relative overflow-hidden rounded-xl ${
              index === 0 && visiblePhotos.length >= 3
                ? "col-span-2 sm:row-span-2"
                : ""
            }`}
          >
            <Photo
              src={photo}
              alt={`Day ${dayNumber} highlight ${index + 1}`}
              className={`w-full transition-transform hover:scale-105 ${
                index === 0 && visiblePhotos.length >= 3
                  ? "h-56 sm:h-[328px]"
                  : "h-40"
              }`}
            />

            {index === 4 && photos.length > 5 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-xl font-bold text-white">
                +{photos.length - 5}
              </div>
            )}
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <EventPhotoGallery
          photos={photos}
          title={`Day ${dayNumber} highlights`}
          initialIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </Surface>
  );
}