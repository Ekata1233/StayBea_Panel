// ============================================
// COMMON TYPES
// ============================================

export type EventDurationType =
  | "SINGLE_DAY"
  | "MULTI_DAY";

export type TripType =
  | "GROUP_TRIP"
  | "COUPLES_TRIP";

export type EventStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "PUBLISHED"
  | "REJECTED"
  | "CANCELLED"
  | "COMPLETED"
  | "PAUSED"
  | "EXPIRED";

export type ReviewStatus =
  | "APPROVED"
  | "UNDER_REVIEW"
  | "REJECTED";

export type TicketType =
  | "MEN"
  | "WOMEN"
  | "OTHER"
  | "COUPLE";

export type DecimalValue =
  | string
  | number
  | null;

// ============================================
// API RESPONSE
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ============================================
// REVIEW INPUT
// ============================================

export type ReviewEventInput =
  | {
      status: "APPROVED" | "UNDER_REVIEW";
    }
  | {
      status: "REJECTED";
      rejectionReason: string;
    };

// ============================================
// EVENT CATEGORY
// ============================================

export interface EventCategory {
  id: string;
  label: string;
  value: string;
  icon: string | null;
  eventDurationType: EventDurationType | "BOTH";
  sortOrder: number;
  isActive: boolean;
  description?: string | null;
  image?: string | null;
}

// ============================================
// EVENT PHOTOS
// ============================================

export interface EventPhoto {
  id: string;
  eventId: string;
  photoUrl: string;
  photoType: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// EVENT DATES
// ============================================

export interface EventDate {
  id: string;
  eventId: string;

  startDateTime: string;
  endDateTime: string;
  gateOpensAt: string | null;

  timezone: string;
  status: string;

  isPrimary: boolean;
  isMoreDate: boolean;

  reactivationId: string | null;

  totalGuestCapacity: number | null;

  bookingOpensAt: string | null;
  bookingClosesAt: string | null;

  isBookingEnabled: boolean;
}

// ============================================
// EVENT VENUE
// ============================================

export interface EventVenue {
  id: string;

  venueName: string | null;
  fullAddress: string | null;
  venueType: string | null;
  venueCapacity: number | null;

  whySpecial: string[];
  tags: string[];

  photoUrl: string | null;

  exactMeetingPoint: string | null;
  landmark: string | null;
  parking: string | null;
  publicTransport: string | null;

  googleMapsLink: string | null;

  latitude: DecimalValue;
  longitude: DecimalValue;

  distanceFromCity?: string | number | null;
}

// ============================================
// EVENT EXPERIENCE
// ============================================

export interface EventExperience {
  id: string;

  icon: string | null;
  time: string | null;

  title: string;
  description: string | null;

  photoUrl: string | null;

  tags: string[];

  location: string | null;

  sortOrder: number;
}

// ============================================
// EVENT FAQ
// ============================================

export interface EventFAQ {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
}

// ============================================
// EVENT ORGANIZER
// ============================================

export interface EventOrganizer {
  businessId: string;

  legalName: string | null;
  brandName: string | null;

  logoUrl: string | null;

  isVerifiedOrganizer: boolean;

  totalEvents: number;
}

// ============================================
// EVENT HOST
// ============================================

export interface EventHost {
  id: string;

  fullName: string;

  languages: string[];

  photoUrl: string | null;

  totalHostedEvents: number;

  completedHostedEvents: number;

  upcomingHostedEvents: number;
}

// ============================================
// TICKET AVAILABILITY
// ============================================

export interface TicketAvailability {
  ticketType: TicketType;

  label: string;
  icon: string | null;

  isAllowed: boolean;

  guestsPerTicket: number;

  capacity: number;
  seatCapacity: number;

  bookedTickets: number;
  bookedSeats: number;

  reservedTickets: number;

  remainingTickets: number;
  remainingSeats: number;

  availableTickets: number;
  availableSeats: number;

  waitlistCount: number;
  waitlistQuantity: number;

