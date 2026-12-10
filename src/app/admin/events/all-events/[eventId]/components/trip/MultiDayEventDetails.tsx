"use client";

import TripPlaces from "./TripPlaces";
import TripItinerary from "./TripItinerary";
import TripRoomSharing from "./TripRoomSharing";

import EventIncluded from "../EventIncluded";
import EventHostOrganizer from "../EventHostOrganizer";
import EventCommunication from "../EventCommunication";
import EventSafety from "../EventSafety";
import EventFAQs from "../EventFAQs";
import EventPolicies from "../EventPolicies";
import EventRelatedListings from "../EventRelatedListings";

export default function MultiDayEventDetails() {
  return (
    <div className="space-y-8">
      <TripPlaces />

      <TripItinerary />

      <TripRoomSharing />

      <EventIncluded />

      <EventHostOrganizer />

      <EventCommunication />

      <EventSafety />

      <EventFAQs />

      <EventPolicies />

      <EventRelatedListings />
    </div>
  );
}