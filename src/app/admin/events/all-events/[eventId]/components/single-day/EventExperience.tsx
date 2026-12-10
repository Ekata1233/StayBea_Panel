"use client";

import { useState } from "react";

import { MapPin } from "lucide-react";


import {
  Section,
  Surface,
  Photo,
  TagList,
} from "../EventDetailsUI";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function EventExperience() {
  const { event } = useEventDetails();

  const [activeIndex, setActiveIndex] = useState(0);

  const experiences = [...(event?.experience || [])]
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (!event || !experiences.length) return null;

  const index = Math.min(
    activeIndex,
    experiences.length - 1,
  );

  const active = experiences[index];

  return (
    <Section
      title="Your Experience, Step by Step"
      subtitle={event.experienceSubtitle}
    >
      <div className="flex items-start gap-3 overflow-x-auto px-1 pb-3 sm:gap-5">
        {experiences.map((experience, itemIndex) => (
          <button
            key={experience.id}
            type="button"
            onClick={() => setActiveIndex(itemIndex)}
            aria-pressed={index === itemIndex}
            className="relative flex w-24 shrink-0 flex-col items-center text-center sm:w-28"
          >
            <div className="relative">
              <div
                className={`rounded-full border-2 p-1 transition ${
                  index === itemIndex
                    ? "border-[#e83e68]"
                    : "border-[#e8e3de]"
                }`}
              >
                <Photo
                  src={experience.photoUrl}
                  alt={experience.title}
                  className="h-16 w-16 rounded-full sm:h-20 sm:w-20"
                />
              </div>

              <span
                className={`absolute right-0 top-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold ${
                  index === itemIndex
                    ? "bg-[#e83e68] text-white"
                    : "bg-[#fce3eb] text-[#e83e68]"
                }`}
              >
                {itemIndex + 1}
              </span>
            </div>

            <p className="mt-2 text-xs font-semibold leading-tight">
              {experience.title}
            </p>

            <p className="mt-1 text-xs font-medium text-[#e83e68]">
              {experience.time}
            </p>
          </button>
        ))}
      </div>

      <Surface className="space-y-3 p-4 sm:p-5">
        <div className="flex items-center justify-between text-xs font-bold text-[#e83e68]">
          <span>
            STEP {index + 1} OF {experiences.length}
          </span>

          <span>{active.time}</span>
        </div>

        <h3 className="text-base font-bold">
          {active.title}
        </h3>

        <p className="text-sm leading-relaxed text-[#85817d]">
          {active.description}
        </p>

        {active.location && (
          <p className="flex items-center gap-1 text-xs text-[#85817d]">
            <MapPin className="h-4 w-4 text-[#e83e68]" />

            {active.location}
          </p>
        )}

        <TagList items={active.tags} />
      </Surface>
    </Section>
  );
}