  isWaitlistEnabled: boolean;
  canJoinWaitlist: boolean;

  status: string;

  displayLabel: string;
  availabilityLabel: string;
}

// ============================================
// EVENT BOOKING SUMMARY
// ============================================

export interface EventBookingSummary {
  eventDateId: string;

  startDateTime: string;
  endDateTime: string;

  timezone: string;

  priceType: string;
  crowdMix: string | null;

  isBookingOpen: boolean;

  totalBookings: number;
  totalBookedUsers: number;
  totalBookedTickets: number;
  totalBookedSeats: number;

  totalReservedSeats: number;

  totalCapacity: number;

  totalRemainingSeats: number;
  totalAvailableSeats: number;

  totalWaitlistCount: number;

  occupancyPercentage: number;

  allowedTicketTypes: TicketType[];

  ticketAvailability: TicketAvailability[];

  waitlistEnabled: boolean;

  balanceNote: string | null;
}

// ============================================
// TRIP PLACES
// ============================================

export interface TripPlace {
  id: string;
  tripDetailsId: string;

  icon: string | null;

  name: string;

  when: string | null;

  whySpecial: string | string[] | null;

  tags: string[];

  photoUrl: string | null;

  sortOrder: number;

  createdAt: string;
  updatedAt: string;
}

// ============================================
// TRIP ACCOMMODATION
// ============================================

export interface TripStay {
  id: string;
  tripDetailsId: string;

  stayName: string;

  area: string | null;
  tagline: string | null;

  photos: string[];

  amenities: string[];

  checkIn: string | null;
  checkOut: string | null;

  createdAt: string;
  updatedAt: string;
}

// ============================================
// TRIP STOPS
// ============================================

export interface TripStop {
  id: string;
  tripDayId: string;

  title: string;

  description: string | null;

  timeLabel: string | null;

  icon: string | null;

  location: string | null;

  tag: string | null;

  photoUrl: string | null;

  sortOrder: number;

  createdAt: string;
  updatedAt: string;
}

// ============================================
// TRIP DAYS / ITINERARY
// ============================================

export interface TripDay {
  id: string;
  tripDetailsId: string;

  dayNumber: number;

  headline: string;

  photoUrl: string | null;

  highlightPhotos: string[];

  mealsIncluded: string[];

  level: string | null;

  nightType: string | null;

  stayId: string | null;

  stops: TripStop[];

  games: Record<string, unknown>[];

  stay: TripStay | null;

  createdAt: string;
  updatedAt: string;
}

// ============================================
// MULTI-DAY TRIP DETAILS
// ============================================

export interface TripDetails {
  id: string;
  eventId: string;

  // Trip duration

  totalDays: number;

  // Transportation

  travelBy: string | null;

  vehicle: string | null;

  vehiclePhotos: string[];

  // Pickup information

  pickupCity: string | null;

  pickupPoint: string | null;

  exactPickupSpot: string | null;

  pickupMapsLink: string | null;

  pickupLatitude: DecimalValue;

  pickupLongitude: DecimalValue;

  // Destination information

  destinationPlace: string | null;

  destinationArea: string | null;

  destinationIcon: string | null;

  journeyThere: string | null;

  journeyBack: string | null;

  // Drop information

  dropCity: string | null;

  dropPoint: string | null;

  // Accommodation

  roomSharing: string | null;

  stayTile: string | null;

  mealsTile: string | null;

  // Relations

  places: TripPlace[];

  roomOptions: Record<string, unknown>[];

  stays: TripStay[];

  days: TripDay[];

  createdAt: string;

  updatedAt: string;
}

// ============================================
// RELATED EVENTS
// ============================================

export interface RelatedEvent {
  id: string;

  eventDateId: string | null;

  title: string;

  photoUrl: string | null;

  totalCapacity: number;

  status: string;

  eventDateStatus: string | null;

  startDateTime: string | null;

  endDateTime: string | null;

  date: string | null;

  day: string | null;

  startTime: string | null;

