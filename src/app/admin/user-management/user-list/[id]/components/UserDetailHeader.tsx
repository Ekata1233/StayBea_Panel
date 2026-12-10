"use client";

import { Coins } from "lucide-react";


import {
  cardClass,
  ProfileAvatar,
  StatusBadge,
  AccountStatusBadge,
  formatDate,
  formatText,
  formatNumber,
} from "./UserDetailUI";
import { UserOverviewData } from "../types/userOverview";

interface Props {
  user: UserOverviewData;
  packageType?: string | null;
  walletBalance?: number | null;
  lifetimeSpend?: number | null;
  matchesCount?: number | null;
}

export default function UserDetailHeader({
  user,
  packageType,
  walletBalance,
  lifetimeSpend,
  matchesCount,
}: Props) {
  const identity =
    user.profileOnboarding?.identity;

  const location =
    user.profileOnboarding?.location;

  const account = user.accountContact;
  const commitment = user.commitment;
  const flags = user.privacyAccountFlags;

  const name =
    user.fullName ||
    identity?.fullName ||
    "Unnamed member";

  const age =
    user.age ?? identity?.age;

  const photo =
    user.profilePhoto ||
    user.profilePhotos?.profilePhoto;

  const shortId = `#${user.id
    .slice(0, 8)
    .toUpperCase()}`;

  const subtitle = [
    user.gender || identity?.gender
      ? formatText(
          user.gender || identity?.gender
        )
      : null,
    location?.city,
    identity?.heightFormatted,
    shortId,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <section className={cardClass}>
      {/* Profile Information */}

      <div className="flex flex-wrap items-center gap-4 p-4 sm:gap-5 sm:p-5">
        <ProfileAvatar
          key={`${user.id}:${photo}`}
          photo={photo}
          name={name}
          size={88}
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-[21px] font-bold leading-tight tracking-tight text-[#242220]">
              {name}

              {age != null && `, ${age}`}
            </h2>

            {packageType && (
              <StatusBadge>
                {packageType === "VIP" ||
                packageType === "VIP_ELITE"
                  ? "✦ "
                  : ""}

                {formatText(packageType)}
              </StatusBadge>
            )}

            <AccountStatusBadge
              status={account?.accountStatus}
            />
          </div>

          <p className="mt-1.5 text-[12px] font-medium text-[#918B82]">
            {subtitle}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <StatusBadge
              dot
              color={
                commitment?.relationshipStatus ===
                "SINGLE"
                  ? "green"
                  : "gray"
              }
            >
              {formatText(
                commitment?.relationshipStatus
              )}
            </StatusBadge>

            <span className="text-[11px] font-medium text-[#918B82]">
              Joined{" "}
              {formatDate(
                account?.memberSince
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Statistics */}

      <div className="grid grid-cols-2 border-t border-[#E6E0D8] sm:grid-cols-4">
        <div className="border-b border-r border-[#E6E0D8] px-4 py-3.5 sm:border-b-0">
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#918B82]">
            Trust score
          </p>

          <p className="mt-1 text-[20px] font-bold text-[#18AA68]">
            {flags?.trustScore != null
              ? `${flags.trustScore}%`
              : "—"}
          </p>
        </div>

        <div className="border-b border-[#E6E0D8] px-4 py-3.5 sm:border-b-0 sm:border-r">
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#918B82]">
            Wallet balance
          </p>

          <div className="mt-1 flex items-center gap-1.5 text-[20px] font-bold text-[#F0A023]">
            <Coins size={19} />

            {formatNumber(walletBalance)}
          </div>
        </div>

        <div className="border-r border-[#E6E0D8] px-4 py-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#918B82]">
            Lifetime spend
          </p>

          <p className="mt-1 text-[20px] font-bold text-[#292724]">
            {lifetimeSpend != null
              ? `₹${formatNumber(lifetimeSpend)}`
              : "—"}
          </p>
        </div>

        <div className="px-4 py-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wide text-[#918B82]">
            Matches
          </p>

          <p className="mt-1 text-[20px] font-bold text-[#E95179]">
            {formatNumber(matchesCount)}
          </p>
        </div>
      </div>
    </section>
  );
}