"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  Heart,
  ShieldCheck,
  Clock3,
  CalendarDays,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Circle,
} from "lucide-react";

import {
  getCommitmentDetails,
  getCommitmentRequestDetails,
} from "../services/commitment.service";

import type {
  CommitmentDetailsData,
  CommitmentRequestDetailsData,
  CommitmentDetailsUser,
  PairVerification,
  VerificationItem,
} from "../types/commitment.types";

import {
  UserAvatar,
  StatusBadge,
  VerificationBadge,
  CommitmentLoading,
  CommitmentError,
  dateText,
  labelText,
} from "./CommitmentUI";

// ======================================================
// TYPES
// ======================================================

interface Props {
  id: string;
  type: "relationship" | "request";
}

interface TimelineItem {
  title: string;
  description?: string | null;
  date: string | null;
}

type DetailsResult =
  | {
      type: "relationship";
      data: CommitmentDetailsData;
    }
  | {
      type: "request";
      data: CommitmentRequestDetailsData;
    };

// ======================================================
// SECTION CARD
// ======================================================

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E8E5DD] bg-white shadow-[0_3px_12px_rgba(45,40,30,0.035)]">
      <div className="border-b border-[#ECEAE3] px-4 py-3.5">
        <h2 className="text-[14px] font-bold text-[#252521]">
          {title}
        </h2>
      </div>

      {children}
    </section>
  );
}

// ======================================================
// INFORMATION ROW
// ======================================================

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#EFEEE8] py-3 last:border-b-0">
      <span className="text-[12px] text-[#918D83]">
        {label}
      </span>

      <div className="text-right text-[12px] font-semibold text-[#252521]">
        {value}
      </div>
    </div>
  );
}

// ======================================================
// MEMBER PROFILE
// ======================================================

function MemberProfile({
  user,
  role,
}: {
  user: CommitmentDetailsUser;
  role: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
      <span className="rounded-md bg-[#F4F1E9] px-2 py-1 text-[10px] font-medium text-[#898579]">
        {role}
      </span>

      <UserAvatar
        user={user}
        size={80}
      />

      <h2 className="break-words text-[17px] font-bold text-[#20201C]">
        {user.fullName || "Unknown user"}
      </h2>

      <p className="text-[11px] text-[#918D83]">
        {[
          user.age !== null
            ? `${user.age} years`
            : null,

          user.gender
            ? labelText(user.gender)
            : null,

          user.city,
        ]
          .filter(Boolean)
          .join(" · ") || "—"}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {user.isVerified ? (
          <span className="inline-flex items-center gap-1 rounded-md bg-[#E4F5EC] px-2 py-1 text-[10px] font-semibold text-[#299664]">
            <ShieldCheck size={12} />
            ID verified
          </span>
        ) : (
          <span className="rounded-md bg-[#FBF1D8] px-2 py-1 text-[10px] font-semibold text-[#A47A14]">
            ID not verified
          </span>
        )}

        <StatusBadge
          status={
            user.isDeleted
              ? "DELETED"
              : user.accountStatus
          }
        />
      </div>

      <Link
        href={`/admin/users/${user.id}`}
        className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#BF365E] hover:underline"
      >
        View user profile
        <ExternalLink size={11} />
      </Link>
    </div>
  );
}

// ======================================================
// VERIFICATION STATUS
// ======================================================

