import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/auth";
import { getSiteSettings, saveSiteSettings } from "@/lib/settingsStore";
import type { SiteSettings } from "@/lib/settingsTypes";

export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getSiteSettings();
  return NextResponse.json(settings);
}

export async function PUT(request: Request) {
  const session = getSessionFromCookies();
  if (!session) {
    return NextResponse.json(
      { error: "Sesi admin tidak valid. Silakan login kembali." },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const saved = await saveSiteSettings(body);

    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/tours");
    revalidatePath("/photo-gallery");
    revalidatePath("/contact");
    revalidatePath("/about");

    return NextResponse.json({ ok: true, settings: saved });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan pengaturan." },
      { status: 500 }
    );
  }
}
