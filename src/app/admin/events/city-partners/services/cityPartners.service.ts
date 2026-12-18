import axios from "axios";

import { API_BASE_URL } from "@/utils/api";

import type {
  Organizer,
  OrganizerQuery,
  StatusFilters,
  OrganizersData,
  OrganizersApiResponse,
} from "../types/cityPartners.types";

const organizerApi = axios.create({
  baseURL: API_BASE_URL.replace(/\/+$/, ""),
  timeout: 30000,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// ==========================================
// GET API ERROR
// ==========================================

export function getOrganizerApiError(
  error: unknown,
): string {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }

    if (error.response?.status === 401) {
      return "Your session has expired. Please login again.";
    }

    if (error.response?.status === 403) {
      return "You do not have permission to view organizers.";
    }

    return error.message || "Unable to fetch organizers.";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

// ==========================================
// GET ORGANIZERS PAGE
// ==========================================

export async function getOrganizersApi(
  query: OrganizerQuery = {},
  signal?: AbortSignal,
): Promise<OrganizersData> {
  const response =
    await organizerApi.get<OrganizersApiResponse>(
      "/api/admin/organizers/get-all",
      {
        params: {
          page: query.page ?? 1,
          limit: query.limit ?? 50,
          search: query.search?.trim() || undefined,
          status: query.status || undefined,
          accountStatus: query.accountStatus || undefined,
          sortBy: query.sortBy,
        },
        signal,
      },
    );

  if (!response.data.success || !response.data.data) {
    throw new Error(
      response.data.message ||
        "Unable to fetch organizers.",
    );
  }

  return response.data.data;
}

// ==========================================
// GET ALL ORGANIZERS ACROSS ALL PAGES
// ==========================================

export async function getAllOrganizersApi(
  filters: StatusFilters,
  signal?: AbortSignal,
) {
  const firstPage = await getOrganizersApi(
    {
      page: 1,
      ...filters,
    },
    signal,
  );

  const organizers: Organizer[] = [
    ...firstPage.items,
  ];

  const totalPages =
    firstPage.pagination.totalPages;

  for (let page = 2; page <= totalPages; page++) {
    const response = await getOrganizersApi(
      {
        page,
        ...filters,
      },
      signal,
    );

    organizers.push(...response.items);
  }

  // Remove duplicate records

  const uniqueOrganizers = Array.from(
    new Map(
      organizers.map((organizer) => [
        organizer.businessId,
        organizer,
      ]),
    ).values(),
  );

  return {
    summary: firstPage.summary,
    organizers: uniqueOrganizers,
  };
}