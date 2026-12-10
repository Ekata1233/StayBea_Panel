"use client";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  Field,
  FieldGrid,
  formatMoney,
  formatLabel,
} from "./EventDetailsUI";

export default function EventPricing() {
  const { event } = useEventDetails();

  if (!event) return null;

  const tickets =
    event.priceType === "PER_COUPLE"
      ? [
          {
            label: "Couples",
            icon: "💑",
            capacity: event.coupleCapacity,
            price: event.coupleEntryPrice,
            discount: event.coupleDiscountPercentage,
            discountedPrice: event.coupleDiscountedPrice,
          },
        ]
      : [
          {
            label: "Men",
            icon: "👨",
            capacity: event.menCapacity,
            price: event.menEntryPrice,
            discount: event.menDiscountPercentage,
            discountedPrice: event.menDiscountedPrice,
          },
          {
            label: "Women",
            icon: "👩",
            capacity: event.womenCapacity,
            price: event.womenEntryPrice,
            discount: event.womenDiscountPercentage,
            discountedPrice: event.womenDiscountedPrice,
          },
          {
            label: "Other",
            icon: "👤",
            capacity: event.otherCapacity,
            price: event.otherEntryPrice,
            discount: event.otherDiscountPercentage,
            discountedPrice: event.otherDiscountedPrice,
          },
        ];

  return (
    <Section
      title="Ticket Pricing & Capacity"
      subtitle="Admin review information"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tickets.map((ticket) => (
          <Surface
            key={ticket.label}
            className="space-y-4 p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="rounded-xl bg-[#fce3eb] p-3">
                  {ticket.icon}
                </span>

                <h3 className="font-bold">
                  {ticket.label}
                </h3>
              </div>

              <span className="rounded-full bg-[#f2efeb] px-3 py-1 text-xs font-medium">
                {ticket.capacity ?? 0} capacity
              </span>
            </div>

            <div>
              {ticket.discountedPrice != null &&
                Number(ticket.discountedPrice) <
                  Number(ticket.price) && (
                  <p className="text-sm text-gray-400 line-through">
                    {formatMoney(ticket.price)}
                  </p>
                )}

              <p className="text-2xl font-extrabold">
                {formatMoney(
                  ticket.discountedPrice ?? ticket.price,
                )}
              </p>
            </div>

            <div className="flex justify-between border-t border-[#e8e3de] pt-3 text-xs">
              <span className="text-[#85817d]">
                Discount
              </span>

              <span className="font-bold text-green-600">
                {ticket.discount ?? 0}%
              </span>
            </div>
          </Surface>
        ))}
      </div>

      <Surface className="p-4">
        <FieldGrid>
          <Field
            label="Price type"
            value={formatLabel(event.priceType)}
          />

          <Field
            label="Total capacity"
            value={event.totalCapacity}
          />

          <Field
            label="Max tickets per person"
            value={event.maxTicketsPerPerson}
          />

          <Field
            label="Waitlist"
            value={event.waitlistEnabled ? "Enabled" : "Disabled"}
          />

          <Field
            label="Crowd mix"
            value={formatLabel(event.crowdMix)}
          />

          <Field
            label="Age group"
            value={`${event.minAge ?? "—"} – ${event.maxAge ?? "—"} years`}
          />

          <Field
            label="Group size"
            value={event.groupSize}
          />

          <Field
            label="Visibility"
            value={formatLabel(event.visibility)}
          />

          <Field
            label="Event intent"
            value={formatLabel(event.intent)}
          />

          <Field
            label="Event duration"
            value={formatLabel(event.eventDurationType)}
          />
        </FieldGrid>
      </Surface>
    </Section>
  );
}