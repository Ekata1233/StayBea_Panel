"use client";

import { Heart, Search } from "lucide-react";

import { ProfileAvatar } from "./UserDetailUI";

import type {
  MatchesSubType,
  UserMatchItem,
} from "../types/userMatches";

import {
  MATCHES_TABS,
  getMatchStatus,
  getMatchPackage,
  getInteractionType,
  formatMatchSource,
  formatMatchText,
  formatMatchTime,
} from "../utils/matches.utils";

// ==========================================
// PROPS
// ==========================================

interface Props {
  subType: MatchesSubType;
  items: UserMatchItem[];
  totalItems: number;
  search: string;
  onSearchChange: (value: string) => void;
}

// ==========================================
// TABLE HEADERS
// ==========================================

const TABLE_HEADERS: Record<
  MatchesSubType,
  [string, string]
> = {
  matches: ["Status", "Matched"],
  likes: ["Direction", "When"],
  roses: ["Direction", "When"],
  superlikes: ["Direction", "When"],
  compliments: ["Direction", "When"],
  incoming: ["Received with", "When"],
  expired: ["Status", "Created"],
  unmatched: ["Status", "Created"],
};

// ==========================================
// TABLE CLASSES
// ==========================================

const thClass =
  "px-5 py-2.5 text-left text-[11px] font-bold uppercase tracking-wide text-[#918B82]";

const tdClass =
  "px-5 py-3 text-[13px] text-[#292724]";

const badgeClass =
  "inline-flex whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold";

// ==========================================
// DIRECTION BADGE
// ==========================================

