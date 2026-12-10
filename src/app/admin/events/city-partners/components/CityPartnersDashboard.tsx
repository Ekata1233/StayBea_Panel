"use client";

import {
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import {
  useCityPartners,
} from "@/context/CityPartnersContext";

import CityPartnersHeader from "./CityPartnersHeader";
import CityPartnersSummary from "./CityPartnersSummary";
import CityPartnersTable from "./CityPartnersTable";

export default function CityPartnersDashboard() {
  const {
    error,
    loading,
    fetchPartners,
  } = useCityPartners();

  return (
    <main className="min-h-screen min-w-0 bg-[#faf8f4] text-[#201f1d]">

      <div className="mx-auto w-full space-y-6 px-4 py-5 sm:px-6 lg:px-7">

        {/* HEADER */}

        <CityPartnersHeader />

        {/* SUMMARY CARDS */}

        <CityPartnersSummary />

        {/* ERROR MESSAGE */}

        {error && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-4"
          >

            <div className="flex items-start gap-3">

              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />

              <div>

                <h3 className="text-sm font-bold text-red-700">
                  Unable to refresh partners
                </h3>

                <p className="mt-1 text-sm text-red-600">
                  {error}
                </p>

              </div>

            </div>

            <button
              type="button"
              disabled={loading}
              onClick={() => void fetchPartners()}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-700 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${
                  loading
                    ? "animate-spin"
                    : ""
                }`}
              />

              Try again
            </button>

          </div>
        )}

        {/* PARTNERS TABLE */}

        <CityPartnersTable />

      </div>

    </main>
  );
}