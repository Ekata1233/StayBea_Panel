import type { Metadata } from "next";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import EventsDashboard from "./components/EventsDashboard";

export const metadata: Metadata = { title: "Events & trips | StayBea" };

export default function AllEventsPage() {
  return (
    <DefaultLayout>
      <EventsDashboard />
    </DefaultLayout>
  );
}
