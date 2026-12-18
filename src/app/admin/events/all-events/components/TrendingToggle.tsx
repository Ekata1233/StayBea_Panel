"use client";

import { useState } from "react";

import {
  Loader2,
  TrendingUp,
} from "lucide-react";

import {
  updateEventTrending,
} from "../eventsApi";

interface Props {
  eventId: string;
  isTrending?: boolean;

  authHeaders?: HeadersInit;

  onUpdated: (
    eventId: string,
    value: boolean,
  ) => void;
}

export default function TrendingToggle({
  eventId,
  isTrending,
  authHeaders,
  onUpdated,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  async function handleToggle() {
    if (
      loading ||
      typeof isTrending !== "boolean"
    ) {
      return;
    }

    const nextValue = !isTrending;

    try {
      setLoading(true);
      setError(null);

      await updateEventTrending(
        eventId,
        nextValue,
        authHeaders,
      );

      onUpdated(eventId, nextValue);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update trending.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-w-[100px] space-y-1">

      <div className="flex items-center gap-2">

        <button
          type="button"
          role="switch"
          aria-label="Trending event"
          aria-checked={isTrending === true}
          disabled={
            loading ||
            typeof isTrending !== "boolean"
          }
          onClick={handleToggle}
          className={`
            relative inline-flex h-6 w-11
            shrink-0 items-center rounded-full
            transition-colors duration-200
            disabled:cursor-not-allowed
            disabled:opacity-60
            ${
              isTrending
                ? "bg-[#d75076]"
                : "bg-[#d8d5d0]"
            }
          `}
        >
          <span
            className={`
              flex h-5 w-5 items-center
              justify-center rounded-full
              bg-white shadow-sm
              transition-transform duration-200
              ${
                isTrending
                  ? "translate-x-[22px]"
                  : "translate-x-0.5"
              }
            `}
          >
            {loading && (
              <Loader2
                size={12}
                className="animate-spin text-[#b93f62]"
              />
            )}
          </span>
        </button>

        <span
          className={`
            text-xs font-semibold
            ${
              isTrending
                ? "text-[#b93f62]"
                : "text-[#85817d]"
            }
          `}
        >
          {typeof isTrending !== "boolean"
            ? "—"
            : isTrending
              ? "On"
              : "Off"}
        </span>
      </div>

      {isTrending && (
        <div className="flex items-center gap-1 text-[10px] font-semibold text-[#b93f62]">
          <TrendingUp size={11} />
          Trending
        </div>
      )}

      {error && (
        <p
          role="alert"
          className="max-w-[150px] text-[10px] text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}