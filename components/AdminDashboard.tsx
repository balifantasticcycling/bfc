"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import {
  DEFAULT_SITE_SETTINGS,
  type SiteSettings,
  sanitizeWhatsappNumber,
} from "@/lib/settingsTypes";
import { BlogAdmin } from "./BlogAdmin";
import { ImageUploadField } from "./ImageUploadField";
import { Logo } from "./Logo";
import { TourPackagesAdmin } from "./TourPackagesAdmin";
import { VideoUploadField } from "./VideoUploadField";

type AdminDashboardProps = {
  initialSettings: SiteSettings;
  username: string;
};

type TabKey = "general" | "hero" | "highlights" | "tours" | "gallery" | "blog" | "banners";

type TabConfig = {
  key: TabKey;
  label: string;
  description: string;
  icon: ReactNode;
};

const TABS: TabConfig[] = [
  {
    key: "general",
    label: "Logo & Sosial",
    description: "Brand, favicon, WhatsApp & sosial media",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    key: "hero",
    label: "Hero Slider",
    description: "Carousel utama beranda (16:9)",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: "highlights",
    label: "Highlights",
    description: "Kartu bulat sorotan tur",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    key: "tours",
    label: "Tour Packages",
    description: "Harga, area, itinerary & fasilitas",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    key: "gallery",
    label: "Gallery",
    description: "Grid foto, lightbox & video",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    key: "blog",
    label: "Blog",
    description: "Artikel & panduan cycling",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
      </svg>
    ),
  },
  {
    key: "banners",
    label: "Banner Halaman",
    description: "Gambar Tours & About",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
  },
];