  endTime: string | null;
}

// ============================================
// WHO IS JOINING
// ============================================

export interface EventWhosJoining {
  totalBookedUsers: number;

  users: Record<string, unknown>[];
}

// ============================================
// RATINGS AND REVIEWS
// ============================================

export interface EventRatingAndReviews {
  averageRating: DecimalValue;

  totalReviews: number;

  reviews: Record<string, unknown>[];
}

// ============================================
// MAIN EVENT DETAILS INTERFACE
// ============================================

export interface EventDetails {
  // ==========================================
  // BASIC INFORMATION
  // ==========================================

  id: string;

  businessDetailsId: string;

  eventDurationType: EventDurationType;

  tripType: TripType | null;

  categoryId: string;

  title: string;

  tagline: string | null;

  about: string | null;

  visibility: string;

  highlightsCaption: string | null;

  experienceSubtitle: string | null;

  // ==========================================
  // EVENT RELATIONS
  // ==========================================

  category: EventCategory | null;

  photos: EventPhoto[];

  dates: EventDate[];

  venue: EventVenue | null;

  experience: EventExperience[];

  tripDetails: TripDetails | null;

  // ==========================================
  // PRICING TYPE
  // ==========================================

  priceType: "PER_PERSON" | "PER_COUPLE";

  // ==========================================
  // CAPACITY
  // ==========================================

  totalCapacity: number;

  menCapacity: number | null;

  womenCapacity: number | null;

  otherCapacity: number | null;

  coupleCapacity: number | null;

  // ==========================================
  // ORIGINAL ENTRY PRICE
  // ==========================================

  menEntryPrice: DecimalValue;

  womenEntryPrice: DecimalValue;

  otherEntryPrice: DecimalValue;

  coupleEntryPrice: DecimalValue;

  // ==========================================
  // DISCOUNT PERCENTAGE
  // ==========================================

  menDiscountPercentage: DecimalValue;

  womenDiscountPercentage: DecimalValue;

  otherDiscountPercentage: DecimalValue;

  coupleDiscountPercentage: DecimalValue;

  // ==========================================
  // DISCOUNTED PRICE
  // ==========================================

  menDiscountedPrice: DecimalValue;

  womenDiscountedPrice: DecimalValue;

  otherDiscountedPrice: DecimalValue;

  coupleDiscountedPrice: DecimalValue;

  // ==========================================
  // TICKET SETTINGS
  // ==========================================

  maxTicketsPerPerson: number | null;

  waitlistEnabled: boolean;

  // ==========================================
  // CROWD INFORMATION
  // ==========================================

  crowdMix: string | null;

  minAge: number | null;

  maxAge: number | null;

  groupSize: string | number | null;

  intent: string | null;

  // ==========================================
  // INCLUDED / NOT INCLUDED
  // ==========================================

  included: string[];

  notIncluded: string[];

  whatToBring: string[];

  dressCode: string | null;

  // ==========================================
  // GROUP CHAT
  // ==========================================

  groupChatTitle: string | null;

  groupChatDescription: string | null;

  groupChatOpensAt: string | null;

  // ==========================================
  // EVENT REMINDERS
  // ==========================================

  reminderTitle: string | null;

  reminderDescription: string | null;

  reminderTimes: string[];

  // ==========================================
  // HOST INFORMATION
  // ==========================================

  hostId: string | null;

  hostPhotoUrl: string | null;

  hostTitle: string | null;

  hostSpeciality: string | null;

  hostMessage: string | null;

  hostLanguages: string[];

  host: EventHost | null;

  // ==========================================
  // AFTER EVENT
  // ==========================================

  afterEventLine: string[];

  // ==========================================
  // CANCELLATION & REFUND POLICIES
  // ==========================================

  cancellationPolicy: string | null;

  cancellationDescription: string | null;

  refundPolicy: string | null;

  reschedulingPolicy: string | null;

  // ==========================================
  // SAFETY & RULES
  // ==========================================

  rules: string[];

  safetyOptions: string[];

