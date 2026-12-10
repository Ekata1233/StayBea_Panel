"use client";

import { Sun } from "lucide-react";

import type { TripDay } from "../../types/eventDetails.types";

import {
  Photo,
  formatLabel,
  JsonDetails,
} from "../EventDetailsUI";

interface Props {
  day: TripDay;
}

export default function TripDayExperience({
  day,
}: Props) {
  const stops = [...(day.stops || [])]
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-[#fff1d7] p-3 text-orange-500">
          <Sun className="h-5 w-5" />
        </div>

        <div>
          <h3 className="font-bold">Day experience</h3>

          <p className="text-xs text-[#85817d]">
            Activities & scheduled stops
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {stops.map((stop, index) => (
          <div
            key={stop.id}
            className="relative flex items-stretch gap-3"
          >
            <div className="relative flex w-14 shrink-0 flex-col items-center">
              {index !== stops.length - 1 && (
                <div className="absolute bottom-[-16px] left-1/2 top-10 border-l-2 border-dashed border-[#f1b1c2]" />
              )}

              <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0edff] text-lg">
                {stop.icon || "📍"}
              </div>

              <span className="relative z-10 mt-2 bg-white text-center text-[10px] font-semibold">
                {stop.timeLabel}
              </span>
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-[#fcf3f6] p-3 sm:p-4">
              <div className="min-w-0 flex-1 space-y-2">
                <h4 className="text-sm font-bold sm:text-base">
                  {stop.title}
                </h4>

                <p className="text-xs leading-relaxed text-[#85817d]">
                  {stop.description}
                </p>

                {stop.location && (
                  <p className="text-xs text-[#85817d]">
                    📍 {stop.location}
                  </p>
                )}

                {stop.tag && (
                  <span className="inline-block rounded-md bg-[#f9dfe7] px-2 py-1 text-[10px] font-semibold text-[#c83a60]">
                    {formatLabel(stop.tag)}
                  </span>
                )}
              </div>

              {stop.photoUrl && (
                <Photo
                  src={stop.photoUrl}
                  alt={stop.title}
                  className="h-20 w-20 shrink-0 rounded-xl sm:h-28 sm:w-36"
                />
              )}
            </div>
          </div>
        ))}

        {!stops.length && (
          <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
            No scheduled stops.
          </p>
        )}
      </div>

      {!!day.games?.length && (
        <div className="space-y-2">
          <h4 className="font-semibold">Games & activities</h4>

          <JsonDetails items={day.games} />
        </div>
      )}
    </div>
  );
}