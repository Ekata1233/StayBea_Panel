import axios from "axios";

import { API_BASE_URL } from "@/utils/api";
import { AfterEvent, AfterEventForm, ApiResponse, CategoryListData, CategoryQuery, EventCategory, EventCategoryForm } from "@/types/eventsGlobal.types";



// ==========================================
// AXIOS INSTANCE
// ==========================================

const api = axios.create({
  baseURL: API_BASE_URL.replace(/\/+$/, ""),
  timeout: 30000,
});

const CATEGORY_URL =
  "/api/event-partner/event-categories";

const AFTER_EVENT_URL =
  "/api/admin/event-after";

// ==========================================
// ERROR HANDLER
// ==========================================

export const getApiError = (
  error: unknown,
): string => {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      error.message ||
      "Something went wrong"
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong";
};

// ==========================================
// FORM DATA
// ==========================================

const buildCategoryFormData = (
  values: EventCategoryForm,
): FormData => {
  const formData = new FormData();

  formData.append("label", values.label.trim());
  formData.append("value", values.value.trim());

  formData.append(
    "eventDurationType",
    values.eventDurationType,
  );

  formData.append(
    "description",
    values.description.trim(),
  );

  formData.append("icon", values.icon.trim());

  formData.append(
    "sortOrder",
    String(values.sortOrder),
  );

  formData.append(
    "isActive",
    String(values.isActive),
  );

  if (values.image) {
    formData.append("image", values.image);
  }

  return formData;
};

// ==========================================
// GET ALL CATEGORIES
// ==========================================

export const getEventCategoriesApi = async (
  params: CategoryQuery,
  signal?: AbortSignal,
) => {
  const response = await api.get<
    ApiResponse<EventCategory[] | CategoryListData>
  >(`${CATEGORY_URL}/get`, {
    params,
    signal,
  });

  const result = response.data;
  const data = result.data;

  const categories = Array.isArray(data)
    ? data
    : data.categories ?? data.items;

  if (!Array.isArray(categories)) {
    throw new Error("Invalid category API response");
  }

  const pagination =
    result.pagination ??
    (!Array.isArray(data)
      ? data.pagination
      : undefined);

  return {
    categories,
    pagination: pagination ?? {
      page: params.page,
      limit: params.limit,
      total: categories.length,
      totalPages: 1,
    },
  };
};

// ==========================================
// GET CATEGORY BY ID
// ==========================================

export const getEventCategoryByIdApi = async (
  id: string,
) => {
  const response = await api.get<
    ApiResponse<EventCategory>
  >(`${CATEGORY_URL}/${id}/get`);

  return response.data.data;
};

// ==========================================
// CREATE CATEGORY
// ==========================================

export const createEventCategoryApi = async (
  values: EventCategoryForm,
) => {
  const response = await api.post(
    `${CATEGORY_URL}/create`,
    buildCategoryFormData(values),
  );

  return response.data;
};

// ==========================================
// UPDATE CATEGORY
// ==========================================

export const updateEventCategoryApi = async (
  id: string,
  values: EventCategoryForm,
) => {
  const response = await api.patch(
    `${CATEGORY_URL}/${id}/update`,
    buildCategoryFormData(values),
  );

  return response.data;
};

// ==========================================
// DELETE CATEGORY
// ==========================================

export const deleteEventCategoryApi = async (
  id: string,
) => {
  const response = await api.delete(
    `${CATEGORY_URL}/${id}/delete`,
  );

  return response.data;
};

// ==========================================
// GET AFTER EVENT
// ==========================================

export const getAfterEventApi = async (
  signal?: AbortSignal,
) => {
  const response = await api.get<
    ApiResponse<AfterEvent>
  >(`${AFTER_EVENT_URL}/get`, {
    signal,
  });

  return response.data.data;
};

// ==========================================
// CREATE / UPDATE AFTER EVENT
// ==========================================

export const updateAfterEventApi = async (
  values: AfterEventForm,
) => {
  const response = await api.patch(
    `${AFTER_EVENT_URL}/update`,
    values,
  );

  return response.data;
};

// ==========================================
// TOGGLE AFTER EVENT
// ==========================================

export const toggleAfterEventApi = async (
  isActive: boolean,
) => {
  const response = await api.patch(
    `${AFTER_EVENT_URL}/toggle`,
    { isActive },
  );

  return response.data;
};

// ==========================================
// DELETE AFTER EVENT
// ==========================================

export const deleteAfterEventApi = async () => {
  const response = await api.delete(
    `${AFTER_EVENT_URL}/delete`,
  );

  return response.data;
};