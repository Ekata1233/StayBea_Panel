"use client";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Loader from "@/components/common/Loader";
import AccessDenied from "@/components/AccessDenied/AccessDenied";
import { useAuth } from "@/context/AuthContext";

export default function ReportsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  const access = user?.permissions?.reports ?? user?.permissions?.users;
  if (!access?.View && !access?.All) return <AccessDenied />;
  return (
    <DefaultLayout>
      <div className="min-h-screen bg-[#faf9f6] p-4 text-[#201e1b] md:p-8">
        <div className="mx-auto max-w-7xl space-y-6">{children}</div>
      </div>
    </DefaultLayout>
  );
}
