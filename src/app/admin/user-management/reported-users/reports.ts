import { API_BASE_URL } from "@/utils/api";
export const route = "/admin/user-management/reported-users";
const base =
  API_BASE_URL.replace(/\/+$/, "").replace(/\/api$/, "") + "/api/admin/reports";
export const statuses = [
  "PENDING",
  "UNDER_REVIEW",
  "VERIFIED",
  "REJECTED",
] as const;
export type Status = (typeof statuses)[number];
export type Member = {
  id: string;
  fullName: string | null;
  photo: string | null;
  email: string | null;
  phoneNumber: string | null;
};
export type Report = {
  id: string;
  reporterId: string;
  reportedId: string;
  reporter: Member | null;
  reportedUser: Member | null;
  reason: string | null;
  description: string | null;
  status: Status;
  alsoBlock: boolean;
  createdAt: string;
  updatedAt: string;
  reviewedAt: string | null;
  reviewedBy: string | null;
  adminNote: string | null;
};
type List = {
  data: Report[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
async function request<T>(path: string, options: RequestInit): Promise<T> {
  const res = await fetch(base + path, {
    credentials: "include",
    cache: "no-store",
    ...options,
  });
  const result =
    res.status === 204 ? { success: true } : await res.json().catch(() => null);
  if (!res.ok || !result?.success)
    throw new Error(
      result?.message || "Report request failed (" + res.status + ").",
    );
  return result;
}
export async function listReports(page: number, signal: AbortSignal) {
  const result = await request<List>("?page=" + page + "&limit=20", { signal });
  if (!Array.isArray(result.data) || !result.pagination)
    throw new Error("Invalid reports response.");
  return result;
}
export async function getReport(id: string, signal: AbortSignal) {
  const result = await request<{ data: Report }>("/" + encodeURIComponent(id), {
    signal,
  });
  if (result.data?.id !== id) throw new Error("Report unavailable.");
  return result.data;
}
export function reviewReport(id: string, status: Status, adminNote: string) {
  return request("/" + encodeURIComponent(id) + "/review", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, adminNote }),
  });
}
