import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/LoginForm";
import { getSessionFromCookies } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settingsStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login - Bali Fantastic Cycling",
  description: "Halaman login administrator Bali Fantastic Cycling.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LoginPage() {
  const session = getSessionFromCookies();
  if (session) {
    redirect("/admin");
  }

  const settings = await getSiteSettings();

  return (
    <main className="flex flex-1 items-center justify-center bg-gray-100 px-4 py-16">
      <LoginForm siteName={settings.siteName} logoUrl={settings.logoUrl} />
    </main>
  );
}
