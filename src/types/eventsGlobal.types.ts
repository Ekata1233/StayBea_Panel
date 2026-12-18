// ==========================================
// EVENT CATEGORY TYPES
// ==========================================

export type EventDurationType =
  | "SINGLE_DAY"
  | "MULTI_DAY"
  | "BOTH";

export type CategoryStatusFilter =
  | "ALL"
  | "ACTIVE"
  | "INACTIVE";

export interface EventCategory {
  id: string;
  label: string;
  value: string;
  eventDurationType: EventDurationType;
  description: string | null;
  icon: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface EventCategoryForm {
  label: string;
  value: string;
  eventDurationType: EventDurationType;
  description: string;
  icon: string;
  sortOrder: number;
  isActive: boolean;
  image: File | null;
}

export interface CategoryFilters {
  page: number;
  limit: number;
  eventDurationType: EventDurationType | "ALL";
  status: CategoryStatusFilter;
}

export interface CategoryQuery {
  page: number;
  limit: number;
  eventDurationType?: EventDurationType;
  isActive?: boolean;
}

// ==========================================
// PAGINATION
// ==========================================

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// ==========================================
// AFTER EVENT TYPES
// ==========================================

export interface AfterEventStep {
  icon: string;
  title: string;
  description: string;
  sortOrder: number;
}

export interface AfterEventForm {
  afterEventPrivacyMessage: string;
  afterEventSteps: AfterEventStep[];
  isActive: boolean;
}

export interface AfterEvent extends AfterEventForm {
  id: string;
  isConfigured: boolean;
  totalSteps: number;
  createdAt?: string;
  updatedAt?: string;
}

// ==========================================
// COMMON API RESPONSE
// ==========================================

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: Pagination;
}

export interface CategoryListData {
  categories?: EventCategory[];
  items?: EventCategory[];
  pagination?: Pagination;
}

// ==========================================
// UI TYPES
// ==========================================

export type EventsGlobalTab =
  | "categories"
  | "after-event"
  | "agreements";

export interface Notification {
  type: "success" | "error";
  message: string;
}
export interface PartnerAgreement {
  id: string;
  key: string;
  title: string;
  content: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  eventPartnerId: string | null;
  businessDetailsId: string | null;
}
export interface SavePartnerAgreementPayload {
  title: string;
  content: string;
  isActive: boolean;
}
export interface PartnerAgreementResponse {
  success: boolean;
  message: string;
  data: PartnerAgreement | null;
}
export interface AgreementNotification {
  type: "success" | "error";
  message: string;
}
export interface AgreementsProps { isActive: boolean; }
export interface AgreementEditorProps {
  content: string;
  onChange: (content: string) => void;
  disabled?: boolean;
}
