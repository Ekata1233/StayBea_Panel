"use client";

import Link from "next/link";

import {
  ArrowRight,
} from "lucide-react";

import type {
  ExclusivityRequest,
} from "../types/commitment.types";

import {
  UserAvatar,
  CommitmentEmpty,
  numberText,
} from "./CommitmentUI";

interface Props {
  data: {
    total: number;
    items: ExclusivityRequest[];
  };
}

export default function ExclusivityRequests({
  data,
}: Props) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E8E5DD] bg-white shadow-[0_3px_12px_rgba(45,40,30,0.035)]">
      {/* HEADER */}

      <div className="flex items-center justify-between border-b border-[#ECEAE3] px-4 py-3.5">
        <h2 className="text-[14px] font-bold text-[#20201C]">
          Exclusivity requests
        </h2>

        <span className="rounded-md bg-[#E9F0FC] px-2 py-1 text-[10px] font-semibold text-[#416CB2]">
          {numberText(data.total)} pending
        </span>
      </div>

      {/* REQUEST LIST */}

      <div className="px-4">
        {data.items.length === 0 ? (
          <CommitmentEmpty
            message="No pending exclusivity requests"
          />
        ) : (
          data.items.map((request) => (
            <div
              key={request.id}
              className="flex items-center gap-3 border-b border-[#EFEEE8] py-3 last:border-b-0"
            >
              {/* AVATARS */}

              <div className="flex shrink-0 items-center gap-1">
                <UserAvatar
                  user={request.sender}
                  size={30}
                />

                <ArrowRight
                  size={12}
                  className="text-[#A5A095]"
                />

                <UserAvatar
                  user={request.receiver}
                  size={30}
                />
              </div>

              {/* INFORMATION */}

              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-semibold text-[#24241F]">
                  {request.sender.fullName ||
                    "Unknown user"}

                  <span className="mx-1 font-normal text-[#88857A]">
                    asked
                  </span>

                  {request.receiver.fullName ||
                    "Unknown user"}
                </p>

                <p className="mt-1 text-[10px] leading-relaxed text-[#918D83]">
                  {request.city || "City unavailable"}

                  {" · "}

                  {request.daysAgo === 0
                    ? "Today"
                    : `${request.daysAgo} ${
                        request.daysAgo === 1
                          ? "day"
                          : "days"
                      } ago`}

                  {" · awaiting approval"}
                </p>
              </div>

              {/* VIEW */}

              <Link
                href={`/admin/commitment/requests/${request.id}`}
                className="shrink-0 rounded-lg border border-[#E3E0D8] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#252521] transition hover:bg-[#F8F7F3]"
              >
                View
              </Link>
            </div>
          ))
        )}
      </div>

      {/* FOOTER */}

      <div className="border-t border-dashed border-[#E9E6DE] px-4 py-3">
        <p className="text-[10px] leading-relaxed text-[#918D83]">
          Approvals happen entirely between
          the two members — admin cannot
          approve on their behalf.
        </p>
      </div>
    </section>
  );
}