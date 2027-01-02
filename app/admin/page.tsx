import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getSessionFromCookies } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settingsStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel - Bali Fantastic Cycling",
  description: "Panel manajemen konten Bali Fantastic Cycling.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = getSessionFromCookies();
  if (!session) {
    redirect("/login");
  }

  const settings = await getSiteSettings();

  return (
    <main className="flex-1 bg-gray-100 pb-12">
      <AdminDashboard
        initialSettings={settings}
        username={session.username}
      />
    </main>
  );
}
