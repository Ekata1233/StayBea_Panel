export interface CommitmentUser {
  id: string;
  fullName: string | null;
  photoUrl: string | null;
  city: string | null;
  isVerified: boolean;
}

export type PairVerification =
  | "BOTH_VERIFIED"
  | "ONE_VERIFIED"
  | "NONE_VERIFIED";

export interface ExclusivePair {
  id: string;
  user1: CommitmentUser;
  user2: CommitmentUser;
  city: string | null;
  tag: string;
  status: "ACTIVE" | "ENDED";
  startedAt: string;
  endedAt: string | null;
  durationDays: number | null;
  verificationStatus: PairVerification;
}

export interface ExclusivityRequest {
  id: string;
  tag: string;
  status: string;
  sender: CommitmentUser;
  receiver: CommitmentUser;
  city: string | null;
  requestedAt: string;
  daysAgo: number;
}

export interface CommitmentStatsData {
  activeExclusivePairs: number;
  pendingRequests: number;
  averageExclusivityDays: number;
  startedThisWeek: number;
  endedThisWeek: number;
  endedLastWeek: number;
  endedChangePercentage: number | null;
}

export interface CommitmentIntentData {
  totalUsers: number;
  items: {
    label: string;
    count: number;
    percentage: number;
  }[];
}

export interface CommitmentPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface CommitmentDashboardData {
  stats: CommitmentStatsData;

  commitmentIntent: CommitmentIntentData;

  exclusivityRequests: {
    total: number;
    items: ExclusivityRequest[];
  };

  summary: {
    totalPairs: number;
    activePairs: number;
    endedPairs: number;
    recentlyEndedPairs: number;
  };

  items: ExclusivePair[];

  pagination: CommitmentPagination;
}

export interface VerificationItem {
  status: string;
  isVerified: boolean;
  verifiedAt?: string | null;
}

export interface CommitmentDetailsUser
  extends CommitmentUser {
  age: number | null;
  gender: string | null;
  accountStatus: string;
  isDeleted: boolean;

  verification: {
    phone: VerificationItem;
    governmentId: VerificationItem;
    face: VerificationItem;
    video: VerificationItem;
  };
}

export interface CommitmentDetailsData {
  id: string;

  relationship: {
    tag: string;
    status: string;
    city: string | null;
    startedAt: string;
    endedAt: string | null;
    durationDays: number | null;
    verificationStatus: PairVerification;
  };

  user1: CommitmentDetailsUser;
  user2: CommitmentDetailsUser;

  proposal: {
    id: string;
    status: string;

    proposedBy: {
      id: string;
      fullName: string | null;
    };

    proposedTo: {
      id: string;
      fullName: string | null;
    };

    proposedAt: string;
    respondedAt: string | null;
  } | null;
}

export interface CommitmentRequestDetailsData {
  id: string;
  tag: string;
  status: string;
  city: string | null;
  requestedAt: string;
  respondedAt: string | null;

  sender: CommitmentDetailsUser;
  receiver: CommitmentDetailsUser;

  relationship: {
    id: string;
    status: string;
    startedAt: string;
    endedAt: string | null;
  } | null;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}