"use client";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  Accordion,
} from "./EventDetailsUI";

const iconColors = [
  "bg-[#fce3eb]",
  "bg-[#eee8fc]",
  "bg-[#e2f1fc]",
  "bg-[#fff0d9]",
  "bg-[#e3f3eb]",
];

function splitItem(value: string) {
  const emojiRegex = new RegExp(
    "^(\\p{Extended_Pictographic}(?:\\uFE0F|\\u200D\\p{Extended_Pictographic})*)\\s*",
    "u",
  );

  const match = value.match(emojiRegex);

  return {
    icon: match?.[1] || "✓",
    label: match
      ? value.slice(match[0].length)
      : value,
  };
}

export default function EventIncluded() {
  const { event } = useEventDetails();

  if (!event) return null;

  const included = event.included || [];
  const notIncluded = event.notIncluded || [];

  if (!included.length && !notIncluded.length) {
    return null;
  }

  return (
    <Section title="Everything Included in Your Experience">
      {included.length > 0 && (
        <Surface className="p-4">
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {included.map((value, index) => {
              const item = splitItem(value);

              return (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg ${
                      iconColors[index % iconColors.length]
                    }`}
                  >
                    {item.icon}
                  </span>

                  <span className="text-sm font-medium">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </Surface>
      )}

      {notIncluded.length > 0 && (
        <Surface>
          <Accordion title="Not Included">
            <div className="space-y-3">
              {notIncluded.map((item, index) => (
                <p
                  key={index}
                  className="flex items-start gap-2"
                >
                  <span className="text-[#e83e68]">✕</span>

                  {item}
                </p>
              ))}
            </div>
          </Accordion>
        </Surface>
      )}
    </Section>
  );
}