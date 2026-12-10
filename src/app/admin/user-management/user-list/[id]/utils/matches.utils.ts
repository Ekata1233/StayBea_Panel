import type {
  MatchesSubType,
  UserMatchesCounts,
} from "../types/userMatches";

// ==========================================
// TAB CONFIGURATION
// ==========================================

export const MATCHES_TABS: {
  value: MatchesSubType;
  label: string;
  countKey: keyof UserMatchesCounts;
  title: string;
}[] = [
  {
    value: "matches",
    label: "Matches",
    countKey: "matchesCount",
    title: "Active matches",
  },
  {
    value: "likes",
    label: "Likes",
    countKey: "likesCount",
    title: "Recent likes",
  },
  {
    value: "roses",
    label: "Roses",
    countKey: "rosesCount",
    title: "Recent roses",
  },
  {
    value: "superlikes",
    label: "Superlikes",
    countKey: "superlikesCount",
    title: "Recent superlikes",
  },
  {
    value: "compliments",
    label: "Compliments",
    countKey: "complimentsCount",
    title: "Recent compliments",
  },
  {
    value: "unmatched",
    label: "Unmatched",
    countKey: "unmatchedCount",
    title: "Unmatched members",
  },
];

// ==========================================
// FORMAT TEXT
// ==========================================

export function formatMatchText(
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
// MATCH STATUS
// ==========================================

export function getMatchStatus(
  status?: string | null,
) {
  switch (status) {
    case "MATCHED_NEW":
      return {
        label: "Matched · new",
        className:
          "bg-[#E5EEFF] text-[#2563EB]",
      };

    case "MATCHED_CHATTING":
    case "CHATTING":
      return {
        label: "Matched · chatting",
        className:
          "bg-[#E2F5EA] text-[#18AA68]",
      };

    case "MATCHED":
      return {
        label: "Matched",
        className:
          "bg-[#E2F5EA] text-[#18AA68]",
      };

    case "DATE_CONFIRMED":
    case "CONFIRMED_DATE":
      return {
        label: "It's a date! 💕",
        className:
          "bg-[#FCE5EC] text-[#D93260]",
      };

    case "PENDING":
    case "INCOMING":
      return {
        label: formatMatchText(status),
        className:
          "bg-[#FFF1DC] text-[#C58A36]",
      };

    case "EXPIRED":
      return {
        label: "Expired",
        className:
          "bg-[#F0EDE8] text-[#918B82]",
      };

    case "UNMATCHED":
    case "REJECTED":
      return {
        label: formatMatchText(status),
        className:
          "bg-[#FDECEC] text-[#DC4545]",
      };

    default:
      return {
        label: formatMatchText(status),
        className:
          "bg-[#F0EDE8] text-[#918B82]",
      };
  }
}

// ==========================================
// PACKAGE BADGES
// ==========================================

export function getMatchPackage(
  packageType?: string | null,
) {
  switch (packageType) {
    case "VIP_ELITE":
      return {
        label: "✦ VIP Elite",
        className:
          "bg-[#EFECE6] text-[#292724]",
      };

    case "VIP":
      return {
        label: "👑 VIP",
        className:
          "bg-[#FFF1DC] text-[#C58A36]",
      };

    case "PREMIUM_PLUS":
      return {
        label: "💎 Premium+",
        className:
          "bg-[#FCE5EC] text-[#E95179]",
      };

    case "PREMIUM":
      return {
        label: "Premium",
        className:
          "bg-[#EEE8FF] text-[#8964FF]",
      };

    case "FREE":
      return {
        label: "Free",
        className:
          "bg-[#EFECE6] text-[#918B82]",
      };

    default:
      return {
        label: formatMatchText(packageType),
        className:
          "bg-[#EFECE6] text-[#918B82]",
      };
  }
}

// ==========================================
// INTERACTION TYPE
// ==========================================

export function getInteractionType(
  type?: string | null,
) {
  switch (type) {
    case "LIKE":
      return {
        label: "Like",
        className:
          "bg-[#E2F5EA] text-[#18AA68]",
      };

    case "ROSE":
      return {
        label: "Rose",
        className:
          "bg-[#E5EEFF] text-[#2563EB]",
      };

    case "SUPERLIKE":
    case "SUPER_LIKE":
      return {
        label: "Superlike",
        className:
          "bg-[#EEE8FF] text-[#8964FF]",
      };

    case "COMPLIMENT":
      return {
        label: "Compliment",
        className:
          "bg-[#FCE5EC] text-[#D93260]",
      };

    default:
      return {
        label: formatMatchText(type),
        className:
          "bg-[#EFECE6] text-[#918B82]",
      };
  }
}

// ==========================================
// MATCH SOURCE
// ==========================================

export function formatMatchSource(
  source?: string | null,
) {
  if (!source || source === "UNKNOWN") {
    return null;
  }

  switch (source) {
    case "MUTUAL_LIKE":
      return "Mutual like";

    case "ROSE":
      return "Rose";

    case "SUPERLIKE":
    case "SUPER_LIKE":
      return "Superlike";

    default:
      return formatMatchText(source);
  }
}

// ==========================================
// RELATIVE TIME
// ==========================================

export function formatMatchTime(
  value?: string | null,
) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  const seconds = Math.floor(
    (Date.now() - date.getTime()) / 1000,
  );

  if (seconds < 0) {
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  }

  if (seconds < 60) {
    return "Just now";
  }

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes} min ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} h ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `${days} d ago`;
  }

  if (days < 30) {
    return `${Math.floor(days / 7)} w ago`;
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}