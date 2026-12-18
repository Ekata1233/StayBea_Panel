"use client";

import { getAllOrganizersApi, getOrganizerApiError } from "@/app/admin/events/city-partners/services/cityPartners.service";
import { CityPartnersStats, Organizer, OrganizerSummary, StatusFilters } from "@/app/admin/events/city-partners/types/cityPartners.types";
import { calculatePartnerStats } from "@/app/admin/events/city-partners/utils/cityPartners.utils";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
  type ReactNode,
} from "react";



interface CityPartnersContextValue {
  filters: StatusFilters;
  setFilters: (filters: StatusFilters) => void;
  paginatedPartners: Organizer[];

  summary: OrganizerSummary | null;
  stats: CityPartnersStats;

  loading: boolean;
  error: string | null;

  page: number;
  setPage: (page: number) => void;

  pageSize: number;
  totalPages: number;
  totalItems: number;

  fetchPartners: () => Promise<void>;
}

const CityPartnersContext =
  createContext<CityPartnersContextValue | null>(
    null,
  );

const PAGE_SIZE = 50;

export function CityPartnersProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [organizers, setOrganizers] =
    useState<Organizer[]>([]);

  const [summary, setSummary] =
    useState<OrganizerSummary | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [filters, updateFilters] = useState<StatusFilters>({});

  const [currentPage, updatePage] =
    useState(1);

  const abortControllerRef =
    useRef<AbortController | null>(null);

  // ==========================================
  // FETCH PARTNERS
  // ==========================================

  const fetchPartners = useCallback(async () => {
    abortControllerRef.current?.abort();

    const controller = new AbortController();

    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const response = await getAllOrganizersApi(
        filters,
        controller.signal,
      );

      if (controller.signal.aborted) return;

      setOrganizers(response.organizers);
      setSummary(response.summary);
    } catch (error) {
      if (controller.signal.aborted) return;

      setError(getOrganizerApiError(error));
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [filters]);

  // ==========================================
  // INITIAL FETCH
  // ==========================================

  useEffect(() => {
    void fetchPartners();

    return () => {
      abortControllerRef.current?.abort();
    };
  }, [fetchPartners]);

  // ==========================================
  // SUMMARY
  // ==========================================

  const stats = useMemo(
    () =>
      calculatePartnerStats(
        organizers,
        summary,
      ),
    [organizers, summary],
  );

  // ==========================================
  // STATUS FILTERS
  // ==========================================
  const setFilters = useCallback((next: StatusFilters) => {
    setOrganizers([]);
    setLoading(true);
    updatePage(1);
    updateFilters(next);
  }, []);

  // ==========================================
  // PAGINATION
  // ==========================================

  const totalItems =
    organizers.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / PAGE_SIZE),
  );

  const page = Math.min(
    currentPage,
    totalPages,
  );

  const setPage = useCallback(
    (value: number) => {
      updatePage(
        Math.max(
          1,
          Math.min(value, totalPages),
        ),
      );
    },
    [totalPages],
  );

  const paginatedPartners = useMemo(() => {
    const start =
      (page - 1) * PAGE_SIZE;

    return organizers.slice(
      start,
      start + PAGE_SIZE,
    );
  }, [organizers, page]);

  // ==========================================
  // CONTEXT VALUE
  // ==========================================

  const value = useMemo(
    () => ({
      filters,
      setFilters,
      paginatedPartners,

      summary,
      stats,

      loading,
      error,


      page,
      setPage,

      pageSize: PAGE_SIZE,
      totalPages,
      totalItems,

      fetchPartners,
    }),
    [
      filters,
      setFilters,
      paginatedPartners,
      summary,
      stats,
      loading,
      error,
      page,
      setPage,
      totalPages,
      totalItems,
      fetchPartners,
    ],
  );

  return (
    <CityPartnersContext.Provider value={value}>
      {children}
    </CityPartnersContext.Provider>
  );
}

// ==========================================
// CUSTOM HOOK
// ==========================================

export function useCityPartners() {
  const context = useContext(
    CityPartnersContext,
  );

  if (!context) {
    throw new Error(
      "useCityPartners must be used within CityPartnersProvider",
    );
  }

  return context;
}