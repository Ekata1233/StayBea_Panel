// ==========================================
// PARTNER AGREEMENT
// ==========================================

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

// ==========================================
// CREATE / UPDATE PAYLOAD
// ==========================================

export interface SavePartnerAgreementPayload {
  title: string;

  content: string;

  isActive: boolean;
}

// ==========================================
// API RESPONSE
// ==========================================

export interface PartnerAgreementResponse {
  success: boolean;

  message: string;

  data: PartnerAgreement | null;
}

// ==========================================
// NOTIFICATION
// ==========================================

export interface AgreementNotification {
  type: "success" | "error";

  message: string;
}

// ==========================================
// COMPONENT PROPS
// ==========================================

export interface AgreementsProps {
  isActive: boolean;
}

export interface AgreementEditorProps {
  content: string;

  onChange: (content: string) => void;

  disabled?: boolean;
}