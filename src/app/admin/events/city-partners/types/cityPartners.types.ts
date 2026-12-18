export const businessStatuses = [
  "DRAFT", "UNDER_REVIEW", "CHANGES_REQUIRED", "AGREEMENT_PENDING",
  "ACTIVE", "REJECTED", "SUSPENDED", "TERMINATED",
] as const;
export const accountStatuses = ["ACTIVE", "SUSPENDED", "DELETED"] as const;
export type OrganizerStatus = (typeof businessStatuses)[number];
export type AccountStatus = (typeof accountStatuses)[number];

export interface OrganizerSummary {
  totalOrganizers: number;

  DRAFT: number;
  UNDER_REVIEW: number;
  CHANGES_REQUIRED: number;
  AGREEMENT_PENDING: number;
  ACTIVE: number;
  REJECTED: number;
  SUSPENDED: number;
  TERMINATED: number;
}

export interface Organizer {
  businessId: string;

  legalName: string | null;
  logoUrl: string | null;

  createdAt: string;
  registeredSince: string | null;

  upcomingEvents: number;
  totalEvents: number;

  status: OrganizerStatus;
  accountStatus?: AccountStatus | null;

  principalPlace: string | null;

  totalRevenue: number;
  averageRating: number;
}

export interface OrganizerFilters {
  search: string | null;
  status: OrganizerStatus | null;
  accountStatus: string | null;
  constitution: string | null;
  onboardingStep: string | number | null;
  onboardingCompleted: boolean | null;
  gstVerificationStatus: string | null;
  panVerificationStatus: string | null;
  mcaVerificationStatus: string | null;
  authorizationStatus: string | null;
  state: string | null;
  sortBy: string;
}

export interface OrganizerPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface OrganizersData {
  summary: OrganizerSummary;
  filters: OrganizerFilters;
  items: Organizer[];
  pagination: OrganizerPagination;
}

export interface OrganizersApiResponse {
  success: boolean;
  message: string;
  data: OrganizersData;
}

export interface OrganizerQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: OrganizerStatus;
  accountStatus?: AccountStatus;

  sortBy?: string;
}

export type StatusFilters = Pick<OrganizerQuery, "status" | "accountStatus">;

export interface CityPartnersStats {
  activePartners: number;
  onboardingPartners: number;
  totalEvents: number;
  totalRevenue: number;
}