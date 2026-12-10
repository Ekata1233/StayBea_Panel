"use client";

import {
  useState,
  useEffect,
  useMemo,
} from "react";

import {
  Loader2,
} from "lucide-react";

// ==========================================
// HOOKS
// ==========================================

import {
  useUserDetails,
} from "../hooks/useUserDetails";

// ==========================================
// TYPES
// ==========================================

import type {
  UserTabProps,
} from "../types/userDetails";

import type {
  MatchesSubType,
  UserMatchesData,
  UserMatchesCounts,
} from "../types/userMatches";

// ==========================================
// COMMON UI
// ==========================================

import {
  TabLoading,
  TabError,
  TabEmpty,
} from "./UserTabUI";

// ==========================================
// MATCHES COMPONENTS
// ==========================================

import UserMatchesTabs from "./UserMatchesTabs";

import UserMatchesSummary from "./UserMatchesSummary";

import UserMatchesTable from "./UserMatchesTable";

import UserMatchesPagination from "./UserMatchesPagination";

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserMatches({
  userId,
  token,
}: UserTabProps) {
  // ========================================
  // STATES
  // ========================================

  const [activeTab, setActiveTab] =
    useState<MatchesSubType>("matches");

  const [page, setPage] =
    useState(1);

  const [limit, setLimit] =
    useState(20);

  const [search, setSearch] =
    useState("");

  const [debouncedSearch, setDebouncedSearch] =
    useState("");

  const [countsCache, setCountsCache] =
    useState<UserMatchesCounts | null>(null);

  // ========================================
  // SEARCH DEBOUNCE
  // ========================================

  useEffect(() => {
    const timeout = setTimeout(() => {
      setPage(1);

      setDebouncedSearch(
        search.trim(),
      );
    }, 400);

    return () => {
      clearTimeout(timeout);
    };
  }, [search]);

  // ========================================
  // API QUERY PARAMETERS
  // ========================================

  const queryParams = useMemo(
    () => ({
      subType: activeTab,
      page,
      limit,

      ...(debouncedSearch
        ? {
            search: debouncedSearch,
          }
        : {}),
    }),
    [
      activeTab,
      page,
      limit,
      debouncedSearch,
    ],
  );

  // ========================================
  // FETCH MATCHES API
  // ========================================

  const {
    data,
    loading,
    error,
    refresh,
  } = useUserDetails<UserMatchesData>(
    userId,
    "matches",
    queryParams,
    token,
  );

  // ========================================
  // CACHE COUNTS
  // ========================================

  // Keeps all tab counts visible while
  // another sub-tab is loading.

  useEffect(() => {
    if (
      data?.id === userId &&
      data.counts
    ) {
      setCountsCache(data.counts);
    }
  }, [data, userId]);

  // ========================================
  // HANDLE SUB TAB CHANGE
  // ========================================

  const handleTabChange = (
    tab: MatchesSubType,
  ) => {
    if (tab === activeTab) {
      return;
    }

    setActiveTab(tab);

    setPage(1);

    setSearch("");

    setDebouncedSearch("");
  };

  // ========================================
  // HANDLE SEARCH
  // ========================================

  const handleSearchChange = (
    value: string,
  ) => {
    setSearch(value);
  };

  // ========================================
  // HANDLE PAGE CHANGE
  // ========================================

  const handlePageChange = (
    nextPage: number,
  ) => {
    if (nextPage < 1) {
      return;
    }

    if (
      data?.pagination &&
      nextPage >
        data.pagination.totalPages
    ) {
      return;
    }

    setPage(nextPage);
  };

  // ========================================
  // HANDLE LIMIT CHANGE
  // ========================================

  const handleLimitChange = (
    nextLimit: number,
  ) => {
    setLimit(nextLimit);

    setPage(1);
  };

  // ========================================
  // CURRENT RESPONSE
  // ========================================

  const currentData =
    data?.id === userId &&
    data.subType === activeTab
      ? data
      : null;

  const counts =
    data?.id === userId
      ? data.counts
      : countsCache;

  // ========================================
  // MAIN DESIGN
  // ========================================

  return (
    <div className="w-full min-w-0 space-y-4">

      {/* ===================================
          SECTION 1 - MATCHES SUB TABS
      =================================== */}

      <UserMatchesTabs
        activeTab={activeTab}
        counts={counts}
        onChange={handleTabChange}
      />

      {/* ===================================
          SECTION 2 - ERROR STATE
      =================================== */}

      {error ? (

        <TabError
          message={error}
          onRetry={refresh}
        />

      ) : !currentData && loading ? (

        /* Initial Loading / Tab Switching */

        <TabLoading />

      ) : !currentData ? (

        /* Empty API Response */

        <TabEmpty message="No matches information found" />

      ) : (

        <>

          {/* ===============================
              SECTION 3 - SUMMARY CARDS
          =============================== */}

         <UserMatchesSummary
  subType={activeTab}
  summary={currentData.summary}
  items={currentData.items}
  pagination={currentData.pagination}
  search={debouncedSearch}
  fullName={currentData.fullName}
/>

          {/* ===============================
              SECTION 4 - LOADING INDICATOR
          =============================== */}

          {loading && (
            <div
              role="status"
              className="flex items-center justify-end gap-2 text-[11px] font-medium text-[#918B82]"
            >

              <Loader2
                size={14}
                className="animate-spin text-[#E95179]"
              />

              Updating records...

            </div>
          )}

          {/* ===============================
              SECTION 5 - MATCHES TABLE
          =============================== */}

          <UserMatchesTable
            subType={activeTab}
            items={currentData.items}
            totalItems={
              currentData.pagination.totalItems
            }
            search={search}
            onSearchChange={
              handleSearchChange
            }
          />

          {/* ===============================
              SECTION 6 - PAGINATION
          =============================== */}

          <UserMatchesPagination
            pagination={
              currentData.pagination
            }
            loading={loading}
            onPageChange={
              handlePageChange
            }
            onLimitChange={
              handleLimitChange
            }
          />

        </>

      )}

    </div>
  );
}