"use client";

import {
  Plus,
  Minus,
  MapPin,
  Utensils,
  BedDouble,
} from "lucide-react";

import type { TripDay } from "../../types/eventDetails.types";

import {
  Photo,
  formatLabel,
} from "../EventDetailsUI";

import TripDayExperience from "./TripDayExperience";
import TripNightExperience from "./TripNightExperience";
import TripDayHighlights from "./TripDayHighlights";

interface Props {
  day: TripDay;
  expanded: boolean;
  onToggle: () => void;
}

export default function TripDayCard({
  day,
  expanded,
  onToggle,
}: Props) {
  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors ${
        expanded
          ? "border-[#f2a7bc]"
          : "border-[#e8e3de]"
      }`}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={onToggle}
        className={`flex w-full items-center gap-4 p-4 text-left ${
          expanded ? "bg-[#fcf3f6]" : "bg-white"
        }`}
      >
        <Photo
          src={day.photoUrl}
          alt={day.headline}
          className="h-20 w-24 shrink-0 rounded-xl sm:h-24 sm:w-32"
        />

        <div className="min-w-0 flex-1 space-y-2">
          <p className="text-xs font-bold uppercase text-[#e83e68]">
            DAY {String(day.dayNumber).padStart(2, "0")}
          </p>

          <h3 className="text-lg font-bold sm:text-xl">
            {day.headline}
          </h3>

          <div className="flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#f1eeea] px-2 py-1 text-[10px]">
              <MapPin className="h-3 w-3 text-[#e83e68]" />

              {day.stops?.length || 0} stops
            </span>

            <span className="inline-flex items-center gap-1 rounded-md bg-[#f1eeea] px-2 py-1 text-[10px]">
              <Utensils className="h-3 w-3 text-orange-400" />

              {day.mealsIncluded?.length || 0} meals
            </span>

            <span className="inline-flex items-center gap-1 rounded-md bg-[#f1eeea] px-2 py-1 text-[10px]">
              <BedDouble className="h-3 w-3 text-indigo-500" />

              {day.stay?.stayName || formatLabel(day.nightType)}
            </span>
          </div>
        </div>

        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
            expanded
              ? "bg-[#d93665] text-white"
              : "bg-[#f1eeea] text-black"
          }`}
        >
          {expanded ? (
            <Minus className="h-5 w-5" />
          ) : (
            <Plus className="h-5 w-5" />
          )}
        </div>
      </button>

      {expanded && (
        <div>
          <div className="grid grid-cols-1 gap-6 border-t border-[#f1dce3] p-4 sm:p-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
            <TripDayExperience day={day} />

            <TripNightExperience day={day} />
          </div>

          {!!day.highlightPhotos?.length && (
            <div className="border-t border-[#e8e3de] p-4 sm:p-5">
              <TripDayHighlights
                photos={day.highlightPhotos}
                dayNumber={day.dayNumber}
              />
            </div>
          )}
        </div>
      )}
    </article>
  );
}