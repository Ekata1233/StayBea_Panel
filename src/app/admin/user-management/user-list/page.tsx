
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Search,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Loader from "@/components/common/Loader";
import AccessDenied from "@/components/AccessDenied/AccessDenied";
import { useUserContext } from "@/context/UserContext";
import { useAuth } from "@/context/AuthContext";
import { IUser } from "@/types/user";

const PAGE_SIZE = 10;

type Tab = "ALL" | "ACTIVE" | "DELETED" | "INCOMPLETE";

const PACKAGE_META: Record<
  string,
  { label: string; color: string; dot: string }
> = {
  FREE: {
    label: "Free",
    color: "bg-gray-100 text-gray-600",
    dot: "bg-gray-400",
  },
  PREMIUM: {
    label: "Premium",
    color: "bg-pink-50 text-pink-600",
    dot: "bg-emerald-500",
  },
  VIP: {
    label: "VIP",
    color: "bg-amber-50 text-amber-600",
    dot: "bg-amber-500",
  },
  VIP_ELITE: {
    label: "VIP Elite",
    color: "bg-violet-50 text-violet-600",
    dot: "bg-violet-500",
  },
};

const PACKAGE_ORDER = ["FREE", "PREMIUM", "VIP", "VIP_ELITE"];

const GENDER_META = [
  { key: "MEN", label: "Men", color: "bg-blue-500" },
  { key: "WOMEN", label: "Women", color: "bg-pink-500" },
  { key: "NON_BINARY", label: "Non-binary", color: "bg-violet-400" },
  { key: "OTHER", label: "Other / Not set", color: "bg-gray-300" },
];

const fmt = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

const pct = (part: number, total: number) =>
  total > 0 ? (part / total) * 100 : 0;

const isIncomplete = (u: IUser) =>
  !u.userName || !u.gender || !u.age;

const initials = (name: string | null) =>
  name
    ? name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase())
        .join("")
    : "?";

const genderLabel = (gender: string | null) => {
  const labels: Record<string, string> = {
    MEN: "Man",
    WOMEN: "Woman",
    NON_BINARY: "Non-binary",
    TRANS_MAN: "Trans man",
    TRANS_WOMAN: "Trans woman",
    OTHER: "Other",
  };

  return gender ? labels[gender] || gender : null;
};

const cmToFtIn = (cm: number | null) => {
  if (!cm) return null;
  const inches = Math.round(cm / 2.54);
  return `${Math.floor(inches / 12)}'${inches % 12}"`;
};

const avatarColors = [
  "bg-rose-100 text-rose-600",
  "bg-sky-100 text-sky-600",
  "bg-violet-100 text-violet-600",
  "bg-amber-100 text-amber-600",
  "bg-emerald-100 text-emerald-600",
];

const getAvatarColor = (id: string) => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return avatarColors[hash % avatarColors.length];
};

