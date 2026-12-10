export type QueryValue =
  | string
  | number
  | boolean
  | null
  | undefined;

export type UserDetailsQuery =
  Record<string, QueryValue>;

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface UserTabProps {
  userId: string;
  token?: string;
}

export interface Pagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// ==========================================
// GIFTS
// ==========================================

export interface UserGiftItem {
  id: string;
  giftId: string | number;
  giftName: string;
  giftImage: string | null;
  categoryName: string | null;
  pricePaid: number;
  direction: "SENT" | "RECEIVED";

  member: {
    id: string;
    fullName: string | null;
  };

  status: "LOCKED" | "UNLOCKED" | "EXPIRED";

  isUnlocked: boolean;
  requiredMessages: number;
  messagesSent: number;

  unlockedAt: string | null;
  expiresAt: string | null;
  createdAt: string;
}

export interface UserGiftsData {
  id: string;
  fullName: string | null;
  type: "gifts";

  summary: {
    totalGifts: number;
    totalSent: number;
    totalReceived: number;
    totalCoinsSpent: number;
    totalReceivedGiftValue: number;
  };

  giftsSent: UserGiftItem[];
  giftsReceived: UserGiftItem[];

  pagination: {
    sent: Pagination;
    received: Pagination;
  };
}

// ==========================================
// EVENTS
// ==========================================

export interface UserEventItem {
  bookingId: string;
  bookingNumber: string;
  eventId: string;
  eventDateId: string;

  title: string;

  eventDurationType:
    | "SINGLE_DAY"
    | "MULTI_DAY";

  startDateTime: string;
  endDateTime: string | null;
  timezone: string;

  city: string | null;
  venueName: string | null;
  fullAddress: string | null;
  locationLabel: string | null;

  ticketCount: number;
  seatCount: number;

  paidAmount: number;
  refundAmount: number;
  currency: string;

  bookingStatus: string;
  paymentStatus: string;
  displayStatus: string;
  statusColor: string;

  bookedAt: string;
}

export interface UserEventsData {
  summary: {
    totalEvents: number;
    totalBooked: number;
    totalAttended: number;
    totalCompleted: number;
    totalCancelled: number;
    totalRefunded: number;
    totalPending: number;
    totalPaidAmount: number;
    totalRefundAmount: number;
    currency: string;
  };

  events: UserEventItem[];
  pagination: Pagination;
}

export type UserSectionData =
  Record<string, unknown>;