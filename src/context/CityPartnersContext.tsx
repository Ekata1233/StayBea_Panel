"use client";

import { getAllOrganizersApi, getOrganizerApiError } from "@/app/admin/events/city-partners/services/cityPartners.service";
import { CityPartnersStats, Organizer, OrganizerSummary } from "@/app/admin/events/city-partners/types/cityPartners.types";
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



export type PartnerTab =
  | "ACTIVE"
  | "ONBOARDING"
  | "ALL";

interface CityPartnersContextValue {
  organizers: Organizer[];

  activePartners: Organizer[];
  onboardingPartners: Organizer[];

  filteredPartners: Organizer[];
  paginatedPartners: Organizer[];

  summary: OrganizerSummary | null;
  stats: CityPartnersStats;

  loading: boolean;
  error: string | null;

  tab: PartnerTab;
  setTab: (tab: PartnerTab) => void;

  search: string;
  setSearch: (search: string) => void;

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

const ONBOARDING_STATUSES = new Set([
  "DRAFT",
  "UNDER_REVIEW",
  "CHANGES_REQUIRED",
  "AGREEMENT_PENDING",
]);

const PAGE_SIZE = 10;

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

  const [tab, updateTab] =
    useState<PartnerTab>("ACTIVE");

  const [search, updateSearch] =
    useState("");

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
  }, []);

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
  // ACTIVE PARTNERS
  // ==========================================

  const activePartners = useMemo(
    () =>
      organizers.filter(
        (organizer) =>
          organizer.status === "ACTIVE",
      ),
    [organizers],
  );

  // ==========================================
  // ONBOARDING PARTNERS
  // ==========================================

  const onboardingPartners = useMemo(
    () =>
      organizers.filter((organizer) =>
        ONBOARDING_STATUSES.has(
          organizer.status,
        ),
      ),
    [organizers],
  );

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
  // CHANGE TAB
  // ==========================================

  const setTab = useCallback(
    (value: PartnerTab) => {
      updateTab(value);
      updatePage(1);
    },
    [],
  );

  // ==========================================
  // SEARCH
  // ==========================================

  const setSearch = useCallback(
    (value: string) => {
      updateSearch(value);
      updatePage(1);
    },
    [],
  );

  // ==========================================
  // FILTER PARTNERS
  // ==========================================

  const filteredPartners = useMemo(() => {
    let items: Organizer[];

    switch (tab) {
      case "ACTIVE":
        items = activePartners;
        break;

      case "ONBOARDING":
        items = onboardingPartners;
        break;

      default:
        items = organizers;
    }

    const query =
      search.trim().toLowerCase();

    if (!query) return items;

    return items.filter((organizer) =>
      [
        organizer.legalName,
        organizer.businessId,
        organizer.principalPlace,
        organizer.status,
      ].some((value) =>
        value?.toLowerCase().includes(query),
      ),
    );
  }, [
    organizers,
    activePartners,
    onboardingPartners,
    tab,
    search,
  ]);

  // ==========================================
  // PAGINATION
  // ==========================================

  const totalItems =
    filteredPartners.length;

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

    return filteredPartners.slice(
      start,
      start + PAGE_SIZE,
    );
  }, [filteredPartners, page]);

  // ==========================================
  // CONTEXT VALUE
  // ==========================================

  const value = useMemo(
    () => ({
      organizers,

      activePartners,
      onboardingPartners,

      filteredPartners,
      paginatedPartners,

      summary,
      stats,

      loading,
      error,

      tab,
      setTab,

      search,
      setSearch,

      page,
      setPage,

      pageSize: PAGE_SIZE,
      totalPages,
      totalItems,

      fetchPartners,
    }),
    [
      organizers,
      activePartners,
      onboardingPartners,
      filteredPartners,
      paginatedPartners,
      summary,
      stats,
      loading,
      error,
      tab,
      setTab,
      search,
      setSearch,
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