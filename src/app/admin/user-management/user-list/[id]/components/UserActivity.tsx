"use client";

import { Activity } from "lucide-react";

import type {
  UserTabProps,
  UserSectionData,
} from "../types/userDetails";

import {
  useUserDetails,
} from "../hooks/useUserDetails";

import {
  SectionCard,
  TabLoading,
  TabError,
  TabEmpty,
} from "./UserTabUI";

import UserSectionRenderer from "./UserSectionRenderer";

// Change to true after implementing
// the backend activity API.

const ACTIVITY_API_ENABLED = false;

export default function UserActivity({
  userId,
  token,
}: UserTabProps) {
  const {
    data,
    loading,
    error,
    refresh,
  } = useUserDetails<UserSectionData>(
    userId,
    "activity",
    {},
    token,
    ACTIVITY_API_ENABLED,
  );

  if (!ACTIVITY_API_ENABLED) {
    return (
      <SectionCard title="Account activity">
        <div className="flex min-h-[220px] flex-col items-center justify-center p-5 text-center">
          <div className="rounded-xl bg-[#FCE7EF] p-3 text-[#E95179]">
            <Activity size={26} />
          </div>

          <h3 className="mt-3 text-[14px] font-bold">
            Account activity
          </h3>

          <p className="mt-2 text-[12px] text-[#918B82]">
            Activity history API is not
            available yet.
          </p>
        </div>
      </SectionCard>
    );
  }

  if (loading) return <TabLoading />;

  if (error) {
    return (
      <TabError
        message={error}
        onRetry={refresh}
      />
    );
  }

  if (!data) return <TabEmpty />;

  return (
    <UserSectionRenderer data={data} />
  );
}