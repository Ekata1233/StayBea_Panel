import type {
  Organizer,
  OrganizerStatus,
  OrganizerSummary,
  CityPartnersStats,
} from "../types/cityPartners.types";

// ==========================================
// FORMAT REVENUE
// ==========================================

export function formatRevenue(
  value: number | null | undefined,
): string {
  const amount = Number(value ?? 0);

  if (!Number.isFinite(amount)) {
    return "—";
  }

  if (Math.abs(amount) >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)}Cr`;
  }

  if (Math.abs(amount) >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(amount);
}

// ==========================================
// FORMAT DATE
// ==========================================

export function formatPartnerDate(
  value?: string | null,
): string {
  if (!value) return "Not registered";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

// ==========================================
// PARTNER NAME
// ==========================================

export function getPartnerName(
  organizer: Organizer,
): string {
  return organizer.legalName?.trim() ||
    "Unnamed partner";
}

// ==========================================
// PARTNER INITIALS
// ==========================================

export function getPartnerInitials(
  name?: string | null,
): string {
  if (!name?.trim()) return "P";

  return name.trim().charAt(0).toUpperCase();
}

// ==========================================
// FORMAT STATUS
// ==========================================

export function formatOrganizerStatus(
  status: OrganizerStatus | "DELETED",
): string {
  return status
    .toLowerCase()
    .split("_")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1),
    )
    .join(" ");
}

// ==========================================
// EXTRACT CITY FROM ADDRESS
// ==========================================

export function getPartnerCity(
  address?: string | null,
): string {
  if (!address?.trim()) {
    return "City unavailable";
  }

  const cities = [
    "Mumbai",
    "Navi Mumbai",
    "Pune",
    "Bangalore",
    "Bengaluru",
    "Goa",
    "Delhi",
    "New Delhi",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Nashik",
    "Ahmedabad",
    "Surat",
    "Jaipur",
    "Nagpur",
    "Thane",
    "Indore",
    "Lucknow",
    "Chandigarh",
    "Kochi",
  ];

  const normalizedAddress =
    address.toLowerCase();

  const city = [...cities]
    .sort((a, b) => b.length - a.length)
    .find((item) =>
      new RegExp(`\\b${item}\\b`, "i").test(
        normalizedAddress,
      ),
    );

  return city || "City unavailable";
}

// ==========================================
// CALCULATE DASHBOARD STATS
// ==========================================

export function calculatePartnerStats(
  organizers: Organizer[],
  summary: OrganizerSummary | null,
): CityPartnersStats {
  return {
    activePartners: summary?.ACTIVE ?? 0,

    onboardingPartners:
      (summary?.DRAFT ?? 0) +
      (summary?.UNDER_REVIEW ?? 0) +
      (summary?.CHANGES_REQUIRED ?? 0) +
      (summary?.AGREEMENT_PENDING ?? 0),

    totalEvents: organizers.reduce(
      (total, organizer) =>
        total + (Number(organizer.totalEvents) || 0),
      0,
    ),

    totalRevenue: organizers.reduce(
      (total, organizer) =>
        total + (Number(organizer.totalRevenue) || 0),
      0,
    ),
  };
}