export function AdminDashboard({
  initialSettings,
  username,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("general");
  const [savedSnapshot, setSavedSnapshot] = useState<SiteSettings>(initialSettings);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  function updateSettings(updater: (prev: SiteSettings) => SiteSettings) {
    setSettings((prev) => updater(prev));
    setHasChanges(true);
  }

  function handleDiscard() {
    setSettings(savedSnapshot);
    setHasChanges(false);
    setConfirmDeleteId(null);
    setToast({
      type: "success",
      text: "Perubahan draft dibatalkan dan dikembalikan ke data tersimpan.",
    });
  }

  async function handleSave() {
    setSaving(true);
    setToast(null);

    try {
      const payload: SiteSettings = {
        ...settings,
        contact: {
          ...settings.contact,
          whatsappNumber: sanitizeWhatsappNumber(
            settings.contact.whatsappNumber
          ),
        },
      };

      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        settings?: SiteSettings;
        error?: string;
      };

      if (res.status === 401) {
        router.push("/login");
        return;
      }

      if (!res.ok || !data.ok || !data.settings) {
        setToast({
          type: "error",
          text: data.error || "Gagal menyimpan perubahan.",
        });
        setSaving(false);
        return;
      }

      setSettings(data.settings);
      setSavedSnapshot(data.settings);
      setHasChanges(false);
      setConfirmDeleteId(null);
      setToast({
        type: "success",
        text: "Berhasil disimpan! Seluruh halaman website langsung diperbarui.",
      });
      router.refresh();
    } catch {
      setToast({
        type: "error",
        text: "Terjadi kesalahan jaringan saat menyimpan.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  function moveItem<T>(arr: T[], from: number, to: number): T[] {
    if (to < 0 || to >= arr.length) return arr;
    const copy = [...arr];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    return copy;
  }

  function getTabCount(key: TabKey): number | null {
    if (key === "hero") return settings.heroSlides.length;
    if (key === "highlights") return settings.tourHighlights.length;
    if (key === "tours") return settings.tourPackages.length;
    if (key === "gallery") return settings.galleryImages.length;
    if (key === "blog") return settings.blogPosts.length;
    if (key === "banners") return 3;
    return null;
  }

  const cleanWaNumber =
    sanitizeWhatsappNumber(settings.contact.whatsappNumber) || "6281999500918";

  const activeTabInfo = TABS.find((t) => t.key === activeTab)!;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Top Overview Header */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 md:p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gray-800 text-white flex items-center justify-center font-bold text-lg shadow-sm flex-shrink-0">
              {username.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                  Admin Dashboard
                </h1>
                <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  {username}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">
                Kelola logo, tautan WhatsApp &amp; sosial media, serta seluruh gambar website secara instan.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Lihat Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>

        {/* Mini Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5 pt-5 border-t border-gray-100">
          <div className="rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
              Slide Hero
            </p>
            <p className="text-xl font-bold text-gray-900 mt-0.5">
              {settings.heroSlides.length}
            </p>
          </div>
          <div className="rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
              Highlights
            </p>
            <p className="text-xl font-bold text-gray-900 mt-0.5">
              {settings.tourHighlights.length}
            </p>
          </div>
          <div className="rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
              Foto Gallery
            </p>
            <p className="text-xl font-bold text-gray-900 mt-0.5">
              {settings.galleryImages.length}
            </p>
          </div>
          <div className="rounded-xl bg-gray-50 border border-gray-100 px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
              Status Draft
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <span
                className={`w-2 h-2 rounded-full ${
                  hasChanges ? "bg-amber-500 animate-pulse" : "bg-emerald-500"
                }`}
              />
              <p className="text-sm font-bold text-gray-900">
                {hasChanges ? "Belum Disimpan" : "Tersimpan"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Layout: Sidebar + Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 lg:sticky lg:top-6">
          <nav
            aria-label="Menu Admin"
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-2.5 flex lg:flex-col gap-1.5 overflow-x-auto"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              const count = getTabCount(tab.key);
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.key);
                    setConfirmDeleteId(null);
                  }}
                  className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all whitespace-nowrap lg:whitespace-normal flex-shrink-0 ${
                    active
                      ? "bg-gray-800 text-white shadow-sm"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={active ? "text-white" : "text-gray-500"}>
                      {tab.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-tight">
                        {tab.label}
                      </p>
                      <p
                        className={`hidden lg:block text-[11px] truncate mt-0.5 ${
                          active ? "text-gray-300" : "text-gray-500"
                        }`}
                      >
                        {tab.description}
                      </p>
                    </div>
                  </div>
                  {count !== null && (
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Subtle Tips Card (Desktop) */}
          <div className="hidden lg:block mt-4 bg-white rounded-2xl border border-gray-200 p-4 text-xs text-gray-600 space-y-1.5">
            <p className="font-bold text-gray-800">Tips Cepat</p>
            <p>
              • Anda bisa langsung <strong>drag &amp; drop</strong> gambar ke kotak preview.
            </p>
            <p>
              • Format yang didukung: JPG, PNG, WebP, GIF, SVG (maks. 5 MB).
            </p>
            <p>
              • Klik <strong>Simpan Perubahan</strong> di bawah agar update aktif di website.
            </p>
          </div>
        </aside>

        {/* Active Panel Content */}
        <section className="lg:col-span-9 space-y-6 pb-24">
          {/* Panel Section Title */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-1">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {activeTabInfo.label}
              </h2>
              <p className="text-xs text-gray-500">
                {activeTabInfo.description}
              </p>
            </div>
            {activeTab === "hero" && (
              <button
                type="button"
                onClick={() =>
                  updateSettings((prev) => ({
                    ...prev,
                    heroSlides: [
                      ...prev.heroSlides,
                      {
                        id: `hero-${Date.now()}`,
                        src: "/background1.jpg",
                        alt: `Cycling Tour Bali - Slide ${prev.heroSlides.length + 1}`,
                      },
                    ],
                  }))
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-800 text-white px-4 py-2 text-xs font-semibold hover:bg-gray-700 active:scale-[0.98] transition shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Tambah Slide Hero
              </button>
            )}
            {activeTab === "highlights" && (
              <button
                type="button"
                onClick={() =>
                  updateSettings((prev) => ({
                    ...prev,
                    tourHighlights: [
                      ...prev.tourHighlights,
                      {
                        id: `hl-${Date.now()}`,
                        image: "/photo1.jpg",
                        title: "Highlight Baru",
                        description: "Deskripsi singkat highlight tur Anda.",
                        delay: (prev.tourHighlights.length + 1) * 400,
                      },
                    ],
                  }))
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-800 text-white px-4 py-2 text-xs font-semibold hover:bg-gray-700 active:scale-[0.98] transition shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Tambah Highlight
              </button>
            )}
            {activeTab === "gallery" && (
              <button
                type="button"
                onClick={() =>
                  updateSettings((prev) => ({
                    ...prev,
                    galleryImages: [
                      ...prev.galleryImages,
                      {
                        id: `gal-${Date.now()}`,
                        src: "/gallery/image1.jpg",
                        alt: `Bali Fantastic Cycling Photo ${prev.galleryImages.length + 1}`,
                        width: 1344,
                        height: 756,
                      },
                    ],
                  }))
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-800 text-white px-4 py-2 text-xs font-semibold hover:bg-gray-700 active:scale-[0.98] transition shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Tambah Foto Gallery
              </button>
            )}
          </div>

          {/* TAB 1: Logo & Sosial / Kontak */}
          {activeTab === "general" && (
            <div className="space-y-6">
              {/* Branding & Logo */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-gray-100">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">
                      Identitas Brand &amp; Logo
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Pratinjau langsung tampilan navbar di website Anda.
                    </p>
                  </div>
                  {settings.logoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        updateSettings((prev) => ({ ...prev, logoUrl: null }))
                      }
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 transition"
                    >
                      Reset Logo Bawaan
                    </button>
                  )}
                </div>

                {/* Live Navbar Preview */}
                <div className="mb-6">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-2">
                    Live Preview Navbar
                  </p>
                  <div className="rounded-xl bg-gray-800 px-5 py-3.5 flex items-center justify-between shadow-inner overflow-hidden">
                    <div className="flex items-center gap-3 min-w-0">
                      {settings.logoUrl ? (
                        <div className="relative w-11 h-11 flex-shrink-0 overflow-hidden rounded">
                          <Image
                            src={settings.logoUrl}
                            alt="Logo Preview"
                            fill
                            unoptimized
                            sizes="44px"
                            className="object-contain"
                          />
                        </div>
                      ) : (
                        <Logo className="w-11 h-11 text-white flex-shrink-0" />
                      )}
                      <span className="text-lg md:text-2xl font-bold text-white truncate">
                        {settings.siteName}
                      </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-4 text-[11px] font-bold text-gray-400">
                      <span className="text-white">HOME</span>
                      <span>TOURS</span>
                      <span>GALLERY</span>
                      <span>CONTACT</span>
                      <span>ABOUT</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-5">
                    <ImageUploadField
                      label="Upload Logo"
                      value={settings.logoUrl || ""}
                      onChange={(url) =>
                        updateSettings((prev) => ({
                          ...prev,
                          logoUrl: url.trim() || null,
                        }))
                      }
                      previewClassName="w-full h-40"
                      objectFit="contain"
                      darkPreview
                      hint="Gunakan PNG transparan atau SVG berwarna putih agar kontras di navbar gelap."
                    />
                  </div>
                  <div className="md:col-span-7 space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                        Nama Website
                      </label>
                      <input
                        type="text"
                        value={settings.siteName}
                        onChange={(e) =>
                          updateSettings((prev) => ({
                            ...prev,
                            siteName: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                        Alamat Lengkap
                      </label>
                      <textarea
                        rows={2}
                        value={settings.contact.address}
                        onChange={(e) =>
                          updateSettings((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, address: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Favicon Card */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-gray-100">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">
                      Favicon Website
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Ikon kecil yang tampil pada tab browser, bookmark, dan layar utama perangkat.
                    </p>
                  </div>
                  {settings.faviconUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        updateSettings((prev) => ({
                          ...prev,
                          faviconUrl: null,
                        }))
                      }
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 transition"
                    >
                      Reset Favicon Bawaan
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-5">
                    <ImageUploadField
                      label="Upload Favicon"
                      value={settings.faviconUrl || "/default-favicon.svg"}
                      onChange={(url) =>
                        updateSettings((prev) => ({
                          ...prev,
                          faviconUrl:
                            url.trim() === "" ||
                            url.trim() === "/default-favicon.svg"
                              ? null
                              : url.trim(),
                        }))
                      }
                      previewClassName="w-32 h-32 mx-auto md:mx-0"
                      objectFit="contain"
                      accept="image/x-icon,image/vnd.microsoft.icon,image/png,image/svg+xml,image/webp,image/jpeg,.ico"
                      hint="Disarankan rasio 1:1 (kotak), format ICO, PNG, atau SVG (maks. 5 MB)."
                    />
                  </div>

                  <div className="md:col-span-7 space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                      Live Preview Tab Browser
                    </p>
                    <div className="rounded-xl border border-gray-200 bg-gray-200/80 p-2.5 pb-0">
                      <div className="flex items-end gap-2">
                        <div className="inline-flex items-center gap-2 rounded-t-lg bg-white border border-b-0 border-gray-200 px-3.5 py-2 shadow-sm max-w-[260px]">
                          <div className="relative w-4 h-4 flex-shrink-0 overflow-hidden rounded-sm">
                            <Image
                              src={
                                settings.faviconUrl || "/default-favicon.svg"
                              }
                              alt="Preview Favicon"
                              fill
                              unoptimized
                              sizes="16px"
                              className="object-contain"
                            />
                          </div>
                          <span className="text-xs font-medium text-gray-800 truncate">
                            {settings.siteName} - Best Cycling Tours
                          </span>
                          <span className="text-gray-400 text-xs leading-none ml-1">
                            ×
                          </span>
                        </div>
                        <div className="hidden sm:inline-flex items-center gap-1.5 rounded-t-lg bg-gray-100/80 px-3 py-2 text-xs text-gray-500">
                          <span>Tab baru</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 pt-1">
                      <div className="inline-flex items-center gap-2 rounded-lg bg-gray-50 border border-gray-200 px-3 py-1.5">
                        <div className="relative w-8 h-8 flex-shrink-0 overflow-hidden rounded-md bg-white border border-gray-200">
                          <Image
                            src={settings.faviconUrl || "/default-favicon.svg"}
                            alt="Preview Favicon 32px"
                            fill
                            unoptimized
                            sizes="32px"
                            className="object-contain p-0.5"
                          />
                        </div>
                        <span className="text-[11px] text-gray-600">
                          Ukuran bookmark (32×32)
                        </span>
                      </div>
                      <span className="text-[11px] text-gray-500">
                        {settings.faviconUrl
                          ? "Menggunakan favicon kustom"
                          : "Menggunakan favicon bawaan"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp & Contact */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <div className="pb-4 mb-5 border-b border-gray-100">
                  <h3 className="text-base font-bold text-gray-900">
                    WhatsApp &amp; Informasi Kontak
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Mengubah nomor WhatsApp otomatis memperbarui seluruh tombol booking pada halaman Tours, Contact, dan Gallery.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-sm font-semibold text-gray-800">
                        Nomor WhatsApp
                      </label>
                      <a
                        href={`https://wa.me/${cleanWaNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        Test WA ↗
                      </a>
                    </div>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-xs font-bold text-emerald-600">
                        WA
                      </span>
                      <input
                        type="text"
                        value={settings.contact.whatsappNumber}
                        onChange={(e) =>
                          updateSettings((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              whatsappNumber: e.target.value,
                            },
                          }))
                        }
                        placeholder="6281999500918"
                        className="w-full rounded-xl border border-gray-300 pl-10 pr-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 focus:outline-none transition"
                      />
                    </div>
                    <p className="text-[11px] text-gray-500 mt-1.5">
                      URL aktif: <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">wa.me/{cleanWaNumber}</code>
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                      Format Tampilan Nomor
                    </label>
                    <input
                      type="text"
                      value={settings.contact.phoneDisplay}
                      onChange={(e) =>
                        updateSettings((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            phoneDisplay: e.target.value,
                            phoneSchema: e.target.value,
                          },
                        }))
                      }
                      placeholder="+62 819 9950 0918"
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
                    />
                    <p className="text-[11px] text-gray-500 mt-1.5">
                      Ditampilkan di halaman Contact.
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                      Email Kontak
                    </label>
                    <input
                      type="email"
                      value={settings.contact.email}
                      onChange={(e) =>
                        updateSettings((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, email: e.target.value },
                        }))
                      }
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
                    />
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <div className="pb-4 mb-5 border-b border-gray-100">
                  <h3 className="text-base font-bold text-gray-900">
                    Link Sosial Media
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Terhubung ke ikon bulat di Footer dan halaman Contact.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Instagram */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                        <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600" />
                        Instagram
                      </label>
                      {settings.social.instagram && (
                        <a
                          href={settings.social.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-pink-600 hover:underline"
                        >
                          Buka Link ↗
                        </a>
                      )}
                    </div>
                    <input
                      type="url"
                      value={settings.social.instagram}
                      onChange={(e) =>
                        updateSettings((prev) => ({
                          ...prev,
                          social: { ...prev.social, instagram: e.target.value },
                        }))
                      }
                      placeholder="https://www.instagram.com/..."
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/15 focus:outline-none transition"
                    />
                  </div>

                  {/* TripAdvisor */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        TripAdvisor
                      </label>
                      {settings.social.tripadvisor && (
                        <a
                          href={settings.social.tripadvisor}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-emerald-700 hover:underline"
                        >
                          Buka Link ↗
                        </a>
                      )}
                    </div>
                    <input
                      type="url"
                      value={settings.social.tripadvisor}
                      onChange={(e) =>
                        updateSettings((prev) => ({
                          ...prev,
                          social: {
                            ...prev.social,
                            tripadvisor: e.target.value,
                          },
                        }))
                      }
                      placeholder="https://www.tripadvisor.com/..."
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 focus:outline-none transition"
                    />
                  </div>

                  {/* TikTok */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                        <span className="w-2.5 h-2.5 rounded-full bg-gray-900" />
                        TikTok
                      </label>
                      {settings.social.tiktok && (
                        <a
                          href={settings.social.tiktok}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-gray-700 hover:underline"
                        >
                          Buka Link ↗
                        </a>
                      )}
                    </div>
                    <input
                      type="url"
                      value={settings.social.tiktok}
                      onChange={(e) =>
                        updateSettings((prev) => ({
                          ...prev,
                          social: { ...prev.social, tiktok: e.target.value },
                        }))
                      }
                      placeholder="https://www.tiktok.com/@..."
                      className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Hero Slider */}
          {activeTab === "hero" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {settings.heroSlides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3.5 hover:border-gray-300 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-gray-900">
                      <span className="w-6 h-6 rounded-lg bg-gray-100 text-gray-700 text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      Slide Hero
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        title="Geser ke atas"
                        disabled={idx === 0}
                        onClick={() =>
                          updateSettings((prev) => ({
                            ...prev,
                            heroSlides: moveItem(prev.heroSlides, idx, idx - 1),
                          }))
                        }
                        className="w-7 h-7 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-35 transition text-xs"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        title="Geser ke bawah"
                        disabled={idx === settings.heroSlides.length - 1}
                        onClick={() =>
                          updateSettings((prev) => ({
                            ...prev,
                            heroSlides: moveItem(prev.heroSlides, idx, idx + 1),
                          }))
                        }
                        className="w-7 h-7 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-35 transition text-xs"
                      >
                        ↓
                      </button>
                      {confirmDeleteId === slide.id ? (
                        <div className="flex items-center gap-1 ml-1">
                          <button
                            type="button"
                            onClick={() => {
                              updateSettings((prev) => ({
                                ...prev,
                                heroSlides: prev.heroSlides.filter(
                                  (_, i) => i !== idx
                                ),
                              }));
                              setConfirmDeleteId(null);
                            }}
                            className="rounded-lg bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-700"
                          >
                            Ya
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-lg bg-gray-100 px-2 py-1 text-[11px] font-semibold text-gray-700 hover:bg-gray-200"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={settings.heroSlides.length <= 1}
                          onClick={() => setConfirmDeleteId(slide.id)}
                          className="ml-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-35 transition"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                  </div>

                  <ImageUploadField
                    value={slide.src}
                    onChange={(url) =>
                      updateSettings((prev) => ({
                        ...prev,
                        heroSlides: prev.heroSlides.map((s, i) =>
                          i === idx ? { ...s, src: url } : s
                        ),
                      }))
                    }
                    previewClassName="w-full aspect-video"
                  />

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                      Teks Alt / Keterangan Gambar
                    </label>
                    <input
                      type="text"
                      value={slide.alt}
                      onChange={(e) =>
                        updateSettings((prev) => ({
                          ...prev,
                          heroSlides: prev.heroSlides.map((s, i) =>
                            i === idx ? { ...s, alt: e.target.value } : s
                          ),
                        }))
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Tour Highlights */}
          {activeTab === "highlights" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {settings.tourHighlights.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-4 hover:border-gray-300 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-gray-900">
                      <span className="w-6 h-6 rounded-lg bg-gray-100 text-gray-700 text-xs flex items-center justify-center">
                        {idx + 1}
                      </span>
                      Highlight
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          updateSettings((prev) => ({
                            ...prev,
                            tourHighlights: moveItem(
                              prev.tourHighlights,
                              idx,
                              idx - 1
                            ),
                          }))
                        }
                        className="w-7 h-7 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-35 transition text-xs"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={idx === settings.tourHighlights.length - 1}
                        onClick={() =>
                          updateSettings((prev) => ({
                            ...prev,
                            tourHighlights: moveItem(
                              prev.tourHighlights,
                              idx,
                              idx + 1
                            ),
                          }))
                        }
                        className="w-7 h-7 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-35 transition text-xs"
                      >
                        ↓
                      </button>
                      {confirmDeleteId === item.id ? (
                        <div className="flex items-center gap-1 ml-1">
                          <button
                            type="button"
                            onClick={() => {
                              updateSettings((prev) => ({
                                ...prev,
                                tourHighlights: prev.tourHighlights.filter(
                                  (_, i) => i !== idx
                                ),
                              }));
                              setConfirmDeleteId(null);
                            }}
                            className="rounded-lg bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-700"
                          >
                            Ya
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-lg bg-gray-100 px-2 py-1 text-[11px] font-semibold text-gray-700 hover:bg-gray-200"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={settings.tourHighlights.length <= 1}
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="ml-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-35 transition"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                    <div className="w-36 flex-shrink-0">
                      <ImageUploadField
                        value={item.image}
                        onChange={(url) =>
                          updateSettings((prev) => ({
                            ...prev,
                            tourHighlights: prev.tourHighlights.map((h, i) =>
                              i === idx ? { ...h, image: url } : h
                            ),
                          }))
                        }
                        previewClassName="w-32 h-32 rounded-full mx-auto"
                      />
                    </div>
                    <div className="flex-1 w-full space-y-3">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                          Judul
                        </label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) =>
                            updateSettings((prev) => ({
                              ...prev,
                              tourHighlights: prev.tourHighlights.map((h, i) =>
                                i === idx ? { ...h, title: e.target.value } : h
                              ),
                            }))
                          }
                          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                          Deskripsi
                        </label>
                        <textarea
                          rows={3}
                          value={item.description}
                          onChange={(e) =>
                            updateSettings((prev) => ({
                              ...prev,
                              tourHighlights: prev.tourHighlights.map((h, i) =>
                                i === idx
                                  ? { ...h, description: e.target.value }
                                  : h
                              ),
                            }))
                          }
                          className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-800 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: Tour Packages */}
          {activeTab === "tours" && (
            <TourPackagesAdmin
              settings={settings}
              updateSettings={updateSettings}
            />
          )}

          {/* TAB 4: Photo Gallery & Video */}
          {activeTab === "gallery" && (
            <div className="space-y-6">
              {/* Adventure Video Card */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <div className="pb-4 mb-5 border-b border-gray-100">
                  <h3 className="text-base font-bold text-gray-900">
                    Video Watch Our Adventure
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Upload atau ganti video vertikal (9:16) yang tampil di bawah galeri foto pada halaman /photo-gallery.
                  </p>
                </div>
                <VideoUploadField
                  value={settings.adventureVideoUrl || ""}
                  onChange={(url) =>
                    updateSettings((prev) => ({
                      ...prev,
                      adventureVideoUrl: url.trim() || null,
                    }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {settings.galleryImages.map((img, idx) => (
                <div
                  key={img.id}
                  className="bg-white rounded-2xl border border-gray-200 shadow-sm p-3.5 space-y-3 hover:border-gray-300 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-800">
                      <span className="w-5 h-5 rounded-md bg-gray-100 text-gray-700 text-[11px] flex items-center justify-center">
                        {idx + 1}
                      </span>
                      Foto
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          updateSettings((prev) => ({
                            ...prev,
                            galleryImages: moveItem(
                              prev.galleryImages,
                              idx,
                              idx - 1
                            ),
                          }))
                        }
                        className="w-6 h-6 rounded-md border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-35 transition text-xs"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        disabled={idx === settings.galleryImages.length - 1}
                        onClick={() =>
                          updateSettings((prev) => ({
                            ...prev,
                            galleryImages: moveItem(
                              prev.galleryImages,
                              idx,
                              idx + 1
                            ),
                          }))
                        }
                        className="w-6 h-6 rounded-md border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-35 transition text-xs"
                      >
                        →
                      </button>
                      {confirmDeleteId === img.id ? (
                        <div className="flex items-center gap-1 ml-1">
                          <button
                            type="button"
                            onClick={() => {
                              updateSettings((prev) => ({
                                ...prev,
                                galleryImages: prev.galleryImages.filter(
                                  (_, i) => i !== idx
                                ),
                              }));
                              setConfirmDeleteId(null);
                            }}
                            className="rounded-md bg-red-600 px-1.5 py-0.5 text-[10px] font-semibold text-white"
                          >
                            Ya
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] font-semibold text-gray-700"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={settings.galleryImages.length <= 1}
                          onClick={() => setConfirmDeleteId(img.id)}
                          className="ml-1 rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-35 transition"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                  </div>

                  <ImageUploadField
                    value={img.src}
                    onChange={(url, dims) =>
                      updateSettings((prev) => ({
                        ...prev,
                        galleryImages: prev.galleryImages.map((g, i) =>
                          i === idx
                            ? {
                                ...g,
                                src: url,
                                width: dims?.width || g.width,
                                height: dims?.height || g.height,
                              }
                            : g
                        ),
                      }))
                    }
                    previewClassName="w-full aspect-video"
                  />

                  <input
                    type="text"
                    value={img.alt}
                    onChange={(e) =>
                      updateSettings((prev) => ({
                        ...prev,
                        galleryImages: prev.galleryImages.map((g, i) =>
                          i === idx ? { ...g, alt: e.target.value } : g
                        ),
                      }))
                    }
                    placeholder="Keterangan foto (alt text)"
                    className="w-full rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs text-gray-800 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
                  />
                </div>
              ))}
              </div>
            </div>
          )}

          {/* TAB: Blog */}
          {activeTab === "blog" && (
            <BlogAdmin settings={settings} updateSettings={updateSettings} />
          )}

          {/* TAB 5: Banner Halaman */}
          {activeTab === "banners" && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ImageUploadField
                  label="Hero Halaman Tours"
                  value={settings.banners.toursHero}
                  onChange={(url) =>
                    updateSettings((prev) => ({
                      ...prev,
                      banners: { ...prev.banners, toursHero: url },
                    }))
                  }
                  previewClassName="w-full aspect-video"
                  hint="Ditampilkan pada bagian atas halaman /tours."
                />
                <ImageUploadField
                  label="Hero Halaman About"
                  value={settings.banners.aboutHero}
                  onChange={(url) =>
                    updateSettings((prev) => ({
                      ...prev,
                      banners: { ...prev.banners, aboutHero: url },
                    }))
                  }
                  previewClassName="w-full aspect-video"
                  hint="Ditampilkan pada bagian atas halaman /about."
                />
                <ImageUploadField
                  label="Foto Why Choose Us"
                  value={settings.banners.aboutWhyChooseUs}
                  onChange={(url) =>
                    updateSettings((prev) => ({
                      ...prev,
                      banners: { ...prev.banners, aboutWhyChooseUs: url },
                    }))
                  }
                  previewClassName="w-full aspect-video"
                  hint="Ditampilkan di bagian Why Choose Us pada /about."
                />
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    updateSettings((prev) => ({
                      ...prev,
                      banners: DEFAULT_SITE_SETTINGS.banners,
                    }))
                  }
                  className="rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
                >
                  Reset Banner ke Default
                </button>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-24 right-4 sm:right-6 z-50 max-w-sm rounded-xl shadow-xl border px-4 py-3 flex items-start gap-3 text-sm font-medium ${
            toast.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          <span className="mt-0.5 flex-shrink-0">
            {toast.type === "success" ? (
              <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </span>
          <span className="flex-1 text-xs leading-relaxed">{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-gray-500 hover:text-gray-800 font-bold leading-none"
          >
            ×
          </button>
        </div>
      )}

      {/* Sticky Bottom Save Bar */}
      <div className="fixed bottom-4 inset-x-4 z-40 pointer-events-none">
        <div className="container mx-auto max-w-7xl flex justify-end">
          <div className="pointer-events-auto w-full lg:w-[73%] bg-gray-900/95 backdrop-blur text-white rounded-2xl shadow-2xl border border-white/10 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sm">
              <span
                className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                  hasChanges ? "bg-amber-400 animate-pulse" : "bg-emerald-400"
                }`}
              />
              {hasChanges ? (
                <span className="font-medium text-amber-200">
                  Ada perubahan yang belum disimpan.
                </span>
              ) : (
                <span className="text-gray-300">
                  Semua perubahan sudah tersimpan.
                </span>
              )}
            </div>
            <div className="flex items-center gap-2.5 justify-end">
              {hasChanges && (
                <button
                  type="button"
                  onClick={handleDiscard}
                  disabled={saving}
                  className="rounded-xl border border-white/20 px-4 py-2 text-xs font-semibold text-gray-200 hover:bg-white/10 transition disabled:opacity-50"
                >
                  Batalkan
                </button>
              )}
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2 text-sm font-bold transition active:scale-[0.98] disabled:opacity-60 ${
                  hasChanges
                    ? "bg-white text-gray-900 hover:bg-gray-100 shadow-sm"
                    : "bg-gray-700 text-gray-200 hover:bg-gray-600"
                }`}
              >
                {saving && (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                )}
                {saving ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
