"use client";

import {
  Sparkles,
  Clock3,
  MapPin,
} from "lucide-react";


import {
  SectionCard,
  EmptyState,
  Photo,
  TagList,
} from "./EventDetailsUI";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function EventExperience() {
  const { event } = useEventDetails();

  if (!event) return null;

  const experiences = [
    ...(event.experience ?? []),
  ].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <SectionCard
      title="Event experience"
      subtitle={
        event.experienceSubtitle ??
        "Activities and event schedule"
      }
      icon={Sparkles}
    >
      {!experiences.length && (
        <EmptyState message="No activities added." />
      )}

      <div className="space-y-5">
        {experiences.map((item, index) => (
          <div
            key={item.id}
            className="relative flex gap-4"
          >
            <div className="flex shrink-0 flex-col items-center">
              <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#fce8ee] text-lg">
                {item.icon || index + 1}
              </div>

              {index <
                experiences.length - 1 && (
                <div className="mt-2 w-px flex-1 bg-[#e9e5df]" />
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-3 rounded-xl border border-[#e9e5df] p-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#68635e]">
                {item.time && (
                  <span className="flex items-center gap-1">
                    <Clock3 size={14} />

                    {item.time}
                  </span>
                )}

                {item.location && (
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />

                    {item.location}
                  </span>
                )}
              </div>

              <h3 className="font-bold">
                {item.title}
              </h3>

              <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#68635e]">
                {item.description}
              </p>

              {item.photoUrl && (
                <Photo
                  src={item.photoUrl}
                  alt={item.title}
                  className="h-48 w-full"
                />
              )}

              {!!item.tags?.length && (
                <TagList items={item.tags} />
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}