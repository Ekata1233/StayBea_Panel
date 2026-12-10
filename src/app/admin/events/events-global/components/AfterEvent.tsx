"use client";

import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  Plus,
  Trash2,
  Save,
  Globe,
  ShieldCheck,
  ListChecks,
  ArrowUp,
  ArrowDown,
  Loader2,
  RefreshCw,
} from "lucide-react";




import AfterEventPreview from "./AfterEventPreview";
import DeleteConfirmModal from "./DeleteConfirmModal";
import { AfterEventForm, AfterEventStep } from "@/types/eventsGlobal.types";
import { useEventsGlobal } from "@/context/EventsGlobalContext";

const initialForm: AfterEventForm = {
  afterEventPrivacyMessage: "",
  afterEventSteps: [],
  isActive: true,
};

const inputClass =
  "w-full rounded-lg border border-stroke bg-transparent px-4 py-2.5 text-sm outline-none focus:border-primary dark:border-strokedark dark:text-white";

export default function AfterEvent() {
  const {
    afterEvent,
    afterEventLoading,
    afterEventError,
    afterEventActionLoading,
    fetchAfterEvent,
    saveAfterEvent,
    toggleAfterEvent,
    deleteAfterEvent,
  } = useEventsGlobal();

  const [form, setForm] =
    useState<AfterEventForm>(initialForm);

  const [error, setError] = useState("");

  const [showDelete, setShowDelete] =
    useState(false);

  const isConfigured =
    afterEvent?.isConfigured ?? false;

  // ========================================
  // SYNC API DATA WITH FORM
  // ========================================

  useEffect(() => {
    if (!afterEvent) {
      setForm(initialForm);
      return;
    }

    setForm({
      afterEventPrivacyMessage:
        afterEvent.afterEventPrivacyMessage ?? "",

      afterEventSteps: [
        ...(afterEvent.afterEventSteps ?? []),
      ].sort((a, b) => a.sortOrder - b.sortOrder),

      isActive: afterEvent.isActive ?? true,
    });
  }, [afterEvent]);

  // ========================================
  // ADD STEP
  // ========================================

  const addStep = () => {
    setForm((prev) => ({
      ...prev,

      afterEventSteps: [
        ...prev.afterEventSteps,
        {
          icon: "",
          title: "",
          description: "",
          sortOrder: prev.afterEventSteps.length + 1,
        },
      ],
    }));
  };

  // ========================================
  // UPDATE STEP
  // ========================================

  const updateStep = <
    K extends keyof AfterEventStep,
  >(
    index: number,
    field: K,
    value: AfterEventStep[K],
  ) => {
    setForm((prev) => ({
      ...prev,

      afterEventSteps: prev.afterEventSteps.map(
        (step, i) =>
          i === index
            ? {
                ...step,
                [field]: value,
              }
            : step,
      ),
    }));
  };

  // ========================================
  // REMOVE STEP
  // ========================================

  const removeStep = (index: number) => {
    setForm((prev) => ({
      ...prev,

      afterEventSteps: prev.afterEventSteps
        .filter((_, i) => i !== index)
        .map((step, i) => ({
          ...step,
          sortOrder: i + 1,
        })),
    }));
  };

  // ========================================
  // REORDER STEPS
  // ========================================

  const moveStep = (
    index: number,
    direction: "UP" | "DOWN",
  ) => {
    setForm((prev) => {
      const steps = [...prev.afterEventSteps];

      const targetIndex =
        direction === "UP"
          ? index - 1
          : index + 1;

      if (
        targetIndex < 0 ||
        targetIndex >= steps.length
      ) {
        return prev;
      }

      [steps[index], steps[targetIndex]] = [
        steps[targetIndex],
        steps[index],
      ];

      return {
        ...prev,

        afterEventSteps: steps.map((step, i) => ({
          ...step,
          sortOrder: i + 1,
        })),
      };
    });
  };

  // ========================================
  // VALIDATE AND SAVE
  // ========================================

  const handleSave = async (
    e: FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    setError("");

    if (!form.afterEventPrivacyMessage.trim()) {
      setError("Privacy message is required.");
      return;
    }

    if (form.afterEventSteps.length === 0) {
      setError("Please add at least one step.");
      return;
    }

    const invalidIndex =
      form.afterEventSteps.findIndex(
        (step) =>
          !step.icon.trim() ||
          !step.title.trim() ||
          !step.description.trim(),
      );

    if (invalidIndex !== -1) {
      setError(
        `Please complete all fields in step ${invalidIndex + 1}.`,
      );

      return;
    }

    const payload: AfterEventForm = {
      afterEventPrivacyMessage:
        form.afterEventPrivacyMessage.trim(),

      afterEventSteps: form.afterEventSteps.map(
        (step, index) => ({
          icon: step.icon.trim(),
          title: step.title.trim(),
          description: step.description.trim(),
          sortOrder: index + 1,
        }),
      ),

      isActive: form.isActive,
    };

    await saveAfterEvent(payload);
  };

  // ========================================
  // ACTIVE / INACTIVE
  // ========================================

  const handleToggle = async () => {
    const nextStatus = !form.isActive;

    if (!isConfigured) {
      setForm((prev) => ({
        ...prev,
        isActive: nextStatus,
      }));

      return;
    }

    // Preserve unsaved form changes when toggling.
    const currentForm = form;

    const success = await toggleAfterEvent(
      nextStatus,
    );

    if (success) {
      setForm({
        ...currentForm,
        isActive: nextStatus,
      });
    }
  };

  // ========================================
  // DELETE CONFIGURATION
  // ========================================

  const handleDelete = async () => {
    const success = await deleteAfterEvent();

    if (success) {
      setForm(initialForm);
      setShowDelete(false);
      setError("");
    }
  };

  // ========================================
  // LOADING STATE
  // ========================================

  if (afterEventLoading) {
    return (
      <div className="flex min-h-60 items-center justify-center gap-2 text-gray-500">
        <Loader2
          size={24}
          className="animate-spin"
        />

        Loading After Event configuration...
      </div>
    );
  }

  // ========================================
  // ERROR STATE
  // ========================================

  if (afterEventError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
        <p className="text-sm">
          {afterEventError}
        </p>

        <button
          type="button"
          onClick={() => void fetchAfterEvent()}
          className="mt-3 text-sm font-semibold underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-black dark:text-white">
            After Event Configuration
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage what happens after an event or trip.
          </p>
        </div>

        <button
          type="button"
          title="Refresh configuration"
          disabled={afterEventActionLoading}
          onClick={() => {
            if (
              window.confirm(
                "Refresh configuration? Unsaved changes will be discarded.",
              )
            ) {
              void fetchAfterEvent();
            }
          }}
          className="rounded-lg border border-stroke p-2.5 hover:text-primary dark:border-strokedark"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {/* Global Information */}
      <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <Globe
          size={22}
          className="mt-0.5 shrink-0 text-primary"
        />

        <div>
          <p className="text-sm font-semibold text-primary">
            Global Configuration
          </p>

          <p className="mt-1 text-sm text-gray-500">
            This configuration applies to all events and
            trips. Only one global configuration is
            maintained.
          </p>
        </div>
      </div>

      {/* Validation Error */}
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="space-y-6"
      >
        <fieldset
          disabled={afterEventActionLoading}
          className="space-y-6"
        >

          {/* Status */}
          <div className="flex items-center justify-between gap-4 rounded-xl border border-stroke p-5 dark:border-strokedark">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-black dark:text-white">
                  Configuration Status
                </h3>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    !isConfigured
                      ? "bg-orange-100 text-orange-600"
                      : form.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {!isConfigured
                    ? "Not Configured"
                    : form.isActive
                      ? "Active"
                      : "Inactive"}
                </span>
              </div>

              <p className="mt-1 text-sm text-gray-500">
                Enable or disable the After Event section.
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-label="After Event status"
              aria-checked={form.isActive}
              onClick={() => void handleToggle()}
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                form.isActive
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                  form.isActive
                    ? "translate-x-5"
                    : ""
                }`}
              />
            </button>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">

            {/* Left Side: Configuration */}
            <div className="space-y-6">

              {/* Privacy Message */}
              <div className="rounded-xl border border-stroke p-5 dark:border-strokedark">

                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                    <ShieldCheck size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-black dark:text-white">
                      Privacy Message
                    </h3>

                    <p className="text-xs text-gray-500">
                      Display a privacy assurance to users.
                    </p>
                  </div>
                </div>

                <textarea
                  required
                  rows={3}
                  className={inputClass}
                  placeholder="🔒 Not mutual? Nobody is told. No awkward moments."
                  value={form.afterEventPrivacyMessage}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      afterEventPrivacyMessage:
                        e.target.value,
                    }))
                  }
                />
              </div>

              {/* After Event Steps */}
              <div className="rounded-xl border border-stroke p-5 dark:border-strokedark">

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                      <ListChecks size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-black dark:text-white">
                        After Event Steps
                      </h3>

                      <p className="text-xs text-gray-500">
                        {form.afterEventSteps.length} steps
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={addStep}
                    className="flex items-center gap-2 rounded-lg border border-primary px-3 py-2 text-sm font-medium text-primary hover:bg-primary/5"
                  >
                    <Plus size={17} />
                    Add Step
                  </button>
                </div>

                {/* Empty State */}
                {form.afterEventSteps.length === 0 && (
                  <div className="rounded-xl border-2 border-dashed border-gray-300 p-8 text-center dark:border-strokedark">
                    <ListChecks
                      size={36}
                      className="mx-auto mb-3 text-gray-400"
                    />

                    <p className="font-medium">
                      No Steps Added
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Add your first After Event step.
                    </p>

                    <button
                      type="button"
                      onClick={addStep}
                      className="mt-4 text-sm font-medium text-primary"
                    >
                      + Add First Step
                    </button>
                  </div>
                )}

                {/* Steps */}
                <div className="space-y-4">

                  {form.afterEventSteps.map(
                    (step, index) => (
                      <div
                        key={index}
                        className="overflow-hidden rounded-xl border border-stroke dark:border-strokedark"
                      >

                        {/* Step Header */}
                        <div className="flex items-center justify-between gap-2 bg-gray-50 px-4 py-3 dark:bg-meta-4">

                          <div className="flex items-center gap-2">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">
                              {index + 1}
                            </span>

                            <span className="text-sm font-medium">
                              Step {index + 1}
                            </span>
                          </div>

                          <div className="flex items-center gap-1">

                            <button
                              type="button"
                              title="Move up"
                              disabled={index === 0}
                              onClick={() =>
                                moveStep(index, "UP")
                              }
                              className="rounded-md p-2 hover:bg-gray-200 disabled:opacity-30 dark:hover:bg-boxdark"
                            >
                              <ArrowUp size={16} />
                            </button>

                            <button
                              type="button"
                              title="Move down"
                              disabled={
                                index ===
                                form.afterEventSteps
                                  .length - 1
                              }
                              onClick={() =>
                                moveStep(index, "DOWN")
                              }
                              className="rounded-md p-2 hover:bg-gray-200 disabled:opacity-30 dark:hover:bg-boxdark"
                            >
                              <ArrowDown size={16} />
                            </button>

                            <button
                              type="button"
                              title="Remove step"
                              onClick={() =>
                                removeStep(index)
                              }
                              className="rounded-md p-2 text-red-500 hover:bg-red-50"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>

                        {/* Step Form */}
                        <div className="space-y-4 p-4">

                          <div className="grid gap-4 sm:grid-cols-[90px_minmax(0,1fr)]">

                            <div>
                              <label className="mb-2 block text-sm font-medium">
                                Icon *
                              </label>

                              <input
                                required
                                className={`${inputClass} text-center`}
                                placeholder="🤝"
                                value={step.icon}
                                onChange={(e) =>
                                  updateStep(
                                    index,
                                    "icon",
                                    e.target.value,
                                  )
                                }
                              />
                            </div>

                            <div>
                              <label className="mb-2 block text-sm font-medium">
                                Title *
                              </label>

                              <input
                                required
                                className={inputClass}
                                placeholder="Meet in person"
                                value={step.title}
                                onChange={(e) =>
                                  updateStep(
                                    index,
                                    "title",
                                    e.target.value,
                                  )
                                }
                              />
                            </div>
                          </div>

                          <div>
                            <label className="mb-2 block text-sm font-medium">
                              Description *
                            </label>

                            <textarea
                              required
                              rows={2}
                              className={inputClass}
                              placeholder="Describe this step..."
                              value={step.description}
                              onChange={(e) =>
                                updateStep(
                                  index,
                                  "description",
                                  e.target.value,
                                )
                              }
                            />
                          </div>

                          <p className="text-xs text-gray-400">
                            Sort order: {index + 1}
                          </p>
                        </div>
                      </div>
                    ),
                  )}
                </div>

                {form.afterEventSteps.length > 0 && (
                  <button
                    type="button"
                    onClick={addStep}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 py-3 text-sm font-medium text-gray-500 hover:border-primary hover:text-primary dark:border-strokedark"
                  >
                    <Plus size={17} />
                    Add Another Step
                  </button>
                )}
              </div>
            </div>

            {/* Right Side: Live Preview */}
            <div className="xl:sticky xl:top-6">
              <AfterEventPreview form={form} />
            </div>
          </div>
        </fieldset>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stroke pt-5 dark:border-strokedark">

          {isConfigured ? (
            <button
              type="button"
              disabled={afterEventActionLoading}
              onClick={() => setShowDelete(true)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50 disabled:opacity-50"
            >
              <Trash2 size={17} />
              Delete Configuration
            </button>
          ) : (
            <div />
          )}

          <button
            type="submit"
            disabled={afterEventActionLoading}
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
          >
            {afterEventActionLoading ? (
              <Loader2
                size={17}
                className="animate-spin"
              />
            ) : (
              <Save size={17} />
            )}

            {afterEventActionLoading
              ? "Processing..."
              : isConfigured
                ? "Save Changes"
                : "Create Configuration"}
          </button>
        </div>
      </form>

      {/* Delete Confirmation */}
      {showDelete && (
        <DeleteConfirmModal
          title="Delete After Event Configuration?"
          description="This will delete the global privacy message and all After Event steps for all events and trips."
          loading={afterEventActionLoading}
          onClose={() => setShowDelete(false)}
          onConfirm={() => void handleDelete()}
        />
      )}
    </div>
  );
}