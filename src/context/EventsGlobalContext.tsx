"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  type ReactNode,
} from "react";

import axios from "axios";

import {
  getEventCategoriesApi,
  getEventCategoryByIdApi,
  createEventCategoryApi,
  updateEventCategoryApi,
  deleteEventCategoryApi,
  getAfterEventApi,
  updateAfterEventApi,
  toggleAfterEventApi,
  deleteAfterEventApi,
  getApiError,
} from "../app/admin/events/events-global/services/eventsGlobal.service";

import type {
  EventCategory,
  EventCategoryForm,
  CategoryFilters,
  Pagination,
  AfterEvent,
  AfterEventForm,
  Notification,
  EventsGlobalTab,
} from "../types/eventsGlobal.types";

// ==========================================
// CONTEXT INTERFACE
// ==========================================

interface EventsGlobalContextType {
  activeTab: EventsGlobalTab;
  setActiveTab: (tab: EventsGlobalTab) => void;

  // Category state
  categories: EventCategory[];
  categoryLoading: boolean;
  categoryError: string;
  categoryActionLoading: boolean;
  filters: CategoryFilters;
  pagination: Pagination;

  updateFilters: (
    filters: Partial<CategoryFilters>,
  ) => void;

  fetchCategories: () => Promise<void>;

  getCategoryById: (
    id: string,
  ) => Promise<EventCategory | null>;

  createCategory: (
    values: EventCategoryForm,
  ) => Promise<boolean>;

  updateCategory: (
    id: string,
    values: EventCategoryForm,
  ) => Promise<boolean>;

  deleteCategory: (
    id: string,
  ) => Promise<boolean>;

  // After Event state
  afterEvent: AfterEvent | null;
  afterEventLoading: boolean;
  afterEventError: string;
  afterEventActionLoading: boolean;

  fetchAfterEvent: () => Promise<void>;

  saveAfterEvent: (
    values: AfterEventForm,
  ) => Promise<boolean>;

  toggleAfterEvent: (
    isActive: boolean,
  ) => Promise<boolean>;

  deleteAfterEvent: () => Promise<boolean>;

  // Notification state
  notification: Notification | null;

  showNotification: (
    type: Notification["type"],
    message: string,
  ) => void;

  clearNotification: () => void;
}

// ==========================================
// DEFAULT VALUES
// ==========================================

const defaultFilters: CategoryFilters = {
  page: 1,
  limit: 20,
  eventDurationType: "ALL",
  status: "ALL",
};

const defaultPagination: Pagination = {
  page: 1,
  limit: 20,
  total: 0,
  totalPages: 1,
};

// ==========================================
// CREATE CONTEXT
// ==========================================

const EventsGlobalContext =
  createContext<EventsGlobalContextType | undefined>(
    undefined,
  );

// ==========================================
// CONTEXT PROVIDER
// ==========================================

