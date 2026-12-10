"use client";

import type {
  WalletSubType,
  UserWalletBalances,
} from "../types/userWallet";

import {
  WALLET_TABS,
  formatWalletNumber,
} from "../utils/wallet.utils";

// ==========================================
// PROPS
// ==========================================

interface Props {
  activeTab: WalletSubType;
  balances?: UserWalletBalances;
  onChange: (value: WalletSubType) => void;
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function UserWalletTabs({
  activeTab,
  balances,
  onChange,
}: Props) {
  const values: Record<WalletSubType, string> = {
    coins: balances
      ? `🪙 ${formatWalletNumber(
          balances.coins.balance,
        )}`
      : "—",

    roses: balances
      ? `${formatWalletNumber(
          balances.roses.balance,
        )} roses`
      : "—",

    compliments: balances
      ? `${formatWalletNumber(
          balances.compliments.balance,
        )} compliments`
      : "—",

    boosts: balances
      ? `${balances.boosts.remaining} / ${balances.boosts.total}`
      : "—",

    date_plans: balances
      ? `${balances.datePlans.hosted} hosted · ${balances.datePlans.joined} joined`
      : "—",
  };

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">

      {WALLET_TABS.map((tab) => {
        const isActive =
          activeTab === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(tab.value)}
            className={`
              flex min-h-[70px] items-center
              gap-3 rounded-[16px] border
              px-4 py-3 text-left
              transition-all duration-200
              ${
                isActive
                  ? "border-[#E95179] bg-[#FCE8ED] ring-1 ring-inset ring-[#E95179]"
                  : "border-[#E6E0D8] bg-white hover:border-[#E95179]"
              }
            `}
          >

            {/* ICON */}

            <div
              className={`
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-xl text-[19px]
                ${tab.iconClass}
              `}
            >
              {tab.icon}
            </div>

            {/* LABEL AND BALANCE */}

            <div className="min-w-0">

              <h4 className="text-[14px] font-bold text-[#171717]">
                {tab.label}
              </h4>

              <p className="mt-0.5 text-[12px] font-medium text-[#918B82]">
                {values[tab.value]}
              </p>

            </div>

          </button>
        );
      })}

    </div>
  );
}