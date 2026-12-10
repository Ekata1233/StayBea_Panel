"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import {
  UserRound,
  MapPin,
  Heart,
  Sparkles,
  ShieldCheck,
  Smartphone,
  Clock,
  GraduationCap,
  Users,
  Sun,
  Flag,
  Send,
  ImageIcon,
  Play,
  X,
  BriefcaseBusiness,
} from "lucide-react";


import {
  DetailCard,
  SectionHeading,
  InfoField,
  InfoGrid,
  StatusBadge,
  BooleanBadge,
  AccountStatusBadge,
  FlagRow,
  EmptyState,
  Metadata,
  CopyValue,
  ProgressBar,
  formatText,
  formatDate,
  formatList,
  formatNumber,
} from "./UserDetailUI";
import { UserOption, UserOverviewData, UserProfileMedia } from "../types/userOverview";

interface Props {
  user: UserOverviewData;
}

// ==========================================
// OPTION METADATA
// ==========================================

function OptionMetadata({
  item,
}: {
  item: UserOption;
}) {
  return (
    <Metadata title="Option details">
      <InfoGrid columns={2}>
        <InfoField
          label="Record ID"
          value={<CopyValue value={item.id} />}
        />

        <InfoField
          label="Question ID"
          value={
            <CopyValue
              value={item.questionId}
            />
          }
        />

        <InfoField
          label="Question key"
          value={item.questionKey}
        />

        <InfoField
          label="Question title"
          value={item.questionTitle}
        />

        <InfoField
          label="Option ID"
          value={
            <CopyValue value={item.optionId} />
          }
        />

        <InfoField
          label="Option value"
          value={item.optionValue}
        />

        <InfoField
          label="Option label"
          value={item.optionLabel}
        />

        <InfoField
          label="Description"
          value={item.description}
          fullWidth
        />
      </InfoGrid>
    </Metadata>
  );
}

// ==========================================
// OPTION GROUPS
// ==========================================

function OptionGroups({
  items,
  emptyMessage,
}: {
  items: UserOption[];
  emptyMessage: string;
}) {
  if (!items.length) {
    return (
      <EmptyState message={emptyMessage} />
    );
  }

  const groups = items.reduce<
    Record<string, UserOption[]>
  >((result, item) => {
    const key =
      item.questionTitle || "Other";

    if (!result[key]) {
      result[key] = [];
    }

    result[key].push(item);

    return result;
  }, {});

  return (
    <div className="space-y-3">
      {Object.entries(groups).map(
        ([title, options]) => (
          <div key={title}>
            <p className="mb-2 text-[10px] font-bold uppercase text-[#918B82]">
              {title}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {options.map((item) => (
                <span
                  key={item.id}
                  className="rounded-md bg-[#EEEAE2] px-2.5 py-1 text-[11px] font-semibold text-[#625E57]"
                >
                  {item.optionLabel}
                </span>
              ))}
            </div>
          </div>
        )
      )}

      <Metadata title="All option records">
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id}>
              <p className="text-[12px] font-bold text-[#292724]">
                {item.questionTitle} ·{" "}
                {item.optionLabel}
              </p>

              <OptionMetadata item={item} />
            </div>
          ))}
        </div>
      </Metadata>
    </div>
  );
}

// ==========================================
// MEDIA CARD
// ==========================================

function MediaCard({
  media,
  onClick,
}: {
  media: UserProfileMedia;
  onClick: () => void;
}) {
  const [failed, setFailed] =
    useState(false);

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[#E6E0D8] bg-white">
      <button
        type="button"
        onClick={onClick}
        aria-label={`View ${media.mediaType.toLowerCase()} ${media.order}`}
        className="group relative block aspect-[3/4] w-full overflow-hidden bg-[#F7F4EF]"
      >
        {media.mediaType === "VIDEO" ? (
          <>
            <video
              src={media.mediaUrl}
              preload="metadata"
              muted
              playsInline
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center bg-black/15">
              <div className="rounded-full bg-white/90 p-3">
                <Play
                  size={20}
                  className="text-[#292724]"
                />
              </div>
            </div>
          </>
        ) : !failed ? (
          <Image
            src={media.mediaUrl}
            alt={`Profile photo ${media.order}`}
            fill
            sizes="(max-width: 640px) 50vw, 240px"
            className="object-cover transition duration-300 group-hover:scale-105"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#B7B0A7]">
            <ImageIcon size={30} />
          </div>
        )}

        {media.isPrimary && (
          <div className="absolute left-2 top-2">
            <StatusBadge color="pink">
              Primary
            </StatusBadge>
          </div>
        )}

        <div className="absolute right-2 top-2">
          <StatusBadge>
            {media.mediaType === "VIDEO"
              ? "Video"
              : "Photo"}
          </StatusBadge>
        </div>
      </button>

      <div className="p-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-[#292724]">
            {formatText(media.mediaType)}
          </span>

          <span className="text-[10px] text-[#918B82]">
            Order {media.order}
          </span>
        </div>

        <p className="mt-1 text-[10px] text-[#918B82]">
          {formatDate(media.uploadedAt)}
        </p>

        <Metadata title="Media details">
          <div className="space-y-3">
            <InfoField
              label="Media ID"
              value={
                <CopyValue value={media.id} />
              }
            />

            <InfoField
              label="Media URL"
              value={
                <CopyValue
                  value={media.mediaUrl}
                />
              }
            />

            <InfoField
              label="Media type"
              value={media.mediaType}
            />

            <InfoField
              label="Primary media"
              value={
                <BooleanBadge
                  value={media.isPrimary}
                />
              }
            />

            <InfoField
              label="Display order"
              value={media.order}
            />

            <InfoField
              label="Uploaded at"
              value={formatDate(
                media.uploadedAt,
                true
              )}
            />
          </div>
        </Metadata>
      </div>
    </div>
  );
}