function UserAvatar({
  photo,
  name,
  id,
}: {
  photo: string | null | undefined;
  name: string | null;
  id: string;
}) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(photo?.trim()) && !imageError;

  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full text-[14px] font-bold ${
        showImage ? "bg-gray-100" : getAvatarColor(id)
      }`}
    >
      {showImage ? (
        <img
          src={photo!}
          alt={name || "User profile"}
          className="h-full w-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
        />
      ) : (
        <span>{initials(name)}</span>
      )}
    </div>
  );
}

const cardClass =
  "rounded-[18px] border border-[#EAE5DE] bg-white shadow-[0_2px_8px_rgba(40,30,20,0.035)]";

const inputClass =
  "h-11 rounded-xl border border-[#E6E0D8] bg-white px-4 text-[13px] font-medium text-[#292724] outline-none transition focus:border-[#E95179] dark:border-strokedark dark:bg-boxdark dark:text-white";

function StatCard({
  icon,
  iconBg,
  value,
  label,
  badge,
}: {
  icon: React.ReactNode;
  iconBg: string;
  value: number;
  label: string;
  badge?: string;
}) {
  return (
    <div className={`${cardClass} flex min-h-[160px] flex-col justify-between p-[22px] dark:border-strokedark dark:bg-boxdark`}>
      <div className="flex items-start justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}
        >
          {icon}
        </div>

        {badge && (
          <span className="rounded-lg bg-[#E5F7ED] px-2.5 py-1 text-xs font-bold text-[#0BA968]">
            {badge}
          </span>
        )}
      </div>

      <div className="mt-4">
        <h3 className="text-[29px] font-bold leading-tight tracking-tight text-[#242220] dark:text-white">
          {fmt(value)}
        </h3>
        <p className="mt-1 text-[13px] font-medium text-[#8B8781]">
          {label}
        </p>
      </div>
    </div>
  );
}

function SplitCard({
  title,
  total,
  items,
}: {
  title: string;
  total: number;
  items: {
    key: string;
    label: string;
    color: string;
    count: number;
  }[];
}) {
  return (
    <div className={`${cardClass} min-h-[212px] p-[22px] dark:border-strokedark dark:bg-boxdark`}>
      <h3 className="text-[13px] font-bold uppercase tracking-[0.035em] text-[#918C85]">
        {title}
      </h3>

      <div className="mt-4 flex h-[11px] w-full overflow-hidden rounded-full bg-[#F1EFEC]">
        {items.map((item) =>
          item.count > 0 ? (
            <div
              key={item.key}
              className={`${item.color} transition-all`}
              style={{ width: `${pct(item.count, total)}%` }}
            />
          ) : null
        )}
      </div>

      <div className="mt-4 space-y-2.5">
        {items.map((item) => (
          <div
            key={item.key}
            className="flex items-center gap-3 text-[13px]"
          >
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`}
            />

            <span className="flex-1 font-semibold text-[#292724] dark:text-white">
              {item.label}
            </span>

            <span className="font-bold text-[#292724] dark:text-white">
              {fmt(item.count)}
            </span>

            <span className="w-12 text-right font-semibold text-[#918C85]">
              {pct(item.count, total).toFixed(1).replace(/\.0$/, "")}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const UserListPage = () => {
  const router = useRouter();

  const {
    user: users,
    userLoading,
    userError,
    refreshUser,
  } = useUserContext();

  const { user: authUser, loading } = useAuth();

  const [tab, setTab] = useState<Tab>("ALL");
  const [search, setSearch] = useState("");
  const [tier, setTier] = useState("ALL");
  const [city, setCity] = useState("ALL");
  const [gender, setGender] = useState("ALL");
  const [page, setPage] = useState(1);
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  const canView = !!authUser?.permissions?.users?.View;

  const list = useMemo<IUser[]>(() => users ?? [], [users]);

  const stats = useMemo(() => {
    const total = list.length;
    const active = list.filter((u) => u.status === "ACTIVE").length;
    const deleted = list.filter((u) => u.status === "DELETED").length;
    const incomplete = list.filter(isIncomplete).length;
    const trusted = list.filter((u) => u.trustScore > 0).length;
    const paid = list.filter((u) => u.package !== "FREE").length;

    const genderItems = GENDER_META.map((item) => ({
      ...item,
      count: list.filter((u) =>
        item.key === "OTHER"
          ? !["MEN", "WOMEN", "NON_BINARY"].includes(u.gender ?? "")
          : u.gender === item.key
      ).length,
    }));

    const packageItems = PACKAGE_ORDER.map((key) => ({
      key,
      label: PACKAGE_META[key].label,
      color: PACKAGE_META[key].dot,
      count: list.filter((u) => u.package === key).length,
    }));

    return {
      total,
      active,
      deleted,
      incomplete,
      trusted,
      paid,
      genderItems,
      packageItems,
    };
  }, [list]);

  const cities = useMemo(
    () =>
      Array.from(
        new Set(list.map((u) => u.city).filter(Boolean) as string[])
      ).sort(),
    [list]
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return list.filter((u) => {
      if (tab === "ACTIVE" && u.status !== "ACTIVE") return false;
      if (tab === "DELETED" && u.status !== "DELETED") return false;
      if (tab === "INCOMPLETE" && !isIncomplete(u)) return false;

      if (tier !== "ALL" && u.package !== tier) return false;
      if (city !== "ALL" && u.city !== city) return false;
      if (gender !== "ALL" && u.gender !== gender) return false;

      if (
        query &&
        !(
          u.userName?.toLowerCase().includes(query) ||
          u.id.toLowerCase().includes(query)
        )
      ) {
        return false;
      }

      return true;
    });
  }, [list, tab, search, tier, city, gender]);

  useEffect(() => {
    setPage(1);
  }, [tab, search, tier, city, gender]);

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  const currentPage = Math.min(page, totalPages);

  const pageRows = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const resetFilters = () => {
    setSearch("");
    setTier("ALL");
    setCity("ALL");
    setGender("ALL");
    setTab("ALL");
    setPage(1);
  };

  const exportCsv = () => {
    const columns: (keyof IUser)[] = [
      "id",
      "userName",
      "gender",
      "age",
      "city",
      "height",
      "package",
      "trustScore",
      "walletBalance",
      "status",
    ];

    const escapeValue = (value: unknown) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      columns.join(","),
      ...filtered.map((u) =>
        columns.map((key) => escapeValue(u[key])).join(",")
      ),
    ].join("\r\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = `welvors-users-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    anchor.click();
    URL.revokeObjectURL(url);
  };

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "ALL", label: "All", count: stats.total },
    { key: "ACTIVE", label: "Active", count: stats.active },
    { key: "DELETED", label: "Deleted", count: stats.deleted },
    { key: "INCOMPLETE", label: "Incomplete", count: stats.incomplete },
  ];

  if (loading) return <Loader />;
  if (!canView) return <AccessDenied />;

  return (
    <DefaultLayout>
  <div className="min-h-screen w-full min-w-0 max-w-full overflow-x-hidden bg-[#FAF8F5] p-4 sm:p-5 xl:p-6 dark:bg-boxdark-2">
        {/* Page heading */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[22px] font-bold tracking-tight text-[#242220] dark:text-white">
              Users
            </h1>
            <p className="mt-0.5 text-[13px] font-medium text-[#928D87]">
              {fmt(stats.total)} members
            </p>
          </div>

          <button
            type="button"
            onClick={() => void refreshUser()}
            disabled={userLoading}
            className="rounded-xl border border-[#E6E0D8] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#292724] transition hover:bg-[#F8F5F1] disabled:opacity-50"
          >
            {userLoading ? "Refreshing..." : "↻ Refresh"}
          </button>
        </div>
      <div className="mx-auto max-w-8xl px-6 py-4">
        {userError && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {userError}
          </div>
        )}

        {userLoading && list.length === 0 ? (
          <Loader />
        ) : (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon={<Users size={22} strokeWidth={2.2} />}
                iconBg="bg-[#FFE8EF] text-[#6E3C95]"
                value={stats.total}
                label="Total members"
              />

              <StatCard
                icon={
                  <span className="h-5 w-5 rounded-full bg-gradient-to-br from-[#A7F4CD] to-[#14B879] shadow-sm" />
                }
                iconBg="bg-[#E3F7EC]"
                value={stats.active}
                label="Active members"
                badge={`${pct(stats.active, stats.total).toFixed(1)}%`}
              />

              <StatCard
                icon={<Check size={23} strokeWidth={2} />}
                iconBg="bg-[#EEE9FF] text-[#7756FF]"
                value={stats.trusted}
                label="Members with trust score"
                badge={`${pct(stats.trusted, stats.total).toFixed(0)}%`}
              />

              <StatCard
                icon={<Sparkles size={22} strokeWidth={2} />}
                iconBg="bg-[#FFF2C9] text-[#F0A01A]"
                value={stats.paid}
                label="Paid members"
                badge={`${pct(stats.paid, stats.total).toFixed(0)}%`}
              />
            </div>

            {/* Gender and package split */}
            <div className="mt-[18px] grid grid-cols-1 gap-[18px] xl:grid-cols-2">
              <SplitCard
                title="Gender Split"
                total={stats.total}
                items={stats.genderItems}
              />

              <SplitCard
                title="Members By Package"
                total={stats.total}
                items={stats.packageItems}
              />
            </div>

            {/* Tabs and export */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {tabs.map((item) => {
                  const active = tab === item.key;

                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setTab(item.key)}
                      className={`rounded-xl px-4 py-2.5 text-[13px] font-bold transition ${
                        active
                          ? "bg-[#242321] text-white shadow-sm"
                          : "text-[#8C8781] hover:bg-white hover:text-[#292724]"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <span className="ml-2 text-[11px] opacity-75">
                          {fmt(item.count)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={exportCsv}
                disabled={filtered.length === 0}
                className="flex h-10 items-center gap-2 rounded-xl border border-[#E6E0D8] bg-white px-4 text-[13px] font-bold text-[#292724] transition hover:bg-[#F8F5F1] disabled:opacity-50"
              >
                <ArrowDownToLine size={15} />
                Export
              </button>
            </div>

            {/* Filters */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px] flex-1 sm:max-w-[330px]">
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A19B93]"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name or ID..."
                  className={`${inputClass} w-full bg-[#F6F3EE] pl-11`}
                />
              </div>

              <select
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className={`${inputClass} min-w-[120px]`}
              >
                <option value="ALL">All tiers</option>
                {PACKAGE_ORDER.map((key) => (
                  <option key={key} value={key}>
                    {PACKAGE_META[key].label}
                  </option>
                ))}
              </select>

              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={`${inputClass} min-w-[130px]`}
              >
                <option value="ALL">All cities</option>
                {cities.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setShowMoreFilters((prev) => !prev)}
                className={`${inputClass} flex items-center gap-2`}
              >
                More filters
                <ChevronDown
                  size={15}
                  className={`transition-transform ${
                    showMoreFilters ? "rotate-180" : ""
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={resetFilters}
                className={`${inputClass} text-[#928D87]`}
              >
                Reset
              </button>
            </div>

            {showMoreFilters && (
              <div className="mt-3 flex flex-wrap gap-3 rounded-xl border border-[#EAE5DE] bg-white p-4">
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className={`${inputClass} min-w-[170px]`}
                >
                  <option value="ALL">All genders</option>
                  <option value="MEN">Men</option>
                  <option value="WOMEN">Women</option>
                  <option value="NON_BINARY">Non-binary</option>
                  <option value="TRANS_MAN">Trans man</option>
                  <option value="TRANS_WOMAN">Trans woman</option>
                  <option value="OTHER">Other</option>
                  <option value="PREFER_NOT_TO_SAY">
                    Prefer not to say
                  </option>
                </select>
              </div>
            )}

            {/* Users table */}
            <div className={`${cardClass} mt-3 overflow-hidden dark:border-strokedark dark:bg-boxdark`}>
              <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[950px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#F5F2EC] text-[11px] font-bold uppercase tracking-[0.06em] text-[#918B84] dark:bg-meta-4">
                      <th className="px-[22px] py-4">ID</th>
                      <th className="px-[22px] py-4">Member</th>
                      <th className="px-[22px] py-4">Tier</th>
                      <th className="px-[22px] py-4">Trust</th>
                      <th className="px-[22px] py-4">Wallet</th>
                      <th className="px-[22px] py-4">Status</th>
                      <th className="px-[22px] py-4 text-right"></th>
                    </tr>
                  </thead>

                  <tbody>
                    {pageRows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-6 py-16 text-center text-sm text-[#928D87]"
                        >
                          No users found matching your filters.
                        </td>
                      </tr>
                    ) : (
                      pageRows.map((u) => {
                        const meta =
                          PACKAGE_META[u.package] || PACKAGE_META.FREE;

                        const sub = [
                          genderLabel(u.gender),
                          u.city,
                          cmToFtIn(u.height),
                        ]
                          .filter(Boolean)
                          .join(" · ");

                        const trust = Math.max(
                          0,
                          Math.min(100, u.trustScore || 0)
                        );

                        return (
                          <tr
                            key={u.id}
                            className="border-t border-[#F0EBE5] transition-colors hover:bg-[#FCFAF7] dark:border-strokedark dark:hover:bg-meta-4"
                          >
                            <td className="whitespace-nowrap px-[22px] py-4">
                              <span
                                title={u.id}
                                className="font-mono text-[12px] font-semibold text-[#57524D] dark:text-gray-300"
                              >
                                {`#${u.id.slice(0, 8).toUpperCase()}`}
                              </span>
                            </td>

                            <td className="px-[22px] py-4">
                              <div className="flex min-w-[220px] items-center gap-3">
                                <UserAvatar
                                  key={`${u.id}:${u.profilePhoto ?? ""}`}
                                  photo={u.profilePhoto}
                                  name={u.userName}
                                  id={u.id}
                                />

                                <div className="min-w-0">
                                  <p className="truncate text-[13px] font-bold text-[#262421] dark:text-white">
                                    {u.userName || "Incomplete profile"}
                                    {u.age != null && `, ${u.age}`}
                                  </p>

                                  <p className="mt-1 truncate text-[11px] font-medium text-[#938D86]">
                                    {sub || "Profile not completed"}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="px-[22px] py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-bold ${meta.color}`}
                              >
                                {u.package === "VIP" && "👑"}
                                {u.package === "PREMIUM" && "💎"}
                                {u.package === "VIP_ELITE" && "✨"}
                                {meta.label}
                              </span>
                            </td>

                            <td className="px-[22px] py-4">
                              <div className="flex items-center gap-3">
                                <div className="h-2 w-[65px] overflow-hidden rounded-full bg-[#F1EDE9]">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#F6A2B8] to-[#EB4E7B]"
                                    style={{ width: `${trust}%` }}
                                  />
                                </div>
                                <span className="text-[12px] font-bold text-[#292724] dark:text-white">
                                  {trust}%
                                </span>
                              </div>
                            </td>

                            <td className="px-[22px] py-4">
                              <div className="flex items-center gap-1.5">
                                <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full bg-[#FFB83F] text-[10px] font-bold text-white">
                                  ₹
                                </span>
                                <span className="text-[13px] font-bold text-[#292724] dark:text-white">
                                  {fmt(u.walletBalance || 0)}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] text-[#928D87]">
                                coins
                              </p>
                            </td>

                            <td className="px-[22px] py-4">
                              <span
                                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-[11px] font-bold ${
                                  u.status === "ACTIVE"
                                    ? "bg-[#E5F7ED] text-[#0DA66A]"
                                    : "bg-[#FDE9ED] text-[#E34E6B]"
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    u.status === "ACTIVE"
                                      ? "bg-[#15B879]"
                                      : "bg-[#EB5776]"
                                  }`}
                                />
                                {u.status === "ACTIVE"
                                  ? "Active"
                                  : "Deleted"}
                              </span>
                            </td>

                            <td className="px-[22px] py-4 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  router.push(
                                    `/admin/user-management/user-list/${u.id}`
                                  )
                                }
                                className="rounded-xl border border-[#E8E2DB] bg-white px-4 py-2 text-[12px] font-bold text-[#292724] transition hover:border-[#F2A1B7] hover:text-[#E94F7C]"
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE5DE] px-[22px] py-4">
                <p className="text-[12px] font-medium text-[#918B84]">
                  Showing{" "}
                  <span className="font-bold text-[#292724]">
                    {filtered.length
                      ? (currentPage - 1) * PAGE_SIZE + 1
                      : 0}
                    –
                    {Math.min(
                      currentPage * PAGE_SIZE,
                      filtered.length
                    )}
                  </span>{" "}
                  of {fmt(filtered.length)} members
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setPage(currentPage - 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E2DB] bg-white text-[#57524D] disabled:opacity-40"
                  >
                    <ChevronLeft size={17} />
                  </button>

                  <span className="px-3 text-[12px] font-bold text-[#57524D]">
                    {currentPage} / {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage(currentPage + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E2DB] bg-white text-[#57524D] disabled:opacity-40"
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
        </div>
      </div>
    </DefaultLayout>
  );
};

export default UserListPage;