  // ==========================================
  // FAQ
  // ==========================================

  faqs: EventFAQ[];

  // ==========================================
  // RATINGS & LIKES
  // ==========================================

  averageRating: DecimalValue;

  totalReviews: number;

  totalLikes: number;

  isLiked: boolean;

  // ==========================================
  // EVENT STATUS
  // ==========================================

  status: EventStatus;

  publishedAt: string | null;

  rejectionReason?: string | null;

  // ==========================================
  // USER BOOKING INFORMATION
  // ==========================================

  isTicketBooked: boolean;

  bookingId: string | null;

  // ==========================================
  // ORGANIZER INFORMATION
  // ==========================================

  organizer: EventOrganizer | null;

  // ==========================================
  // AUTHENTICATION & MEMBERSHIP
  // ==========================================

  isAuthenticated: boolean;

  packageType: string | null;

  currency: string;

  // ==========================================
  // SELECTED EVENT DATE
  // ==========================================

  eventDateId: string | null;

  selectedEventDateId: string | null;

  startDateTime: string | null;

  endDateTime: string | null;

  startDay: string | null;

  timezone: string | null;

  // ==========================================
  // COVER PHOTO
  // ==========================================

  coverPhoto: string | null;

  // ==========================================
  // BOOKING SUMMARY
  // ==========================================

  bookingSummary: EventBookingSummary | null;

  // ==========================================
  // WHO IS JOINING
  // ==========================================

  whosJoining: EventWhosJoining | null;

  // ==========================================
  // RATINGS & REVIEWS
  // ==========================================

  ratingAndReviews: EventRatingAndReviews | null;

  // ==========================================
  // RELATED EVENTS
  // ==========================================

  relatedEventsCount: number;

  relatedEvents: RelatedEvent[];



 // ==========================================
// REACTIVATION INFORMATION
// ==========================================

eventSource?: string;

isReactivated?: boolean;

reactivationId?: string | null;

reactivationStatus?: string | null;

reactivation?: EventReactivation | null;

originalDates?: EventDate[];

proposedDates?: ReactivationProposedDate[];

publishedDates?: EventDate[];

hasPublishedDates?: boolean;
  // ==========================================
  // OPTIONAL ADMIN INFORMATION
  // ==========================================

  createdAt?: string;

  updatedAt?: string;

  submittedAt?: string | null;

  approvedAt?: string | null;

  rejectedAt?: string | null;

  isDeleted?: boolean;

  deletedAt?: string | null;
}

// ==========================================
// EVENT DETAILS MODE
// ==========================================

export type EventDetailsMode =
  | "event"
  | "reactivation";

// ==========================================
// REACTIVATION PROPOSED DATE
// ==========================================

export interface ReactivationProposedDate {
  id: string;

  reactivationId: string;

  startDateTime: string;

  endDateTime: string;

  gateOpensAt: string | null;

  timezone: string;

  isPrimary: boolean;

  isMoreDate: boolean;

  createdAt?: string;

  updatedAt?: string;
}

// ==========================================
// REACTIVATION INFORMATION
// ==========================================

export interface EventReactivation {
  id: string;

  eventId: string;

  status: string;

  previousEventStatus: string;

  submittedAt: string | null;

  reviewedAt: string | null;

  approvedAt: string | null;

  rejectedAt: string | null;

  rejectionReason: string | null;

  publishedAt: string | null;

  pausedAt?: string | null;

  pauseReason?: string | null;

  expiredAt?: string | null;

  completedAt?: string | null;

  cancelledAt?: string | null;

  cancellationReason?: string | null;

  createdAt: string;

  updatedAt: string;
}

// ==========================================
// ADMIN REACTIVATION DETAILS RESPONSE
// ==========================================

export interface AdminReactivationDetails
  extends EventReactivation {
  dates?: ReactivationProposedDate[] | null;

  proposedDates?: ReactivationProposedDate[] | null;

  publishedDates?: EventDate[] | null;

  event?: Partial<EventDetails> | null;
}