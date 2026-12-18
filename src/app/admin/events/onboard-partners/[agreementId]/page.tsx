"use client";

import { useParams } from "next/navigation";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import OrganizerAgreementDetails from "@/app/admin/organizer-agreements/components/OrganizerAgreementDetails";


export default function Page() {
  const { agreementId } = useParams<{
    agreementId: string;
  }>();

  return (
    <DefaultLayout>
      <OrganizerAgreementDetails
        agreementId={agreementId}
      />
    </DefaultLayout>
  );
}