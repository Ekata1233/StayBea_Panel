"use client";

import {
  MoonStar,
  BedDouble,
  Utensils,
  Mountain,
} from "lucide-react";

import type { TripDay } from "../../types/eventDetails.types";

import {
  Photo,
  TagList,
  formatLabel,
  Surface,
} from "../EventDetailsUI";

interface Props {
  day: TripDay;
}

export default function TripNightExperience({
  day,
}: Props) {
  const stay = day.stay;

  return (
    <div className="min-w-0 space-y-3">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-[#e8e9fc] p-3 text-indigo-500">
          <MoonStar className="h-5 w-5" />
        </div>

        <div>
          <h3 className="font-bold">Night experience</h3>

          <p className="text-xs text-[#85817d]">
            Rest & accommodation
          </p>
        </div>
      </div>

      {stay ? (
        <div className="space-y-4 rounded-2xl border border-[#dce0fc] bg-[#f0f1fc] p-4">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white p-2.5 text-indigo-600">
              <BedDouble className="h-5 w-5" />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-indigo-500">
                NIGHT {day.dayNumber}
              </p>

              <h4 className="mt-1 font-bold">
                {stay.stayName}
              </h4>

              <p className="mt-1 text-xs text-[#85817d]">
                📍 {stay.area}
              </p>

              <p className="mt-2 text-xs text-[#85817d]">
                {stay.tagline}
              </p>
            </div>
          </div>

          {!!stay.photos?.length && (
            <Photo
              src={stay.photos[0]}
              alt={stay.stayName}
              className="h-44 w-full rounded-xl"
            />
          )}

          {stay.photos?.length > 1 && (
            <div className="grid grid-cols-2 gap-2">
              {stay.photos.slice(1).map((photo, index) => (
                <Photo
                  key={index}
                  src={photo}
                  alt={stay.stayName}
                  className="h-20 w-full rounded-lg"
                />
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white p-3">
              <p className="text-xs text-[#85817d]">
                Check-in
              </p>

              <p className="mt-1 text-sm font-bold">
                {stay.checkIn || "—"}
              </p>
            </div>

            <div className="rounded-xl bg-white p-3">
              <p className="text-xs text-[#85817d]">
                Check-out
              </p>

              <p className="mt-1 text-sm font-bold">
                {stay.checkOut || "—"}
              </p>
            </div>
          </div>

          {!!stay.amenities?.length && (
            <div>
              <h4 className="mb-3 flex items-center gap-2 text-sm font-bold">
                <BedDouble className="h-4 w-4 text-indigo-500" />

                Stay amenities
              </h4>

              <div className="grid grid-cols-2 gap-2">
                {stay.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="rounded-lg bg-white px-2 py-2 text-xs text-[#625c56]"
                  >
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#f0f1fc] p-4">
          <p className="text-sm font-semibold">
            {formatLabel(day.nightType)}
          </p>

          <p className="mt-1 text-xs text-[#85817d]">
            No accommodation details provided.
          </p>
        </div>
      )}

      <Surface className="space-y-3 p-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#fff1d7] p-2.5 text-orange-500">
            <Utensils className="h-4 w-4" />
          </div>

          <div>
            <h4 className="text-sm font-bold">
              Meals included
            </h4>

            <p className="text-xs text-[#85817d]">
              {day.mealsIncluded?.length || 0} meals included
            </p>
          </div>
        </div>

        <TagList
          items={(day.mealsIncluded || []).map(formatLabel)}
        />
      </Surface>

      <div className="flex items-center justify-between rounded-xl border border-[#e8e3de] bg-[#f7f5f2] p-3">
        <span className="flex items-center gap-2 text-xs text-[#85817d]">
          <Mountain className="h-4 w-4 text-orange-500" />

          Activity level
        </span>

        <span className="rounded-md bg-white px-3 py-1 text-xs font-bold">
          {formatLabel(day.level)}
        </span>
      </div>
    </div>
  );
}