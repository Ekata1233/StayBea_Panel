import type {
  PartnerAgreement,
  PartnerAgreementResponse,
  SavePartnerAgreementPayload,
} from "./agreement.types";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:4000/api"
).replace(/\/+$/, "");

const AGREEMENT_API =
  `${API_BASE_URL}/admin/partner-agreement`;

// ==========================================
// GET PARTNER AGREEMENT
// ==========================================

export const getPartnerAgreement =
  async (
    signal?: AbortSignal,
  ): Promise<PartnerAgreement | null> => {
    const response = await fetch(
      `${AGREEMENT_API}/get`,
      {
        method: "GET",

        headers: {
          Accept: "application/json",
        },

        cache: "no-store",

        signal,
      },
    );

    const result =
      (await response.json()) as PartnerAgreementResponse;

    if (!response.ok || !result.success) {
      throw new Error(
        result.message ||
          "Unable to fetch partner agreement",
      );
    }

    return result.data ?? null;
  };

// ==========================================
// CREATE / UPDATE PARTNER AGREEMENT
// ==========================================

export const savePartnerAgreement =
  async (
    payload: SavePartnerAgreementPayload,
  ): Promise<PartnerAgreementResponse> => {
    const response = await fetch(
      `${AGREEMENT_API}/create`,
      {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(payload),
      },
    );

    const result =
      (await response.json()) as PartnerAgreementResponse;

    if (!response.ok || !result.success) {
      throw new Error(
        result.message ||
          "Unable to save partner agreement",
      );
    }

    return result;
  };