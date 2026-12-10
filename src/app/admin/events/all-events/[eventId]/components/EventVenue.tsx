"use client";

import { MapPin } from "lucide-react";



import {
  SectionCard,
  Field,
  FieldGrid,
  Photo,
  TagList,
  TextList,
  SubHeading,
  EmptyState,
  MapLink,
  formatLabel,
} from "./EventDetailsUI";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function EventVenue() {
  const { event } = useEventDetails();

  if (!event) return null;

  const venue = event.venue;

  return (
    <SectionCard
      title="Venue & meeting point"
      icon={MapPin}
    >
      {!venue ? (
        <EmptyState message="Venue details have not been provided." />
      ) : (
        <>
         <Photo
  src={venue.photoUrl}
  alt={venue.venueName || "Event venue"}
  className="h-56 w-full sm:h-72"
/>

          <div>
            <h3 className="text-xl font-bold">
              {venue.venueName}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#68635e]">
              {venue.fullAddress}
            </p>
          </div>

          <TagList items={venue.tags} />

          <FieldGrid>
            <Field
              label="Venue type"
              value={formatLabel(
                venue.venueType,
              )}
            />

            <Field
              label="Venue capacity"
              value={venue.venueCapacity}
            />

            <Field
              label="Exact meeting point"
              value={venue.exactMeetingPoint}
            />

            <Field
              label="Nearby landmark"
              value={venue.landmark}
            />

            <Field
              label="Distance from city"
              value={venue.distanceFromCity}
            />

            <Field
              label="Parking"
              value={venue.parking}
            />

            <Field
              label="Public transport"
              value={venue.publicTransport}
            />

            <Field
              label="Coordinates"
              value={
                venue.latitude != null &&
                venue.longitude != null
                  ? `${venue.latitude}, ${venue.longitude}`
                  : "Not provided"
              }
            />
          </FieldGrid>

          <div>
            <SubHeading>
              Why this venue is special
            </SubHeading>

            <TextList items={venue.whySpecial} />
          </div>

          <MapLink url={venue.googleMapsLink} />
        </>
      )}
    </SectionCard>
  );
}