export function EventsGlobalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeTab, setActiveTab] =
    useState<EventsGlobalTab>("categories");

  // ========================================
  // CATEGORY STATES
  // ========================================

  const [categories, setCategories] =
    useState<EventCategory[]>([]);

  const [categoryLoading, setCategoryLoading] =
    useState(true);

  const [categoryError, setCategoryError] =
    useState("");

  const [
    categoryActionLoading,
    setCategoryActionLoading,
  ] = useState(false);

  const [filters, setFilters] =
    useState<CategoryFilters>(defaultFilters);

  const [pagination, setPagination] =
    useState<Pagination>(defaultPagination);

  const categoryRequestRef =
    useRef<AbortController | null>(null);

  // ========================================
  // AFTER EVENT STATES
  // ========================================

  const [afterEvent, setAfterEvent] =
    useState<AfterEvent | null>(null);

  const [afterEventLoading, setAfterEventLoading] =
    useState(true);

  const [afterEventError, setAfterEventError] =
    useState("");

  const [
    afterEventActionLoading,
    setAfterEventActionLoading,
  ] = useState(false);

  const afterEventRequestRef =
    useRef<AbortController | null>(null);

  // ========================================
  // NOTIFICATION STATES
  // ========================================

  const [notification, setNotification] =
    useState<Notification | null>(null);

  const showNotification = useCallback(
    (
      type: Notification["type"],
      message: string,
    ) => {
      setNotification({ type, message });
    },
    [],
  );

  const clearNotification = useCallback(() => {
    setNotification(null);
  }, []);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 5000);

    return () => clearTimeout(timer);
  }, [notification]);

  // ========================================
  // UPDATE CATEGORY FILTERS
  // ========================================

  const updateFilters = useCallback(
    (newFilters: Partial<CategoryFilters>) => {
      setFilters((prev) => ({
        ...prev,
        ...newFilters,
        page: newFilters.page ?? 1,
      }));
    },
    [],
  );

  // ========================================
  // FETCH ALL CATEGORIES
  // ========================================

  const fetchCategories = useCallback(async () => {
    categoryRequestRef.current?.abort();

    const controller = new AbortController();

    categoryRequestRef.current = controller;

    try {
      setCategoryLoading(true);
      setCategoryError("");

      const result = await getEventCategoriesApi(
        {
          page: filters.page,
          limit: filters.limit,

          ...(filters.eventDurationType !== "ALL" && {
            eventDurationType:
              filters.eventDurationType,
          }),

          ...(filters.status !== "ALL" && {
            isActive: filters.status === "ACTIVE",
          }),
        },
        controller.signal,
      );

      if (controller.signal.aborted) return;

      setCategories(result.categories);
      setPagination(result.pagination);
    } catch (error) {
      if (axios.isCancel(error)) return;

      setCategoryError(getApiError(error));
    } finally {
      if (!controller.signal.aborted) {
        setCategoryLoading(false);
      }
    }
  }, [filters]);

  // ========================================
  // GET CATEGORY BY ID
  // ========================================

  const getCategoryById = async (
    id: string,
  ): Promise<EventCategory | null> => {
    try {
      setCategoryActionLoading(true);

      return await getEventCategoryByIdApi(id);
    } catch (error) {
      showNotification("error", getApiError(error));

      return null;
    } finally {
      setCategoryActionLoading(false);
    }
  };

  // ========================================
  // CREATE CATEGORY
  // ========================================

  const createCategory = async (
    values: EventCategoryForm,
  ): Promise<boolean> => {
    try {
      setCategoryActionLoading(true);

      const response =
        await createEventCategoryApi(values);

      showNotification(
        "success",
        response.message ||
          "Category created successfully",
      );

      if (filters.page !== 1) {
        updateFilters({ page: 1 });
      } else {
        await fetchCategories();
      }

      return true;
    } catch (error) {
      showNotification("error", getApiError(error));

      return false;
    } finally {
      setCategoryActionLoading(false);
    }
  };

  // ========================================
  // UPDATE CATEGORY
  // ========================================

  const updateCategory = async (
    id: string,
    values: EventCategoryForm,
  ): Promise<boolean> => {
    try {
      setCategoryActionLoading(true);

      const response =
        await updateEventCategoryApi(id, values);

      showNotification(
        "success",
        response.message ||
          "Category updated successfully",
      );

      await fetchCategories();

      return true;
    } catch (error) {
      showNotification("error", getApiError(error));

      return false;
    } finally {
      setCategoryActionLoading(false);
    }
  };

  // ========================================
  // DELETE CATEGORY
  // ========================================

  const deleteCategory = async (
    id: string,
  ): Promise<boolean> => {
    try {
      setCategoryActionLoading(true);

      const response =
        await deleteEventCategoryApi(id);

      showNotification(
        "success",
        response.message ||
          "Category deleted successfully",
      );

      if (
        categories.length === 1 &&
        filters.page > 1
      ) {
        updateFilters({
          page: filters.page - 1,
        });
      } else {
        await fetchCategories();
      }

      return true;
    } catch (error) {
      showNotification("error", getApiError(error));

      return false;
    } finally {
      setCategoryActionLoading(false);
    }
  };

  // ========================================
  // FETCH AFTER EVENT
  // ========================================

  const fetchAfterEvent = useCallback(async () => {
    afterEventRequestRef.current?.abort();

    const controller = new AbortController();

    afterEventRequestRef.current = controller;

    try {
      setAfterEventLoading(true);
      setAfterEventError("");

      const data = await getAfterEventApi(
        controller.signal,
      );

      if (controller.signal.aborted) return;

      setAfterEvent(data);
    } catch (error) {
      if (axios.isCancel(error)) return;

      setAfterEventError(getApiError(error));
    } finally {
      if (!controller.signal.aborted) {
        setAfterEventLoading(false);
      }
    }
  }, []);

  // ========================================
  // SAVE AFTER EVENT
  // ========================================

  const saveAfterEvent = async (
    values: AfterEventForm,
  ): Promise<boolean> => {
    try {
      setAfterEventActionLoading(true);

      const response =
        await updateAfterEventApi(values);

      showNotification(
        "success",
        response.message ||
          "After Event saved successfully",
      );

      await fetchAfterEvent();

      return true;
    } catch (error) {
      showNotification("error", getApiError(error));

      return false;
    } finally {
      setAfterEventActionLoading(false);
    }
  };

  // ========================================
  // TOGGLE AFTER EVENT
  // ========================================

  const toggleAfterEvent = async (
    isActive: boolean,
  ): Promise<boolean> => {
    try {
      setAfterEventActionLoading(true);

      const response =
        await toggleAfterEventApi(isActive);

      setAfterEvent((prev) =>
        prev
          ? {
              ...prev,
              isActive,
            }
          : prev,
      );

      showNotification(
        "success",
        response.message ||
          `After Event ${
            isActive ? "activated" : "deactivated"
          } successfully`,
      );

      return true;
    } catch (error) {
      showNotification("error", getApiError(error));

      return false;
    } finally {
      setAfterEventActionLoading(false);
    }
  };

  // ========================================
  // DELETE AFTER EVENT
  // ========================================

  const deleteAfterEvent =
    async (): Promise<boolean> => {
      try {
        setAfterEventActionLoading(true);

        const response =
          await deleteAfterEventApi();

        setAfterEvent(null);

        showNotification(
          "success",
          response.message ||
            "After Event deleted successfully",
        );

        return true;
      } catch (error) {
        showNotification("error", getApiError(error));

        return false;
      } finally {
        setAfterEventActionLoading(false);
      }
    };

  // ========================================
  // FETCH CATEGORIES ON FILTER CHANGE
  // ========================================

  useEffect(() => {
    void fetchCategories();

    return () => {
      categoryRequestRef.current?.abort();
    };
  }, [fetchCategories]);

  // ========================================
  // FETCH AFTER EVENT ON INITIAL LOAD
  // ========================================

  useEffect(() => {
    void fetchAfterEvent();

    return () => {
      afterEventRequestRef.current?.abort();
    };
  }, [fetchAfterEvent]);

  // ========================================
  // CONTEXT VALUE
  // ========================================

  const value: EventsGlobalContextType = {
    activeTab,
    setActiveTab,

    categories,
    categoryLoading,
    categoryError,
    categoryActionLoading,
    filters,
    pagination,
    updateFilters,
    fetchCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,

    afterEvent,
    afterEventLoading,
    afterEventError,
    afterEventActionLoading,
    fetchAfterEvent,
    saveAfterEvent,
    toggleAfterEvent,
    deleteAfterEvent,

    notification,
    showNotification,
    clearNotification,
  };

  return (
    <EventsGlobalContext.Provider value={value}>
      {children}
    </EventsGlobalContext.Provider>
  );
}

// ==========================================
// CUSTOM HOOK
// ==========================================

export function useEventsGlobal() {
  const context = useContext(EventsGlobalContext);

  if (!context) {
    throw new Error(
      "useEventsGlobal must be used inside EventsGlobalProvider",
    );
  }

  return context;
}