// ==========================================
// MAIN OVERVIEW COMPONENT
// ==========================================

export default function UserOverview({
  user,
}: Props) {
  const [selectedMedia, setSelectedMedia] =
    useState<UserProfileMedia | null>(null);

  const profile = user.profileOnboarding;

  const identity = profile?.identity;
  const location = profile?.location;
  const relationship =
    profile?.relationshipIntent;

  const personality = profile?.personality;
  const onboarding = profile?.onboarding;

  const account = user.accountContact;
  const commitment = user.commitment;
  const media = user.profilePhotos;
  const education = user.educationCareer;
  const family = user.familyBackground;

  const lifestyle =
    user.lifestyleInterests?.lifestyle;

  const interests =
    user.lifestyleInterests?.interests ?? [];

  const skills =
    user.lifestyleInterests?.skills ?? [];

  const bio = user.bioPrompts;
  const flags = user.privacyAccountFlags;

  const photos = [
    ...(media?.photos ?? []),
  ].sort(
    (a, b) =>
      Number(b.isPrimary) -
        Number(a.isPrimary) ||
      a.order - b.order
  );

  // Close media preview using Escape

  useEffect(() => {
    if (!selectedMedia) return;

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setSelectedMedia(null);
      }
    };

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [selectedMedia]);

  return (
    <>
<div className="w-full min-w-0 space-y-4">
        {/* =====================================
            01. PROFILE & ONBOARDING
        ===================================== */}

        <DetailCard
          title="Profile & onboarding"
          action={
            <BooleanBadge
              value={onboarding?.isCompleted}
              trueLabel="Completed"
              falseLabel="In progress"
              falseColor="amber"
            />
          }
        >
          <div className="space-y-5">

            {/* Identity */}

            <section>
              <SectionHeading
                icon={<UserRound size={13} />}
              >
                Identity & basics
              </SectionHeading>

              <InfoGrid>
                <InfoField
                  label="Full name"
                  value={
                    identity?.fullName ||
                    user.fullName
                  }
                />

                <InfoField
                  label="Birth date"
                  value={formatDate(
                    identity?.birthDate
                  )}
                />

                <InfoField
                  label="Age"
                  value={
                    identity?.age ?? user.age
                  }
                />

                <InfoField
                  label="Gender"
                  value={formatText(
                    identity?.gender
                  )}
                />

                <InfoField
                  label="Gender option"
                  value={formatText(
                    identity?.genderOption
                  )}
                />

                <InfoField
                  label="Height (cm)"
                  value={
                    identity?.height != null
                      ? `${identity.height} cm`
                      : "—"
                  }
                />

                <InfoField
                  label="Height"
                  value={
                    identity?.heightFormatted
                  }
                />

                <InfoField
                  label="Interested in"
                  value={
                    identity?.interestedIn ===
                    "MEN"
                      ? "Men"
                      : identity?.interestedIn ===
                          "WOMEN"
                        ? "Women"
                        : formatText(
                            identity?.interestedIn
                          )
                  }
                />

                <InfoField
                  label="Sexual orientation"
                  value={formatText(
                    identity?.sexualOrientation
                  )}
                />

                <InfoField
                  label="Star sign"
                  value={formatText(
                    identity?.zodiac
                  )}
                />

                <InfoField
                  label="Religion"
                  value={identity?.religion}
                />

                <InfoField
                  label="Community"
                  value={identity?.community}
                />

                <InfoField
                  label="Languages"
                  value={formatList(
                    identity?.languages
                  )}
                  fullWidth
                />
              </InfoGrid>
            </section>

            {/* Location */}

            <section>
              <SectionHeading
                icon={<MapPin size={13} />}
              >
                Location & preferences
              </SectionHeading>

              <InfoGrid>
                <InfoField
                  label="Country"
                  value={location?.country}
                />

                <InfoField
                  label="State"
                  value={location?.state}
                />

                <InfoField
                  label="City"
                  value={location?.city}
                />

                <InfoField
                  label="Area"
                  value={location?.area}
                />

                <InfoField
                  label="Maximum distance"
                  value={
                    location?.maxDistanceKm !=
                    null
                      ? `${location.maxDistanceKm} km`
                      : "—"
                  }
                />
              </InfoGrid>
            </section>

            {/* Relationship Intent */}

            <section>
              <SectionHeading
                icon={<Heart size={13} />}
              >
                Relationship intent
              </SectionHeading>

              <InfoGrid>
                <InfoField
                  label="Intention"
                  value={
                    relationship?.intention
                      ?.option
                  }
                />

                <InfoField
                  label="Looking for"
                  value={formatText(
                    relationship?.lookingFor
                  )}
                />

                <InfoField
                  label="Looking for option"
                  value={formatText(
                    relationship?.lookingForOption
                  )}
                />

                <InfoField
                  label="Marital status"
                  value={formatText(
                    relationship?.maritalStatus
                  )}
                />

                <InfoField
                  label="Child status"
                  value={formatText(
                    relationship?.childStatus
                  )}
                />

                <InfoField
                  label="Number of children"
                  value={
                    relationship?.numberOfChildren
                  }
                />

                <InfoField
                  label="Child living arrangement"
                  value={formatText(
                    relationship?.childLivingArrangement
                  )}
                />

                <InfoField
                  label="Living situation"
                  value={formatText(
                    relationship?.livingSituation
                  )}
                />

                <InfoField
                  label="Intention description"
                  value={
                    relationship?.intention
                      ?.optDescription
                  }
                  fullWidth
                />
              </InfoGrid>

              {relationship?.intention && (
                <Metadata title="Intention details">
                  <InfoField
                    label="Intention ID"
                    value={
                      <CopyValue
                        value={
                          relationship.intention
                            .id
                        }
                      />
                    }
                  />
                </Metadata>
              )}
            </section>

            {/* Personality */}

            <section>
              <SectionHeading
                icon={<Sparkles size={13} />}
              >
                Personality
              </SectionHeading>

              <InfoGrid columns={2}>
                <InfoField
                  label="Love language"
                  value={formatText(
                    personality?.loveLanguage
                  )}
                />

                <InfoField
                  label="Communication style"
                  value={formatText(
                    personality?.communicationStyle
                  )}
                />
              </InfoGrid>
            </section>

            {/* Onboarding */}

            <section>
              <SectionHeading
                icon={<ShieldCheck size={13} />}
              >
                Onboarding progress
              </SectionHeading>

              <InfoGrid>
                <InfoField
                  label="Current step"
                  value={formatText(
                    onboarding?.currentStep
                  )}
                />

                <InfoField
                  label="Next step"
                  value={formatText(
                    onboarding?.nextStep
                  )}
                />

                <InfoField
                  label="Completed"
                  value={
                    <BooleanBadge
                      value={
                        onboarding?.isCompleted
                      }
                    />
                  }
                />

                <InfoField
                  label="Profile completion"
                  value={
                    onboarding?.profileCompletion !=
                    null
                      ? `${onboarding.profileCompletion}%`
                      : "—"
                  }
                />
              </InfoGrid>

              <ProgressBar
                value={
                  onboarding?.profileCompletion
                }
              />
            </section>
          </div>
        </DetailCard>

        {/* =====================================
            02. ACCOUNT & CONTACT
        ===================================== */}

        <DetailCard
          title="Account & contact"
          action={
            <AccountStatusBadge
              status={account?.accountStatus}
            />
          }
        >
          <div className="space-y-5">

            {/* Account Information */}

            <section>
              <SectionHeading
                icon={<UserRound size={13} />}
              >
                Account information
              </SectionHeading>

              <InfoGrid columns={2}>
                <InfoField
                  label="Member ID"
                  value={
                    <CopyValue
                      value={account?.memberId}
                    />
                  }
                />

                <InfoField
                  label="Email"
                  value={account?.email}
                />

                <InfoField
                  label="Phone number"
                  value={account?.phoneNumber}
                />

                <InfoField
                  label="Phone verified"
                  value={
                    <BooleanBadge
                      value={
                        account?.isPhoneVerified
                      }
                      trueLabel="Verified"
                      falseLabel="Not verified"
                      falseColor="red"
                    />
                  }
                />

                <InfoField
                  label="Referral code"
                  value={
                    <CopyValue
                      value={
                        account?.referralCode
                      }
                    />
                  }
                />

                <InfoField
                  label="Member since"
                  value={formatDate(
                    account?.memberSince,
                    true
                  )}
                />

                <InfoField
                  label="Updated at"
                  value={formatDate(
                    account?.updatedAt,
                    true
                  )}
                />

                <InfoField
                  label="Account status"
                  value={
                    <AccountStatusBadge
                      status={
                        account?.accountStatus
                      }
                    />
                  }
                />

                <InfoField
                  label="Paused at"
                  value={formatDate(
                    account?.pausedAt,
                    true
                  )}
                />

                <InfoField
                  label="Pause reason"
                  value={account?.pauseReason}
                />

                <InfoField
                  label="Deleted at"
                  value={formatDate(
                    account?.deletedAt,
                    true
                  )}
                />
              </InfoGrid>
            </section>

            {/* Activity Information */}

            <section>
              <SectionHeading
                icon={<Clock size={13} />}
              >
                Activity information
              </SectionHeading>

              <InfoGrid>
                <InfoField
                  label="Online status"
                  value={
                    <BooleanBadge
                      value={account?.isOnline}
                      trueLabel="Online"
                      falseLabel="Offline"
                    />
                  }
                />

                <InfoField
                  label="Last active at"
                  value={formatDate(
                    account?.lastActiveAt,
                    true
                  )}
                />

                <InfoField
                  label="Last seen"
                  value={account?.lastSeen}
                />

                <InfoField
                  label="Activity status"
                  value={formatText(
                    account?.activityStatus
                  )}
                />

                <InfoField
                  label="Active days · Last 7 days"
                  value={
                    account?.activeDays7 != null
                      ? `${account.activeDays7} days`
                      : "—"
                  }
                />
              </InfoGrid>
            </section>

            {/* Device Information */}

            <section>
              <SectionHeading
                icon={<Smartphone size={13} />}
              >
                Device information
              </SectionHeading>

              <InfoGrid columns={2}>
                <InfoField
                  label="Device name"
                  value={
                    account?.device?.deviceName
                  }
                />

                <InfoField
                  label="Device status"
                  value={
                    <BooleanBadge
                      value={
                        account?.device?.isActive
                      }
                      trueLabel="Active"
                      falseLabel="Inactive"
                    />
                  }
                />

                <InfoField
                  label="Last login"
                  value={formatDate(
                    account?.device?.lastLoginAt,
                    true
                  )}
                />

                <InfoField
                  label="User agent"
                  value={
                    account?.device?.userAgent
                  }
                  fullWidth
                />
              </InfoGrid>
            </section>
          </div>
        </DetailCard>

        {/* =====================================
            03. COMMITMENT & EXCLUSIVITY
        ===================================== */}

        <DetailCard
          title="Commitment & exclusivity"
          action={
            <StatusBadge
              color={
                commitment?.relationshipStatus ===
                "SINGLE"
                  ? "green"
                  : "gray"
              }
            >
              {formatText(
                commitment?.relationshipStatus
              )}
            </StatusBadge>
          }
        >
          <div className="mb-4 flex items-center gap-3 rounded-xl border border-[#BFE8D5] bg-[#E4F5ED] p-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#18B36D] bg-white text-[#18B36D]">
              <Heart
                size={19}
                fill="currentColor"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-[13px] font-bold text-[#292724]">
                {formatText(
                  commitment?.relationshipStatus
                )}
              </h3>

              <p className="mt-1 text-[11px] text-[#918B82]">
                {commitment?.hasActiveRelationship ==
                null
                  ? "Relationship information unavailable"
                  : commitment.hasActiveRelationship
                    ? "Member has an active relationship"
                    : "No active relationship recorded"}
              </p>
            </div>
          </div>

          <InfoGrid>
            <InfoField
              label="Relationship status"
              value={formatText(
                commitment?.relationshipStatus
              )}
            />

            <InfoField
              label="Has active relationship"
              value={
                <BooleanBadge
                  value={
                    commitment?.hasActiveRelationship
                  }
                />
              }
            />

            <InfoField
              label="Self-set intent"
              value={commitment?.selfSetIntent}
            />

            <InfoField
              label="Active relationship count"
              value={
                commitment?.activeRelationshipCount
              }
            />

            <InfoField
              label="Pending requests received"
              value={
                commitment?.pendingRequestsReceived
              }
            />

            <InfoField
              label="Pending requests sent"
              value={
                commitment?.pendingRequestsSent
              }
            />

            <InfoField
              label="Identity verified"
              value={
                <BooleanBadge
                  value={
                    commitment?.isIdentityVerified
                  }
                  trueLabel="Verified"
                  falseLabel="Not verified"
                />
              }
            />
          </InfoGrid>

          {/* Exclusive Requests */}

          <div className="mt-5">
            <SectionHeading
              icon={<Heart size={13} />}
            >
              Exclusive requests
            </SectionHeading>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#E6E0D8] bg-[#FCFAF7] p-3">
                <p className="text-[22px] font-bold text-[#E95179]">
                  {formatNumber(
                    commitment?.pendingRequestsReceived
                  )}
                </p>

                <p className="text-[11px] font-medium text-[#918B82]">
                  Requests received
                </p>
              </div>

              <div className="rounded-xl border border-[#E6E0D8] bg-[#FCFAF7] p-3">
                <p className="text-[22px] font-bold text-[#292724]">
                  {formatNumber(
                    commitment?.pendingRequestsSent
                  )}
                </p>

                <p className="text-[11px] font-medium text-[#918B82]">
                  Requests sent
                </p>
              </div>
            </div>
          </div>

          {/* Current Relationship */}

          <div className="mt-5">
            <SectionHeading
              icon={<Users size={13} />}
            >
              Current relationship
            </SectionHeading>

            {commitment?.currentRelationship ? (
              <Metadata title="View current relationship details">
                <pre className="max-h-[300px] overflow-auto whitespace-pre-wrap break-all text-[11px] leading-relaxed text-[#57524D]">
                  {JSON.stringify(
                    commitment.currentRelationship,
                    null,
                    2
                  )}
                </pre>
              </Metadata>
            ) : (
              <EmptyState message="No current relationship details available." />
            )}
          </div>
        </DetailCard>

        {/* =====================================
            04. PROFILE PHOTOS & VIDEOS
        ===================================== */}

        <DetailCard
          title="Profile photos & videos"
          action={
            <span className="text-[11px] font-medium text-[#918B82]">
              {formatNumber(
                media?.totalUploaded
              )}{" "}
              uploaded
            </span>
          }
        >
          {/* Media Statistics */}

          <div className="mb-4 grid grid-cols-3 overflow-hidden rounded-xl border border-[#E6E0D8]">
            <div className="border-r border-[#E6E0D8] p-3">
              <p className="text-[10px] font-bold uppercase text-[#918B82]">
                Total uploads
              </p>

              <p className="mt-1 text-[20px] font-bold text-[#292724]">
                {formatNumber(
                  media?.totalUploaded
                )}
              </p>
            </div>

            <div className="border-r border-[#E6E0D8] p-3">
              <p className="text-[10px] font-bold uppercase text-[#918B82]">
                Total images
              </p>

              <p className="mt-1 text-[20px] font-bold text-[#292724]">
                {formatNumber(
                  media?.totalImages
                )}
              </p>
            </div>

            <div className="p-3">
              <p className="text-[10px] font-bold uppercase text-[#918B82]">
                Videos listed
              </p>

              <p className="mt-1 text-[20px] font-bold text-[#292724]">
                {media
                  ? photos.filter(
                      (item) =>
                        item.mediaType ===
                        "VIDEO"
                    ).length
                  : "—"}
              </p>
            </div>
          </div>

          {/* Gallery */}

          {photos.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map((item) => (
                <MediaCard
                  key={`${item.id}:${item.mediaUrl}`}
                  media={item}
                  onClick={() =>
                    setSelectedMedia(item)
                  }
                />
              ))}
            </div>
          ) : (
            <EmptyState message="No profile photos or videos uploaded." />
          )}

          <Metadata title="Primary profile photo">
            <InfoField
              label="Profile photo URL"
              value={
                <CopyValue
                  value={media?.profilePhoto}
                />
              }
            />
          </Metadata>
        </DetailCard>

        {/* =====================================
            05. EDUCATION & CAREER
        ===================================== */}

        <DetailCard title="Education & career">
          <div className="space-y-5">

            <section>
              <SectionHeading
                icon={
                  <GraduationCap size={14} />
                }
              >
                Education
              </SectionHeading>

              <InfoGrid>
                <InfoField
                  label="Highest education"
                  value={formatText(
                    education?.highestEducation
                  )}
                />

                <InfoField
                  label="Degree"
                  value={education?.degree}
                />

                <InfoField
                  label="Institution"
                  value={education?.institution}
                />

                <InfoField
                  label="Graduation year"
                  value={
                    education?.graduationYear
                  }
                />
              </InfoGrid>
            </section>

            <section>
              <SectionHeading
                icon={
                  <BriefcaseBusiness size={13} />
                }
              >
                Career information
              </SectionHeading>

              <InfoGrid>
                <InfoField
                  label="Profession"
                  value={education?.profession}
                />

                <InfoField
                  label="Company name"
                  value={education?.companyName}
                />

                <InfoField
                  label="Employment type"
                  value={
                    education?.employmentType
                  }
                />

                <InfoField
                  label="Experience"
                  value={education?.experience}
                />

                <InfoField
                  label="Salary range"
                  value={education?.salaryRange}
                />

                <InfoField
                  label="Ambition"
                  value={education?.ambition}
                  fullWidth
                />

                <InfoField
                  label="Big dreams"
                  value={education?.bigDreams}
                  fullWidth
                />
              </InfoGrid>
            </section>
          </div>
        </DetailCard>

        {/* =====================================
            06. FAMILY BACKGROUND
        ===================================== */}

        <DetailCard title="Family background">
          <div className="space-y-5">

            <section>
              <SectionHeading
                icon={<Users size={13} />}
              >
                Family information
              </SectionHeading>

              <InfoGrid>
                <InfoField
                  label="Family status"
                  value={family?.familyStatus}
                />

                <InfoField
                  label="Family type"
                  value={family?.familyType}
                />

                <InfoField
                  label="Father occupation"
                  value={
                    family?.fatherOccupation
                  }
                />

                <InfoField
                  label="Father organisation"
                  value={
                    family?.fatherOrganisation
                  }
                />

                <InfoField
                  label="Mother occupation"
                  value={
                    family?.motherOccupation
                  }
                />

                <InfoField
                  label="Mother organisation"
                  value={
                    family?.motherOrganisation
                  }
                />

                <InfoField
                  label="Family home"
                  value={family?.familyHome}
                />

                <InfoField
                  label="Native place"
                  value={family?.nativePlace}
                />

                <InfoField
                  label="Family income"
                  value={family?.familyIncome}
                />
              </InfoGrid>
            </section>

            {/* Siblings */}

            <section>
              <SectionHeading
                icon={<Users size={13} />}
              >
                Siblings
                {family?.siblings
                  ? ` (${family.siblings.length})`
                  : ""}
              </SectionHeading>

              {family?.siblings?.length ? (
                <div className="space-y-2.5">
                  {family.siblings.map(
                    (sibling, index) => (
                      <div
                        key={sibling.id}
                        className="rounded-xl border border-[#E6E0D8] p-3"
                      >
                        <div className="mb-3 flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FCE7EE] text-[#E95179]">
                            <Users size={15} />
                          </div>

                          <p className="text-[12px] font-bold text-[#292724]">
                            Sibling {index + 1}
                          </p>
                        </div>

                        <InfoGrid>
                          <InfoField
                            label="Sibling type"
                            value={
                              sibling.siblingType
                            }
                          />

                          <InfoField
                            label="Marital status"
                            value={
                              sibling.marital
                            }
                          />

                          <InfoField
                            label="Occupation"
                            value={
                              sibling.occupation
                            }
                          />
                        </InfoGrid>

                        <Metadata title="Sibling details">
                          <InfoField
                            label="Sibling ID"
                            value={
                              <CopyValue
                                value={
                                  sibling.id
                                }
                              />
                            }
                          />
                        </Metadata>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <EmptyState message="No sibling details available." />
              )}
            </section>
          </div>
        </DetailCard>

        {/* =====================================
            07. LIFESTYLE, INTERESTS & SKILLS
        ===================================== */}

        <DetailCard title="Lifestyle, interests & skills">
          <div className="space-y-5">

            {/* Lifestyle */}

            <section>
              <SectionHeading
                icon={<Sun size={13} />}
              >
                Lifestyle
              </SectionHeading>

              <InfoGrid>
                <InfoField
                  label="Drinking"
                  value={lifestyle?.drinking}
                />

                <InfoField
                  label="Smoking"
                  value={lifestyle?.smoking}
                />

                <InfoField
                  label="Workout"
                  value={lifestyle?.workout}
                />

                <InfoField
                  label="Diet"
                  value={lifestyle?.diet}
                />

                <InfoField
                  label="Pets"
                  value={lifestyle?.pets}
                />

                <InfoField
                  label="Sleep"
                  value={lifestyle?.sleep}
                />

                <InfoField
                  label="Travel"
                  value={lifestyle?.travel}
                />
              </InfoGrid>
            </section>

            {/* Lifestyle Answers */}

            <section>
              <SectionHeading
                icon={<Sun size={13} />}
              >
                Lifestyle answers
              </SectionHeading>

              <OptionGroups
                items={
                  lifestyle?.answers ?? []
                }
                emptyMessage="No lifestyle answers available."
              />
            </section>

            {/* Interests */}

            <section>
              <SectionHeading
                icon={<Flag size={13} />}
              >
                Interests ({interests.length})
              </SectionHeading>

              <OptionGroups
                items={interests}
                emptyMessage="No interests added."
              />
            </section>

            {/* Skills */}

            <section>
              <SectionHeading
                icon={<Sparkles size={13} />}
              >
                Skills ({skills.length})
              </SectionHeading>

              <OptionGroups
                items={skills}
                emptyMessage="No skills added."
              />
            </section>
          </div>
        </DetailCard>

        {/* =====================================
            08. BIO & PROMPTS
        ===================================== */}

        <DetailCard
          title="Bio & prompts"
          action={
            <StatusBadge>
              {formatNumber(bio?.totalPrompts)}{" "}
              prompts
            </StatusBadge>
          }
        >
          <div className="space-y-5">

            {/* Bio */}

            <section>
              <SectionHeading
                icon={<UserRound size={13} />}
              >
                About the member
              </SectionHeading>

              {bio?.bio ? (
                <p className="whitespace-pre-wrap break-words text-[12px] font-medium leading-relaxed text-[#393633]">
                  {bio.bio}
                </p>
              ) : (
                <EmptyState message="No bio added." />
              )}
            </section>

            {/* Prompts */}

            <section>
              <SectionHeading
                icon={<Send size={13} />}
              >
                Profile prompts
              </SectionHeading>

              <InfoField
                label="Total prompts"
                value={bio?.totalPrompts}
              />

              <div className="mt-3 space-y-3">
                {bio?.prompts?.length ? (
                  [...bio.prompts]
                    .sort(
                      (a, b) =>
                        a.displayOrder -
                        b.displayOrder
                    )
                    .map((prompt) => (
                      <div
                        key={prompt.id}
                        className="rounded-xl border border-[#E9E3DB] p-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-[12px] font-bold text-[#DF416C]">
                            {prompt.question}
                          </p>

                          <StatusBadge>
                            Order{" "}
                            {prompt.displayOrder}
                          </StatusBadge>
                        </div>

                        <p className="mt-2 whitespace-pre-wrap break-words text-[12px] font-medium leading-relaxed text-[#292724]">
                          {prompt.answer || "—"}
                        </p>

                        <Metadata title="Prompt details">
                          <InfoGrid columns={2}>
                            <InfoField
                              label="Record ID"
                              value={
                                <CopyValue
                                  value={
                                    prompt.id
                                  }
                                />
                              }
                            />

                            <InfoField
                              label="Prompt ID"
                              value={
                                <CopyValue
                                  value={
                                    prompt.promptId
                                  }
                                />
                              }
                            />

                            <InfoField
                              label="Display order"
                              value={
                                prompt.displayOrder
                              }
                            />
                          </InfoGrid>
                        </Metadata>
                      </div>
                    ))
                ) : (
                  <EmptyState message="No profile prompts added." />
                )}
              </div>
            </section>
          </div>
        </DetailCard>

        {/* =====================================
            09. PRIVACY & ACCOUNT FLAGS
        ===================================== */}

        <DetailCard title="Privacy & account flags">
          <div className="space-y-5">

            {/* Verification */}

            <section>
              <SectionHeading
                icon={<ShieldCheck size={13} />}
              >
                Verification & trust
              </SectionHeading>

              <div className="space-y-1">
                <FlagRow
                  label="Identity verified"
                  value={
                    <BooleanBadge
                      value={
                        flags?.isIdentityVerified
                      }
                    />
                  }
                />

                <FlagRow
                  label="Phone verified"
                  value={
                    <BooleanBadge
                      value={
                        flags?.isPhoneVerified
                      }
                    />
                  }
                />

                <FlagRow
                  label="Overall verification"
                  value={
                    <BooleanBadge
                      value={flags?.isVerified}
                      trueLabel="Verified"
                      falseLabel="Not verified"
                      falseColor="red"
                    />
                  }
                />

                <FlagRow
                  label="Verified count"
                  value={
                    <StatusBadge color="green">
                      {formatNumber(
                        flags?.verifiedCount
                      )}
                    </StatusBadge>
                  }
                />

                <FlagRow
                  label="Trust score"
                  value={
                    <StatusBadge color="green">
                      {flags?.trustScore != null
                        ? `${flags.trustScore}%`
                        : "—"}
                    </StatusBadge>
                  }
                />

                <FlagRow
                  label="Badge count"
                  value={
                    <StatusBadge>
                      {formatNumber(
                        flags?.badgeCount
                      )}
                    </StatusBadge>
                  }
                />
              </div>
            </section>

            {/* Account Flags */}

            <section>
              <SectionHeading
                icon={<Flag size={13} />}
              >
                Account flags
              </SectionHeading>

              <div className="space-y-1">
                <FlagRow
                  label="Account status"
                  value={
                    <AccountStatusBadge
                      status={
                        flags?.accountStatus
                      }
                    />
                  }
                />

                <FlagRow
                  label="Relationship status"
                  value={
                    <StatusBadge>
                      {formatText(
                        flags?.relationshipStatus
                      )}
                    </StatusBadge>
                  }
                />

                <FlagRow
                  label="Reports received"
                  value={
                    <StatusBadge
                      color={
                        flags?.reportsReceived ===
                        0
                          ? "green"
                          : flags?.reportsReceived
                            ? "red"
                            : "gray"
                      }
                    >
                      {flags?.reportsReceived ===
                      0
                        ? "None"
                        : formatNumber(
                            flags?.reportsReceived
                          )}
                    </StatusBadge>
                  }
                />
              </div>
            </section>

            {/* Privacy */}

            <section>
              <SectionHeading
                icon={<ShieldCheck size={13} />}
              >
                Privacy settings
              </SectionHeading>

              <div className="space-y-1">
                <FlagRow
                  label="Safety / Ghost mode"
                  value={
                    <BooleanBadge
                      value={flags?.ghostMode}
                      trueLabel="On"
                      falseLabel="Off"
                    />
                  }
                />

                <FlagRow
                  label="Hide from contacts"
                  value={
                    <BooleanBadge
                      value={
                        flags?.hideFromContacts
                      }
                    />
                  }
                />

                <FlagRow
                  label="Show activity"
                  value={
                    <BooleanBadge
                      value={flags?.showActivity}
                      trueLabel="Enabled"
                      falseLabel="Disabled"
                    />
                  }
                />
              </div>

              <div className="mt-3 border-t border-[#E9E3DB] pt-3">
                <p className="mb-2 text-[10px] font-bold uppercase text-[#918B82]">
                  Message permission
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {flags?.messagePermission
                    ?.length ? (
                    flags.messagePermission.map(
                      (permission, index) => (
                        <StatusBadge
                          key={`${permission}-${index}`}
                          color="purple"
                        >
                          {formatText(
                            permission
                          )}
                        </StatusBadge>
                      )
                    )
                  ) : (
                    <span className="text-[12px] text-[#918B82]">
                      —
                    </span>
                  )}
                </div>
              </div>
            </section>
          </div>
        </DetailCard>

        {/* =====================================
            ROOT API METADATA
        ===================================== */}

        <Metadata title="Member record details">
          <InfoGrid columns={2}>
            <InfoField
              label="User ID"
              value={
                <CopyValue value={user.id} />
              }
            />

            <InfoField
              label="Full name"
              value={user.fullName}
            />

            <InfoField
              label="Age"
              value={user.age}
            />

            <InfoField
              label="Gender"
              value={formatText(user.gender)}
            />

            <InfoField
              label="Profile photo URL"
              value={
                <CopyValue
                  value={user.profilePhoto}
                />
              }
              fullWidth
            />
          </InfoGrid>
        </Metadata>
      </div>

      {/* =====================================
          PHOTO / VIDEO PREVIEW MODAL
      ===================================== */}

      {selectedMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Profile media preview"
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 p-4"
          onClick={() =>
            setSelectedMedia(null)
          }
        >
          <button
            type="button"
            autoFocus
            aria-label="Close media preview"
            onClick={() =>
              setSelectedMedia(null)
            }
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
          >
            <X size={24} />
          </button>

          <div
            className="flex w-full max-w-[850px] flex-col items-center gap-3"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="relative h-[75vh] w-full">
              {selectedMedia.mediaType ===
              "VIDEO" ? (
                <video
                  src={selectedMedia.mediaUrl}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full rounded-xl object-contain"
                />
              ) : (
                <Image
                  src={selectedMedia.mediaUrl}
                  alt="Profile photo preview"
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              )}
            </div>

            <div className="flex items-center gap-3 text-[12px] text-white">
              <span>
                {formatText(
                  selectedMedia.mediaType
                )}
              </span>

              <span>·</span>

              <span>
                Uploaded{" "}
                {formatDate(
                  selectedMedia.uploadedAt
                )}
              </span>

              {selectedMedia.isPrimary && (
                <StatusBadge color="pink">
                  Primary
                </StatusBadge>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}