// ==========================================
// MATCHES SUB TYPES
// ==========================================

export type MatchesSubType =
  | "matches"
  | "likes"
  | "roses"
  | "superlikes"
  | "compliments"
  | "incoming"
  | "expired"
  | "unmatched";

// ==========================================
// COUNTS
// ==========================================

export interface UserMatchesCounts {
  matchesCount: number;
  likesCount: number;
  rosesCount: number;
  superlikesCount: number;
  complimentsCount: number;
  incomingCount: number;
  expiredCount: number;
  unmatchedCount: number;
}

// ==========================================
// SUMMARY
// ==========================================

export interface UserMatchesSummaryData {
  // Matches

  activeMatches?: number;
  newMatches?: number;
  chattingMatches?: number;
  confirmedDates?: number;

  // Likes

  likesReceived?: number;
  likesSent?: number;

  // Roses

  rosesReceived?: number;
  rosesSent?: number;

  // Superlikes

  superlikesReceived?: number;
  superlikesSent?: number;

  // Compliments

  complimentsReceived?: number;
  complimentsSent?: number;

  // Unmatched

  totalUnmatched?: number;
}

// ==========================================
// MEMBER DETAILS
// ==========================================

export interface MatchMember {
  id: string;
  fullName: string | null;
  age: number | null;
  gender: string | null;
  profilePhoto: string | null;
  city: string | null;
  package: string | null;
  accountStatus: string;
}

// ==========================================
// MATCH ITEM
// ==========================================

export interface UserMatchItem {
  id: string;
  memberId: string;

  type: string;
  direction: string;
  status: string;

  isMatched?: boolean;
  matchSource?: string | null;

  createdAt: string;
  matchedAt?: string | null;
  lastMessageAt?: string | null;

  member: MatchMember | null;

  conversationId?: string | null;
  hasConversation?: boolean;
  hasMessages?: boolean;
}

// ==========================================
// PAGINATION
// ==========================================

export interface MatchesPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// ==========================================
// MAIN DATA
// ==========================================

export interface UserMatchesData {
  id: string;
  fullName: string | null;

  type: "matches";
  subType: MatchesSubType;

  counts: UserMatchesCounts;
  summary: UserMatchesSummaryData;
  items: UserMatchItem[];
  pagination: MatchesPagination;
}

// ==========================================
// API RESPONSE
// ==========================================

export interface UserMatchesResponse {
  success: boolean;
  message: string;
  data: UserMatchesData;
}

// ==========================================
// QUERY PARAMETERS
// ==========================================

export interface UserMatchesQuery {
  subType: MatchesSubType;
  page: number;
  limit: number;
  search?: string;
}