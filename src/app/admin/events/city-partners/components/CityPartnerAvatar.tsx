"use client";

import Image from "next/image";

import { useState } from "react";

import {
  getPartnerInitials,
} from "../utils/cityPartners.utils";

interface CityPartnerAvatarProps {
  name?: string | null;
  logoUrl?: string | null;
}

function isValidLogo(
  value?: string | null,
): value is string {
  if (!value) return false;

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      url.hostname === "ik.imagekit.io"
    );
  } catch {
    return false;
  }
}

function PartnerLogo({
  name,
  logoUrl,
}: {
  name?: string | null;
  logoUrl: string;
}) {
  const [failed, setFailed] =
    useState(false);

  if (failed) {
    return (
<span className="text-base font-bold text-white">        {getPartnerInitials(name)}
      </span>
    );
  }

  return (
    <Image
  src={logoUrl}
  alt={name || "Partner logo"}
  fill
  sizes="40px"
  className="object-cover"
  onError={() => setFailed(true)}
/>
  );
}

export default function CityPartnerAvatar({
  name,
  logoUrl,
}: CityPartnerAvatarProps) {
  return (
<div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#efa83e] to-[#dc8729]">
      {isValidLogo(logoUrl) ? (
        <PartnerLogo
          key={logoUrl}
          name={name}
          logoUrl={logoUrl}
        />
      ) : (
        <span className="text-xl font-bold text-white">
          {getPartnerInitials(name)}
        </span>
      )}

    </div>
  );
}