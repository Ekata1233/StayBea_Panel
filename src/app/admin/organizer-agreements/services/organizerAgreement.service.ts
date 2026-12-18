import { API_BASE_URL } from "@/utils/api";

import type {
  ApiResponse,
  GetAgreementsParams,
  OrganizerAgreementListData,
  OrganizerAgreementDetails,
  ReviewAgreementPayload,
} from "../types/organizerAgreement.types";

// ==========================================
// API CONFIGURATION
// ==========================================

const BASE_URL = `${API_BASE_URL
  .replace(/\/+$/, "")
  .replace(/\/api$/, "")}/api/admin/organizer-agreements`;

// ==========================================
// COMMON API REQUEST
// ==========================================

async function request<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const token = localStorage.getItem("token");

  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (options.body) {
    headers.set(
      "Content-Type",
      "application/json",
    );
  }

  if (token) {
    headers.set(
      "Authorization",
      `Bearer ${token}`,
    );
  }

  console.log("[AGREEMENT API] URL:", url);

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });

  console.log(
    "[AGREEMENT API] Status:",
    response.status,
  );

  const contentType =
    response.headers.get("content-type") || "";

  if (!contentType.includes("application/json")) {
    throw new Error(
      `Invalid API response (HTTP ${response.status})`,
    );
  }

  const result: ApiResponse<T> =
    await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ||
        `Request failed (${response.status})`,
    );
  }

  return result.data;
}

// ==========================================
// GET ALL ORGANIZER AGREEMENTS
// ==========================================

export async function getOrganizerAgreements(
  params: GetAgreementsParams,
  signal?: AbortSignal,
): Promise<OrganizerAgreementListData> {
  const query = new URLSearchParams();

  query.set("page", String(params.page));
  query.set("limit", String(params.limit));

  if (
    params.status &&
    params.status !== "ALL"
  ) {
    query.set("status", params.status);
  }

  if (params.search?.trim()) {
    query.set("search", params.search.trim());
  }

  return request<OrganizerAgreementListData>(
    `${BASE_URL}/get-all?${query.toString()}`,
    {
      method: "GET",
      signal,
    },
  );
}

// ==========================================
// GET ORGANIZER AGREEMENT DETAILS
// ==========================================

export async function getOrganizerAgreementDetails(
  agreementId: string,
  signal?: AbortSignal,
): Promise<OrganizerAgreementDetails> {
  return request<OrganizerAgreementDetails>(
    `${BASE_URL}/${encodeURIComponent(agreementId)}/get`,
    {
      method: "GET",
      signal,
    },
  );
}

// ==========================================
// REVIEW ORGANIZER AGREEMENT
// ==========================================

export async function reviewOrganizerAgreement(
  agreementId: string,
  payload: ReviewAgreementPayload,
) {
  return request<unknown>(
    `${BASE_URL}/${encodeURIComponent(agreementId)}/review`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );
}