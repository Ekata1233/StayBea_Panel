"use client";

import { useState } from "react";


import {
  Section,
  EmptyState,
} from "../EventDetailsUI";

import TripDayCard from "./TripDayCard";
import TripJourney from "./TripJourney";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function TripItinerary() {
  const { event } = useEventDetails();

  const [expandedDays, setExpandedDays] = useState<number[]>(
    [1],
  );

  const trip = event?.tripDetails;

  if (!trip) return null;

  const days = [...(trip.days || [])]
    .sort((a, b) => a.dayNumber - b.dayNumber);

  const stayNights = days.filter(
    (day) => day.nightType === "STAY",
  ).length;

  const allExpanded =
    days.length > 0 &&
    days.every((day) =>
      expandedDays.includes(day.dayNumber),
    );

  function toggleDay(dayNumber: number) {
    setExpandedDays((previous) =>
      previous.includes(dayNumber)
        ? previous.filter((number) => number !== dayNumber)
        : [...previous, dayNumber],
    );
  }

  function toggleAll() {
    setExpandedDays(
      allExpanded
        ? []
        : days.map((day) => day.dayNumber),
    );
  }

  return (
    <Section
      title="Your trip, day by day 🗺️"
      subtitle={`${trip.totalDays || days.length} days · ${stayNights} stay nights · Tap a day to open`}
      action={
        days.length > 0 && (
          <button
            type="button"
            onClick={toggleAll}
            className="shrink-0 text-xs font-bold text-[#e83e68]"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        )
      }
    >
      <TripJourney />

      <div className="space-y-4">
        {days.map((day) => (
          <TripDayCard
            key={day.id}
            day={day}
            expanded={expandedDays.includes(day.dayNumber)}
            onToggle={() => toggleDay(day.dayNumber)}
          />
        ))}

        {!days.length && (
          <EmptyState message="No trip itinerary provided." />
        )}
      </div>
    </Section>
  );
}