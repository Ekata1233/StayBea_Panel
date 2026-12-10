"use client";

import { AfterEventForm } from "@/types/eventsGlobal.types";
import {
  Eye,
  ShieldCheck,
} from "lucide-react";



interface Props {
  form: AfterEventForm;
}

export default function AfterEventPreview({
  form,
}: Props) {
  return (
    <div className="rounded-xl border border-stroke p-5 dark:border-strokedark">

      {/* Preview Header */}
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
          <Eye size={20} />
        </div>

        <div>
          <h3 className="font-semibold text-black dark:text-white">
            Live Preview
          </h3>

          <p className="text-xs text-gray-500">
            Preview the After Event section.
          </p>
        </div>
      </div>

      {/* Preview Card */}
      <div className="rounded-xl bg-gray-50 p-5 dark:bg-meta-4">

        <h4 className="mb-5 text-lg font-semibold text-black dark:text-white">
          After the event
        </h4>

        {!form.isActive && (
          <p className="mb-4 rounded-lg bg-orange-50 p-3 text-xs text-orange-600">
            This section is currently inactive.
          </p>
        )}

        {form.afterEventSteps.length === 0 ? (
          <p className="py-5 text-center text-sm text-gray-400">
            Add steps to see the preview.
          </p>
        ) : (
          <div className="space-y-5">
            {form.afterEventSteps.map(
              (step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm dark:bg-boxdark">
                    {step.icon || "✨"}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-black dark:text-white">
                      {step.title || "Step title"}
                    </p>

                    <p className="mt-1 text-sm leading-5 text-gray-500">
                      {step.description ||
                        "Step description"}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        )}

        {/* Privacy Message */}
        {form.afterEventPrivacyMessage && (
          <div className="mt-5 flex items-start gap-2 rounded-lg bg-green-50 p-3 text-xs leading-5 text-green-700">
            <ShieldCheck
              size={17}
              className="shrink-0"
            />

            <p>{form.afterEventPrivacyMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
}