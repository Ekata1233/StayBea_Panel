import type { Metadata } from "next";

import DefaultLayout from "@/components/Layouts/DefaultLayout";

import EventDetailsContent from "./components/EventDetailsContent";

import {
  EventDetailsProvider,
} from "@/context/EventDetailsContext";

import type {
  EventDetailsMode,
} from "./types/eventDetails.types";

export const metadata: Metadata = {
  title: "Event Details | Welvors Admin",
};

interface EventDetailsPageProps {
  params: Promise<{
    eventId: string;
  }>;

  searchParams: Promise<{
    type?: string | string[];
  }>;
}

export default async function EventDetailsPage({
  params,
  searchParams,
}: EventDetailsPageProps) {
  const { eventId } = await params;

  const query = await searchParams;

  const mode: EventDetailsMode =
    query.type === "reactivation"
      ? "reactivation"
      : "event";

  return (
    <DefaultLayout>
      <EventDetailsProvider
        key={`${mode}-${eventId}`}
        eventId={eventId}
        mode={mode}
      >
        <EventDetailsContent />
      </EventDetailsProvider>
    </DefaultLayout>
  );
}