"use client";

import type {
  UserWalletData,
} from "../types/userWallet";

import {
  WALLET_TABS,
  formatWalletNumber,
} from "../utils/wallet.utils";

// ==========================================
// PROPS
// ==========================================

interface Props {
  data: UserWalletData;
}

interface SummaryCard {
  label: string;
  value: string;
  description: string;
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserWalletSummary({
  data,
}: Props) {
  const {
    subType,
    balances,
    summary,
  } = data;

  const config = WALLET_TABS.find(
    (tab) => tab.value === subType,
  );

  if (!config) return null;

  // ========================================
  // CURRENT BALANCE
  // ========================================

  const balanceMap = {
    coins: balances.coins.balance,
    roses: balances.roses.balance,
    compliments: balances.compliments.balance,
    boosts: balances.boosts.remaining,
    date_plans: balances.datePlans.balance,
  };

  const balance = balanceMap[subType];

  // ========================================
  // SUMMARY CARDS
  // ========================================

  let cards: SummaryCard[] = [];

  switch (subType) {
    case "coins":
      cards = [
        {
          label: "Total deposited",
          value: formatWalletNumber(
            summary.totalDeposited,
          ),
          description: "Lifetime top-ups",
        },
        {
          label: "Coins spent",
          value: `🪙 ${formatWalletNumber(
            summary.totalSpent,
          )}`,
          description: "Lifetime spending",
        },
        {
          label: "Withdrawn",
          value: formatWalletNumber(
            summary.totalWithdrawn,
          ),
          description: "Total withdrawals",
        },
      ];
      break;

    case "roses":
      cards = [
        {
          label: "Available roses",
          value: formatWalletNumber(
            balances.roses.balance,
          ),
          description: "Current rose balance",
        },
      ];
      break;

    case "compliments":
      cards = [
        {
          label: "Available compliments",
          value: formatWalletNumber(
            balances.compliments.balance,
          ),
          description:
            "Current compliment balance",
        },
      ];
      break;

    case "boosts":
      cards = [
        {
          label: "Total boosts",
          value: formatWalletNumber(
            balances.boosts.total,
          ),
          description: "Total boost allocation",
        },
        {
          label: "Remaining boosts",
          value: formatWalletNumber(
            balances.boosts.remaining,
          ),
          description: "Available to use",
        },
        {
          label: "Used boosts",
          value: formatWalletNumber(
            balances.boosts.total -
              balances.boosts.remaining,
          ),
          description: "Total minus remaining",
        },
      ];
      break;

    case "date_plans":
      cards = [
        {
          label: "Available date plans",
          value: formatWalletNumber(
            balances.datePlans.balance,
          ),
          description: "Current balance",
        },
        {
          label: "Hosted",
          value: formatWalletNumber(
            balances.datePlans.hosted,
          ),
          description: "Date plans hosted",
        },
        {
          label: "Joined",
          value: formatWalletNumber(
            balances.datePlans.joined,
          ),
          description: "Date plans joined",
        },
      ];
      break;
  }

  return (
    <div>

      {/* ===================================
          MAIN BALANCE SECTION
      =================================== */}

      <div className="flex items-center gap-5 px-6 py-6">

        <div
          className={`
            flex h-[64px] w-[64px]
            shrink-0 items-center justify-center
            rounded-[17px] text-[30px]
            ${config.iconClass}
          `}
        >
          {config.icon}
        </div>

        <div>

          <p className="text-[13px] font-semibold text-[#918B82]">
            {config.label}
          </p>

          <div className="mt-0.5 flex items-center gap-2">

            <span className="text-[25px]">
              {config.icon}
            </span>

            <h2 className="text-[30px] font-bold leading-tight text-[#171717]">
              {formatWalletNumber(balance)}
            </h2>

          </div>

          <p className="mt-1 text-[13px] text-[#918B82]">
            {config.description}
          </p>

        </div>

      </div>

      {/* ===================================
          SUMMARY CARDS
      =================================== */}

      <div className="grid grid-cols-1 gap-3 border-y border-[#E6E0D8] px-6 py-4 sm:grid-cols-3">

        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-[14px] bg-[#F4F1EB] px-4 py-4"
          >

            <h3 className="text-[21px] font-bold leading-tight text-[#171717]">
              {card.value}
            </h3>

            <p className="mt-1 text-[12px] font-bold text-[#918B82]">
              {card.label}
            </p>

            <p className="mt-0.5 text-[12px] text-[#918B82]">
              {card.description}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}