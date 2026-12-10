import type {
  PackageRecentCredit,
  PackageWeeklyPerk,
} from "../types/userPackage";

// ==========================================
// MEMBERSHIP ORDER
// ==========================================

export const MEMBERSHIP_ORDER: Record<
  string,
  number
> = {
  FREE: 0,
  PREMIUM: 1,
  PREMIUM_PLUS: 1,
  VIP: 2,
  VIP_ELITE: 3,
};

// ==========================================
// MEMBERSHIP ICON
// ==========================================

export function getPackageIcon(name: string) {
  switch (name) {
    case "PREMIUM":
    case "PREMIUM_PLUS":
      return "💎";

    case "VIP":
      return "👑";

    case "VIP_ELITE":
      return "✦";

    default:
      return "";
  }
}

// ==========================================
// FORMAT CURRENCY
// ==========================================

export function formatPackageCurrency(
  amount?: number | null,
  currency = "INR",
) {
  if (
    typeof amount !== "number" ||
    !Number.isFinite(amount)
  ) {
    return "—";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

// ==========================================
// FORMAT NUMBER
// ==========================================

export function formatPackageNumber(
  value?: number | null,
) {
  if (typeof value !== "number") {
    return "—";
  }

  return value.toLocaleString("en-IN");
}

// ==========================================
// FORMAT DATE
// ==========================================

export function formatPackageDate(
  value?: string | null,
) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

// ==========================================
// FORMAT TEXT
// ==========================================

export function formatPackageText(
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
// PACKAGE STATUS
// ==========================================

export function getPackageStatus(
  status?: string | null,
) {
  switch (status?.toUpperCase()) {
    case "ACTIVE":
      return {
        label: "Active",
        className:
          "bg-[#E2F5EA] text-[#18AA68]",
      };

    case "COMPLETED":
    case "SUCCESS":
    case "PAID":
      return {
        label: "Paid",
        className:
          "bg-[#E2F5EA] text-[#18AA68]",
      };

    case "PENDING":
    case "PROCESSING":
      return {
        label: formatPackageText(status),
        className:
          "bg-[#FBF0D8] text-[#B77900]",
      };

    case "FAILED":
    case "CANCELLED":
    case "REFUNDED":
      return {
        label: formatPackageText(status),
        className:
          "bg-[#FCE6E6] text-[#E5484D]",
      };

    default:
      return {
        label: formatPackageText(status),
        className:
          "bg-[#F0EDE8] text-[#918B82]",
      };
  }
}

// ==========================================
// PAYMENT PLATFORM
// ==========================================

export function getPackagePaymentPlatform(
  platform?: string | null,
) {
  switch (platform?.toUpperCase()) {
    case "ANDROID":
    case "GOOGLE_PLAY":
      return "Google Play";

    case "IOS":
    case "APP_STORE":
      return "App Store";

    case "RAZORPAY":
      return "Razorpay";

    case "WEB":
      return "Web";

    default:
      return platform
        ? formatPackageText(platform)
        : "Not recorded";
  }
}

// ==========================================
// WEEKLY PERK CONFIGURATION
// ==========================================

export const PERK_CONFIG: Record<
  string,
  {
    title: string;
    icon: string;
    wallet: string;
    order: number;
  }
> = {
  WEEKLY_BOOSTS: {
    title: "Profile Boosts",
    icon: "🚀",
    wallet: "Boosts",
    order: 0,
  },

  ROSES: {
    title: "Roses",
    icon: "🌹",
    wallet: "Roses",
    order: 1,
  },

  WEEKLY_COMPLIMENTS: {
    title: "Compliments",
    icon: "💝",
    wallet: "Compliments",
    order: 2,
  },

  WEEKLY_DATE_PLANS: {
    title: "Date Now plans",
    icon: "🗓️",
    wallet: "Date plans",
    order: 3,
  },
};

// ==========================================
// WEEKLY PERK STATUS
// ==========================================

export function getWeeklyPerkStatus(
  perk: PackageWeeklyPerk,
) {
  if (!perk.enabled) {
    return {
      label: "Disabled",
      className:
        "bg-[#F0EDE8] text-[#918B82]",
    };
  }

  if (perk.unlimited) {
    return {
      label: "∞ Unlimited · no top-up",
      className:
        "bg-[#EEE7FF] text-[#8B5CF6]",
    };
  }

  if (!perk.requiresAutoCredit) {
    return {
      label: "No weekly credit",
      className:
        "bg-[#F0EDE8] text-[#918B82]",
    };
  }

  if (perk.weeklyLimit === null) {
    return {
      label: "Limit not configured",
      className:
        "bg-[#F0EDE8] text-[#918B82]",
    };
  }

  if (perk.creditedThisPeriod) {
    return {
      label: `+${perk.weeklyLimit} / week · Credited`,
      className:
        "bg-[#E2F5EA] text-[#18AA68]",
    };
  }

  return {
    label: `+${perk.weeklyLimit} / week · Pending`,
    className:
      "bg-[#FBF0D8] text-[#B77900]",
  };
}

// ==========================================
// GROUP RECENT CREDITS BY DATE
// ==========================================

export interface GroupedPackageCredit {
  date: string;
  credits: PackageRecentCredit[];
}

export function groupPackageCredits(
  credits: PackageRecentCredit[],
): GroupedPackageCredit[] {
  const sortedCredits = [...credits].sort(
    (a, b) =>
      new Date(b.creditedAt).getTime() -
      new Date(a.creditedAt).getTime(),
  );

  const grouped = new Map<
    string,
    PackageRecentCredit[]
  >();

  for (const credit of sortedCredits) {
    const date = formatPackageDate(
      credit.creditedAt,
    );

    const existing = grouped.get(date) ?? [];

    existing.push(credit);

    grouped.set(date, existing);
  }

  return Array.from(grouped.entries()).map(
    ([date, items]) => ({
      date,
      credits: items,
    }),
  );
}