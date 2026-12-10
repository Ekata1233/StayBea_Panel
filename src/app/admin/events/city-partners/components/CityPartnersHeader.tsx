"use client";

import Link from "next/link";

import {
  Plus,
  RefreshCw,
} from "lucide-react";

import {
  useCityPartners,
} from "@/context/CityPartnersContext";

export default function CityPartnersHeader() {
  const {
    loading,
    fetchPartners,
  } = useCityPartners();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">

      <h1 className="text-2xl font-bold tracking-tight text-[#201f1d]">
        City event partners
      </h1>

     
    </header>
  );
}