export type VerificationType =
  | "PHONE_VERIFICATION"
  | "GOVERNMENT_ID"
  | "FACE_VERIFICATION"
  | "VIDEO_VERIFICATION";

export type VerificationStatus =
  | "VERIFIED"
  | "APPROVED"
  | "PENDING"
  | "IN_PROGRESS"
  | "UNDER_REVIEW"
  | "REJECTED"
  | "FAILED"
  | "NOT_STARTED"
  | "EXPIRED"
  | "LOCKED";

// ==========================================
// VERIFICATION SUMMARY
// ==========================================

export interface VerificationSummary {
  trustScore: number;
  calculatedTrustScore: number;
  trustPercentage: number;

  badgeCount: number;
  earnedPoints: number;
  maxPoints: number;

  totalVerifications: number;
  completedCount: number;
  remainingCount: number;

  inProgressCount: number;
  notStartedCount: number;
  rejectedCount: number;
  expiredCount: number;
  lockedCount: number;

  completionPercentage: number;
  pendingReviewCount: number;

  isFullyVerified: boolean;
  isPhoneVerified: boolean;
  isGovernmentIdVerified: boolean;
  isFaceVerified: boolean;
  isVideoVerified: boolean;
}

// ==========================================
// VERIFICATION FLOW
// ==========================================

export interface VerificationFlowItem {
  type: VerificationType;
  title: string;
  description: string;

  status: VerificationStatus;

  points: number;
  maxPoints: number;

  verifiedAt: string | null;
  expiresAt: string | null;
}

// ==========================================
// VERIFICATION DETAILS
// ==========================================

export interface VerificationDetail
  extends VerificationFlowItem {
  id?: string;

  storedStatus?: VerificationStatus;
  isVerified: boolean;

  storedPoints?: number;

  phoneNumber?: string | null;
  method?: string | null;
  provider?: string | null;

  startedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  memberSince?: string | null;

  rejectionReason?: string | null;
}

// ==========================================
// GOVERNMENT ID DETAILS
// ==========================================

export interface GovernmentIdDetails
  extends VerificationDetail {
  documentType: string | null;

  verifiedName: string | null;
  submittedName: string | null;
  documentNumber: string | null;

  providerRef: string | null;

  hasGovernmentIdPhoto: boolean;
  hasManualSubmission: boolean;

  manualVerification:
    | Record<string, unknown>
    | null;
}

// ==========================================
// PENDING REVIEWS
// ==========================================

// Pending items were empty in the supplied
// response. Their individual fields are
// not yet confirmed.

export interface PendingReviewItem {
  id?: string;
  verificationId?: string;
  type?: VerificationType;
  title?: string;
  description?: string;
  status?: string;
  submittedAt?: string | null;
  createdAt?: string | null;
}

export interface PendingReviews {
  totalPending: number;
  hasPendingReview: boolean;
  items: PendingReviewItem[];
}

// ==========================================
// ATTEMPT HISTORY
// ==========================================

export interface VerificationAttempt {
  id: string;
  verificationId: string;

  documentType: string | null;
  status: VerificationStatus;

  transactionId: string | null;
  referenceId: string | null;
  providerRequestId: string | null;

  consentGivenAt: string | null;
  authorizedAt: string | null;
  completedAt: string | null;
  expiresAt: string | null;

  failureReason: string | null;

  createdAt: string;
  updatedAt: string;
}

export interface VerificationAttemptHistory {
  totalAttempts: number;
  returnedAttempts: number;
  hasMore: boolean;
  items: VerificationAttempt[];
}

// ==========================================
// VERIFICATION MANAGEMENT
// ==========================================

export interface VerificationManagementItem {
  type: VerificationType;
  verificationId: string;

  status: VerificationStatus;

  eligibleForManualReview: boolean;
  eligibleForReverification: boolean;
  eligibleForRevocation: boolean;
}

export interface VerificationManagement {
  trustScore: number;
  calculatedTrustScore: number;

  manualTrustScoreEditingEnabled: boolean;
  manualReviewRequired: boolean;

  items: VerificationManagementItem[];
}

// ==========================================
// MAIN API DATA
// ==========================================

export interface UserVerificationData {
  id: string;
  fullName: string | null;
  accountStatus: string;

  verificationSummary: VerificationSummary;

  verificationFlow: VerificationFlowItem[];

  pendingReviews: PendingReviews;

  verificationDetails: VerificationDetail[];

  governmentIdDetails:
    | GovernmentIdDetails
    | null;

  faceVerification:
    | VerificationDetail
    | null;

  videoVerification:
    | VerificationDetail
    | null;

  attemptHistory: VerificationAttemptHistory;

  verificationManagement: VerificationManagement;
}

// ==========================================
// API RESPONSE
// ==========================================

export interface UserVerificationResponse {
  success: boolean;
  message: string;
  data: UserVerificationData;
}