function getDirectionBadge(
  direction?: string | null,
) {
  switch (direction?.toUpperCase()) {
    case "SENT":
      return {
        label: "Sent",
        className:
          "bg-[#E5EEFF] text-[#2563EB]",
      };

    case "RECEIVED":
      return {
        label: "Received",
        className:
          "bg-[#E2F5EA] text-[#18AA68]",
      };

    default:
      return {
        label: formatMatchText(direction),
        className:
          "bg-[#EFECE6] text-[#918B82]",
      };
  }
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserMatchesTable({
  subType,
  items,
  totalItems,
  search,
  onSearchChange,
}: Props) {
  const config = MATCHES_TABS.find(
    (tab) => tab.value === subType,
  );

  const headers = TABLE_HEADERS[subType];

  // Status-based tabs

  const isStatusTab =
    subType === "matches" ||
    subType === "expired" ||
    subType === "unmatched";

  // Direction-based tabs

  const isDirectionTab =
    subType === "likes" ||
    subType === "roses" ||
    subType === "superlikes" ||
    subType === "compliments";

  return (
    <section className="overflow-hidden rounded-[17px] border border-[#E6E0D8] bg-white shadow-sm">

      {/* ===================================
          TABLE HEADER
      =================================== */}

      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">

        <div className="flex items-center gap-2.5">

          <h3 className="text-[16px] font-bold text-[#292724]">
            {config?.title || "Members"}
          </h3>

          <span className="rounded-full bg-[#F2EFE8] px-2 py-0.5 text-[11px] font-bold text-[#918B82]">
            {totalItems.toLocaleString("en-IN")}
          </span>

        </div>

        {/* Search */}

        <div className="relative w-full sm:w-[220px]">

          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#918B82]"
          />

          <input
            type="search"
            aria-label="Search members"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search member..."
            className="h-[34px] w-full rounded-lg border border-[#E6E0D8] bg-[#FCFAF7] pl-9 pr-3 text-[12px] text-[#292724] outline-none placeholder:text-[#A49E94] focus:border-[#E95179]"
          />

        </div>

      </div>

      {/* ===================================
          EMPTY STATE
      =================================== */}

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center border-t border-[#E6E0D8] px-5 py-14 text-center">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F1EB]">

            <Heart
              size={22}
              className="text-[#B4ACA1]"
            />

          </div>

          <h4 className="mt-3 text-[14px] font-bold text-[#292724]">
            No records found
          </h4>

          <p className="mt-1 text-[12px] text-[#918B82]">
            {search.trim()
              ? "Try searching with a different name."
              : `No ${subType} records are available for this member.`}
          </p>

        </div>
      ) : (

        /* =================================
           TABLE
        ================================= */

        <div className="overflow-x-auto">

          <table className="w-full min-w-[650px] border-collapse text-left">

            {/* =============================
                TABLE HEAD
            ============================= */}

            <thead className="border-y border-[#E6E0D8] bg-[#F4F1EB]">

              <tr>

                <th className={`${thClass} w-[35%]`}>
                  Member
                </th>

                <th className={`${thClass} w-[25%]`}>
                  {headers[0]}
                </th>

                <th className={`${thClass} w-[20%]`}>
                  Tier
                </th>

                <th className={`${thClass} w-[20%]`}>
                  {headers[1]}
                </th>

              </tr>

            </thead>

            {/* =============================
                TABLE BODY
            ============================= */}

            <tbody>

              {items.map((item) => {
                const member = item.member;

                const name =
                  member?.fullName ||
                  "Unknown member";

                // Match status

                const status =
                  getMatchStatus(item.status);

                // Package tier

                const tier =
                  getMatchPackage(member?.package);

                // Interaction type

                const interaction =
                  getInteractionType(item.type);

                // Sent / Received direction

                const direction =
                  getDirectionBadge(item.direction);

                // Match source

                const source =
                  formatMatchSource(item.matchSource);

                // Member subtitle

                const subtitle = [
                  member?.city,

                  subType === "matches" && source
                    ? `via ${source}`
                    : null,
                ]
                  .filter(Boolean)
                  .join(" · ");

                // Display date

                const date =
                  subType === "matches"
                    ? item.matchedAt ??
                      item.createdAt
                    : item.createdAt;

                return (
                  <tr
                    key={item.id}
                    className="border-b border-[#E6E0D8] transition-colors last:border-b-0 hover:bg-[#FCFAF7]"
                  >

                    {/* =====================
                        MEMBER
                    ===================== */}

                    <td className={tdClass}>

                      <div className="flex min-w-0 items-center gap-3">

                        <ProfileAvatar
                          key={`${member?.id ?? item.memberId}:${member?.profilePhoto ?? ""}`}
                          photo={
                            member?.profilePhoto ??
                            null
                          }
                          name={name}
                          size={40}
                        />

                        <div className="min-w-0">

                          <p className="truncate text-[13px] font-bold text-[#292724]">

                            {name}

                            {member?.age != null &&
                              `, ${member.age}`}

                          </p>

                          <p className="mt-0.5 truncate text-[12px] text-[#918B82]">
                            {subtitle || "—"}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* =====================
                        STATUS / DIRECTION
                    ===================== */}

                    <td className={tdClass}>

                      {isStatusTab ? (

                        // Matches / Unmatched

                        <span
                          className={`${badgeClass} ${status.className}`}
                        >
                          {status.label}
                        </span>

                      ) : isDirectionTab ? (

                        // Likes / Roses /
                        // Superlikes / Compliments

                        <span
                          className={`${badgeClass} ${direction.className}`}
                        >
                          {direction.label}
                        </span>

                      ) : (

                        // Other interaction types

                        <div>

                          <span
                            className={`${badgeClass} ${interaction.className}`}
                          >
                            {interaction.label}
                          </span>

                          {item.direction && (
                            <p className="mt-1 text-[10px] text-[#918B82]">
                              {direction.label}
                            </p>
                          )}

                        </div>

                      )}

                    </td>

                    {/* =====================
                        PACKAGE TIER
                    ===================== */}

                    <td className={tdClass}>

                      <span
                        className={`${badgeClass} ${tier.className}`}
                      >
                        {tier.label}
                      </span>

                    </td>

                    {/* =====================
                        DATE
                    ===================== */}

                    <td className={tdClass}>

                      <span className="whitespace-nowrap text-[12px] font-medium text-[#918B82]">
                        {formatMatchTime(date)}
                      </span>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>
      )}

    </section>
  );
}