function VerificationValue({
  item,
}: {
  item: VerificationItem;
}) {
  return (
    <div className="space-y-1">
      <span
        className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium ${
          item.isVerified
            ? "bg-[#E4F5EC] text-[#299664]"
            : "bg-[#F1EFE8] text-[#817D70]"
        }`}
      >
        {item.isVerified ? (
          <CheckCircle2 size={12} />
        ) : (
          <Circle size={10} />
        )}

        {labelText(item.status)}
      </span>

      {item.verifiedAt && (
        <p className="text-[10px] text-[#918D83]">
          {dateText(item.verifiedAt)}
        </p>
      )}
    </div>
  );
}

// ======================================================
// VERIFICATION TABLE
// ======================================================

function MemberVerification({
  user1,
  user2,
}: {
  user1: CommitmentDetailsUser;
  user2: CommitmentDetailsUser;
}) {
  const rows = [
    {
      label: "Phone verification",
      key: "phone",
    },
    {
      label: "Government ID",
      key: "governmentId",
    },
    {
      label: "Face verification",
      key: "face",
    },
    {
      label: "Video verification",
      key: "video",
    },
  ] as const;

  return (
    <SectionCard title="Member verification">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[550px] text-left">
          <thead>
            <tr className="bg-[#F4F1E9]">
              <th className="px-4 py-3 text-[11px] font-semibold text-[#898579]">
                Verification type
              </th>

              <th className="px-4 py-3 text-[12px] font-semibold text-[#252521]">
                {user1.fullName || "Member 1"}
              </th>

              <th className="px-4 py-3 text-[12px] font-semibold text-[#252521]">
                {user2.fullName || "Member 2"}
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr
                key={row.key}
                className="border-b border-[#EFEEE8] last:border-b-0"
              >
                <td className="px-4 py-3 text-[12px] font-medium text-[#555248]">
                  {row.label}
                </td>

                <td className="px-4 py-3">
                  <VerificationValue
                    item={
                      user1.verification[row.key]
                    }
                  />
                </td>

                <td className="px-4 py-3">
                  <VerificationValue
                    item={
                      user2.verification[row.key]
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}

// ======================================================
// TIMELINE
// ======================================================

function CommitmentTimeline({
  items,
}: {
  items: TimelineItem[];
}) {
  const timeline = items
    .filter((item) => item.date)
    .sort(
      (a, b) =>
        new Date(a.date!).getTime() -
        new Date(b.date!).getTime(),
    );

  return (
    <SectionCard title="Commitment timeline">
      <div className="px-4 py-5">
        {timeline.length === 0 ? (
          <p className="text-xs text-[#918D83]">
            No timeline available
          </p>
        ) : (
          timeline.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="relative flex gap-3 pb-5 last:pb-0"
            >
              {index < timeline.length - 1 && (
                <div className="absolute bottom-0 left-[13px] top-7 w-px bg-[#E5E2D9]" />
              )}

              <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F9E8EE] text-[11px] font-semibold text-[#BF365E]">
                {index + 1}
              </div>

              <div className="pt-0.5">
                <p className="text-[12px] font-semibold text-[#252521]">
                  {item.title}
                </p>

                {item.description && (
                  <p className="mt-1 text-[11px] text-[#777368]">
                    {item.description}
                  </p>
                )}

                <p className="mt-1 text-[10px] text-[#918D83]">
                  {dateText(item.date)}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </SectionCard>
  );
}

// ======================================================
// MAIN DETAILS COMPONENT
// ======================================================

export default function CommitmentDetails({
  id,
  type,
}: Props) {
  const [result, setResult] =
    useState<DetailsResult | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [retry, setRetry] = useState(0);

  // ====================================================
  // FETCH CORRECT DETAILS API
  // ====================================================

  useEffect(() => {
    const controller =
      new AbortController();

    async function fetchDetails() {
      setLoading(true);
      setError(null);
      setResult(null);

      try {
        if (type === "relationship") {
          const data =
            await getCommitmentDetails(
              id,
              controller.signal,
            );

          if (!controller.signal.aborted) {
            setResult({
              type: "relationship",
              data,
            });
          }
        } else {
          const data =
            await getCommitmentRequestDetails(
              id,
              controller.signal,
            );

          if (!controller.signal.aborted) {
            setResult({
              type: "request",
              data,
            });
          }
        }
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Unable to fetch details",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchDetails();

    return () => controller.abort();
  }, [id, type, retry]);

  // ====================================================
  // LOADING AND ERROR
  // ====================================================

  if (loading) {
    return <CommitmentLoading />;
  }

  if (error || !result) {
    return (
      <div className="space-y-4 p-5">
        <Link
          href="/admin/commitment"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#777368]"
        >
          <ArrowLeft size={14} />
          Back to Commitment Management
        </Link>

        <CommitmentError
          message={
            error || "Details not found"
          }
          onRetry={() =>
            setRetry((value) => value + 1)
          }
        />
      </div>
    );
  }

  // ====================================================
  // NORMALIZE BOTH RESPONSE TYPES
  // ====================================================

  const pair =
    result.type === "relationship"
      ? result.data
      : null;

  const request =
    result.type === "request"
      ? result.data
      : null;

  const user1 =
    pair?.user1 ?? request!.sender;

  const user2 =
    pair?.user2 ?? request!.receiver;

  const tag =
    pair?.relationship.tag ??
    request!.tag;

  const status =
    pair?.relationship.status ??
    request!.status;

  const city =
    pair?.relationship.city ??
    request?.city ??
    null;

  const startedAt =
    pair?.relationship.startedAt ??
    request?.relationship?.startedAt ??
    null;

  const endedAt =
    pair?.relationship.endedAt ??
    request?.relationship?.endedAt ??
    null;

  const durationDays =
    pair?.relationship.durationDays ??
    null;

  const verificationStatus:
    PairVerification =
      user1.isVerified &&
      user2.isVerified
        ? "BOTH_VERIFIED"
        : user1.isVerified ||
            user2.isVerified
          ? "ONE_VERIFIED"
          : "NONE_VERIFIED";

  const isRequest =
    result.type === "request";

  const timeline: TimelineItem[] = [];

  // ====================================================
  // RELATIONSHIP TIMELINE
  // ====================================================

  if (pair?.proposal) {
    timeline.push({
      title: "Commitment request sent",

      description:
        pair.proposal.proposedBy.fullName,

      date: pair.proposal.proposedAt,
    });

    if (pair.proposal.respondedAt) {
      timeline.push({
        title:
          pair.proposal.status === "ACCEPTED"
            ? "Request accepted"
            : `Request ${labelText(
                pair.proposal.status,
              ).toLowerCase()}`,

        description:
          pair.proposal.proposedTo.fullName,

        date: pair.proposal.respondedAt,
      });
    }
  }

  // ====================================================
  // REQUEST TIMELINE
  // ====================================================

  if (request) {
    timeline.push({
      title: "Commitment request sent",

      description: user1.fullName,

      date: request.requestedAt,
    });

    if (request.respondedAt) {
      timeline.push({
        title:
          request.status === "ACCEPTED"
            ? "Request accepted"
            : `Request ${labelText(
                request.status,
              ).toLowerCase()}`,

        date: request.respondedAt,
      });
    }
  }

  if (startedAt) {
    timeline.push({
      title: "Relationship started",
      date: startedAt,
    });
  }

  if (endedAt) {
    timeline.push({
      title: "Relationship ended",
      date: endedAt,
    });
  }

  // ====================================================
  // FINAL UI
  // ====================================================

  return (
    <div className="min-h-screen bg-[#F8F7F3] p-4 text-[#20201C] md:p-5">
      <div className="mx-auto max-w-[1400px] space-y-5">
        {/* BACK BUTTON */}

        <Link
          href="/admin/commitment"
          className="inline-flex items-center gap-2 text-[12px] font-medium text-[#777368] transition hover:text-[#BF365E]"
        >
          <ArrowLeft size={15} />
          Back to Commitment Management
        </Link>

        {/* HEADER */}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[20px] font-bold tracking-[-0.4px] text-[#20201C]">
              {isRequest
                ? "Exclusivity request details"
                : "Commitment details"}
            </h1>

            <p className="mt-1 text-[11px] text-[#918D83]">
              {isRequest
                ? "Request overview and member verification"
                : "Relationship overview and member verification"}
            </p>
          </div>

          <StatusBadge status={status} />
        </div>

        {/* MEMBER PROFILES */}

        <section className="rounded-2xl border border-[#E8E5DD] bg-white p-5 shadow-[0_3px_12px_rgba(45,40,30,0.035)] md:p-7">
          <div className="flex items-center justify-center gap-3 md:gap-8">
            <MemberProfile
              user={user1}
              role={
                isRequest
                  ? "Requested by"
                  : "Member 1"
              }
            />

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FCE8EF] text-[#BF365E]">
              {isRequest ? (
                <ArrowRight size={21} />
              ) : (
                <Heart
                  size={21}
                  fill="currentColor"
                />
              )}
            </div>

            <MemberProfile
              user={user2}
              role={
                isRequest
                  ? "Requested to"
                  : "Member 2"
              }
            />
          </div>

          {/* SUMMARY */}

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#ECEAE3] pt-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FCE8EF] text-[#BF365E]">
                <Heart size={16} />
              </div>

              <div>
                <p className="text-[10px] text-[#918D83]">
                  Commitment type
                </p>

                <p className="mt-1 text-[13px] font-bold">
                  {labelText(tag)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FAF0D7] text-[#B28B36]">
                <CalendarDays size={16} />
              </div>

              <div>
                <p className="text-[10px] text-[#918D83]">
                  {isRequest
                    ? "Requested on"
                    : "Together since"}
                </p>

                <p className="mt-1 text-[13px] font-bold">
                  {dateText(
                    isRequest
                      ? request?.requestedAt
                      : startedAt,
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E7EFFC] text-[#557DBD]">
                {isRequest ? (
                  <MapPin size={16} />
                ) : (
                  <Clock3 size={16} />
                )}
              </div>

              <div>
                <p className="text-[10px] text-[#918D83]">
                  {isRequest
                    ? "City"
                    : "Duration"}
                </p>

                <p className="mt-1 text-[13px] font-bold">
                  {isRequest
                    ? city || "—"
                    : durationDays !== null
                      ? `${durationDays} days`
                      : "—"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INFORMATION AND TIMELINE */}

        <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
          <SectionCard
            title={
              isRequest
                ? "Request information"
                : "Relationship information"
            }
          >
            <div className="px-4">
              <InfoRow
                label={
                  isRequest
                    ? "Proposal ID"
                    : "Relationship ID"
                }
                value={
                  <span className="break-all text-[10px]">
                    {id}
                  </span>
                }
              />

              <InfoRow
                label="Commitment type"
                value={labelText(tag)}
              />

              <InfoRow
                label="City"
                value={city || "—"}
              />

              <InfoRow
                label="Status"
                value={
                  <StatusBadge
                    status={status}
                  />
                }
              />

              <InfoRow
                label="Verification"
                value={
                  <VerificationBadge
                    status={verificationStatus}
                  />
                }
              />

              {isRequest ? (
                <>
                  <InfoRow
                    label="Requested at"
                    value={dateText(
                      request?.requestedAt,
                    )}
                  />

                  <InfoRow
                    label="Responded at"
                    value={dateText(
                      request?.respondedAt,
                    )}
                  />

                  {request?.relationship && (
                    <InfoRow
                      label="Linked relationship"
                      value={
                        <Link
                          href={`/admin/commitment/${request.relationship.id}`}
                          className="inline-flex items-center gap-1 text-[#BF365E] hover:underline"
                        >
                          View relationship
                          <ExternalLink
                            size={11}
                          />
                        </Link>
                      }
                    />
                  )}
                </>
              ) : (
                <>
                  <InfoRow
                    label="Started at"
                    value={dateText(startedAt)}
                  />

                  <InfoRow
                    label="Ended at"
                    value={dateText(endedAt)}
                  />

                  <InfoRow
                    label="Duration"
                    value={
                      durationDays !== null
                        ? `${durationDays} days`
                        : "—"
                    }
                  />

                  {pair?.proposal && (
                    <InfoRow
                      label="Original request"
                      value={
                        <Link
                          href={`/admin/commitment/requests/${pair.proposal.id}`}
                          className="inline-flex items-center gap-1 text-[#BF365E] hover:underline"
                        >
                          View request
                          <ExternalLink
                            size={11}
                          />
                        </Link>
                      }
                    />
                  )}
                </>
              )}
            </div>
          </SectionCard>

          <CommitmentTimeline
            items={timeline}
          />
        </div>

        {/* MEMBER VERIFICATION */}

        <MemberVerification
          user1={user1}
          user2={user2}
        />

        {/* READ ONLY NOTICE */}

        <div className="flex items-start gap-2 rounded-xl border border-[#E8E5DD] bg-white px-4 py-3">
          <ShieldCheck
            size={16}
            className="mt-0.5 shrink-0 text-[#918D83]"
          />

          <p className="text-[11px] leading-relaxed text-[#918D83]">
            This is a read-only administrative
            view. Commitment decisions and
            approvals remain entirely between
            the two members.
          </p>
        </div>
      </div>
    </div>
  );
}