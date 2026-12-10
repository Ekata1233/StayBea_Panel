"use client";

import { BedDouble } from "lucide-react";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  formatLabel,
  JsonDetails,
} from "../EventDetailsUI";

export default function TripRoomSharing() {
  const { event } = useEventDetails();

  const trip = event?.tripDetails;

  if (!trip?.roomSharing && !trip?.roomOptions?.length) {
    return null;
  }

  return (
    <div className="space-y-3 rounded-2xl border border-[#c9e8d8] bg-[#e5f5ed] p-5">
      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-white/80 p-3 text-indigo-600">
          <BedDouble className="h-6 w-6" />
        </div>

        <div>
          <h3 className="font-bold text-[#087d47]">
            Room sharing · every stay
          </h3>

          <p className="mt-1 text-sm text-[#47826a]">
            {formatLabel(trip.roomSharing)}
          </p>
        </div>
      </div>

      {!!trip.roomOptions?.length && (
        <JsonDetails items={trip.roomOptions} />
      )}
    </div>
  );
}