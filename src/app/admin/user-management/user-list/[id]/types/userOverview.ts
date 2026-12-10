export type NullableString = string | null;

export interface UserOption {
  id: string;
  questionId: string;
  questionKey: string;
  questionTitle: string;
  optionId: string;
  optionValue: string;
  optionLabel: string;
  description: NullableString;
}

export interface UserIdentity {
  fullName: NullableString;
  birthDate: NullableString;
  age: number | null;
  gender: NullableString;
  genderOption: NullableString;
  height: number | null;
  heightFormatted: NullableString;
  interestedIn: NullableString;
  sexualOrientation: NullableString;
  zodiac: NullableString;
  religion: NullableString;
  community: NullableString;
  languages: string[];
}

export interface UserLocation {
  country: NullableString;
  state: NullableString;
  city: NullableString;
  area: NullableString;
  maxDistanceKm: number | null;
}

export interface UserIntention {
  id: string;
  option: string;
  optDescription: NullableString;
}

export interface UserRelationshipIntent {
  intention: UserIntention | null;
  lookingFor: NullableString;
  lookingForOption: NullableString;
  maritalStatus: NullableString;
  childStatus: NullableString;
  numberOfChildren: number | null;
  childLivingArrangement: NullableString;
  livingSituation: NullableString;
}

export interface UserPersonality {
  loveLanguage: NullableString;
  communicationStyle: NullableString;
}

export interface UserOnboarding {
  currentStep: NullableString;
  nextStep: NullableString;
  isCompleted: boolean;
  profileCompletion: number;
}

export interface ProfileOnboarding {
  identity: UserIdentity | null;
  location: UserLocation | null;
  relationshipIntent: UserRelationshipIntent | null;
  personality: UserPersonality | null;
  onboarding: UserOnboarding | null;
}

export interface UserDevice {
  deviceName: NullableString;
  userAgent: NullableString;
  isActive: boolean;
  lastLoginAt: NullableString;
}

export interface AccountContact {
  memberId: string;
  email: NullableString;
  phoneNumber: NullableString;
  isPhoneVerified: boolean;
  referralCode: NullableString;
  memberSince: NullableString;
  updatedAt: NullableString;
  accountStatus: string;
  pausedAt: NullableString;
  pauseReason: NullableString;
  deletedAt: NullableString;
  isOnline: boolean;
  lastActiveAt: NullableString;
  lastSeen: NullableString;
  activityStatus: NullableString;
  activeDays7: number;
  device: UserDevice | null;
}

export interface UserCommitment {
  relationshipStatus: NullableString;
  hasActiveRelationship: boolean;
  selfSetIntent: NullableString;
  currentRelationship: Record<string, unknown> | null;
  activeRelationshipCount: number;
  pendingRequestsReceived: number;
  pendingRequestsSent: number;
  isIdentityVerified: boolean;
}

export interface UserProfileMedia {
  id: string;
  mediaUrl: string;
  mediaType: "IMAGE" | "VIDEO";
  isPrimary: boolean;
  order: number;
  uploadedAt: string;
}

export interface UserProfilePhotos {
  profilePhoto: NullableString;
  totalUploaded: number;
  totalImages: number;
  photos: UserProfileMedia[];
}

export interface EducationCareer {
  highestEducation: NullableString;
  degree: NullableString;
  institution: NullableString;
  graduationYear: number | null;
  profession: NullableString;
  companyName: NullableString;
  employmentType: NullableString;
  experience: NullableString;
  salaryRange: NullableString;
  ambition: NullableString;
  bigDreams: NullableString;
}

export interface UserSibling {
  id: string;
  siblingType: NullableString;
  marital: NullableString;
  occupation: NullableString;
}

export interface FamilyBackground {
  familyStatus: NullableString;
  familyType: NullableString;
  fatherOccupation: NullableString;
  fatherOrganisation: NullableString;
  motherOccupation: NullableString;
  motherOrganisation: NullableString;
  familyHome: NullableString;
  nativePlace: NullableString;
  familyIncome: NullableString;
  siblings: UserSibling[];
}

export interface UserLifestyle {
  drinking: NullableString;
  smoking: NullableString;
  workout: NullableString;
  diet: NullableString;
  pets: NullableString;
  sleep: NullableString;
  travel: NullableString;
  answers: UserOption[];
}

export interface LifestyleInterests {
  lifestyle: UserLifestyle | null;
  interests: UserOption[];
  skills: UserOption[];
}

export interface UserPrompt {
  id: string;
  promptId: string;
  question: string;
  answer: string;
  displayOrder: number;
}

export interface BioPrompts {
  bio: NullableString;
  totalPrompts: number;
  prompts: UserPrompt[];
}

export interface PrivacyAccountFlags {
  isIdentityVerified: boolean;
  isPhoneVerified: boolean;
  isVerified: boolean;
  verifiedCount: number;
  trustScore: number;
  badgeCount: number;
  accountStatus: string;
  relationshipStatus: NullableString;
  reportsReceived: number;
  ghostMode: boolean;
  hideFromContacts: boolean;
  messagePermission: string[];
  showActivity: boolean;
}

export interface UserOverviewData {
  id: string;
  fullName: NullableString;
  profilePhoto: NullableString;
  age: number | null;
  gender: NullableString;

  profileOnboarding: ProfileOnboarding | null;
  accountContact: AccountContact | null;
  commitment: UserCommitment | null;
  profilePhotos: UserProfilePhotos | null;
  educationCareer: EducationCareer | null;
  familyBackground: FamilyBackground | null;
  lifestyleInterests: LifestyleInterests | null;
  bioPrompts: BioPrompts | null;
  privacyAccountFlags: PrivacyAccountFlags | null;
}

export interface UserOverviewResponse {
  success: boolean;
  message: string;
  data: UserOverviewData;
}

export type UserDetailTab =
  | "overview"
  | "verification"
  | "matches"
  | "wallet"
  | "package"
  | "gifts"
  | "events"
  | "activity";