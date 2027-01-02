"use client";

import { type ChangeEvent, type DragEvent, useRef, useState } from "react";

type VideoUploadFieldProps = {
  value: string;
  onChange: (url: string) => void;
};

function withPreviewFragment(src: string): string {
  return src.includes("#") ? src : `${src}#t=0.1`;
}

export function VideoUploadField({ value, onChange }: VideoUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function uploadFile(file: File) {
    setError(null);
    if (file.size > 100 * 1024 * 1024) {
      setError("Ukuran video maksimal 100 MB.");
      return;
    }

    setUploading(true);
    setProgress(0);

    const formData = new FormData();
    formData.append("file", file);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload-video");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const pct = Math.round((event.loaded / event.total) * 100);
        setProgress(pct);
      }
    };

    xhr.onload = () => {
      setUploading(false);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = "";

      try {
        const data = JSON.parse(xhr.responseText) as {
          ok?: boolean;
          url?: string;
          error?: string;
        };
        if (xhr.status >= 200 && xhr.status < 300 && data.url) {
          onChange(data.url);
        } else {
          setError(data.error || "Gagal mengunggah video.");
        }
      } catch {
        setError("Respon server tidak valid saat mengunggah video.");
      }
    };

    xhr.onerror = () => {
      setUploading(false);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = "";
      setError("Koneksi gagal saat mengunggah video.");
    };

    xhr.send(formData);
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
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
    if (file) uploadFile(file);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      {/* Live 9:16 Preview */}
      <div className="md:col-span-5 flex justify-center md:justify-start">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative w-full max-w-[220px] aspect-[9/16] rounded-xl overflow-hidden border-2 transition-all bg-gray-900 ${
            isDragging
              ? "border-dashed border-gray-900 ring-4 ring-gray-900/15 scale-[1.01]"
              : "border-dashed border-gray-300"
          }`}
        >
          {value ? (
            <video
              key={value}
              src={withPreviewFragment(value)}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-cover"
            >
              Browser Anda tidak mendukung pemutaran video.
            </video>
          ) : (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-gray-300 hover:text-white transition"
            >
              <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <span className="text-xs font-semibold">
                Belum ada video
              </span>
              <span className="text-[11px] text-gray-400">
                Klik atau tarik video MP4/WebM ke sini
              </span>
            </button>
          )}

          {uploading && (
            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-[1px] flex flex-col items-center justify-center gap-3 p-4 text-white z-20">
              <span className="text-sm font-bold">{progress}%</span>
              <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-white h-full transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-[11px] text-gray-200">
                Mengunggah video...
              </span>
            </div>
          )}

          {isDragging && !uploading && (
            <div className="absolute inset-0 bg-gray-900/75 flex items-center justify-center text-white text-xs font-bold p-3 text-center z-20">
              Lepas file video untuk mengunggah
            </div>
          )}
        </div>
      </div>

      {/* Controls & Info */}
      <div className="md:col-span-7 space-y-4">
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-gray-800">
            Upload Video Baru
          </p>
          <p className="text-xs text-gray-500 leading-relaxed">
            Video ini akan ditampilkan di bagian{" "}
            <strong>Watch Our Adventure</strong> pada halaman{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">
              /photo-gallery
            </code>
            . Disarankan format vertikal <strong>9:16</strong> (MP4 H.264) agar
            ringan dan cepat diputar di semua perangkat. Maksimal{" "}
            <strong>100 MB</strong>.
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime,video/ogg,.mp4,.webm,.mov,.ogg"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl bg-gray-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-gray-700 active:scale-[0.98] transition disabled:opacity-60"
          >
            <svg
              className="w-4 h-4"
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
            {uploading
              ? `Mengunggah (${progress}%)...`
              : value
              ? "Ganti Video"
              : "Upload Video"}
          </button>

          <button
            type="button"
            onClick={() => setShowUrlInput((prev) => !prev)}
            className="rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
          >
            {showUrlInput ? "Sembunyikan URL" : "Edit URL manual"}
          </button>

          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100 transition"
            >
              Hapus Video
            </button>
          )}
        </div>

        {showUrlInput && (
          <div className="space-y-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500">
              URL / Path Video
            </label>
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="/videos/video1.mp4 atau https://..."
              className="w-full rounded-xl border border-gray-300 px-3.5 py-2 text-xs text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none transition"
            />
          </div>
        )}

        {value && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 flex items-center gap-2">
            <svg
              className="w-4 h-4 flex-shrink-0 text-emerald-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="truncate">
              Video aktif: <code className="font-semibold">{value}</code>
            </span>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-between gap-2 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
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
      </div>
    </div>
  );
}
