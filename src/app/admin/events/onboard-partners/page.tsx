"use client";

import { useState } from "react";
import { ShieldCheck, FileText } from "lucide-react";

import DefaultLayout from "@/components/Layouts/DefaultLayout";

import OrganizerAgreements from "../../organizer-agreements/components/OrganizerAgreements";
import BusinessRegistration from "../../business-registration/components/BusinessRegistration";


type Tab = "REGISTRATION" | "AGREEMENTS";

export default function Page() {
  const [activeTab, setActiveTab] =
    useState<Tab>("REGISTRATION");

  const tabs = [
    {
      value: "REGISTRATION" as const,
      label: "CIN / Udyam Verification",
      icon: ShieldCheck,
    },
    {
      value: "AGREEMENTS" as const,
      label: "Agreements",
      icon: FileText,
    },
  ];

  return (
    <DefaultLayout>
      <div className="space-y-5">

        {/* PAGE HEADER */}

        <div>
          <h1 className="text-2xl font-bold text-[#25221F]">
            Onboard Partners
          </h1>

          <p className="mt-1 text-sm text-[#91897E]">
            Manage business registration verification
            and organizer partnership agreements.
          </p>
        </div>

        {/* MAIN TABS */}

        <div className="flex gap-2 overflow-x-auto rounded-xl border border-[#E8E3DA] bg-white p-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`
                  flex shrink-0 items-center gap-2
                  rounded-lg px-5 py-3 text-sm
                  font-semibold transition-all
                  ${
                    activeTab === tab.value
                      ? "bg-[#FCE8EE] text-[#D8446A]"
                      : "text-[#81796D] hover:bg-[#F7F4EF]"
                  }
                `}
              >
                <Icon size={18} />

                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB CONTENT */}

        {activeTab === "REGISTRATION" ? (
          <BusinessRegistration />
        ) : (
          <OrganizerAgreements />
        )}
      </div>
    </DefaultLayout>
  );
}