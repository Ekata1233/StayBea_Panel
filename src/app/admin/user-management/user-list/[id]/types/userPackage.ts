// ==========================================
// MEMBERSHIP PRICE
// ==========================================

export interface MembershipPrice {
  id: string;
  billingCycle: string;
  months: number;
  price: number;
  originalPrice: number;
  discountPercent: number;
  isHighlighted: boolean;
}

// ==========================================
// MEMBERSHIP TIER
// ==========================================

export interface MembershipTier {
  id: string | null;
  name: string;
  displayName: string;
  slug: string;
  badgeLabel: string | null;
  tagline: string | null;
  description: string | null;
  isCurrent: boolean;
  prices: MembershipPrice[];
}

// ==========================================
// ACTIVE PACKAGE
// ==========================================

export interface ActivePackage {
  id: string;
  packageId: string;
  purchasedPackageId: string;
  currentPackageId: string;
  priceId: string;

  name: string;
  displayName: string;
  purchasedPackageName: string;
  slug: string;

  badgeLabel: string | null;
  tagline: string | null;
  description: string | null;

  status: string;
  billingCycle: string;
  months: number;

  purchasePrice: number;
  purchaseOriginalPrice: number;
  purchaseDiscount: number;

  startDate: string;
  endDate: string | null;

  autoRenew: boolean;
  nextRenewalDate: string | null;

  paymentId: string | null;
  paymentPlatform: string | null;

  autoRenewCancelReason: string | null;
  autoRenewCancelledAt: string | null;

  inAppPurchase: unknown;

  createdAt: string;
  updatedAt: string;
}

// ==========================================
// BILLING SUMMARY
// ==========================================

export interface PackageBillingSummary {
  totalSpent: number;
  currency: string;

  totalPayments: number;
  successfulPayments: number;
  failedPayments: number;
  pendingPayments: number;
  processingPayments: number;
  refundedPayments: number;
  cancelledPayments: number;
}

// ==========================================
// BILLING HISTORY
// ==========================================

export interface PackageBillingItem {
  id: string;
  paymentId: string | null;
  transactionId: string | null;
  subscriptionId: string | null;

  packageId: string;
  packageName: string;
  displayName: string;
  badgeLabel: string | null;

  billingCycle: string;
  months: number;

  amount: number;
  currency: string;

  status: string;
  statusLabel: string;

  paymentPlatform: string | null;
  storeStatus: string | null;
  productId: string | null;

  paidAt: string | null;
  createdAt: string;
}

// ==========================================
// PACKAGE BENEFITS
// ==========================================

export interface PackageBenefit {
  id: string;
  featureId: string;
  category: string;
  code: string;
  slug: string;

  title: string;
  description: string | null;
  icon: string | null;

  enabled: boolean;
  unlimited: boolean;
  limit: number | null;

  resetPeriod: string;
  isWalletPerk: boolean;

  used: number | null;
  remaining: number | null;

  resetAt: string | null;
  lastUsedAt: string | null;
}

// ==========================================
// WEEKLY PERKS
// ==========================================

export interface PackageWeeklyPerk {
  id: string;
  featureId: string;
  code: string;

  title: string;
  icon: string | null;
  description: string | null;

  enabled: boolean;
  unlimited: boolean;

  weeklyLimit: number | null;
  requiresAutoCredit: boolean;
  resetPeriod: string;

  currentBalance: number | null;
  packageBalance: number | null;

  lastCreditAt: string | null;
  lastResetAt: string | null;
  nextResetAt: string | null;

  creditedThisPeriod: boolean;
  totalCredited: number;
}

// ==========================================
// CREDIT BALANCES
// ==========================================

export interface PackageCreditBalances {
  roses: number;
  compliments: number;
  boosts: number;
  datePlans: number;
}

// ==========================================
// CREDIT SUMMARY
// ==========================================

export interface PackageCreditSummary {
  totalWeeklyPerks: number;
  creditedPerksCount: number;
  creditedThisPeriod: boolean;

  lastCreditAt: string | null;
  nextResetAt: string | null;

  totalCredited: PackageCreditBalances;
  currentBalance: PackageCreditBalances;
}

// ==========================================
// RECENT CREDITS
// ==========================================

export interface PackageRecentCredit {
  transactionId: string;
  featureCode: string;
  title: string;

  quantity: number;
  balanceAfter: number;

  creditedAt: string;
  transactionType: string;
}

// ==========================================
// SUBSCRIPTION HISTORY
// ==========================================

export interface PackageSubscription {
  id: string;
  packageId: string;
  packageName: string;
  displayName: string;

  badgeLabel: string | null;

  currentPackageId: string;
  currentPackageName: string;

  priceId: string;
  billingCycle: string;
  months: number;

  purchasePrice: number;
  originalPrice: number;
  discount: number;

  startDate: string;
  endDate: string | null;

  status: string;
  storedStatus: string;

  isCurrent: boolean;
  autoRenew: boolean;

  paymentId: string | null;
  cancelReason: string | null;
  autoRenewCancelledAt: string | null;

  createdAt: string;
  updatedAt: string;
}

// ==========================================
// PAGINATION
// ==========================================

export interface PackagePagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// ==========================================
// MAIN PACKAGE DATA
// ==========================================

export interface UserPackageData {
  id: string;
  fullName: string;
  type: "package";

  currentTier: string;
  currentTierLabel: string;

  membershipTiers: MembershipTier[];

  activePackage: ActivePackage | null;

  billingSummary: PackageBillingSummary;
  billingHistory: PackageBillingItem[];

  packageBenefits: PackageBenefit[];

  weeklyPerks: PackageWeeklyPerk[];

  creditSummary: PackageCreditSummary;
  recentCredits: PackageRecentCredit[];

  subscriptionHistory: PackageSubscription[];

  subscriptionSummary: {
    totalSubscriptions: number;
    hasActivePackage: boolean;
  };

  pagination: PackagePagination;
}

// ==========================================
// API RESPONSE
// ==========================================

export interface UserPackageResponse {
  success: boolean;
  message: string;
  data: UserPackageData;
}