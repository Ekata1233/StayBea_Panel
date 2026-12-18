"use client";

import { useEffect, useState } from "react";

import {
  getOrganizerAgreements,
  getOrganizerAgreementDetails,
} from "../services/organizerAgreement.service";

import type {
  AgreementFilter,
  OrganizerAgreementListData,
  OrganizerAgreementDetails,
} from "../types/organizerAgreement.types";

// ==========================================
// GET ALL AGREEMENTS HOOK
// ==========================================

export function useOrganizerAgreements(
  page: number,
  limit: number,
  status: AgreementFilter,
  search: string,
) {
  const [data, setData] =
    useState<OrganizerAgreementListData | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getOrganizerAgreements(
          { page, limit, status, search },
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
              : "Failed to fetch agreements",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, [page, limit, status, search, refreshKey]);

  return {
    data,
    loading,
    error,
    refetch: () => setRefreshKey((prev) => prev + 1),
  };
}

// ==========================================
// AGREEMENT DETAILS HOOK
// ==========================================

export function useOrganizerAgreementDetails(
  agreementId: string,
) {
  const [data, setData] =
    useState<OrganizerAgreementDetails | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!agreementId) return;

    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const result =
          await getOrganizerAgreementDetails(
            agreementId,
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
              : "Failed to fetch agreement details",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, [agreementId, refreshKey]);

  return {
    data,
    loading,
    error,
    refetch: () => setRefreshKey((prev) => prev + 1),
  };
}