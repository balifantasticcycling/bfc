"use client";

import { useState } from "react";
import {
  DEFAULT_SITE_SETTINGS,
  type SiteSettings,
  buildWhatsappBookingUrl,
} from "@/lib/settingsTypes";

type TourPackagesAdminProps = {
  settings: SiteSettings;
  updateSettings: (updater: (prev: SiteSettings) => SiteSettings) => void;
};

type StringListKey =
  | "thingsToBring"
  | "inclusions"
  | "exclusions"
  | "additionalInfo";

const LIST_SECTIONS: { key: StringListKey; title: string; placeholder: string }[] = [
  {
    key: "thingsToBring",
    title: "Things to Bring",
    placeholder: "Contoh: Comfortable clothing and shoes.",
  },
  {
    key: "inclusions",
    title: "Inclusions",
    placeholder: "Contoh: Hotel pickup and drop-off.",
  },
  {
    key: "exclusions",
    title: "Exclusions",
    placeholder: "Contoh: Travel insurance.",
  },
  {
    key: "additionalInfo",
    title: "Additional Info",
    placeholder: "Contoh: Suitable for all fitness levels.",
  },
];

export function TourPackagesAdmin({
  settings,
  updateSettings,
}: TourPackagesAdminProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  function moveItem<T>(arr: T[], from: number, to: number): T[] {
    if (to < 0 || to >= arr.length) return arr;
    const copy = [...arr];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    return copy;
  }

  function updateListItem(key: StringListKey, index: number, value: string) {
    updateSettings((prev) => ({
      ...prev,
      tourDetails: {
        ...prev.tourDetails,
        [key]: prev.tourDetails[key].map((item, idx) =>
          idx === index ? value : item
        ),
      },
    }));
  }

  function addListItem(key: StringListKey) {
    updateSettings((prev) => ({
      ...prev,
      tourDetails: {
        ...prev.tourDetails,
        [key]: [...prev.tourDetails[key], "Item baru"],
      },
    }));
  }

  function removeListItem(key: StringListKey, index: number) {
    updateSettings((prev) => ({
      ...prev,
      tourDetails: {
        ...prev.tourDetails,
        [key]: prev.tourDetails[key].filter((_, idx) => idx !== index),
      },
    }));
  }

  return (
    <div className="space-y-6">
      {/* 1. Tour Package Price Cards */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 mb-5 border-b border-gray-100">
          <div>
            <h3 className="text-base font-bold text-gray-900">
              Daftar Paket Tour ({settings.tourPackages.length})
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Kartu harga yang tampil pada halaman <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">/tours</code>. Link WhatsApp otomatis mengikuti nomor WA pada tab Logo &amp; Sosial.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateSettings((prev) => ({
                ...prev,
                tourPackages: [
                  ...prev.tourPackages,
                  {
                    id: `pkg-${Date.now()}`,
                    price: "600k / pax",
                    area: "Pick up Canggu area",
                    minimum: "Booking minimum 2 persons",
                    ctaLabel: "Book This Package",
                  },
                ],
              }))
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-800 text-white px-4 py-2 text-xs font-semibold hover:bg-gray-700 active:scale-[0.98] transition shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Tambah Paket
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {settings.tourPackages.map((pkg, idx) => (
            <div
              key={pkg.id}
              className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 space-y-3 hover:border-gray-300 transition"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-gray-800">
                  <span className="w-6 h-6 rounded-lg bg-white border border-gray-200 flex items-center justify-center">
                    {idx + 1}
                  </span>
                  Paket Tour
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    title="Geser kiri / atas"
                    disabled={idx === 0}
                    onClick={() =>
                      updateSettings((prev) => ({
                        ...prev,
                        tourPackages: moveItem(prev.tourPackages, idx, idx - 1),
                      }))
                    }
                    className="w-7 h-7 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-35 transition text-xs"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    title="Geser kanan / bawah"
                    disabled={idx === settings.tourPackages.length - 1}
                    onClick={() =>
                      updateSettings((prev) => ({
                        ...prev,
                        tourPackages: moveItem(prev.tourPackages, idx, idx + 1),
                      }))
                    }
                    className="w-7 h-7 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 disabled:opacity-35 transition text-xs"
                  >
                    →
                  </button>
                  {confirmDeleteId === pkg.id ? (
                    <div className="flex items-center gap-1 ml-1">
                      <button
                        type="button"
                        onClick={() => {
                          updateSettings((prev) => ({
                            ...prev,
                            tourPackages: prev.tourPackages.filter(
                              (_, i) => i !== idx
                            ),
                          }));
                          setConfirmDeleteId(null);
                        }}
                        className="rounded-lg bg-red-600 px-2 py-1 text-[11px] font-semibold text-white"
                      >
                        Ya
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-lg bg-white border border-gray-200 px-2 py-1 text-[11px] font-semibold text-gray-700"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={settings.tourPackages.length <= 1}
                      onClick={() => setConfirmDeleteId(pkg.id)}
                      className="ml-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-35 transition"
                    >
                      Hapus
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    Harga
                  </label>
                  <input
                    type="text"
                    value={pkg.price}
                    onChange={(e) =>
                      updateSettings((prev) => ({
                        ...prev,
                        tourPackages: prev.tourPackages.map((p, i) =>
                          i === idx ? { ...p, price: e.target.value } : p
                        ),
                      }))
                    }
                    placeholder="550k / pax"
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                    Teks Tombol
                  </label>
                  <input
                    type="text"
                    value={pkg.ctaLabel}
                    onChange={(e) =>
                      updateSettings((prev) => ({
                        ...prev,
                        tourPackages: prev.tourPackages.map((p, i) =>
                          i === idx ? { ...p, ctaLabel: e.target.value } : p
                        ),
                      }))
                    }
                    placeholder="Book This Package"
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                  Area Penjemputan
                </label>
                <input
                  type="text"
                  value={pkg.area}
                  onChange={(e) =>
                    updateSettings((prev) => ({
                      ...prev,
                      tourPackages: prev.tourPackages.map((p, i) =>
                        i === idx ? { ...p, area: e.target.value } : p
                      ),
                    }))
                  }
                  placeholder="Pick up Ubud area"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                  Catatan Minimum Booking
                </label>
                <input
                  type="text"
                  value={pkg.minimum}
                  onChange={(e) =>
                    updateSettings((prev) => ({
                      ...prev,
                      tourPackages: prev.tourPackages.map((p, i) =>
                        i === idx ? { ...p, minimum: e.target.value } : p
                      ),
                    }))
                  }
                  placeholder="Booking minimum 2 persons"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
                />
              </div>

              <div className="pt-1 flex items-center justify-between border-t border-gray-200/80">
                <span className="text-[11px] text-gray-500">
                  Link booking WhatsApp otomatis
                </span>
                <a
                  href={buildWhatsappBookingUrl(
                    settings.contact.whatsappNumber,
                    pkg.price.replace(/\s+/g, ""),
                    pkg.area.toLowerCase()
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-emerald-700 hover:underline"
                >
                  Test Link WA ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Pickup & Drop Off Time */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <div className="pb-4 mb-4 border-b border-gray-100">
          <h3 className="text-base font-bold text-gray-900">
            Waktu Pickup &amp; Drop Off
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1.5">
              Pickup Time
            </label>
            <input
              type="text"
              value={settings.tourDetails.pickupTime}
              onChange={(e) =>
                updateSettings((prev) => ({
                  ...prev,
                  tourDetails: {
                    ...prev.tourDetails,
                    pickupTime: e.target.value,
                  },
                }))
              }
              className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1.5">
              Drop Off Time
            </label>
            <input
              type="text"
              value={settings.tourDetails.dropOffTime}
              onChange={(e) =>
                updateSettings((prev) => ({
                  ...prev,
                  tourDetails: {
                    ...prev.tourDetails,
                    dropOffTime: e.target.value,
                  },
                }))
              }
              className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 3. Itinerary */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 mb-5 border-b border-gray-100">
          <div>
            <h3 className="text-base font-bold text-gray-900">
              Itinerary ({settings.tourDetails.itinerary.length} Langkah)
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Isi kolom &ldquo;Sub-poin&rdquo; (1 baris per poin) jika sebuah langkah memiliki daftar kunjungan tambahan.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateSettings((prev) => ({
                ...prev,
                tourDetails: {
                  ...prev.tourDetails,
                  itinerary: [
                    ...prev.tourDetails.itinerary,
                    {
                      id: `it-${Date.now()}`,
                      title: "Langkah Baru",
                      description: "Deskripsi langkah itinerary.",
                      subItems: [],
                    },
                  ],
                },
              }))
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-800 text-white px-4 py-2 text-xs font-semibold hover:bg-gray-700 transition"
          >
            + Tambah Langkah
          </button>
        </div>

        <div className="space-y-3">
          {settings.tourDetails.itinerary.map((step, idx) => (
            <div
              key={step.id}
              className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-gray-800">
                  Langkah #{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      updateSettings((prev) => ({
                        ...prev,
                        tourDetails: {
                          ...prev.tourDetails,
                          itinerary: moveItem(
                            prev.tourDetails.itinerary,
                            idx,
                            idx - 1
                          ),
                        },
                      }))
                    }
                    className="w-6 h-6 rounded-md border border-gray-200 bg-white text-xs disabled:opacity-35"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={idx === settings.tourDetails.itinerary.length - 1}
                    onClick={() =>
                      updateSettings((prev) => ({
                        ...prev,
                        tourDetails: {
                          ...prev.tourDetails,
                          itinerary: moveItem(
                            prev.tourDetails.itinerary,
                            idx,
                            idx + 1
                          ),
                        },
                      }))
                    }
                    className="w-6 h-6 rounded-md border border-gray-200 bg-white text-xs disabled:opacity-35"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    disabled={settings.tourDetails.itinerary.length <= 1}
                    onClick={() =>
                      updateSettings((prev) => ({
                        ...prev,
                        tourDetails: {
                          ...prev.tourDetails,
                          itinerary: prev.tourDetails.itinerary.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      }))
                    }
                    className="ml-1 rounded-md border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-100 disabled:opacity-35"
                  >
                    Hapus
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) =>
                    updateSettings((prev) => ({
                      ...prev,
                      tourDetails: {
                        ...prev.tourDetails,
                        itinerary: prev.tourDetails.itinerary.map((it, i) =>
                          i === idx ? { ...it, title: e.target.value } : it
                        ),
                      },
                    }))
                  }
                  placeholder="Judul langkah"
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-900 focus:border-gray-900 focus:outline-none"
                />
                <input
                  type="text"
                  value={step.description}
                  onChange={(e) =>
                    updateSettings((prev) => ({
                      ...prev,
                      tourDetails: {
                        ...prev.tourDetails,
                        itinerary: prev.tourDetails.itinerary.map((it, i) =>
                          i === idx ? { ...it, description: e.target.value } : it
                        ),
                      },
                    }))
                  }
                  placeholder="Deskripsi (opsional jika menggunakan sub-poin)"
                  className="md:col-span-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-gray-900 focus:outline-none"
                />
              </div>

              <textarea
                rows={step.subItems.length > 0 ? Math.max(2, step.subItems.length) : 1}
                value={step.subItems.join("\n")}
                onChange={(e) =>
                  updateSettings((prev) => ({
                    ...prev,
                    tourDetails: {
                      ...prev.tourDetails,
                      itinerary: prev.tourDetails.itinerary.map((it, i) =>
                        i === idx
                          ? { ...it, subItems: e.target.value.split("\n") }
                          : it
                      ),
                    },
                  }))
                }
                placeholder="Sub-poin opsional (pisahkan dengan Enter)"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-[11px] text-gray-700 focus:border-gray-900 focus:outline-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 4. Bullet List Cards (Things to Bring, Inclusions, Exclusions, Additional Info) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {LIST_SECTIONS.map((section) => (
          <div
            key={section.key}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-3"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900">
                {section.title} ({settings.tourDetails[section.key].length})
              </h3>
              <button
                type="button"
                onClick={() => addListItem(section.key)}
                className="rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 px-2.5 py-1 text-[11px] font-semibold transition"
              >
                + Tambah
              </button>
            </div>
            <div className="space-y-2">
              {settings.tourDetails[section.key].map((value, idx) => (
                <div key={`${section.key}-${idx}`} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={value}
                    onChange={(e) =>
                      updateListItem(section.key, idx, e.target.value)
                    }
                    placeholder={section.placeholder}
                    className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-xs text-gray-900 focus:border-gray-900 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={settings.tourDetails[section.key].length <= 1}
                    onClick={() => removeListItem(section.key, idx)}
                    title="Hapus item"
                    className="w-7 h-7 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-35 text-xs font-bold flex-shrink-0"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Reset Defaults */}
      <div className="flex justify-end">
        {confirmReset ? (
          <div className="inline-flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs">
            <span className="text-amber-900 font-medium">
              Reset paket &amp; detail tur ke default?
            </span>
            <button
              type="button"
              onClick={() => {
                updateSettings((prev) => ({
                  ...prev,
                  tourPackages: DEFAULT_SITE_SETTINGS.tourPackages,
                  tourDetails: DEFAULT_SITE_SETTINGS.tourDetails,
                }));
                setConfirmReset(false);
              }}
              className="rounded-lg bg-amber-600 text-white px-2.5 py-1 font-semibold hover:bg-amber-700"
            >
              Ya, Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg bg-white border border-gray-200 px-2.5 py-1 font-semibold text-gray-700"
            >
              Batal
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
          >
            Reset Paket &amp; Detail ke Default
          </button>
        )}
      </div>
    </div>
  );
}
