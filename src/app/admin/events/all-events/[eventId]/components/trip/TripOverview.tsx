"use client";

import {
  Bus,
  MapPinned,
  Mountain,
} from "lucide-react";


import {
  SectionCard,
  Field,
  FieldGrid,
  PhotoGrid,
  EmptyState,
  MapLink,
  SubHeading,
  formatLabel,
} from "../EventDetailsUI";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function TripOverview() {
  const { event } = useEventDetails();

  if (!event) return null;

  const trip = event.tripDetails;

  if (!trip) {
    return (
      <SectionCard
        title="Trip overview"
        icon={Mountain}
      >
        <EmptyState message="Trip details have not been configured." />
      </SectionCard>
    );
  }

  return (
    <div className="space-y-5">
      <SectionCard
        title="Trip overview"
        icon={Mountain}
      >
        <div className="rounded-xl bg-[#f8f6f2] p-5">
          <span className="text-3xl">
            {trip.destinationIcon || "🏔️"}
          </span>

          <h3 className="mt-3 text-xl font-bold">
            {trip.destinationPlace ||
              "Destination not provided"}
          </h3>

          <p className="mt-1 text-sm text-[#68635e]">
            {trip.destinationArea}
          </p>
        </div>

        <FieldGrid>
          <Field
            label="Total duration"
            value={
              trip.totalDays == null
                ? "Not provided"
                : `${trip.totalDays} days`
            }
          />

          <Field
            label="Trip type"
            value={formatLabel(event.tripType)}
          />

          <Field
            label="Room sharing"
            value={formatLabel(
              trip.roomSharing,
            )}
          />

          <Field
            label="Stay information"
            value={trip.stayTile}
          />

          <Field
            label="Meals information"
            value={trip.mealsTile}
          />

          <Field
            label="Destination area"
            value={trip.destinationArea}
          />
        </FieldGrid>
      </SectionCard>

      <SectionCard
        title="Pickup & drop details"
        icon={MapPinned}
      >
        <div className="rounded-xl border border-green-100 bg-[#f1faf5] p-4">
          <SubHeading>
            Pickup location
          </SubHeading>

          <FieldGrid>
            <Field
              label="Pickup city"
              value={trip.pickupCity}
            />

            <Field
              label="Pickup point"
              value={trip.pickupPoint}
            />

            <Field
              label="Exact pickup spot"
              value={trip.exactPickupSpot}
            />

            <Field
              label="Pickup coordinates"
              value={
                trip.pickupLatitude != null &&
                trip.pickupLongitude != null
                  ? `${trip.pickupLatitude}, ${trip.pickupLongitude}`
                  : "Not provided"
              }
            />
          </FieldGrid>

          <div className="mt-4">
            <MapLink
              url={trip.pickupMapsLink}
              label="View pickup location"
            />
          </div>
        </div>

        <div className="rounded-xl border border-[#e9e5df] p-4">
          <SubHeading>
            Drop location
          </SubHeading>

          <FieldGrid>
            <Field
              label="Drop city"
              value={trip.dropCity}
            />

            <Field
              label="Drop point"
              value={trip.dropPoint}
            />
          </FieldGrid>
        </div>
      </SectionCard>

      <SectionCard
        title="Transportation & vehicle"
        icon={Bus}
      >
        <FieldGrid>
          <Field
            label="Travel by"
            value={formatLabel(trip.travelBy)}
          />

          <Field
            label="Vehicle"
            value={trip.vehicle}
          />

          <Field
            label="Journey there"
            value={trip.journeyThere}
          />

          <Field
            label="Journey back"
            value={trip.journeyBack}
          />
        </FieldGrid>

        <div>
          <SubHeading>
            Vehicle photos
          </SubHeading>

          <PhotoGrid
            photos={trip.vehiclePhotos}
          />
        </div>
      </SectionCard>
    </div>
  );
}