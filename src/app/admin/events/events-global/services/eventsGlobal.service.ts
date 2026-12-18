import axios from "axios";
import { API_BASE_URL } from "@/utils/api";
import type { AfterEvent, AfterEventForm, ApiResponse, CategoryListData, CategoryQuery, EventCategory, EventCategoryForm, PartnerAgreement, PartnerAgreementResponse, SavePartnerAgreementPayload } from "@/types/eventsGlobal.types";

const api = axios.create({ baseURL: API_BASE_URL.replace(/\/+$/, ""), timeout: 30000 });
const CATEGORY_URL = "/api/event-partner/event-categories";
const AFTER_EVENT_URL = "/api/admin/event-after";
const AGREEMENT_URL = "/api/admin/partner-agreement";

export const getApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) return error.response?.data?.message || error.message || "Something went wrong";
  if (error instanceof Error) return error.message;
  return "Something went wrong";
};

const buildCategoryFormData = (values: EventCategoryForm): FormData => {
  const formData = new FormData();
  formData.append("label", values.label.trim());
  formData.append("value", values.value.trim());
  formData.append("eventDurationType", values.eventDurationType);
  formData.append("description", values.description.trim());
  formData.append("icon", values.icon.trim());
  formData.append("sortOrder", String(values.sortOrder));
  formData.append("isActive", String(values.isActive));
  if (values.image) formData.append("image", values.image);
  return formData;
};
export const getEventCategoriesApi = async (params: CategoryQuery, signal?: AbortSignal) => {
  const response = await api.get<ApiResponse<EventCategory[] | CategoryListData>>(`${CATEGORY_URL}/get`, { params, signal });
  const result = response.data;
  const data = result.data;
  const categories = Array.isArray(data) ? data : data.categories ?? data.items;
  if (!Array.isArray(categories)) throw new Error("Invalid category API response");
  const pagination = result.pagination ?? (!Array.isArray(data) ? data.pagination : undefined);
  return { categories, pagination: pagination ?? { page: params.page, limit: params.limit, total: categories.length, totalPages: 1 } };
};
export const getEventCategoryByIdApi = async (id: string) => (await api.get<ApiResponse<EventCategory>>(`${CATEGORY_URL}/${id}/get`)).data.data;
export const createEventCategoryApi = async (values: EventCategoryForm) => (await api.post(`${CATEGORY_URL}/create`, buildCategoryFormData(values))).data;
export const updateEventCategoryApi = async (id: string, values: EventCategoryForm) => (await api.patch(`${CATEGORY_URL}/${id}/update`, buildCategoryFormData(values))).data;
export const deleteEventCategoryApi = async (id: string) => (await api.delete(`${CATEGORY_URL}/${id}/delete`)).data;
export const getAfterEventApi = async (signal?: AbortSignal) => (await api.get<ApiResponse<AfterEvent>>(`${AFTER_EVENT_URL}/get`, { signal })).data.data;
export const updateAfterEventApi = async (values: AfterEventForm) => (await api.patch(`${AFTER_EVENT_URL}/update`, values)).data;
export const toggleAfterEventApi = async (isActive: boolean) => (await api.patch(`${AFTER_EVENT_URL}/toggle`, { isActive })).data;
export const deleteAfterEventApi = async () => (await api.delete(`${AFTER_EVENT_URL}/delete`)).data;

export const getPartnerAgreement = async (signal?: AbortSignal): Promise<PartnerAgreement | null> => {
  const response = await api.get<PartnerAgreementResponse>(`${AGREEMENT_URL}/get`, { signal });
  if (!response.data.success) throw new Error(response.data.message || "Unable to fetch partner agreement");
  return response.data.data ?? null;
};
export const savePartnerAgreement = async (values: SavePartnerAgreementPayload): Promise<PartnerAgreementResponse> => {
  const response = await api.patch<PartnerAgreementResponse>(`${AGREEMENT_URL}/create`, { title: values.title.trim(), content: values.content, isActive: values.isActive });
  if (!response.data.success) throw new Error(response.data.message || "Unable to save partner agreement");
  return response.data;
};
