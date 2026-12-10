// ==========================================
// WALLET SUB TYPES
// ==========================================

export type WalletSubType =
  | "coins"
  | "roses"
  | "compliments"
  | "boosts"
  | "date_plans";

// ==========================================
// WALLET BALANCES
// ==========================================

export interface UserWalletBalances {
  coins: {
    balance: number;
  };

  roses: {
    balance: number;
  };

  compliments: {
    balance: number;
  };

  boosts: {
    total: number;
    remaining: number;
  };

  datePlans: {
    balance: number;
    hosted: number;
    joined: number;
  };
}

// ==========================================
// WALLET SUMMARY
// ==========================================

export interface UserWalletSummaryData {
  balance?: number;
  totalDeposited?: number;
  totalSpent?: number;
  totalWithdrawn?: number;
  totalRefunded?: number;
  totalRewards?: number;
  totalPackageBonus?: number;
  pendingTransactionsCount?: number;
  failedTransactionsCount?: number;
  totalTransactions?: number;

  [key: string]: unknown;
}

// ==========================================
// BALANCE DETAILS
// ==========================================

export interface WalletBalanceDetails {
  id: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
}

// ==========================================
// WALLET TRANSACTION
// ==========================================

export interface WalletTransaction {
  id: string;
  walletId?: string;

  type: string;
  source: string;
  status: string;

  amount: number;
  unit: string;

  referenceId: string | null;
  description: string | null;

  balanceBefore: number | null;
  balanceAfter: number | null;

  paymentMethod: string | null;
  paymentReference: string | null;

  createdAt: string;
}

// ==========================================
// WALLET PURCHASE
// ==========================================

export interface WalletPurchase {
  id: string;
  productId: string;
  orderId: string;
  amount: number;
  status: string;
  walletTransactionId: string | null;
  createdAt: string;
  updatedAt: string;
  paymentMethod: string | null;
}

// ==========================================
// PAGINATION
// ==========================================

export interface WalletPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// ==========================================
// WALLET DATA
// ==========================================

export interface UserWalletData {
  id: string;
  fullName: string;
  type: "wallet";
  subType: WalletSubType;

  balances: UserWalletBalances;
  summary: UserWalletSummaryData;

  balanceDetails: WalletBalanceDetails | null;

  transactions: WalletTransaction[];

  purchases: WalletPurchase[];

  usage: unknown[];

  pagination: WalletPagination;
}

// ==========================================
// API RESPONSE
// ==========================================

export interface UserWalletResponse {
  success: boolean;
  message: string;
  data: UserWalletData;
}

// ==========================================
// API QUERY
// ==========================================

export interface UserWalletQuery {
  subType: WalletSubType;
  page: number;
  limit: number;
}