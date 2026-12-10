import DefaultLayout from "@/components/Layouts/DefaultLayout";

import EventsGlobalContent from "./components/EventsGlobalContent";
import { EventsGlobalProvider } from "@/context/EventsGlobalContext";

export default function EventsGlobalPage() {
  return (
    <DefaultLayout>
      <EventsGlobalProvider>
        <EventsGlobalContent />
      </EventsGlobalProvider>
    </DefaultLayout>
  );
}