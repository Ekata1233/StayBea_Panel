import type { Metadata } from "next";

import DefaultLayout from "@/components/Layouts/DefaultLayout";

import CommitmentDetails from "../components/CommitmentDetails";

export const metadata: Metadata = {
  title: "Commitment Details | StayBea",
};

interface Props {
  params: Promise<{
    relationshipId: string;
  }>;
}

export default async function CommitmentDetailsPage({
  params,
}: Props) {
  const { relationshipId } =
    await params;

  return (
    <DefaultLayout>
      <CommitmentDetails
        id={relationshipId}
        type="relationship"
      />
    </DefaultLayout>
  );
}