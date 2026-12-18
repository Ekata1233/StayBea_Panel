import type { Metadata } from "next";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import CommitmentDashboard from "./components/CommitmentDashboard";


export const metadata: Metadata = {
  title: "Commitment Management | StayBea",
};

export default function CommitmentPage() {
  return (
    <DefaultLayout>
      <CommitmentDashboard />
    </DefaultLayout>
  );
}