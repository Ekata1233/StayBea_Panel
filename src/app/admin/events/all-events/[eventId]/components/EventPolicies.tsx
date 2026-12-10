"use client";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  Accordion,
  formatLabel,
} from "./EventDetailsUI";

export default function EventPolicies() {
  const { event } = useEventDetails();

  if (!event) return null;

  return (
    <Section title="Event Policies">
      <Surface>
        <Accordion title="📋 Cancellation Policy">
          <div className="space-y-3">
            <p className="font-semibold text-[#25211e]">
              {formatLabel(event.cancellationPolicy)}
            </p>

            <p className="whitespace-pre-line">
              {event.cancellationDescription ||
                "No cancellation description provided."}
            </p>
          </div>
        </Accordion>
      </Surface>

      {event.refundPolicy && (
        <Surface>
          <Accordion title="💳 Refund Policy">
            <p className="whitespace-pre-line">
              {event.refundPolicy}
            </p>
          </Accordion>
        </Surface>
      )}

      {event.reschedulingPolicy && (
        <Surface>
          <Accordion title="🗓️ Rescheduling Policy">
            <p className="whitespace-pre-line">
              {event.reschedulingPolicy}
            </p>
          </Accordion>
        </Surface>
      )}

      <Surface>
        <Accordion title="📝 Event Rules">
          {event.rules?.length ? (
            <div className="space-y-3">
              {event.rules.map((rule, index) => (
                <p
                  key={index}
                  className="whitespace-pre-line"
                >
                  {rule}
                </p>
              ))}
            </div>
          ) : (
            <p>No event rules provided.</p>
          )}
        </Accordion>
      </Surface>
    </Section>
  );
}