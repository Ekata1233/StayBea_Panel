"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  AlertCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";

import type {
  UserTabProps,
} from "../types/userDetails";

import type {
  WalletSubType,
  UserWalletData,
  UserWalletBalances,
} from "../types/userWallet";

import { useUserDetails } from "../hooks/useUserDetails";

import UserWalletTabs from "./UserWalletTabs";
import UserWalletSummary from "./UserWalletSummary";
import UserWalletTable from "./UserWalletTable";
import UserWalletPagination from "./UserWalletPagination";

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserWallet({
  userId,
  token,
}: UserTabProps) {
  // ========================================
  // STATES
  // ========================================

  const [activeTab, setActiveTab] =
    useState<WalletSubType>("coins");

  const [page, setPage] = useState(1);

  const [limit, setLimit] = useState(20);

  const [cachedBalances, setCachedBalances] =
    useState<{
      userId: string;
      balances: UserWalletBalances;
    } | null>(null);

  // ========================================
  // QUERY PARAMETERS
  // ========================================

  const queryParams = useMemo(
    () => ({
      subType: activeTab,
      page,
      limit,
    }),
    [activeTab, page, limit],
  );

  // ========================================
  // API INTEGRATION
  // ========================================

  const {
    data,
    loading,
    error,
    refresh,
  } = useUserDetails<UserWalletData>(
    userId,
    "wallet",
    queryParams,
    token,
  );

  // Prevent previous tab data from displaying
  // inside the newly selected tab.

  const currentData =
    data?.id === userId &&
    data?.subType === activeTab &&
    data?.pagination?.page === page &&
    data?.pagination?.limit === limit
      ? data
      : null;

  // ========================================
  // CACHE WALLET BALANCES
  // ========================================

  useEffect(() => {
    if (
      data?.id === userId &&
      data?.balances
    ) {
      setCachedBalances({
        userId,
        balances: data.balances,
      });
    }
  }, [data, userId]);

  const balances =
    currentData?.balances ??
    (cachedBalances?.userId === userId
      ? cachedBalances.balances
      : undefined);

  // ========================================
  // TAB CHANGE
  // ========================================

  const handleTabChange = (
    value: WalletSubType,
  ) => {
    if (value === activeTab) return;

    setActiveTab(value);
    setPage(1);
  };

  // ========================================
  // LIMIT CHANGE
  // ========================================

  const handleLimitChange = (
    value: number,
  ) => {
    setLimit(value);
    setPage(1);
  };

  // ========================================
  // UI
  // ========================================

  return (
    <div className="space-y-5">

      {/* ===================================
          WALLET TABS
      =================================== */}

      <UserWalletTabs
        activeTab={activeTab}
        balances={balances}
        onChange={handleTabChange}
      />

      {/* ===================================
          LOADING STATE
      =================================== */}

      {loading && (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[17px] border border-[#E6E0D8] bg-white">

          <Loader2
            size={26}
            className="animate-spin text-[#E95179]"
          />

          <p className="mt-3 text-[13px] font-medium text-[#918B82]">
            Loading wallet details...
          </p>

        </div>
      )}

      {/* ===================================
          ERROR STATE
      =================================== */}

      {!loading && error && (
        <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[17px] border border-[#E6E0D8] bg-white px-5 text-center">

          <AlertCircle
            size={28}
            className="text-[#E95179]"
          />

          <h3 className="mt-3 text-[15px] font-bold text-[#292724]">
            Unable to load wallet
          </h3>

          <p className="mt-1 text-[12px] text-[#918B82]">
            {typeof error === "string"
              ? error
              : "Something went wrong."}
          </p>

          <button
            type="button"
            onClick={() => refresh()}
            className="mt-4 flex items-center gap-2 rounded-lg border border-[#E6E0D8] px-4 py-2 text-[12px] font-semibold text-[#292724]"
          >
            <RefreshCw size={14} />
            Try again
          </button>

        </div>
      )}

      {/* ===================================
          WALLET DETAILS
      =================================== */}

      {!loading && !error && currentData && (
        <section className="overflow-hidden rounded-[17px] border border-[#E6E0D8] bg-white shadow-sm">

          {/* BALANCE AND SUMMARY */}

          <UserWalletSummary
            data={currentData}
          />

          {/* TRANSACTIONS */}

          <UserWalletTable
            transactions={
              currentData.transactions ?? []
            }
            purchases={
              currentData.purchases ?? []
            }
          />

          {/* PAGINATION */}

          {currentData.pagination && (
            <UserWalletPagination
              pagination={currentData.pagination}
              onPageChange={setPage}
              onLimitChange={handleLimitChange}
            />
          )}

        </section>
      )}

      {!loading && !error && !currentData && (
        <div className="rounded-[17px] border border-[#E6E0D8] bg-white px-5 py-12 text-center text-[13px] text-[#918B82]">
          Wallet details are unavailable.
        </div>
      )}

    </div>
  );
}