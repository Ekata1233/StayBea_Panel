"use client";

import { useState, useMemo } from "react";

import Image from "next/image";

import {
  Gift,
  Coins,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useUserDetails } from "../hooks/useUserDetails";

import type {
  UserTabProps,
  UserGiftItem,
  UserGiftsData,
} from "../types/userDetails";

import {
  SectionCard,
  StatCard,
  TabLoading,
  TabError,
  TabEmpty,
  dateText,
  numberText,
} from "./UserTabUI";

// ==========================================
// CONSTANTS
// ==========================================

const PAGE_LIMIT = 10;

// ==========================================
// GIFT IMAGE
// ==========================================

function GiftImage({
  item,
}: {
  item: UserGiftItem;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative flex h-[34px] w-[34px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#F7F4EF]">
      {item.giftImage && !failed ? (
        <Image
          src={item.giftImage}
          alt={item.giftName}
          fill
          sizes="34px"
          className="object-contain p-0.5"
          onError={() => setFailed(true)}
        />
      ) : (
        <Gift
          size={17}
          className="text-[#E95179]"
        />
      )}
    </div>
  );
}

// ==========================================
// GIFT STATUS
// ==========================================

function GiftStatus({
  status,
}: {
  status: string;
}) {
  const normalizedStatus = status.toUpperCase();

  const statusColors: Record<string, string> = {
    LOCKED: "bg-[#FBF0D8] text-[#B77900]",
    UNLOCKED: "bg-[#E2F5EA] text-[#18AA68]",
    REDEEMED: "bg-[#E2F5EA] text-[#18AA68]",
    SUCCESS: "bg-[#E2F5EA] text-[#18AA68]",
    COMPLETED: "bg-[#E2F5EA] text-[#18AA68]",
    PENDING: "bg-[#FBF0D8] text-[#B77900]",
    EXPIRED: "bg-[#F0EDE8] text-[#918B82]",
    CANCELLED: "bg-[#FCE6E6] text-[#E5484D]",
    FAILED: "bg-[#FCE6E6] text-[#E5484D]",
    REFUNDED: "bg-[#FCE6E6] text-[#E5484D]",
  };

  const label = normalizedStatus
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) =>
      char.toUpperCase(),
    );

  return (
    <span
      className={`
        inline-flex shrink-0 items-center
        whitespace-nowrap rounded-md
        px-2 py-0.5
        text-[10px] font-semibold
        leading-[13px]
        ${
          statusColors[normalizedStatus] ||
          "bg-[#F0EDE8] text-[#918B82]"
        }
      `}
    >
      {label}
    </span>
  );
}

// ==========================================
// GIFT ROW
// ==========================================

