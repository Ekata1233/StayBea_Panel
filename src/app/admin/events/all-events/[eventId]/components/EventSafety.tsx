"use client";

import { ShieldCheck } from "lucide-react";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  formatLabel,
} from "./EventDetailsUI";

export default function EventSafety() {
  const { event } = useEventDetails();

  if (!event) return null;

  const safetyOptions = event.safetyOptions || [];

  return (
    <Section title="Your Safety Matters 🛡️">
      <Surface className="space-y-4 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold">
              Safety measures
            </h3>

            <p className="mt-1 text-xs text-[#85817d]">
              Safety arrangements listed by your event organiser.
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-[#e5f5ed] px-3 py-1 text-xs font-medium text-green-700">
            {safetyOptions.length} measures
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {safetyOptions.map((option, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-[#dbe8df] bg-[#f1f7f3] px-4 py-3"
            >
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#32976b]" />

              <span className="text-sm font-medium text-[#355b49]">
                {formatLabel(option)}
              </span>
            </div>
          ))}
        </div>

        {!safetyOptions.length && (
          <p className="text-sm text-[#85817d]">
            No safety measures provided.
          </p>
        )}

        <div className="flex items-center gap-2 rounded-xl border border-[#c5e6d2] bg-[#e5f5ed] p-3 text-xs font-medium text-[#247c52]">
          <ShieldCheck className="h-4 w-4 shrink-0" />

          Respect, consent, and personal boundaries are important
          at every event.
        </div>
      </Surface>
    </Section>
  );
}