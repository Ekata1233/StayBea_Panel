"use client";

import {
  Globe,
  LayoutGrid,
  ListChecks,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";



import EventCategories from "./EventCategories";
import AfterEvent from "./AfterEvent";
import { useEventsGlobal } from "@/context/EventsGlobalContext";

export default function EventsGlobalContent() {
  const {
    activeTab,
    setActiveTab,
    notification,
    clearNotification,
  } = useEventsGlobal();

  const tabs = [
    {
      id: "categories" as const,
      label: "Event Categories",
      icon: LayoutGrid,
    },
    {
      id: "after-event" as const,
      label: "After Event",
      icon: ListChecks,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">

      {/* Page Header */}
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Globe size={25} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-black dark:text-white">
            Events Global
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage global configurations for all events
            and trips.
          </p>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div
          role="status"
          className={`fixed right-5 top-5 z-[999999] flex w-[calc(100%-40px)] max-w-sm items-start gap-3 rounded-xl border p-4 shadow-lg ${
            notification.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle2
              size={21}
              className="shrink-0"
            />
          ) : (
            <AlertCircle
              size={21}
              className="shrink-0"
            />
          )}

          <p className="flex-1 text-sm font-medium">
            {notification.message}
          </p>

          <button
            type="button"
            aria-label="Close notification"
            onClick={clearNotification}
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Main Container */}
      <div className="rounded-xl border border-stroke bg-white shadow-sm dark:border-strokedark dark:bg-boxdark">

        {/* Tabs */}
        <div
          role="tablist"
          className="flex gap-6 overflow-x-auto border-b border-stroke px-5 dark:border-strokedark"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-2 py-4 text-sm font-medium transition ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-500 hover:text-primary"
                }`}
              >
                <Icon size={18} />

                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="p-4 sm:p-6">

          <div hidden={activeTab !== "categories"}>
            <EventCategories />
          </div>

          <div hidden={activeTab !== "after-event"}>
            <AfterEvent />
          </div>

        </div>
      </div>
    </div>
  );
}