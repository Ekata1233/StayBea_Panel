import type { Metadata } from "next";

import DefaultLayout from "@/components/Layouts/DefaultLayout";



import EventDetailsContent from "./components/EventDetailsContent";
import { EventDetailsProvider } from "@/context/EventDetailsContext";

export const metadata: Metadata = {
  title: "Event Details | Welvors Admin",
};

interface EventDetailsPageProps {
  params: Promise<{
    eventId: string;
  }>;
}

export default async function EventDetailsPage({
  params,
}: EventDetailsPageProps) {
  const { eventId } = await params;

  return (
    <DefaultLayout>
      <EventDetailsProvider
        key={eventId}
        eventId={eventId}
      >
        <EventDetailsContent />
      </EventDetailsProvider>
    </DefaultLayout>
  );
}