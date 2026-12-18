import type { Metadata } from "next";
import { Suspense } from "react";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import EventsDashboard from "./components/EventsDashboard";

export const metadata: Metadata = {
  title: "Events & trips | StayBea",
};

export default function AllEventsPage() {
  return (
    <DefaultLayout>
      <Suspense
        fallback={
          <div className="p-10 text-center text-sm text-gray-500">
            Loading events...
          </div>
        }
      >
        <EventsDashboard />
      </Suspense>
    </DefaultLayout>
  );
}