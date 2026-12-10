"use client";

import {
  Info,
  Users,
  ListChecks,
} from "lucide-react";


import {
  SectionCard,
  Field,
  FieldGrid,
  TextList,
  SubHeading,
  EmptyState,
  formatLabel,
  formatDateTime,
} from "./EventDetailsUI";
import { useEventDetails } from "@/context/EventDetailsContext";

export default function EventOverview() {
  const { event } = useEventDetails();

  if (!event) return null;

  return (
    <div className="space-y-5">
      <SectionCard
        title="About this event"
        icon={Info}
      >
        {event.about ? (
          <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#514b45]">
            {event.about}
          </p>
        ) : (
          <EmptyState message="Event description not provided." />
        )}

        <FieldGrid>
          <Field
            label="Category"
            value={event.category?.label}
          />

          <Field
            label="Category status"
            value={
              event.category
                ? event.category.isActive
                  ? "Active"
                  : "Inactive"
                : "Not provided"
            }
          />

          <Field
            label="Event duration type"
            value={formatLabel(
              event.eventDurationType,
            )}
          />

          <Field
            label="Visibility"
            value={formatLabel(
              event.visibility,
            )}
          />

          <Field
            label="Trip type"
            value={
              event.tripType
                ? formatLabel(event.tripType)
                : "Not applicable"
            }
          />

          <Field
            label="Published at"
            value={
              event.publishedAt
                ? formatDateTime(
                    event.publishedAt,
                  )
                : "Not published"
            }
          />
        </FieldGrid>
      </SectionCard>

      <SectionCard
        title="Crowd & audience"
        icon={Users}
      >
        <FieldGrid>
          <Field
            label="Crowd mix"
            value={formatLabel(
              event.crowdMix,
            )}
          />

          <Field
            label="Minimum age"
            value={
              event.minAge == null
                ? "Not specified"
                : `${event.minAge} years`
            }
          />

          <Field
            label="Maximum age"
            value={
              event.maxAge == null
                ? "Not specified"
                : `${event.maxAge} years`
            }
          />

          <Field
            label="Group size"
            value={event.groupSize}
          />

          <Field
            label="Event intent"
            value={formatLabel(event.intent)}
          />

          <Field
            label="Dress code"
            value={event.dressCode}
          />
        </FieldGrid>
      </SectionCard>

      <SectionCard
        title="What's included"
        subtitle="Review the inclusions, exclusions and guest requirements."
        icon={ListChecks}
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-green-100 bg-[#f1faf5] p-4">
            <h3 className="mb-3 text-sm font-bold text-[#216b4a]">
              Included
            </h3>

            <TextList items={event.included} />
          </div>

          <div className="rounded-xl border border-red-100 bg-[#fff5f5] p-4">
            <h3 className="mb-3 text-sm font-bold text-[#a12d4c]">
              Not included
            </h3>

            <TextList
              items={event.notIncluded}
            />
          </div>
        </div>

        <div className="rounded-xl bg-[#f8f6f2] p-4">
          <SubHeading>
            What to bring
          </SubHeading>

          <TextList items={event.whatToBring} />
        </div>
      </SectionCard>
    </div>
  );
}