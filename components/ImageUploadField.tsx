"use client";

import Image from "next/image";
import { type ChangeEvent, type DragEvent, useRef, useState } from "react";
import { convertImageToWebp, formatBytes } from "@/lib/imageToWebp";

type ImageUploadFieldProps = {
  label?: string;
  value: string;
  onChange: (url: string, meta?: { width: number; height: number }) => void;
  previewClassName?: string;
  objectFit?: "cover" | "contain";
  darkPreview?: boolean;
  accept?: string;
  hint?: string;
};

function formatCompressionNote(
  converted: boolean,
  originalSize: number,
  finalSize: number
): string | null {
  if (!converted) return null;
  if (finalSize < originalSize) {
    const savedPct = Math.round(((originalSize - finalSize) / originalSize) * 100);
    return `Otomatis dikonversi ke WebP: ${formatBytes(originalSize)} → ${formatBytes(finalSize)} (-${savedPct}%)`;
  }
  return `Otomatis dikonversi ke WebP (${formatBytes(finalSize)})`;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  previewClassName = "w-full aspect-video",
  objectFit = "cover",
  darkPreview = false,
  accept = "image/jpeg,image/png,image/webp,image/gif,image/svg+xml",
  hint,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStage, setUploadStage] = useState<string>("Mengunggah gambar...");
  const [compressionInfo, setCompressionInfo] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function processFile(file: File) {
    setError(null);
    setCompressionInfo(null);
    setUploading(true);
    setUploadStage("Mengonversi ke WebP...");

    try {
      const result = await convertImageToWebp(file);
      setUploadStage("Mengunggah gambar...");

      const formData = new FormData();
      formData.append("file", result.file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };

      if (!res.ok || !data.url) {
        setError(data.error || "Gagal mengunggah gambar.");
      } else {
        onChange(data.url, result.dimensions);
        setCompressionInfo(
          formatCompressionNote(
            result.converted,
            result.originalSize,
            result.finalSize
          )
        );
      }
    } catch {
      setError("Koneksi gagal saat mengunggah gambar.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) void processFile(file);
  }

  function handleDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (!uploading) setIsDragging(true);
  }

  function handleDragLeave(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (uploading) return;
    const file = e.dataTransfer.files?.[0];
    if (file) void processFile(file);
  }

  return (
    <div className="space-y-2.5">
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label className="block text-sm font-semibold text-gray-800">
            {label}
          </label>
          <button
            type="button"
            onClick={() => setShowUrlInput((prev) => !prev)}
            className="text-xs font-medium text-gray-500 hover:text-gray-900 transition"
          >
            {showUrlInput ? "Sembunyikan URL" : "Edit URL manual"}
          </button>
        </div>
      )}

      {/* Drag & Drop Preview Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`group relative overflow-hidden rounded-xl border-2 transition-all duration-200 ${previewClassName} ${
          isDragging
            ? "border-dashed border-gray-900 ring-4 ring-gray-900/10 scale-[1.01]"
            : "border-dashed border-gray-200 hover:border-gray-400"
        } ${darkPreview ? "bg-gray-800" : "bg-gray-100"}`}
      >
        {value ? (
          <Image
            src={value}
            alt={label || "Preview gambar"}
            fill
            unoptimized
            sizes="480px"
            className={`transition-transform duration-300 group-hover:scale-[1.02] ${
              objectFit === "contain" ? "object-contain p-3" : "object-cover"
            }`}
          />
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className={`flex h-full w-full flex-col items-center justify-center gap-1.5 px-4 text-center transition ${
              darkPreview
                ? "text-gray-300 hover:text-white"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <svg
              className="w-7 h-7 opacity-80"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.7}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xs font-semibold">
              Klik atau tarik gambar ke sini
            </span>
          </button>
        )}

        {/* Dragging Overlay */}
        {isDragging && (
          <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-[1px] flex flex-col items-center justify-center gap-1 text-white z-20">
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <span className="text-xs font-bold">Lepas untuk mengunggah</span>
          </div>
        )}

        {/* Uploading Overlay */}
        {uploading && (
          <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-[1px] flex flex-col items-center justify-center gap-2 text-white z-20">
            <svg
              className="w-6 h-6 animate-spin"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            <span className="text-xs font-semibold">{uploadStage}</span>
          </div>
        )}

        {/* Hover Actions */}
        {value && !uploading && !isDragging && (
          <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-gray-900 shadow hover:bg-gray-100 transition"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
              Ganti
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg bg-gray-900/80 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-gray-900 transition"
              title="Lihat ukuran penuh"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Controls */}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 rounded-lg bg-gray-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-700 active:scale-[0.98] transition disabled:opacity-60 whitespace-nowrap"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            />
          </svg>
          {uploading ? "Mengunggah..." : "Upload File"}
        </button>

        {!label && (
          <button
            type="button"
            onClick={() => setShowUrlInput((prev) => !prev)}
            className="rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 hover:border-gray-300 transition"
          >
            {showUrlInput ? "Tutup URL" : "Edit URL"}
          </button>
        )}
      </div>

      {showUrlInput && (
        <div className="relative">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Tempel URL atau path gambar (contoh: /background1.jpg)"
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pr-8 text-xs text-gray-800 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Hapus URL"
              className="absolute inset-y-0 right-0 px-2.5 text-gray-400 hover:text-gray-700"
            >
              ×
            </button>
          )}
        </div>
      )}

      {compressionInfo && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-[11px] font-medium text-emerald-800">
          <span>{compressionInfo}</span>
          <button
            type="button"
            onClick={() => setCompressionInfo(null)}
            className="font-bold text-emerald-600 hover:text-emerald-900"
          >
            ×
          </button>
        </div>
      )}

      {hint && <p className="text-[11px] leading-relaxed text-gray-500">{hint}</p>}

      {error && (
        <div className="flex items-center justify-between gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="font-bold text-red-500 hover:text-red-800"
          >
            ×
          </button>
        </div>
      )}

      {/* Quick Fullscreen Preview Modal */}
      {lightboxOpen && value && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[85vh] bg-gray-900 rounded-2xl overflow-hidden shadow-2xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Tutup preview"
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/70 text-white hover:bg-black flex items-center justify-center text-lg leading-none"
            >
              ×
            </button>
            <div className="relative w-full h-[70vh]">
              <Image
                src={value}
                alt={label || "Preview penuh"}
                fill
                unoptimized
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
