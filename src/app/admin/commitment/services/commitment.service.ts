import { API_BASE_URL } from "@/utils/api";

import type {
  ApiResponse,
  CommitmentDashboardData,
  CommitmentDetailsData,
  CommitmentRequestDetailsData,
} from "../types/commitment.types";

// ======================================================
// API CONFIGURATION
// ======================================================

const BASE_URL = API_BASE_URL.replace(/\/+$/, "");

const API_URL = BASE_URL.endsWith("/api")
  ? `${BASE_URL}/admin/commitment`
  : `${BASE_URL}/api/admin/commitment`;

// ======================================================
// COMMON GET REQUEST
// ======================================================

async function getData<T>(
  url: string,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(url, {
    method: "GET",

    cache: "no-store",

    credentials: "include",

    signal,

    headers: {
      Accept: "application/json",
    },
  });

  const result = (
    await response.json().catch(() => null)
  ) as ApiResponse<T> | null;

  if (!response.ok || !result?.success) {
    throw new Error(
      result?.message ||
        `Unable to fetch commitment data (${response.status})`,
    );
  }

  return result.data;
}

// ======================================================
// COMPLETE DASHBOARD
// ======================================================

export const getCommitmentDashboard = (
  page = 1,
  limit = 20,
  signal?: AbortSignal,
) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  return getData<CommitmentDashboardData>(
    `${API_URL}/get-all?${params.toString()}`,
    signal,
  );
};

// ======================================================
// EXCLUSIVE PAIR DETAILS
// ======================================================

export const getCommitmentDetails = (
  relationshipId: string,
  signal?: AbortSignal,
) => {
  return getData<CommitmentDetailsData>(
    `${API_URL}/${encodeURIComponent(relationshipId)}/get`,
    signal,
  );
};

// ======================================================
// EXCLUSIVITY REQUEST DETAILS
// ======================================================

export const getCommitmentRequestDetails = (
  proposalId: string,
  signal?: AbortSignal,
) => {
  return getData<CommitmentRequestDetailsData>(
    `${API_URL}/requests/${encodeURIComponent(proposalId)}/get`,
    signal,
  );
};