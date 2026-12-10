"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  getUserDetails,
} from "../services/userDetails.api";

import type {
  UserDetailsQuery,
} from "../types/userDetails";

import type {
  UserDetailTab,
} from "../types/userOverview";

export function useUserDetails<T>(
  userId: string,
  type: UserDetailTab,
  query: UserDetailsQuery = {},
  token?: string,
  enabled = true,
) {
  const [data, setData] =
    useState<T | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [refreshKey, setRefreshKey] =
    useState(0);

  const queryKey = JSON.stringify(query);

  useEffect(() => {
    if (!userId || !enabled) {
      setData(null);
      setLoading(false);
      return;
    }

    const controller =
      new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        setData(null);

        const result =
          await getUserDetails<T>(
            userId,
            type,
            JSON.parse(queryKey),
            controller.signal,
            token,
          );

        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (err: unknown) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchData();

    return () => controller.abort();
  }, [
    userId,
    type,
    queryKey,
    refreshKey,
    token,
    enabled,
  ]);

  const refresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return {
    data,
    loading,
    error,
    refresh,
  };
}