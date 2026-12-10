"use client";

import EventWhyJoin from "./EventWhyJoin";
import EventExperience from "./EventExperience";
import EventVenue from "./EventVenue";
import EventHighlights from "./EventHighlights";

import EventIncluded from "../EventIncluded";
import EventBookingSummary from "../EventBookingSummary";
import EventHostOrganizer from "../EventHostOrganizer";
import EventCommunication from "../EventCommunication";
import EventSafety from "../EventSafety";
import EventFAQs from "../EventFAQs";
import EventPolicies from "../EventPolicies";
import EventRelatedListings from "../EventRelatedListings";

export default function SingleDayEventDetails() {
  return (
    <div className="space-y-8">
      <EventWhyJoin />

      <EventExperience />

      <EventIncluded />

      <EventBookingSummary />

      <EventHostOrganizer />

      <EventVenue />

      <EventCommunication />

      <EventHighlights />

      <EventSafety />

      <EventFAQs />

      <EventPolicies />

      <EventRelatedListings />
    </div>
  );
}