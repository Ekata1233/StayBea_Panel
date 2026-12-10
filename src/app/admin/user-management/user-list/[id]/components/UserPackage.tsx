"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import type {
  UserTabProps,
} from "../types/userDetails";

import type {
  UserPackageData,
} from "../types/userPackage";

import { useUserDetails } from "../hooks/useUserDetails";

import UserMembershipTier from "./UserMembershipTier";
import UserActivePackage from "./UserActivePackage";
import UserBillingHistory from "./UserBillingHistory";
import UserWeeklyPerks from "./UserWeeklyPerks";

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserPackage({
  userId,
  token,
}: UserTabProps) {
  // ========================================
  // PAGINATION
  // ========================================

  const [page, setPage] = useState(1);

  const limit = 20;

  // ========================================
  // QUERY PARAMETERS
  // ========================================

  const queryParams = useMemo(
    () => ({
      page,
      limit,
    }),
    [page, limit],
  );

  // ========================================
  // API INTEGRATION
  // ========================================

  const {
    data,
    loading,
    error,
    refresh,
  } = useUserDetails<UserPackageData>(
    userId,
    "package",
    queryParams,
    token,
  );

  // ========================================
  // VALIDATE CURRENT DATA
  // ========================================

  const currentData =
    data?.id === userId &&
    data?.type === "package" &&
    data?.pagination?.page === page
      ? data
      : null;

  // ========================================
  // LOADING STATE
  // ========================================

  if (loading) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-[16px] border border-[#E6E0D8] bg-white">

        <Loader2
          size={26}
          className="animate-spin text-[#E95179]"
        />

        <p className="mt-3 text-[13px] font-medium text-[#918B82]">
          Loading package details...
        </p>

      </div>
    );
  }

  // ========================================
  // ERROR STATE
  // ========================================

  if (error) {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-[16px] border border-[#E6E0D8] bg-white px-5 text-center">

        <AlertCircle
          size={28}
          className="text-[#E95179]"
        />

        <h3 className="mt-3 text-[14px] font-bold text-[#292724]">
          Unable to load package details
        </h3>

        <p className="mt-1 text-[12px] text-[#918B82]">

          {typeof error === "string"
            ? error
            : "Something went wrong."}

        </p>

        <button
          type="button"
          onClick={() => refresh()}
          className="mt-4 flex items-center gap-2 rounded-lg border border-[#E6E0D8] px-4 py-2 text-[12px] font-semibold text-[#292724] hover:bg-[#F4F1EB]"
        >

          <RefreshCw size={14} />

          Try again

        </button>

      </div>
    );
  }

  // ========================================
  // EMPTY STATE
  // ========================================

  if (!currentData) {
    return (
      <div className="rounded-[16px] border border-[#E6E0D8] bg-white px-5 py-12 text-center">

        <p className="text-[13px] text-[#918B82]">
          Package details are unavailable.
        </p>

      </div>
    );
  }

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div className="space-y-4">

      {/* ===================================
          MEMBERSHIP TIER
      =================================== */}

      <UserMembershipTier
        tiers={
          currentData.membershipTiers ?? []
        }
        currentTier={
          currentData.currentTier
        }
      />

      {/* ===================================
          ACTIVE PACKAGE AND BILLING HISTORY
      =================================== */}

      <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-5">

        {/* ACTIVE PACKAGE - 60% */}

        <div className="min-w-0 xl:col-span-3">

          <UserActivePackage
            activePackage={
              currentData.activePackage
            }
          />

        </div>

        {/* BILLING HISTORY - 40% */}

        <div className="min-w-0 xl:col-span-2">

          <UserBillingHistory
            history={
              currentData.billingHistory ?? []
            }
            summary={
              currentData.billingSummary
            }
            pagination={
              currentData.pagination
            }
            onPageChange={setPage}
          />

        </div>

      </div>

      {/* ===================================
          WEEKLY PLAN PERKS
      =================================== */}

      <UserWeeklyPerks
        perks={
          currentData.weeklyPerks ?? []
        }
        creditSummary={
          currentData.creditSummary
        }
        recentCredits={
          currentData.recentCredits ?? []
        }
      />

    </div>
  );
}