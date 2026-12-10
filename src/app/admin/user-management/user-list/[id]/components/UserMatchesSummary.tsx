"use client";

import {
  Heart,
  Flower2,
  Sparkles,
  MessageCircle,
} from "lucide-react";

import type {
  MatchesSubType,
  UserMatchItem,
  UserMatchesSummaryData,
  MatchesPagination,
} from "../types/userMatches";

// ==========================================
// PROPS
// ==========================================

interface Props {
  subType: MatchesSubType;
  summary: UserMatchesSummaryData;
  items: UserMatchItem[];
  pagination: MatchesPagination;
  search?: string;
  fullName?: string | null;
}

// ==========================================
// SUMMARY CONFIGURATION
// ==========================================

const SUMMARY_CONFIG = {
  likes: {
    icon: Heart,
    label: "Likes",
    receivedKey: "likesReceived",
    sentKey: "likesSent",
    receivedDescription: "Likes received",
    sentDescription: "Liked other members",
  },

  roses: {
    icon: Flower2,
    label: "Roses",
    receivedKey: "rosesReceived",
    sentKey: "rosesSent",
    receivedDescription: "Stand-out interest",
    sentDescription: "Roses sent to other members",
  },

  superlikes: {
    icon: Sparkles,
    label: "Superlikes",
    receivedKey: "superlikesReceived",
    sentKey: "superlikesSent",
    receivedDescription: "Received superlikes",
    sentDescription: "Superliked other members",
  },

  compliments: {
    icon: MessageCircle,
    label: "Compliments",
    receivedKey: "complimentsReceived",
    sentKey: "complimentsSent",
    receivedDescription: "Received compliments",
    sentDescription: "Complimented other members",
  },
} as const;

type SummaryTab = keyof typeof SUMMARY_CONFIG;

// ==========================================
// FORMAT COUNT
// ==========================================

function formatCount(value?: number) {
  return typeof value === "number" &&
    Number.isFinite(value)
    ? value.toLocaleString("en-IN")
    : "—";
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserMatchesSummary({
  subType,
  summary,
  items,
  pagination,
  search,
  fullName,
}: Props) {
  // Hide summary for other tabs.

  if (
    !Object.prototype.hasOwnProperty.call(
      SUMMARY_CONFIG,
      subType,
    )
  ) {
    return null;
  }

  const config =
    SUMMARY_CONFIG[subType as SummaryTab];

  const Icon = config.icon;

  const name = fullName || "Member";

  // ========================================
  // CHECK ALL RECORDS ARE AVAILABLE
  // ========================================

  const hasAllRecords =
    !search?.trim() &&
    pagination.page === 1 &&
    pagination.totalItems === items.length &&
    !pagination.hasNextPage;

  // ========================================
  // CALCULATE RECEIVED COUNT
  // ========================================
const receivedCount =
  summary?.[config.receivedKey] ??
  items.filter(
    (item) =>
      item.direction?.toUpperCase() === "RECEIVED",
  ).length;

const sentCount =
  summary?.[config.sentKey] ??
  items.filter(
    (item) =>
      item.direction?.toUpperCase() === "SENT",
  ).length;

  // ========================================
  // SUMMARY CARD DATA
  // ========================================

  const cards = [
    {
      key: "received",
      title: `${config.label} received`,
      count: receivedCount,
      description:
        subType === "likes"
          ? `${name} was liked`
          : config.receivedDescription,
      color: "text-[#D93260]",
    },
    {
      key: "sent",
      title: `${config.label} sent`,
      count: sentCount,
      description:
        subType === "likes"
          ? `${name} liked others`
          : config.sentDescription,
      color: "text-[#292724]",
    },
  ];

  // ========================================
  // DESIGN
  // ========================================

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

      {cards.map((card) => (
        <section
          key={card.key}
          className="rounded-[16px] border border-[#E6E0D8] bg-white px-5 py-3.5 shadow-sm"
        >

          {/* Icon and Count */}

          <div className="flex items-center gap-2.5">

            <Icon
              size={24}
              strokeWidth={2.5}
              className="text-[#E95179]"
            />

            <span
              className={`text-[26px] font-bold leading-none ${card.color}`}
            >
              {formatCount(card.count)}
            </span>

          </div>

          {/* Title */}

          <h4 className="mt-2 text-[12px] font-bold uppercase text-[#292724]">
            {card.title}
          </h4>

          {/* Description */}

          <p className="mt-1 text-[12px] font-medium text-[#918B82]">
            {card.description}
          </p>

        </section>
      ))}

    </div>
  );
}