import type {
  WalletSubType,
  WalletTransaction,
} from "../types/userWallet";

// ==========================================
// WALLET TABS
// ==========================================

export const WALLET_TABS = [
  {
    value: "coins",
    label: "Coins",
    icon: "🪙",
    iconClass: "bg-[#FBF0D8]",
    description:
      "Spendable balance · the money wallet",
  },
  {
    value: "roses",
    label: "Roses",
    icon: "🌹",
    iconClass: "bg-[#FCE6EB]",
    description: "Available roses",
  },
  {
    value: "compliments",
    label: "Compliments",
    icon: "💝",
    iconClass: "bg-[#EEE7FF]",
    description: "Available compliments",
  },
  {
    value: "boosts",
    label: "Boosts",
    icon: "🚀",
    iconClass: "bg-[#E2F5EA]",
    description: "Available profile boosts",
  },
  {
    value: "date_plans",
    label: "Date plans",
    icon: "🗓️",
    iconClass: "bg-[#E5EEFF]",
    description: "Available date plans",
  },
] satisfies {
  value: WalletSubType;
  label: string;
  icon: string;
  iconClass: string;
  description: string;
}[];

// ==========================================
// FORMAT NUMBER
// ==========================================

export function formatWalletNumber(
  value?: number | null,
) {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value)
  ) {
    return "—";
  }

  return value.toLocaleString("en-IN");
}

// ==========================================
// FORMAT TEXT
// ==========================================

export function formatWalletText(
  value?: string | null,
) {
  if (!value) return "—";

  return value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) =>
      char.toUpperCase(),
    );
}

// ==========================================
// TRANSACTION LABEL
// ==========================================

export function getWalletTransactionLabel(
  transaction: WalletTransaction,
) {
  const labels: Record<string, string> = {
    GIFT_PURCHASE: "Gift purchase",
    GIFT_REDEEM: "Gift redeem",
    ROSE_REDEEM: "Rose redeem",
    WALLET_ROSE: "Rose purchase",
    WALLET_COMPLIMENT: "Compliment purchase",
    WALLET_DATE_PLAN: "Date plan purchase",
    BOOST_PURCHASE: "Boost purchase",
    DATE_PLAN_REFUND: "Refund",
    PACKAGE_BONUS: "Package bonus",
    WELCOME_BONUS: "Welcome bonus",
    DEPOSIT: "Coin top-up",
    WITHDRAWAL: "Withdrawal",
  };

  return (
    labels[transaction.source] ||
    labels[transaction.type] ||
    formatWalletText(transaction.type)
  );
}

// ==========================================
// TRANSACTION STATUS
// ==========================================

export function getWalletStatus(
  status?: string | null,
) {
  switch (status?.toUpperCase()) {
    case "SUCCESS":
    case "COMPLETED":
      return {
        label: "Success",
        className:
          "bg-[#E2F5EA] text-[#18AA68]",
      };

    case "PENDING":
    case "PROCESSING":
      return {
        label: "Processing",
        className:
          "bg-[#FBF0D8] text-[#B77900]",
      };

    case "FAILED":
      return {
        label: "Failed",
        className:
          "bg-[#FCE6E6] text-[#E5484D]",
      };

    case "REFUNDED":
      return {
        label: "Refunded",
        className:
          "bg-[#FCE6E6] text-[#E5484D]",
      };

    case "CANCELLED":
      return {
        label: "Cancelled",
        className:
          "bg-[#F0EDE8] text-[#918B82]",
      };

    default:
      return {
        label: formatWalletText(status),
        className:
          "bg-[#F0EDE8] text-[#918B82]",
      };
  }
}

// ==========================================
// TRANSACTION DIRECTION
// ==========================================

export function getWalletAmountDirection(
  transaction: WalletTransaction,
) {
  const { balanceBefore, balanceAfter } =
    transaction;

  // Use actual balance movement first.

  if (
    typeof balanceBefore === "number" &&
    typeof balanceAfter === "number"
  ) {
    if (balanceAfter > balanceBefore) {
      return "CREDIT";
    }

    if (balanceAfter < balanceBefore) {
      return "DEBIT";
    }

    return "NEUTRAL";
  }

  // Fallback when balances are unavailable.

  const creditTypes = [
    "DEPOSIT",
    "REFUND",
    "REWARD",
    "BONUS",
    "CREDIT",
  ];

  const debitTypes = [
    "PURCHASE",
    "WITHDRAWAL",
    "DEBIT",
  ];

  if (creditTypes.includes(transaction.type)) {
    return "CREDIT";
  }

  if (debitTypes.includes(transaction.type)) {
    return "DEBIT";
  }

  return "NEUTRAL";
}

// ==========================================
// FORMAT DATE AND TIME
// ==========================================

export function formatWalletDateTime(
  value?: string | null,
) {
  if (!value) {
    return {
      date: "—",
      time: "—",
    };
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return {
      date: "—",
      time: "—",
    };
  }

  return {
    date: date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    }),

    time: date.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    }),
  };
}