"use client";

import { useState } from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  ChevronLeft,
  LayoutGrid,
  ShieldCheck,
  Heart,
  Wallet,
  Crown,
  Gift,
  Ticket,
  Flag,
  Bell,
  RefreshCw,
} from "lucide-react";

import DefaultLayout from "@/components/Layouts/DefaultLayout";

import Loader from "@/components/common/Loader";

import AccessDenied from "@/components/AccessDenied/AccessDenied";

import { useAuth } from "@/context/AuthContext";

import {
  useUserContext,
} from "@/context/UserContext";

// ==========================================
// COMPONENTS
// ==========================================

import UserDetailHeader from "./components/UserDetailHeader";

import UserOverview from "./components/UserOverview";

import UserVerification from "./components/UserVerification";

import UserMatches from "./components/UserMatches";

import UserWallet from "./components/UserWallet";

import UserPackage from "./components/UserPackage";

import UserGifts from "./components/UserGifts";

import UserReports from "./components/UserReports";

import UserEvents from "./components/UserEvents";

import UserActivity from "./components/UserActivity";

import {
  TabLoading,
  TabError,
  TabEmpty,
} from "./components/UserTabUI";

// ==========================================
// HOOKS & TYPES
// ==========================================

import {
  useUserDetails,
} from "./hooks/useUserDetails";

import type {
  UserDetailTab,
  UserOverviewData,
} from "./types/userOverview";

// ==========================================
// USER DETAILS TABS
// ==========================================

const TABS = [
  {
    key: "overview",
    label: "Overview",
    icon: LayoutGrid,
  },
  {
    key: "verification",
    label: "Verification",
    icon: ShieldCheck,
  },
  {
    key: "matches",
    label: "Matches",
    icon: Heart,
  },
  {
    key: "wallet",
    label: "Wallet",
    icon: Wallet,
  },
  {
    key: "package",
    label: "Package",
    icon: Crown,
  },
  {
    key: "gifts",
    label: "Gifts",
    icon: Gift,
  },
  {
    key: "events",
    label: "Events",
    icon: Ticket,
  },
  { key: "reports", label: "Reports", icon: Flag },
  // {
  //   key: "activity",
  //   label: "Activity",
  //   icon: Bell,
  // },
] as const;

// ==========================================
// PAGE ENTRY
// ==========================================

export default function UserDetailsPage() {
  const params =
    useParams<{ id: string }>();

  const {
    user: authUser,
    loading: authLoading,
  } = useAuth();

  const canView =
    !!authUser?.permissions?.users?.View;

  if (authLoading) {
    return <Loader />;
  }

  if (!canView) {
    return <AccessDenied />;
  }

  if (!params.id) {
    return (
      <DefaultLayout>
        <TabEmpty message="User ID is required" />
      </DefaultLayout>
    );
  }

  return (
    <UserDetailsContent
      key={params.id}
      id={params.id}
    />
  );
}

// ==========================================
// USER DETAILS CONTENT
// ==========================================

function UserDetailsContent({
  id,
  token,
}: {
  id: string;
  token?: string;
}) {
  const router = useRouter();

  const { user: users } =
    useUserContext();

  const [activeTab, setActiveTab] =
    useState<UserDetailTab | "reports">("overview");

  const [refreshKey, setRefreshKey] =
    useState(0);

  // ========================================
  // FETCH COMMON OVERVIEW DATA
  // ========================================

  const {
    data: user,
    loading,
    error,
    refresh,
  } = useUserDetails<UserOverviewData>(
    id,
    "overview",
    {},
    token,
  );

  // Existing user-list context

  const listUser = users?.find(
    (item) => item.id === id,
  );

  const shortId = `#${id
    .slice(0, 8)
    .toUpperCase()}`;

  const handleRefresh = () => {
    refresh();

    setRefreshKey(
      (previous) => previous + 1,
    );
  };

  // ========================================
  // RENDER ACTIVE TAB
  // ========================================

  const renderActiveTab = () => {
    if (!user) return null;

    const tabProps = {
      userId: id,
      token,
    };

    switch (activeTab) {
      case "overview":
        return (
          <UserOverview user={user} />
        );

      case "verification":
        return (
          <UserVerification
            {...tabProps}
          />
        );

      case "matches":
        return (
          <UserMatches
            {...tabProps}
          />
        );

      case "wallet":
        return (
          <UserWallet
            {...tabProps}
          />
        );

     case "package":
  return (
    <UserPackage
      key={tabProps.userId}
      {...tabProps}
    />
  );

      case "gifts":
        return (
          <UserGifts
            {...tabProps}
          />
        );

      case "events":
        return (
          <UserEvents
            {...tabProps}
          />
        );

      case "reports":
        return <UserReports {...tabProps} />;

      case "activity":
        return (
          <UserActivity
            {...tabProps}
          />
        );

      default:
        return (
          <UserOverview user={user} />
        );
    }
  };

  return (
    <DefaultLayout>
      <div className="min-h-screen bg-[#F8F6F1] p-3 sm:p-5">
        <div className="mx-auto w-full max-w-[1600px]">

          {/* ==============================
              TOP NAVIGATION
          ============================== */}

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  router.push(
                    "/admin/user-management/user-list",
                  )
                }
                className="flex h-8 items-center gap-1 rounded-lg border border-[#E0D9CF] bg-white px-3 text-[11px] font-bold text-[#57524D] transition hover:border-[#E95179] hover:text-[#E95179]"
              >
                <ChevronLeft size={14} />

                Back to members
              </button>

              <span className="text-[11px] font-semibold text-[#918B82]">
                Members / {shortId}
              </span>
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={handleRefresh}
              className="flex h-8 items-center gap-1.5 rounded-lg border border-[#E0D9CF] bg-white px-3 text-[11px] font-bold text-[#57524D] hover:text-[#E95179] disabled:opacity-50"
            >
              <RefreshCw
                size={13}
                className={
                  loading
                    ? "animate-spin"
                    : ""
                }
              />

              Refresh
            </button>
          </div>

          {/* ==============================
              LOADING & ERROR
          ============================== */}

          {loading ? (
            <TabLoading />
          ) : error ? (
            <TabError
              message={error}
              onRetry={handleRefresh}
            />
          ) : !user ? (
            <TabEmpty message="User not found" />
          ) : (
            <>
              {/* ==========================
                  COMMON USER HEADER
              ========================== */}

              <UserDetailHeader
                user={user}
                packageType={
                  listUser?.package
                }
                walletBalance={
                  listUser?.walletBalance
                }
              />

              {/* ==========================
                  TAB NAVIGATION
              ========================== */}

              <div className="mb-4 mt-4 overflow-x-auto border-b border-[#E6E0D8]">
                <div className="flex min-w-max items-center gap-1">
                  {TABS.map((tab) => {
                    const Icon = tab.icon;

                    const active =
                      activeTab === tab.key;

                    return (
                      <button
                        key={tab.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setActiveTab(
                            tab.key,
                          )
                        }
                        className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-[12px] font-bold transition ${
                          active
                            ? "border-[#E95179] text-[#E95179]"
                            : "border-transparent text-[#918B82] hover:text-[#E95179]"
                        }`}
                      >
                        <Icon
                          size={15}
                          strokeWidth={1.9}
                        />

                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ==========================
                  ACTIVE TAB CONTENT
              ========================== */}

              <div
                key={`${id}:${activeTab}:${refreshKey}`}
                className="w-full min-w-0"
              >
                {renderActiveTab()}
              </div>
            </>
          )}
        </div>
      </div>
    </DefaultLayout>
  );
}