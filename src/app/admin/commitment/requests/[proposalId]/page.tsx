import type { Metadata } from "next";

import DefaultLayout from "@/components/Layouts/DefaultLayout";

import CommitmentDetails from "../../components/CommitmentDetails";

export const metadata: Metadata = {
  title: "Exclusivity Request | StayBea",
};

interface Props {
  params: Promise<{
    proposalId: string;
  }>;
}

export default async function CommitmentRequestPage({
  params,
}: Props) {
  const { proposalId } =
    await params;

  return (
    <DefaultLayout>
      <CommitmentDetails
        id={proposalId}
        type="request"
      />
    </DefaultLayout>
  );
}