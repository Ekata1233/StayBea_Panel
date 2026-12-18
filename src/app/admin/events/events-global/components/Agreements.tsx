"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  FileText,
  Save,
  RotateCcw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  Clock3,
  Info,
  RefreshCw,
  X,
  Braces,
} from "lucide-react";

import AgreementEditor from "./AgreementEditor";



import type {
  PartnerAgreement,
  AgreementNotification,
  AgreementsProps,
} from "@/types/eventsGlobal.types";
import { getApiError, getPartnerAgreement, savePartnerAgreement } from "../services/eventsGlobal.service";

// ==========================================
// DATE FORMATTER
// ==========================================

function formatDate(
  value?: string | null,
) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}

// ==========================================
// DEFAULT AGREEMENT
// ==========================================

const DEFAULT_TITLE =
  "Welvors Partner Agreement";

const DEFAULT_CONTENT =
  "<h1>Welvors Partner Agreement</h1>" +
  "<p>Between Infynod Tech Pvt Ltd (operator of Welvors) and <strong>{{partnerLegalName}}</strong>.</p>";

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Agreements({
  isActive,
}: AgreementsProps) {
  const [agreement, setAgreement] =
    useState<PartnerAgreement | null>(null);

  const [title, setTitle] =
    useState(DEFAULT_TITLE);

  const [content, setContent] =
    useState(DEFAULT_CONTENT);

  const [agreementActive, setAgreementActive] =
    useState(true);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [loaded, setLoaded] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const [notification, setNotification] =
    useState<AgreementNotification | null>(
      null,
    );

  // ========================================
  // FETCH EXISTING AGREEMENT
  // ========================================

  const fetchAgreement = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);
        setError(null);

        const data =
          await getPartnerAgreement(signal);

        if (signal?.aborted) return;

        setAgreement(data);

        if (data) {
          setTitle(data.title);

          setContent(data.content);

          setAgreementActive(data.isActive);
        } else {
          setTitle(DEFAULT_TITLE);

          setContent(DEFAULT_CONTENT);

          setAgreementActive(true);
        }

        setLoaded(true);
      } catch (error) {
        if (signal?.aborted) return;

        setError(getApiError(error));
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [],
  );

  // ========================================
  // LOAD ONLY WHEN AGREEMENT TAB IS OPENED
  // ========================================

  useEffect(() => {
    if (!isActive || loaded) return;

    const controller =
      new AbortController();

    void fetchAgreement(controller.signal);

    return () => controller.abort();
  }, [
    isActive,
    loaded,
    fetchAgreement,
  ]);

  // ========================================
  // NOTIFICATION AUTO CLOSE
  // ========================================

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [notification]);

  // ========================================
  // CHECK UNSAVED CHANGES
  // ========================================

  const hasChanges = agreement
    ? title !== agreement.title ||
      content !== agreement.content ||
      agreementActive !== agreement.isActive
    : true;

  // ========================================
  // PARTNER PLACEHOLDER
  // ========================================

  const hasPartnerPlaceholder =
    content.includes("{{partnerLegalName}}");

  // ========================================
  // SAVE AGREEMENT
  // ========================================

  const handleSave = async () => {
    if (saving) return;

    if (!title.trim()) {
      setNotification({
        type: "error",
        message: "Agreement title is required",
      });

      return;
    }

    const plainText = new DOMParser()
      .parseFromString(content, "text/html")
      .body.textContent?.trim();

    if (!plainText) {
      setNotification({
        type: "error",
        message: "Agreement content is required",
      });

      return;
    }

    if (!hasPartnerPlaceholder) {
      setNotification({
        type: "error",
        message:
          "Please insert the partner legal name placeholder",
      });

      return;
    }

    try {
      setSaving(true);

      const result =
        await savePartnerAgreement({
          title: title.trim(),

          content,

          isActive: agreementActive,
        });

      // Use saved API data when available.
      // Otherwise fetch the latest saved agreement.

      const savedAgreement =
        result.data ??
        (await getPartnerAgreement());

      if (!savedAgreement) {
        throw new Error(
          "Agreement saved, but unable to fetch the updated record",
        );
      }

      setAgreement(savedAgreement);

      setTitle(savedAgreement.title);

      setContent(savedAgreement.content);

      setAgreementActive(
        savedAgreement.isActive,
      );

      setNotification({
        type: "success",

        message:
          result.message ||
          "Agreement saved successfully",
      });
    } catch (error) {
      setNotification({
        type: "error",

        message: getApiError(error),
      });
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // RESET UNSAVED CHANGES
  // ========================================

  const handleReset = () => {
    setTitle(
      agreement?.title || DEFAULT_TITLE,
    );

    setContent(
      agreement?.content || DEFAULT_CONTENT,
    );

    setAgreementActive(
      agreement?.isActive ?? true,
    );
  };

  // ========================================
  // LOADING STATE
  // ========================================

  if (loading) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center gap-3">
        <Loader2
          size={28}
          className="animate-spin text-primary"
        />

        <p className="text-sm text-gray-500">
          Loading partner agreement...
        </p>
      </div>
    );
  }

  // ========================================
  // ERROR STATE
  // ========================================

  if (error) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
          <AlertCircle size={24} />
        </div>

        <h3 className="font-semibold text-black dark:text-white">
          Unable to load agreement
        </h3>

        <p className="max-w-sm text-sm text-gray-500">
          {error}
        </p>

        <button
          type="button"
          onClick={() => void fetchAgreement()}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          <RefreshCw size={15} />

          Try again
        </button>
      </div>
    );
  }

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div className="space-y-5">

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
              size={20}
              className="shrink-0"
            />
          ) : (
            <AlertCircle
              size={20}
              className="shrink-0"
            />
          )}

          <p className="flex-1 text-sm font-medium">
            {notification.message}
          </p>

          <button
            type="button"
            aria-label="Close notification"
            onClick={() =>
              setNotification(null)
            }
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Section Header */}

      <div className="flex flex-wrap items-start justify-between gap-4">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText size={22} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-black dark:text-white">
              Partner Agreement
            </h2>

            <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
              Manage the agreement issued to event organizers.
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
            !agreement
              ? "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300"
              : agreement.isActive
                ? "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              !agreement
                ? "bg-gray-400"
                : agreement.isActive
                  ? "bg-green-500"
                  : "bg-red-500"
            }`}
          />

          {!agreement
            ? "Not created"
            : agreement.isActive
              ? "Active"
              : "Inactive"}
        </span>
      </div>

      {/* Agreement Information */}

      {agreement && (
        <div className="grid grid-cols-1 gap-3 rounded-lg border border-stroke bg-gray-50/70 p-3 sm:grid-cols-3 dark:border-strokedark dark:bg-white/[0.02]">

          <div className="flex items-center gap-2.5">
            <CalendarDays
              size={17}
              className="shrink-0 text-gray-400"
            />

            <div>
              <p className="text-[11px] text-gray-500">
                Created on
              </p>

              <p className="mt-0.5 text-xs font-medium text-black dark:text-white">
                {formatDate(agreement.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock3
              size={17}
              className="shrink-0 text-gray-400"
            />

            <div>
              <p className="text-[11px] text-gray-500">
                Last updated
              </p>

              <p className="mt-0.5 text-xs font-medium text-black dark:text-white">
                {formatDate(agreement.updatedAt)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <FileText
              size={17}
              className="shrink-0 text-gray-400"
            />

            <div>
              <p className="text-[11px] text-gray-500">
                Agreement type
              </p>

              <p className="mt-0.5 text-xs font-medium text-black dark:text-white">
                Organizer Agreement
              </p>
            </div>
          </div>
        </div>
      )}

      {/* First Time Creation Notice */}

      {!agreement && (
        <div className="flex items-start gap-2.5 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
          <Info
            size={18}
            className="mt-0.5 shrink-0"
          />

          <p>
            No partner agreement has been created.
            Create your first agreement below.
          </p>
        </div>
      )}

      {/* Agreement Title */}

      <div>
        <label
          htmlFor="agreement-title"
          className="mb-2 block text-sm font-medium text-black dark:text-white"
        >
          Agreement Title

          <span className="ml-1 text-red-500">
            *
          </span>
        </label>

        <input
          id="agreement-title"
          type="text"
          value={title}
          disabled={saving}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          placeholder="Enter agreement title"
          className="h-11 w-full rounded-lg border border-stroke bg-transparent px-4 text-sm text-black outline-none transition focus:border-primary disabled:opacity-60 dark:border-strokedark dark:text-white dark:focus:border-primary"
        />
      </div>

      {/* Agreement Content */}

      <div className="space-y-2">

        <div className="flex flex-wrap items-center justify-between gap-2">

          <label className="text-sm font-medium text-black dark:text-white">
            Agreement Content

            <span className="ml-1 text-red-500">
              *
            </span>
          </label>

          {hasChanges && agreement && (
            <span className="text-xs font-medium text-amber-600">
              Unsaved changes
            </span>
          )}
        </div>

        <AgreementEditor
          content={content}
          onChange={setContent}
          disabled={saving}
        />
      </div>

      {/* Dynamic Placeholder Information */}

      <div className="flex flex-wrap items-start gap-3 rounded-lg border border-stroke p-3 dark:border-strokedark">

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Braces size={17} />
        </div>

        <div className="min-w-0 flex-1">

          <p className="text-xs font-semibold text-black dark:text-white">
            Dynamic Partner Name
          </p>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            The placeholder is automatically replaced
            with the organizer&apos;s registered business
            legal name when generating the agreement.
          </p>

          <code className="mt-2 inline-block rounded bg-gray-100 px-2 py-1 text-xs text-primary dark:bg-white/10">
            {"{{partnerLegalName}}"}
          </code>
        </div>

        {hasPartnerPlaceholder ? (
          <span className="flex items-center gap-1 text-xs font-medium text-green-600">
            <CheckCircle2 size={14} />

            Added
          </span>
        ) : (
          <span className="flex items-center gap-1 text-xs font-medium text-amber-600">
            <AlertCircle size={14} />

            Missing
          </span>
        )}
      </div>

      {/* Agreement Active Toggle */}

      <div className="flex items-center justify-between gap-4 rounded-lg border border-stroke p-4 dark:border-strokedark">

        <div>
          <h3 className="text-sm font-medium text-black dark:text-white">
            Agreement Active
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Enable this agreement for new organizer
            agreement generation.
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-label="Agreement active"
          aria-checked={agreementActive}
          disabled={saving}
          onClick={() =>
            setAgreementActive((prev) => !prev)
          }
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:opacity-50 ${
            agreementActive
              ? "bg-primary"
              : "bg-gray-300 dark:bg-gray-600"
          }`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
              agreementActive
                ? "translate-x-[22px]"
                : "translate-x-0.5"
            }`}
            style={{ left: 0 }}
          />
        </button>
      </div>

      {/* Footer Actions */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stroke pt-4 dark:border-strokedark">

        <p className="text-xs text-gray-500">
          {agreement
            ? "Changes apply to newly generated agreements."
            : "Create the agreement to make it available to organizers."}
        </p>

        <div className="flex items-center gap-2.5">

          <button
            type="button"
            disabled={saving || !hasChanges}
            onClick={handleReset}
            className="flex h-10 items-center gap-2 rounded-lg border border-stroke px-4 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-strokedark dark:text-gray-300 dark:hover:bg-white/5"
          >
            <RotateCcw size={15} />

            Reset
          </button>

          <button
            type="button"
            disabled={saving || !hasChanges}
            onClick={() => void handleSave()}
            className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-white transition hover:bg-opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? (
              <Loader2
                size={16}
                className="animate-spin"
              />
            ) : (
              <Save size={16} />
            )}

            {saving
              ? "Saving..."
              : agreement
                ? "Save Changes"
                : "Create Agreement"}
          </button>
        </div>
      </div>
    </div>
  );
}