function GiftRow({
  item,
}: {
  item: UserGiftItem;
}) {
  const progress =
    item.requiredMessages > 0
      ? Math.min(
          100,
          Math.max(
            0,
            (item.messagesSent /
              item.requiredMessages) *
              100,
          ),
        )
      : 0;

  const isLocked =
    item.status === "LOCKED" &&
    item.requiredMessages > 0;

  return (
    <div className="border-b border-[#E6E0D8] px-4 py-2 transition-colors last:border-b-0 hover:bg-[#FCFAF7]">

      {/* MAIN GIFT ROW */}

      <div className="flex min-h-[34px] items-center gap-2.5">

        {/* GIFT IMAGE */}

        <GiftImage
          key={item.giftImage}
          item={item}
        />

        {/* GIFT INFORMATION */}

        <div className="min-w-0 flex-1">

          {/* GIFT NAME AND STATUS */}

          <div className="flex min-w-0 items-center gap-2">

            <p
              title={item.giftName}
              className="truncate text-[12px] font-bold leading-[16px] text-[#292724]"
            >
              {item.giftName}
            </p>

            <GiftStatus status={item.status} />

          </div>

          {/* MEMBER NAME AND DATE */}

          <div className="mt-0.5 flex min-w-0 items-center gap-1.5 text-[11px] leading-[15px] text-[#918B82]">

            <span
              className="truncate"
              title={
                item.member?.fullName ||
                "Unknown member"
              }
            >
              {item.direction === "SENT"
                ? "To"
                : "From"}{" "}

              <span className="font-medium">
                {item.member?.fullName ||
                  "Unknown member"}
              </span>
            </span>

            <span className="shrink-0">
              ·
            </span>

            <span className="shrink-0 whitespace-nowrap">
              {dateText(item.createdAt)}
            </span>

          </div>

        </div>

        {/* COIN AMOUNT */}

        <div className="flex shrink-0 items-center gap-1.5 text-[12px] font-bold leading-none text-[#D09A32]">

          <Coins size={14} />

          {numberText(item.pricePaid)}

        </div>

      </div>

      {/* ===================================
          UNLOCK PROGRESS
      =================================== */}

      {isLocked && (
        <div className="mt-1.5 flex items-center gap-2 pl-[44px]">

          <span className="shrink-0 text-[10px] leading-[12px] text-[#918B82]">
            Unlock progress
          </span>

          <div
            role="progressbar"
            aria-label="Gift unlock progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            className="h-1 flex-1 overflow-hidden rounded-full bg-[#F1EDE7]"
          >
            <div
              className="h-full rounded-full bg-[#E95179] transition-all"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          <span className="shrink-0 text-[10px] font-medium leading-[12px] text-[#918B82]">
            {item.messagesSent}/
            {item.requiredMessages}
          </span>

        </div>
      )}

    </div>
  );
}

// ==========================================
// PAGINATION PROPS
// ==========================================

interface GiftPaginationProps {
  page: number;
  limit: number;
  totalPages: number;
  totalItems: number;
  onChange: (page: number) => void;
}

// ==========================================
// GIFT PAGINATION
// ==========================================

function GiftPagination({
  page,
  limit,
  totalPages,
  totalItems,
  onChange,
}: GiftPaginationProps) {
  const safeTotalPages = Math.max(1, totalPages);

  const currentPage = Math.min(
    Math.max(1, page),
    safeTotalPages,
  );

  // ========================================
  // RECORD RANGE
  // ========================================

  const start =
    totalItems === 0
      ? 0
      : Math.min(
          (currentPage - 1) * limit + 1,
          totalItems,
        );

  const end = Math.min(
    currentPage * limit,
    totalItems,
  );

  // ========================================
  // MAXIMUM FIVE PAGE NUMBERS
  // ========================================

  const startPage = Math.max(
    1,
    Math.min(
      currentPage - 2,
      safeTotalPages - 4,
    ),
  );

  const endPage = Math.min(
    safeTotalPages,
    startPage + 4,
  );

  const pages = Array.from(
    {
      length: endPage - startPage + 1,
    },
    (_, index) => startPage + index,
  );

  // ========================================
  // PAGE CHANGE
  // ========================================

  const handlePageChange = (
    nextPage: number,
  ) => {
    if (
      nextPage < 1 ||
      nextPage > safeTotalPages ||
      nextPage === page ||
      totalItems === 0
    ) {
      return;
    }

    onChange(nextPage);
  };

  const buttonClass =
    "flex h-7 min-w-7 items-center justify-center rounded-md border border-[#E6E0D8] bg-white px-1.5 text-[11px] font-semibold text-[#292724] transition-colors hover:bg-[#F4F1EB] disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E0D8] bg-white px-4 py-2.5">

      {/* RECORD COUNT */}

      <p className="text-[11px] text-[#918B82]">

        Showing{" "}

        <span className="font-semibold text-[#292724]">
          {numberText(start)}–{numberText(end)}
        </span>

        {" "}of{" "}

        <span className="font-semibold text-[#292724]">
          {numberText(totalItems)}
        </span>

      </p>

      {/* PAGINATION BUTTONS */}

      <div className="flex items-center gap-1">

        {/* PREVIOUS BUTTON */}

        <button
          type="button"
          aria-label="Previous page"
          disabled={
            currentPage <= 1 ||
            totalItems === 0
          }
          onClick={() =>
            handlePageChange(currentPage - 1)
          }
          className={buttonClass}
        >
          <ChevronLeft size={14} />
        </button>

        {/* PAGE NUMBERS */}

        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            aria-label={`Page ${pageNumber}`}
            aria-current={
              currentPage === pageNumber
                ? "page"
                : undefined
            }
            disabled={totalItems === 0}
            onClick={() =>
              handlePageChange(pageNumber)
            }
            className={`
              flex h-7 min-w-7 items-center
              justify-center rounded-md border
              px-1.5 text-[11px] font-semibold
              transition-colors
              disabled:cursor-not-allowed
              ${
                currentPage === pageNumber
                  ? "border-[#292724] bg-[#292724] text-white"
                  : "border-[#E6E0D8] bg-white text-[#918B82] hover:bg-[#F4F1EB]"
              }
            `}
          >
            {pageNumber}
          </button>
        ))}

        {/* NEXT BUTTON */}

        <button
          type="button"
          aria-label="Next page"
          disabled={
            currentPage >= safeTotalPages ||
            totalItems === 0
          }
          onClick={() =>
            handlePageChange(currentPage + 1)
          }
          className={buttonClass}
        >
          <ChevronRight size={14} />
        </button>

      </div>

    </div>
  );
}

