import type {
  AccountStatus,
  OrganizerStatus,
} from "../types/cityPartners.types";

import {
  formatOrganizerStatus,
} from "../utils/cityPartners.utils";

const statusStyles: Record<
  OrganizerStatus | AccountStatus,
  string
> = {
  DELETED: "bg-red-50 text-red-700",
  ACTIVE:
    "bg-[#e2f5eb] text-[#25a765]",

  DRAFT:
    "bg-[#f1efeb] text-[#837b70]",

  UNDER_REVIEW:
    "bg-[#fff1d8] text-[#bd861c]",

  CHANGES_REQUIRED:
    "bg-[#fce6ed] text-[#c63b64]",

  AGREEMENT_PENDING:
    "bg-[#eee8fc] text-[#7953bb]",

  REJECTED:
    "bg-[#fce5e5] text-[#d44848]",

  SUSPENDED:
    "bg-[#fff0dd] text-[#b87922]",

  TERMINATED:
    "bg-[#e9e7e4] text-[#645e58]",
};

export default function CityPartnerStatus({
  status,
}: {
  status: OrganizerStatus | AccountStatus;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-bold tracking-wide sm:text-sm ${
        statusStyles[status] ||
        "bg-gray-100 text-gray-600"
      }`}
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-current" />

      {formatOrganizerStatus(status)}
    </span>
  );
}