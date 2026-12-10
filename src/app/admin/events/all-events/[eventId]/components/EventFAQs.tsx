"use client";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  Accordion,
} from "./EventDetailsUI";

export default function EventFAQs() {
  const { event } = useEventDetails();

  const faqs = [...(event?.faqs || [])]
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (!faqs.length) return null;

  return (
    <Section title="FAQs & Event Policies">
      <Surface>
        {faqs.map((faq) => (
          <Accordion
            key={faq.id}
            title={faq.question || "Question"}
          >
            <p className="whitespace-pre-line">
              {faq.answer}
            </p>
          </Accordion>
        ))}
      </Surface>
    </Section>
  );
}