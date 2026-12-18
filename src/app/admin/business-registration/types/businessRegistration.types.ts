// ==========================================
// DOCUMENT TYPE
// ==========================================

export type RegistrationDocumentType =
  | "CIN"
  | "UDYAM";

// ==========================================
// VERIFICATION STATUS
// ==========================================

export type RegistrationStatus =
  | "PENDING"
  | "UNDER_REVIEW"
  | "VERIFIED"
  | "REJECTED";

export type RegistrationFilter =
  | "ALL"
  | RegistrationStatus;

export type DocumentTypeFilter =
  | "ALL"
  | RegistrationDocumentType;

// ==========================================
// PARTNER
// ==========================================

export interface RegistrationPartner {
  id: string;
  fullName: string | null;
  phoneNumber: string | null;
  email: string | null;
}

// ==========================================
// BUSINESS
// ==========================================

export interface RegistrationBusiness {
  id: string;
  legalName: string | null;
  brandName: string | null;
  logoUrl: string | null;
  constitution: string | null;

  gstVerificationStatus: string | null;
  panVerificationStatus: string | null;
  mcaVerificationStatus: string | null;

  status: string;

  partner?: RegistrationPartner | null;
}

// ==========================================
// VERIFICATION DETAILS
// ==========================================

export interface RegistrationVerificationDetails {
  companyStatus?: string;
  registrar?: string;
  directorsOrPartners?: string[];

  enterpriseType?: string;
  majorActivity?: string;

  isNameMatched?: boolean;
}

// ==========================================
// REGISTRATION DOCUMENT
// ==========================================

export interface RegistrationDocument {
  id: string;
  businessId: string;

  documentType: RegistrationDocumentType;

  registrationNumber: string;
  documentName: string | null;
  documentSize: number | null;

  registeredName: string | null;
  registeredAt: string | null;

  status: RegistrationStatus;

  verificationDetails:
    | RegistrationVerificationDetails
    | null;

  verifiedAt: string | null;
  rejectionReason: string | null;

  submittedAt: string | null;
  createdAt: string;
  updatedAt: string;

  verifiedById: string | null;
  adminNote: string | null;

  business: RegistrationBusiness;
}

// ==========================================
// REGISTRATION DETAILS
// ==========================================

export interface RegistrationDetails
  extends RegistrationDocument {
  documentUrl: string | null;
  documentUrlExpiresIn: number | null;
}

// ==========================================
// COUNTS
// ==========================================

export interface RegistrationCounts {
  totalCount: number;
  pendingCount: number;
  underReviewCount: number;
  verifiedCount: number;
  rejectedCount: number;
}

// ==========================================
// PAGINATION
// ==========================================

export interface RegistrationPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// ==========================================
// LIST RESPONSE
// ==========================================

export interface RegistrationListData {
  counts?: RegistrationCounts;
  items: RegistrationDocument[];
  pagination: RegistrationPagination;
}

// ==========================================
// LIST QUERY
// ==========================================

export interface GetRegistrationParams {
  page: number;
  limit: number;

  status?: RegistrationFilter;
  documentType?: DocumentTypeFilter;

  search?: string;
}

// ==========================================
// COMMON API RESPONSE
// ==========================================

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ==========================================
// CIN VERIFICATION PAYLOAD
// ==========================================

export interface VerifyCinPayload {
  status: "VERIFIED";

  registeredName: string;
  registeredAt: string;

  companyStatus: string;
  registrar: string;
  directorsOrPartners: string[];

  isNameMatched: boolean;
  adminNote?: string;
}

// ==========================================
// UDYAM VERIFICATION PAYLOAD
// ==========================================

export interface VerifyUdyamPayload {
  status: "VERIFIED";

  registeredName: string;
  registeredAt: string;

  enterpriseType: string;
  majorActivity: string;

  isNameMatched: boolean;
  adminNote?: string;
}

// ==========================================
// REJECTION PAYLOAD
// ==========================================

export interface RejectRegistrationPayload {
  status: "REJECTED";
  rejectionReason: string;
  adminNote?: string;
}

// ==========================================
// UNDER REVIEW PAYLOAD
// ==========================================

export interface UnderReviewPayload {
  status: "UNDER_REVIEW";
}

// ==========================================
// COMPLETE REVIEW PAYLOAD
// ==========================================

export type ReviewRegistrationPayload =
  | VerifyCinPayload
  | VerifyUdyamPayload
  | RejectRegistrationPayload
  | UnderReviewPayload;