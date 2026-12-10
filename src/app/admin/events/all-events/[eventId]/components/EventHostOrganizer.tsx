"use client";

import {
  UserRound,
  Building2,
  BadgeCheck,
} from "lucide-react";

import { useEventDetails } from "@/context/EventDetailsContext";

import {
  Section,
  Surface,
  Photo,
} from "./EventDetailsUI";

export default function EventHostOrganizer() {
  const { event } = useEventDetails();

  if (!event) return null;

  const host = event.host;
  const organizer = event.organizer;

  const hostName =
    host?.fullName ||
    event.hostTitle ||
    "Event host";

  const hostPhoto =
    event.hostPhotoUrl ||
    host?.photoUrl;

  const languages = event.hostLanguages?.length
    ? event.hostLanguages
    : host?.languages || [];

  const organizerName =
    organizer?.brandName ||
    organizer?.legalName ||
    "Event Organiser";

  return (
    <Section title="Meet Your Event Host">
      <Surface className="space-y-4 p-4">
        <div className="flex items-center gap-4">
          <div className="rounded-full border border-[#f1a9be] p-1">
            {hostPhoto ? (
              <Photo
                src={hostPhoto}
                alt={hostName}
                className="h-16 w-16 rounded-full"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f2efeb] text-gray-400">
                <UserRound className="h-7 w-7" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-base font-bold">
              {hostName}
            </h3>

            {event.hostSpeciality && (
              <p className="mt-1 text-xs text-[#85817d]">
                {event.hostSpeciality}
              </p>
            )}

            {!!languages.length && (
              <span className="mt-2 inline-block rounded-full bg-[#fce3eb] px-3 py-1 text-xs font-medium text-[#e83e68]">
                Speaks {languages.join(", ")}
              </span>
            )}
          </div>
        </div>

        {event.hostMessage && (
          <div className="rounded-xl border border-[#e8e3de] bg-[#f7f6f4] p-4">
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#85817d]">
              A message from your host
            </p>

            <p className="mt-2 text-sm leading-relaxed text-[#77716b]">
              {event.hostMessage}
            </p>
          </div>
        )}

        {organizer && (
          <div className="flex items-center gap-3 rounded-xl border border-[#e8e3de] bg-[#f7f6f4] p-4">
            {organizer.logoUrl ? (
              <Photo
                src={organizer.logoUrl}
                alt={organizerName}
                className="h-12 w-12 rounded-xl"
              />
            ) : (
              <div className="rounded-xl bg-white p-3">
                <Building2 className="h-6 w-6 text-gray-500" />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-wide text-[#85817d]">
                Organised by
              </p>

              <h4 className="mt-1 flex items-center gap-2 text-sm font-bold">
                {organizerName}

                {organizer.isVerifiedOrganizer && (
                  <BadgeCheck className="h-4 w-4 shrink-0 text-green-600" />
                )}
              </h4>

              <p className="mt-1 text-xs text-[#85817d]">
                Organiser · {organizer.totalEvents ?? 0} events
              </p>
            </div>
          </div>
        )}
      </Surface>
    </Section>
  );
}