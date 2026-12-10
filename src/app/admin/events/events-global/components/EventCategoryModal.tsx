"use client";

import {
  useState,
  useEffect,
  type FormEvent,
} from "react";

import {
  X,
  ImagePlus,
  Loader2,
  Save,
} from "lucide-react";
import { EventCategory, EventCategoryForm, EventDurationType } from "@/types/eventsGlobal.types";
import { useEventsGlobal } from "@/context/EventsGlobalContext";



interface Props {
  category: EventCategory | null;
  onClose: () => void;
}

const inputClass =
  "w-full rounded-lg border border-stroke bg-transparent px-4 py-2.5 text-sm outline-none focus:border-primary dark:border-strokedark dark:text-white";

const labelClass =
  "mb-2 block text-sm font-medium text-black dark:text-white";

export default function EventCategoryModal({
  category,
  onClose,
}: Props) {
  const {
    createCategory,
    updateCategory,
    categoryActionLoading,
  } = useEventsGlobal();

  const [error, setError] = useState("");

  const [preview, setPreview] = useState(
    category?.imageUrl ?? "",
  );

  const [form, setForm] =
    useState<EventCategoryForm>({
      label: category?.label ?? "",
      value: category?.value ?? "",
      eventDurationType:
        category?.eventDurationType ?? "BOTH",
      description: category?.description ?? "",
      icon: category?.icon ?? "",
      sortOrder: category?.sortOrder ?? 0,
      isActive: category?.isActive ?? true,
      image: null,
    });

  // ========================================
  // IMAGE PREVIEW
  // ========================================

  useEffect(() => {
    if (!form.image) {
      setPreview(category?.imageUrl ?? "");
      return;
    }

    const objectUrl = URL.createObjectURL(
      form.image,
    );

    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [form.image, category?.imageUrl]);

  // ========================================
  // UPDATE FIELD
  // ========================================

  const updateField = <
    K extends keyof EventCategoryForm,
  >(
    key: K,
    value: EventCategoryForm[K],
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // ========================================
  // GENERATE CATEGORY VALUE
  // ========================================

  const handleLabelChange = (label: string) => {
    setForm((prev) => ({
      ...prev,
      label,
      value: category
        ? prev.value
        : label
            .trim()
            .toUpperCase()
            .replace(/[^A-Z0-9]+/g, "_")
            .replace(/^_|_$/g, ""),
    }));
  };

  // ========================================
  // IMAGE CHANGE
  // ========================================

  const handleImageChange = (file?: File) => {
    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG or WEBP image.");
      return;
    }

    setError("");
    updateField("image", file);
  };

  // ========================================
  // SUBMIT
  // ========================================

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    setError("");

    if (!form.label.trim() || !form.value.trim()) {
      setError("Category name and value are required.");
      return;
    }

    if (
      !Number.isInteger(form.sortOrder) ||
      form.sortOrder < 0
    ) {
      setError("Please enter a valid sort order.");
      return;
    }

    const success = category
      ? await updateCategory(category.id, form)
      : await createCategory(form);

    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-modal-title"
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl dark:bg-boxdark"
      >

        {/* Header */}
        <div className="flex items-start justify-between border-b border-stroke p-6 dark:border-strokedark">
          <div>
            <h2
              id="category-modal-title"
              className="text-xl font-semibold text-black dark:text-white"
            >
              {category
                ? "Edit Event Category"
                : "Create Event Category"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter the category information below.
            </p>
          </div>

          <button
            type="button"
            aria-label="Close modal"
            disabled={categoryActionLoading}
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-meta-4"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          <fieldset
            disabled={categoryActionLoading}
            className="space-y-5 p-6"
          >

            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Name and Value */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Category Name *
                </label>

                <input
                  required
                  className={inputClass}
                  placeholder="Trekking"
                  value={form.label}
                  onChange={(e) =>
                    handleLabelChange(e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>
                  Category Value *
                </label>

                <input
                  required
                  className={inputClass}
                  placeholder="TREKKING"
                  value={form.value}
                  onChange={(e) =>
                    updateField(
                      "value",
                      e.target.value.toUpperCase(),
                    )
                  }
                />
              </div>
            </div>

            {/* Event Duration */}
            <div>
              <label className={labelClass}>
                Event Duration Type *
              </label>

              <select
                className={inputClass}
                value={form.eventDurationType}
                onChange={(e) =>
                  updateField(
                    "eventDurationType",
                    e.target.value as EventDurationType,
                  )
                }
              >
                <option value="BOTH">
                  Both (Single & Multi Day)
                </option>

                <option value="SINGLE_DAY">
                  Single Day
                </option>

                <option value="MULTI_DAY">
                  Multi Day
                </option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className={labelClass}>
                Description
              </label>

              <textarea
                rows={3}
                className={inputClass}
                placeholder="Explore mountains and trails..."
                value={form.description}
                onChange={(e) =>
                  updateField(
                    "description",
                    e.target.value,
                  )
                }
              />
            </div>

            {/* Icon and Sort Order */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Icon / Emoji
                </label>

                <input
                  className={inputClass}
                  placeholder="🥾"
                  value={form.icon}
                  onChange={(e) =>
                    updateField("icon", e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>
                  Sort Order
                </label>

                <input
                  type="number"
                  min={0}
                  step={1}
                  required
                  className={inputClass}
                  value={form.sortOrder}
                  onChange={(e) =>
                    updateField(
                      "sortOrder",
                      Number(e.target.value),
                    )
                  }
                />
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label className={labelClass}>
                Category Image
              </label>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-5 hover:border-primary dark:border-strokedark">

                {preview ? (
                  <img
                    src={preview}
                    alt="Category preview"
                    className="mb-3 h-40 w-full rounded-lg object-cover"
                  />
                ) : (
                  <ImagePlus
                    size={36}
                    className="mb-3 text-gray-400"
                  />
                )}

                <span className="text-sm font-medium text-primary">
                  {preview
                    ? "Click to change image"
                    : "Click to upload image"}
                </span>

                <span className="mt-1 text-xs text-gray-500">
                  JPG, PNG or WEBP
                </span>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) =>
                    handleImageChange(
                      e.target.files?.[0],
                    )
                  }
                />
              </label>

              {form.image && (
                <button
                  type="button"
                  onClick={() =>
                    updateField("image", null)
                  }
                  className="mt-2 text-xs text-red-500"
                >
                  Remove selected image
                </button>
              )}
            </div>

            {/* Active Status */}
            <div className="flex items-center justify-between rounded-xl border border-stroke p-4 dark:border-strokedark">
              <div>
                <p className="text-sm font-medium">
                  Active Category
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Make this category available to users.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-label="Active category"
                aria-checked={form.isActive}
                onClick={() =>
                  updateField(
                    "isActive",
                    !form.isActive,
                  )
                }
                className={`relative h-6 w-11 rounded-full transition ${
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
          </fieldset>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-stroke p-6 dark:border-strokedark">
            <button
              type="button"
              disabled={categoryActionLoading}
              onClick={onClose}
              className="rounded-lg border border-stroke px-5 py-2.5 text-sm dark:border-strokedark"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={categoryActionLoading}
              className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50"
            >
              {categoryActionLoading ? (
                <Loader2
                  size={16}
                  className="animate-spin"
                />
              ) : (
                <Save size={16} />
              )}

              {categoryActionLoading
                ? "Saving..."
                : category
                  ? "Save Changes"
                  : "Create Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}