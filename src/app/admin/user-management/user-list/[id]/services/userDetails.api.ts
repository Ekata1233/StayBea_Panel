import { API_BASE_URL } from "@/utils/api";

import type {
  UserDetailTab,
} from "../types/userOverview";

import type {
  ApiResponse,
  UserDetailsQuery,
} from "../types/userDetails";

export async function getUserDetails<T>(
  userId: string,
  type: UserDetailTab,
  query: UserDetailsQuery = {},
  signal?: AbortSignal,
  token?: string,
): Promise<T> {
  const params = new URLSearchParams();

  Object.entries(query).forEach(
    ([key, value]) => {
      if (
        value !== undefined &&
        value !== null &&
        value !== ""
      ) {
        params.set(key, String(value));
      }
    },
  );

  params.set("type", type);

  const response = await fetch(
    `${API_BASE_URL}/api/admin/users/details/${encodeURIComponent(
      userId,
    )}?${params.toString()}`,
    {
      method: "GET",

      headers: {
        Accept: "application/json",

        ...(token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {}),
      },

      cache: "no-store",
      signal,
    },
  );

  const result = (await response
    .json()
    .catch(() => null)) as ApiResponse<T> | null;

  if (
    !response.ok ||
    !result?.success ||
    result.data == null
  ) {
    throw new Error(
      result?.message ||
        `Request failed (${response.status})`,
    );
  }

  return result.data;
}