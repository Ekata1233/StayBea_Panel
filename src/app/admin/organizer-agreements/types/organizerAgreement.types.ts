export type OrganizerAgreementStatus =
  | "PENDING"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "REJECTED";

export type AgreementSigningMethod =
  | "AADHAAR_ESIGN"
  | "MANUAL_SIGNATURE"
  | "DSC";

export type AgreementFilter =
  | "ALL"
  | OrganizerAgreementStatus;

export interface AgreementCounts {
  pendingCount: number;
  submittedCount: number;
  underReviewCount: number;
  approvedCount: number;
  rejectedCount: number;
  totalCount: number;
}

export interface AgreementBusiness {
  id: string;
  partnerId?: string;
  legalName: string;
  tradeName?: string | null;
  brandName: string | null;
  constitution?: string | null;
  gstNumber?: string | null;
  principalPlace: string | null;
  state: string | null;
  registeredPincode: string | null;
  status: string;
}

export interface OrganizerAgreementItem {
  id: string;
  partnerId: string;
  businessId: string;
  title: string;
  businessLegalName: string;
  signingMethod: AgreementSigningMethod | null;
  signatoryName: string | null;
  designation: string | null;
  status: OrganizerAgreementStatus;
  rejectionReason: string | null;
  submittedAt: string | null;
  verifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
  business: AgreementBusiness;
}

export interface OrganizerAgreementDetails
  extends OrganizerAgreementItem {
  agreementId: string;
  content: string;

  originalPdfUrl: string | null;
  originalPdfHash: string | null;

  signedPdfUrl: string | null;
  signedPdfHash: string | null;

  hasAcceptedAgreement: boolean;
  acceptedAt: string | null;

  adminRemarks: string | null;
  verifiedBy: string | null;
}

export interface AgreementPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface OrganizerAgreementListData {
  counts: AgreementCounts;
  items: OrganizerAgreementItem[];
  pagination: AgreementPagination;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface GetAgreementsParams {
  page: number;
  limit: number;
  status?: AgreementFilter;
  search?: string;
}

export interface ReviewAgreementPayload {
  status: "UNDER_REVIEW" | "APPROVED" | "REJECTED";
  rejectionReason?: string;
  adminRemarks?: string;
}