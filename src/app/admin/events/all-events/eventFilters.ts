export type EventDurationType = "SINGLE_DAY" | "MULTI_DAY";
export type EventStatus = "DRAFT" | "SUBMITTED" | "UNDER_REVIEW" | "APPROVED" | "PUBLISHED" | "REJECTED";
export type EventDateStatus = "SCHEDULED" | "CANCELLED" | "COMPLETED" | "EXPIRED";
export type EventFilterKey = "ALL" | EventStatus | Exclude<EventDateStatus, "SCHEDULED">;
export interface EventApiFilters { eventDurationType?: EventDurationType; status?: EventStatus; eventDateStatus?: EventDateStatus; }
export type DurationCounts = Partial<Record<EventDurationType, number>>;
export type EventTabCounts = Partial<Record<EventFilterKey, number>>;
export const DURATION_TABS: {value: EventDurationType; label: string}[] = [
  {value: "SINGLE_DAY", label: "Single Day Events"}, {value: "MULTI_DAY", label: "Multi Day Trips"},
];
export const EVENT_STATUS_TABS = [
  {value: "ALL", label: "All"}, {value: "DRAFT", label: "Draft"},
  {value: "SUBMITTED", label: "Submitted"}, {value: "UNDER_REVIEW", label: "Under review"},
  {value: "APPROVED", label: "Approved"}, {value: "PUBLISHED", label: "Published"}, {value: "REJECTED", label: "Rejected"},
] as const;
export const EVENT_DATE_STATUS_TABS = [
  {value: "CANCELLED", label: "Cancelled"}, {value: "COMPLETED", label: "Completed"}, {value: "EXPIRED", label: "Expired"},
] as const;
export const ALL_STATUS_TABS = [...EVENT_STATUS_TABS, ...EVENT_DATE_STATUS_TABS];
export function getEventApiFilters(duration: EventDurationType | "ALL", status: EventFilterKey): EventApiFilters {
  const base = duration === "ALL" ? {} : { eventDurationType: duration };
  switch (status) {
    case "PUBLISHED": return {...base, status, eventDateStatus: "SCHEDULED"};
    case "ALL": return base;
    case "CANCELLED": case "COMPLETED": case "EXPIRED": return {...base, eventDateStatus: status};
    default: return {...base, status};
  }
}

export function resolvePublishedStatus(status: string, dateStatus?: string | null): string {
  if (status !== "PUBLISHED") return status;
  const date = dateStatus?.trim().toUpperCase();
  switch (date) {
    case "SCHEDULED": return "PUBLISHED";
    case "EXPIRED":
    case "COMPLETED":
    case "CANCELLED": return date;
    default: return "UNKNOWN";
  }
}
