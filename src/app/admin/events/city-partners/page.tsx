import type { Metadata } from "next";

import DefaultLayout from "@/components/Layouts/DefaultLayout";

import {
  CityPartnersProvider,
} from "@/context/CityPartnersContext";

import CityPartnersDashboard from "./components/CityPartnersDashboard";

export const metadata: Metadata = {
  title: "City Event Partners | Welvors Admin",

  description:
    "Manage city event partners, organizer onboarding, events and partner revenue.",
};

export default function CityPartnersPage() {
  return (
    <DefaultLayout>

      <CityPartnersProvider>

        <CityPartnersDashboard />

      </CityPartnersProvider>

    </DefaultLayout>
  );
}