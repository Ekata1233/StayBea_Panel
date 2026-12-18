import { API_BASE_URL } from "@/utils/api";

import type {
  ApiResponse,
  GetRegistrationParams,
  RegistrationListData,
  RegistrationDetails,
  ReviewRegistrationPayload,
} from "../types/businessRegistration.types";

// ==========================================
// API CONFIGURATION
// ==========================================

const BASE_URL = `${API_BASE_URL
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/api$/, "")}/api/admin/business-registration`;

// ==========================================
// COMMON REQUEST
// ==========================================

async function request<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (options.body) {
    headers.set("Content-Type", "application/json");
  }

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
    cache: "no-store",
  });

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
// GET ALL REGISTRATION DOCUMENTS
// ==========================================

export async function getBusinessRegistrations(
  params: GetRegistrationParams,
  signal?: AbortSignal,
): Promise<RegistrationListData> {
  const query = new URLSearchParams();

  query.set("page", String(params.page));
  query.set("limit", String(params.limit));

  if (params.status && params.status !== "ALL") {
    query.set("status", params.status);
  }

  if (
    params.documentType &&
    params.documentType !== "ALL"
  ) {
    query.set("documentType", params.documentType);
  }

  if (params.search?.trim()) {
    query.set("search", params.search.trim());
  }

  return request<RegistrationListData>(
    `${BASE_URL}/get-all?${query.toString()}`,
    {
      method: "GET",
      signal,
    },
  );
}

// ==========================================
// GET REGISTRATION DETAILS
// ==========================================

export async function getBusinessRegistrationDetails(
  documentId: string,
  signal?: AbortSignal,
): Promise<RegistrationDetails> {
  return request<RegistrationDetails>(
    `${BASE_URL}/${encodeURIComponent(documentId)}/get`,
    {
      method: "GET",
      signal,
    },
  );
}

// ==========================================
// REVIEW REGISTRATION DOCUMENT
// ==========================================

export async function reviewBusinessRegistration(
  documentId: string,
  payload: ReviewRegistrationPayload,
): Promise<unknown> {
  return request<unknown>(
    `${BASE_URL}/${encodeURIComponent(documentId)}/review`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );
}