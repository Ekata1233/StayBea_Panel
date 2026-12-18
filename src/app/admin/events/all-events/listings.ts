export interface Listing {
  id: string;
  title: string;
  icon: string;
  kind: "Event" | "Trip";
  format: string;
  source: "Welvors" | "Partner App";
  city: string;
  host: string;
  when: string;
  venue: string;
  price?: number;
  women?: number;
  womenCapacity?: number;
  men?: number;
  menCapacity?: number;
  waitlist?: number;
  status: string;
  booked?: number;
  capacity?: number;
  matches?: number;
  eventDurationType?: "SINGLE_DAY" | "MULTI_DAY";

eventStatus?: string;

eventDateStatus?: string | null;

isTrending?: boolean;
}

export const listings: Listing[] = [
  { id: "EV-9981", title: "Singles Supper Club", icon: "🍽️", kind: "Event", format: "Dinner / Brunch", source: "Welvors", city: "Mumbai", host: "Bandra Social Co.", when: "Sat, 12 Oct · 7:00 PM", venue: "The Terrace, Bandra", price: 1250, women: 25, womenCapacity: 30, men: 27, menCapacity: 30, waitlist: 2, status: "On sale" },
  { id: "EV-9975", title: "Sunset Soirée for Singles", icon: "🎉", kind: "Event", format: "Singles mixer", source: "Welvors", city: "Pune", host: "KP Events Collective", when: "Sun, 13 Oct · 6:30 PM", venue: "Rooftop Lounge, Koregaon Park", price: 999, women: 40, womenCapacity: 40, men: 40, menCapacity: 40, waitlist: 12, status: "Sold out" },
  { id: "EV-9970", title: "Speed Dating Night", icon: "⚡", kind: "Event", format: "Speed dating", source: "Welvors", city: "Mumbai", host: "Bandra Social Co.", when: "Thu, 17 Oct · 8:00 PM", venue: "Velvet Room, Lower Parel", price: 799, women: 9, womenCapacity: 20, men: 9, menCapacity: 20, waitlist: 0, status: "On sale" },
  { id: "TR-2401", title: "Goa Weekend Escape", icon: "✈️", kind: "Trip", format: "Weekend getaway", source: "Welvors", city: "Goa", host: "Welvors Trips", when: "Fri, 18 Oct · 10:00 AM", venue: "North Goa", price: 10999, women: 21, womenCapacity: 30, men: 22, menCapacity: 30, waitlist: 0, status: "On sale" },
  { id: "TR-2402", title: "Coastal Retreat", icon: "🌊", kind: "Trip", format: "Weekend getaway", source: "Partner App", city: "Goa", host: "Coastline Collective", when: "Sat, 19 Oct · 9:00 AM", venue: "Mandrem Beach", price: 6999, women: 23, womenCapacity: 25, men: 24, menCapacity: 25, waitlist: 0, status: "On sale" },
  { id: "EV-9967", title: "Coffee & Conversations", icon: "☕", kind: "Event", format: "Singles mixer", source: "Partner App", city: "Bengaluru", host: "Sunday Social", when: "Sun, 20 Oct · 11:00 AM", venue: "Indiranagar", price: 599, women: 15, womenCapacity: 20, men: 16, menCapacity: 20, waitlist: 0, status: "On sale" },
  { id: "EV-9965", title: "Supper at the Studio", icon: "🍽️", kind: "Event", format: "Dinner / Brunch", source: "Partner App", city: "Pune", host: "Studio Table", when: "Sun, 20 Oct · 7:00 PM", venue: "Kalyani Nagar", price: 1199, women: 0, womenCapacity: 20, men: 0, menCapacity: 20, waitlist: 0, status: "In review" },
  { id: "TR-2403", title: "Lonavala Day Out", icon: "⛰️", kind: "Trip", format: "Day trip", source: "Partner App", city: "Pune", host: "Weekend Club", when: "Sat, 26 Oct · 8:00 AM", venue: "Lonavala", price: 2499, women: 0, womenCapacity: 15, men: 0, menCapacity: 15, waitlist: 0, status: "In review" },
  { id: "EV-9963", title: "Sunday Brunch Club", icon: "🥐", kind: "Event", format: "Dinner / Brunch", source: "Partner App", city: "Mumbai", host: "Sunday Social", when: "Sun, 27 Oct · 12:00 PM", venue: "Bandra West", price: 1499, women: 0, womenCapacity: 20, men: 0, menCapacity: 20, waitlist: 0, status: "Changes requested" },
  { id: "EV-9962", title: "Paint & Mingle", icon: "🎨", kind: "Event", format: "Singles mixer", source: "Welvors", city: "Bengaluru", host: "Welvors", when: "Sun, 27 Oct · 4:00 PM", venue: "Koramangala", price: 999, women: 14, womenCapacity: 20, men: 15, menCapacity: 20, waitlist: 0, status: "On sale" },
  { id: "EV-9958", title: "Sunday Social", icon: "🎉", kind: "Event", format: "Singles mixer", source: "Welvors", city: "Mumbai", host: "Bandra Social Co.", when: "Sun, 6 Oct · 5:00 PM", venue: "Bandra West", price: 999, women: 12, womenCapacity: 12, men: 13, menCapacity: 13, waitlist: 0, status: "Completed", matches: 3 },
  { id: "EV-9950", title: "Dinner for Two Tables", icon: "🍽️", kind: "Event", format: "Dinner / Brunch", source: "Welvors", city: "Pune", host: "Studio Table", when: "Sat, 5 Oct · 7:30 PM", venue: "Koregaon Park", price: 1499, women: 10, womenCapacity: 10, men: 10, menCapacity: 10, waitlist: 0, status: "Completed", matches: 3 },
  { id: "EV-9948", title: "Board Games Social", icon: "🎲", kind: "Event", format: "Singles mixer", source: "Partner App", city: "Bengaluru", host: "Sunday Social", when: "Fri, 4 Oct · 6:00 PM", venue: "Indiranagar", price: 699, women: 13, womenCapacity: 14, men: 14, menCapacity: 14, waitlist: 0, status: "Completed", matches: 4 },
  { id: "EV-9943", title: "Singles at Sunset", icon: "🌅", kind: "Event", format: "Singles mixer", source: "Welvors", city: "Goa", host: "Welvors Trips", when: "Thu, 3 Oct · 6:00 PM", venue: "Assagao", price: 999, women: 14, womenCapacity: 15, men: 12, menCapacity: 15, waitlist: 0, status: "Completed", matches: 2 },
];

export const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;

export function bookedSeats(listing: Listing) {
  return listing.booked ?? (listing.women != null && listing.men != null ? listing.women + listing.men : undefined);
}

export function seatCapacity(listing: Listing) {
  return listing.capacity ?? (listing.womenCapacity != null && listing.menCapacity != null ? listing.womenCapacity + listing.menCapacity : undefined);
}

export function formatEntry(price: number | undefined) {
  return price == null ? "—" : formatPrice(price);
}
