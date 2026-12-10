"use client";

import {
  Hotel,
  BedDouble,
  MapPin,
} from "lucide-react";


import {
  SectionCard,
  Field,
  FieldGrid,
  PhotoGrid,
  TagList,
  EmptyState,
  SubHeading,
  JsonDetails,
  formatDateTime,
  formatLabel,
} from "../EventDetailsUI";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function TripAccommodation() {
  const { event } = useEventDetails();

  if (!event) return null;

  const trip = event.tripDetails;

  const stays = trip?.stays ?? [];

  const rooms = trip?.roomOptions ?? [];

  return (
    <div className="space-y-5">
      <SectionCard
        title="Accommodation & stays"
        subtitle={`${stays.length} accommodation options`}
        icon={Hotel}
      >
        {!stays.length && (
          <EmptyState message="No accommodation details provided." />
        )}

        {stays.map((stay) => (
          <div
            key={stay.id}
            className="space-y-4 rounded-xl border border-[#e9e5df] p-4"
          >
            <div>
              <h3 className="text-lg font-bold">
                {stay.stayName}
              </h3>

              {stay.area && (
                <p className="mt-2 flex items-center gap-1.5 text-sm text-[#68635e]">
                  <MapPin size={15} />

                  {stay.area}
                </p>
              )}

              {stay.tagline && (
                <p className="mt-2 text-sm text-[#68635e]">
                  {stay.tagline}
                </p>
              )}
            </div>

            <PhotoGrid photos={stay.photos} />

            <FieldGrid>
              <Field
                label="Check-in"
                value={formatDateTime(
                  stay.checkIn,
                  event.timezone ??
                    "Asia/Kolkata",
                )}
              />

              <Field
                label="Check-out"
                value={formatDateTime(
                  stay.checkOut,
                  event.timezone ??
                    "Asia/Kolkata",
                )}
              />
            </FieldGrid>

            <div>
              <SubHeading>
                Amenities
              </SubHeading>

              <TagList items={stay.amenities} />
            </div>
          </div>
        ))}
      </SectionCard>

      <SectionCard
        title="Room options"
        subtitle="Room sharing and accommodation configuration"
        icon={BedDouble}
      >
        <Field
          label="Room sharing type"
          value={formatLabel(
            trip?.roomSharing,
          )}
        />

        <JsonDetails items={rooms} />
      </SectionCard>
    </div>
  );
}