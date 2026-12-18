"use client";

import Link from "next/link";

import {
  MapPin,
  UsersRound,
  Loader2,
} from "lucide-react";

import {
  useCityPartners,
} from "@/context/CityPartnersContext";

import {
  formatRevenue,
  formatPartnerDate,
  getPartnerName,
  getPartnerCity,
} from "../utils/cityPartners.utils";

import { businessStatuses, accountStatuses } from "../types/cityPartners.types";
import { formatOrganizerStatus } from "../utils/cityPartners.utils";
import CityPartnersPagination from "./CityPartnersPagination";
import CityPartnerAvatar from "./CityPartnerAvatar";
import CityPartnerStatus from "./CityPartnerStatus";
import CityPartnerRating from "./CityPartnerRating";

export default function CityPartnersTable() {
  const {
    paginatedPartners,
    filters,
    setFilters,
    loading,
    error,
  } = useCityPartners();

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e7e1d7] bg-white shadow-sm">

      {/* ==========================================
          TABLE HEADER
      ========================================== */}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 px-5 py-4">

        <h2 className="text-base font-bold text-[#201f1d]">
          {filters.status || filters.accountStatus ? "Organizers" : "All organizers"}
        </h2>

        <p className="text-sm text-[#91897e]">
          Click a partner for full dashboard
        </p>

        <div className="ml-auto flex flex-wrap items-end gap-3">
          <label className="text-xs font-semibold text-[#766e65]">
            Business status
            <select
              className="mt-1 block rounded-lg border border-[#e7e1d7] bg-white px-3 py-2 text-sm text-[#201f1d]"
              value={filters.status ?? ""}
              onChange={e => setFilters({ ...filters, status: businessStatuses.find(value => value === e.target.value) })}
            >
              <option value="">All business statuses</option>
              {businessStatuses.map(value => <option key={value} value={value}>{formatOrganizerStatus(value)}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold text-[#766e65]">
            Account status
            <select
              className="mt-1 block rounded-lg border border-[#e7e1d7] bg-white px-3 py-2 text-sm text-[#201f1d]"
              value={filters.accountStatus ?? ""}
              onChange={e => setFilters({ ...filters, accountStatus: accountStatuses.find(value => value === e.target.value) })}
            >
              <option value="">All account statuses</option>
              {accountStatuses.map(value => <option key={value} value={value}>{formatOrganizerStatus(value)}</option>)}
            </select>
          </label>
          {(filters.status || filters.accountStatus) && (
            <button type="button" onClick={() => setFilters({})} className="px-2 py-2 text-sm font-semibold text-[#bd365c]">Reset</button>
          )}
        </div>

      </div>

      {/* ==========================================
          TABLE
      ========================================== */}

      <div className="overflow-x-auto">

        <table className="w-full min-w-[1000px] border-collapse text-left">

          {/* TABLE HEAD */}

          <thead className="border-y border-[#e7e1d7] bg-[#f4f1ea]">

            <tr className="text-[11px] font-bold uppercase tracking-wider text-[#91897e]">

              <th
                scope="col"
                className="w-[25%] px-5 py-3"
              >
                Partner
              </th>

              <th
                scope="col"
                className="w-[25%] px-4 py-3"
              >
                City &amp; Coverage
              </th>

              <th
                scope="col"
                className="w-[10%] px-4 py-3"
              >
                Events
              </th>

              <th
                scope="col"
                className="w-[12%] px-4 py-3"
              >
                Revenue
              </th>

              <th
                scope="col"
                className="w-[12%] px-4 py-3"
              >
                Rating
              </th>

              <th
                scope="col"
                className="w-[10%] px-4 py-3"
              >
                Business status
              </th>
              <th scope="col" className="px-4 py-3">
                Account status
              </th>

              <th
                scope="col"
                className="px-5 py-3 text-right"
              >
                <span className="sr-only">
                  Actions
                </span>
              </th>

            </tr>

          </thead>

          {/* TABLE BODY */}

          <tbody>

            {/* LOADING */}

            {loading && !paginatedPartners.length ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-14"
                >
                  <div className="flex flex-col items-center justify-center gap-2">

                    <Loader2 className="h-6 w-6 animate-spin text-[#e9537a]" />

                    <p className="text-xs text-[#91897e]">
                      Loading organizers...
                    </p>

                  </div>
                </td>
              </tr>

            ) : error && !paginatedPartners.length ? (

              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-12 text-center text-sm text-[#91897e]"
                >
                  Unable to load organizers.
                </td>
              </tr>

            ) : paginatedPartners.length === 0 ? (

              /* EMPTY STATE */

              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-14"
                >
                  <div className="flex flex-col items-center justify-center gap-2">

                    <div className="rounded-xl bg-[#f4f1ea] p-3">
                      <UsersRound className="h-6 w-6 text-[#91897e]" />
                    </div>

                    <h3 className="text-sm font-bold text-[#201f1d]">
                      No organizers found
                    </h3>

                    <p className="text-xs text-[#91897e]">
                      Try changing the status filters.
                    </p>

                  </div>
                </td>
              </tr>

            ) : (

              /* ORGANIZER ROWS */

              paginatedPartners.map((partner) => {
                const name = getPartnerName(partner);

                const city = getPartnerCity(
                  partner.principalPlace,
                );

                const href =
                  `/admin/events/city-partners/${encodeURIComponent(
                    partner.businessId,
                  )}`;

                return (
                  <tr
                    key={partner.businessId}
                    className="border-b border-[#e7e1d7] transition-colors last:border-b-0 hover:bg-[#fdfbf8]"
                  >

                    {/* ==========================================
                        PARTNER
                    ========================================== */}

                    <td className="px-5 py-3">

                      <div className="flex items-center gap-3">

                        <CityPartnerAvatar
                          name={partner.legalName}
                          logoUrl={partner.logoUrl}
                        />

                        <div className="min-w-0">

                          <Link
                            href={href}
                            className="block text-sm font-bold leading-snug text-[#201f1d] transition hover:text-[#e9537a]"
                          >
                            {name}
                          </Link>

                          <p
                            title={partner.businessId}
                            className="mt-0.5 font-mono text-xs leading-snug text-[#91897e]"
                          >
                            {partner.businessId
                              .slice(0, 8)
                              .toUpperCase()}

                            {" · "}

                            {partner.registeredSince
                              ? `since ${formatPartnerDate(
                                  partner.registeredSince,
                                )}`
                              : `joined ${formatPartnerDate(
                                  partner.createdAt,
                                )}`}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* ==========================================
                        CITY & COVERAGE
                    ========================================== */}

                    <td className="px-4 py-3">

                      <div className="space-y-1">

                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#fcf0d9] px-2.5 py-1 text-xs font-bold text-[#a66e0c]">

                          <MapPin className="h-3 w-3 text-[#e9537a]" />

                          {city}

                        </span>

                        <p
                          title={
                            partner.principalPlace ||
                            undefined
                          }
                          className="line-clamp-1 max-w-[280px] text-xs leading-relaxed text-[#91897e]"
                        >
                          {partner.principalPlace ||
                            "Address not provided"}
                        </p>

                      </div>

                    </td>

                    {/* ==========================================
                        EVENTS
                    ========================================== */}

                    <td className="px-4 py-3">

                      <p className="text-sm font-bold leading-tight text-[#201f1d]">
                        {partner.totalEvents ?? 0}
                      </p>

                      <p className="mt-0.5 whitespace-nowrap text-xs text-[#91897e]">
                        {partner.upcomingEvents ?? 0} upcoming
                      </p>

                    </td>

                    {/* ==========================================
                        REVENUE
                    ========================================== */}

                    <td className="whitespace-nowrap px-4 py-3">

                      <p className="text-sm font-bold text-[#201f1d]">
                        {formatRevenue(
                          partner.totalRevenue,
                        )}
                      </p>

                    </td>

                    {/* ==========================================
                        RATING
                    ========================================== */}

                    <td className="px-4 py-3">

                      <CityPartnerRating
                        rating={partner.averageRating}
                      />

                    </td>

                    {/* ==========================================
                        STATUS
                    ========================================== */}

                    <td className="px-4 py-3">

                      <CityPartnerStatus
                        status={partner.status}
                      />

                    </td>

                    {/* ==========================================
                        OPEN BUTTON
                    ========================================== */}

                    <td className="px-4 py-3">
                      {partner.accountStatus ? <CityPartnerStatus status={partner.accountStatus} /> : "?"}
                    </td>

                    <td className="px-5 py-3 text-right">

                      <Link
                        href={href}
                        className="inline-flex items-center justify-center rounded-lg border border-[#e2dcd2] bg-white px-3.5 py-1.5 text-xs font-bold text-[#201f1d] transition hover:border-[#e9537a] hover:bg-[#fdf0f4] hover:text-[#e9537a]"
                      >
                        Open
                      </Link>

                    </td>

                  </tr>
                );
              })
            )}

          </tbody>

        </table>

      </div>

      <CityPartnersPagination />
    </section>
  );
}