// ==========================================
// MAIN GIFTS COMPONENT
// ==========================================

export default function UserGifts({
  userId,
  token,
}: UserTabProps) {

  // ========================================
  // PAGINATION STATES
  // ========================================

  const [sentPage, setSentPage] =
    useState(1);

  const [receivedPage, setReceivedPage] =
    useState(1);

  // ========================================
  // QUERY PARAMETERS
  // ========================================

  const queryParams = useMemo(
    () => ({
      sentPage,
      receivedPage,
      limit: PAGE_LIMIT,
    }),
    [sentPage, receivedPage],
  );

  // ========================================
  // API INTEGRATION
  // ========================================

  const {
    data,
    loading,
    error,
    refresh,
  } = useUserDetails<UserGiftsData>(
    userId,
    "gifts",
    queryParams,
    token,
  );

  // ========================================
  // LOADING STATE
  // ========================================

  if (loading) {
    return <TabLoading />;
  }

  // ========================================
  // ERROR STATE
  // ========================================

  if (error) {
    return (
      <TabError
        message={error}
        onRetry={refresh}
      />
    );
  }

  // ========================================
  // EMPTY STATE
  // ========================================

  if (!data) {
    return <TabEmpty />;
  }

  const { summary, pagination } = data;

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div className="space-y-3">

      {/* ===================================
          GIFT STATISTICS
      =================================== */}

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

        {/* GIFTS SENT */}

        <StatCard
          label="Gifts sent"
          value={numberText(
            summary.totalSent,
          )}
          icon={
            <ArrowUpRight size={17} />
          }
          color="#E95179"
        />

        {/* GIFTS RECEIVED */}

        <StatCard
          label="Gifts received"
          value={numberText(
            summary.totalReceived,
          )}
          icon={
            <ArrowDownLeft size={17} />
          }
          color="#18AA68"
        />

        {/* COINS SPENT */}

        <StatCard
          label="Coins spent"
          value={numberText(
            summary.totalCoinsSpent,
          )}
          icon={<Coins size={17} />}
          color="#D09A32"
        />

        {/* RECEIVED GIFT VALUE */}

        <StatCard
          label="Received gift value"
          value={numberText(
            summary.totalReceivedGiftValue,
          )}
          icon={<Gift size={17} />}
          color="#8262CF"
        />

      </div>

      {/* ===================================
          GIFT HISTORY
      =================================== */}

      <div className="grid grid-cols-1 items-start gap-3 xl:grid-cols-2">

        {/* =================================
            GIFTS SENT
        ================================= */}

        <SectionCard
          title="Gifts sent"
          count={summary.totalSent}
        >

          {/* SENT GIFT LIST */}

          {data.giftsSent.length > 0 ? (
            data.giftsSent.map((item) => (
              <GiftRow
                key={item.id}
                item={item}
              />
            ))
          ) : (
            <TabEmpty message="No gifts sent" />
          )}

          {/* SENT PAGINATION */}

          <GiftPagination
            page={sentPage}
            limit={PAGE_LIMIT}
            totalPages={
              pagination.sent.totalPages
            }
            totalItems={
              pagination.sent.totalItems
            }
            onChange={setSentPage}
          />

        </SectionCard>

        {/* =================================
            GIFTS RECEIVED
        ================================= */}

        <SectionCard
          title="Gifts received"
          count={summary.totalReceived}
        >

          {/* RECEIVED GIFT LIST */}

          {data.giftsReceived.length > 0 ? (
            data.giftsReceived.map(
              (item) => (
                <GiftRow
                  key={item.id}
                  item={item}
                />
              ),
            )
          ) : (
            <TabEmpty message="No gifts received" />
          )}

          {/* RECEIVED PAGINATION */}

          <GiftPagination
            page={receivedPage}
            limit={PAGE_LIMIT}
            totalPages={
              pagination.received.totalPages
            }
            totalItems={
              pagination.received.totalItems
            }
            onChange={setReceivedPage}
          />

        </SectionCard>

      </div>

    </div>
  );
}