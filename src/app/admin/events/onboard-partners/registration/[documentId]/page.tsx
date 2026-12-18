"use client";

import { useParams } from "next/navigation";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import BusinessRegistrationDetails from "@/app/admin/business-registration/components/BusinessRegistrationDetails";


export default function Page() {
  const { documentId } = useParams<{
    documentId: string;
  }>();

  return (
    <DefaultLayout>
      <BusinessRegistrationDetails
        documentId={documentId}
      />
    </DefaultLayout>
  );
}