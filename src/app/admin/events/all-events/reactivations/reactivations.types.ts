import type { EventsPagination } from "../eventsApi";

// ==========================================
// REACTIVATION STATUS
// ==========================================

export type ReactivationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "REJECTED"
  | "PUBLISHED"
  | "PAUSED"
  | "EXPIRED"
  | "COMPLETED"
  | "CANCELLED";

// ==========================================
// REACTIVATION DATE
// ==========================================

export interface ReactivationDate {
  id: string;

  eventId?: string;

  reactivationId?: string | null;

  startDateTime: string;

  endDateTime: string;

  gateOpensAt?: string | null;

  timezone?: string | null;

  status?: string;

  isPrimary?: boolean;

  isMoreDate?: boolean;

  totalGuestCapacity?: number | null;

  bookingOpensAt?: string | null;

  bookingClosesAt?: string | null;

  isBookingEnabled?: boolean;

  cancelledAt?: string | null;

  cancellationReason?: string | null;

  expiredAt?: string | null;

  completedAt?: string | null;

  createdAt?: string;

  updatedAt?: string;
}

// ==========================================
// ORGANIZER
// ==========================================

export interface ReactivationOrganizer {
  businessId?: string;

  brandName?: string | null;

  legalName?: string | null;

  city?: string | null;

  logoUrl?: string | null;
}

// ==========================================
// ORIGINAL EVENT INFORMATION
// ==========================================

export interface ReactivationEvent {
  isTrending?: boolean;
  organizerVenue?: {city?: string; name?: string} | null;
  id?: string;

  eventId?: string;

  title: string;

  status?: string;

  businessDetailsId?: string;

  eventReactiveStatus?: string | null;

  eventDurationType?: string;

  tripType?: string | null;

  coverPhoto?: string | null;

  totalCapacity?: number | null;

  venueName?: string | null;

  pickupCity?: string | null;

  destinationPlace?: string | null;

  category?: {
    id?: string;
    label?: string;
    icon?: string | null;
  } | null;

  organizer?: ReactivationOrganizer | null;

  host?: {
    fullName?: string | null;
    name?: string | null;
  } | null;
}

// ==========================================
// REACTIVATION LIST ITEM
// ==========================================

export interface ReactivationItem {
  eventDateStatus?: string | null;
  id?: string;

  reactivationId?: string;

  eventId?: string;

  title?: string;

  status?: string;

  reactivationStatus?: string;

  previousEventStatus?: string | null;

  eventDurationType?: string;

  submittedAt?: string | null;

  reviewedAt?: string | null;

  approvedAt?: string | null;

  rejectedAt?: string | null;

  rejectionReason?: string | null;

  publishedAt?: string | null;

  pausedAt?: string | null;

  pauseReason?: string | null;

  expiredAt?: string | null;

  completedAt?: string | null;

  cancelledAt?: string | null;

  cancellationReason?: string | null;

  createdAt?: string;

  updatedAt?: string;

  dates?: ReactivationDate[] | null;

  proposedDates?: ReactivationDate[] | null;

  publishedDates?: ReactivationDate[] | null;

  organizer?: ReactivationOrganizer | null;

  event?: ReactivationEvent | null;
}

// ==========================================
// NORMALIZED TABLE ROW
// ==========================================

export interface ReactivationListing {
  city: string;
  venue: string;
  isTrending?: boolean;
  id: string;

  eventId: string;

  title: string;

  icon: string;

  format: string;

  organizer: string;

  previousStatus: string;

  status: string;

  proposedDate: string;

  submittedAt: string;

  totalCapacity: number | null;

  rejectionReason: string | null;
}

// ==========================================
// API RESPONSE
// ==========================================

export interface ReactivationsResponse {
  success: boolean;

  message?: string;

  data: ReactivationItem[];

  pagination: EventsPagination;
}

// ==========================================
// NORMALIZED PAGE RESPONSE
// ==========================================

export interface ReactivationsPage {
  rows: ReactivationListing[];

  pagination: EventsPagination;
}