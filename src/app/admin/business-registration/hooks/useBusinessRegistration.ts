"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getBusinessRegistrations,
  getBusinessRegistrationDetails,
} from "../services/businessRegistration.service";

import type {
  RegistrationFilter,
  DocumentTypeFilter,
  RegistrationListData,
  RegistrationDetails,
} from "../types/businessRegistration.types";

// ==========================================
// COMMON FETCH HOOK
// ==========================================

function useRequest<T>(
  loader: (signal: AbortSignal) => Promise<T>,
) {
  const [data, setData] = useState<T | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);

  const refetch = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);

        const result = await loader(
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setData(result);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => controller.abort();
  }, [loader, refreshKey]);

  return {
    data,
    loading,
    error,
    refetch,
  };
}

// ==========================================
// REGISTRATION LIST HOOK
// ==========================================

export function useBusinessRegistrations(
  page: number,
  limit: number,
  status: RegistrationFilter,
  documentType: DocumentTypeFilter,
  search: string,
) {
  const loader = useCallback(
    (signal: AbortSignal) =>
      getBusinessRegistrations(
        {
          page,
          limit,
          status,
          documentType,
          search,
        },
        signal,
      ),
    [page, limit, status, documentType, search],
  );

  return useRequest<RegistrationListData>(loader);
}

// ==========================================
// REGISTRATION DETAILS HOOK
// ==========================================

export function useBusinessRegistrationDetails(
  documentId: string,
) {
  const loader = useCallback(
    (signal: AbortSignal) =>
      getBusinessRegistrationDetails(
        documentId,
        signal,
      ),
    [documentId],
  );

  return useRequest<RegistrationDetails>(loader);
}