"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  type BlogPost,
  type SiteSettings,
  slugifyTitle,
} from "@/lib/settingsTypes";
import { BlogContent } from "./BlogContent";
import { ImageUploadField } from "./ImageUploadField";

type BlogAdminProps = {
  settings: SiteSettings;
  updateSettings: (updater: (prev: SiteSettings) => SiteSettings) => void;
};

export function BlogAdmin({ settings, updateSettings }: BlogAdminProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const editingPost =
    settings.blogPosts.find((p) => p.id === editingId) || null;

  function createNewPost() {
    const id = `blog-${Date.now()}`;
    const newPost: BlogPost = {
      id,
      slug: `new-cycling-post-${settings.blogPosts.length + 1}`,
      title: "Judul Artikel Cycling Baru",
      excerpt: "Ringkasan singkat artikel (juga dipakai sebagai meta description Google).",
      content: `Tulis paragraf pembuka artikel Anda di sini.

## Subjudul Bagian Pertama
- Poin penting pertama
- Poin penting kedua

Tulis penutup dan ajakan untuk mencoba tur sepeda di Bali.`,
      coverImage: "/background1.jpg",
      category: "Cycling Tips",
      author: `${settings.siteName} Team`,
      publishedAt: new Date().toISOString().slice(0, 10),
      readTime: "3 min read",
      published: true,
    };

    updateSettings((prev) => ({
      ...prev,
      blogPosts: [newPost, ...prev.blogPosts],
    }));
    setEditingId(id);
    setPreviewMode(false);
  }

  function updatePost(id: string, patch: Partial<BlogPost>) {
    updateSettings((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.map((p) =>
        p.id === id ? { ...p, ...patch } : p
      ),
    }));
  }

  function deletePost(id: string) {
    updateSettings((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.filter((p) => p.id !== id),
    }));
    if (editingId === id) setEditingId(null);
    setConfirmDeleteId(null);
  }

  if (editingPost) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setPreviewMode(false);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-gray-900"
          >
            &larr; Kembali ke Daftar Artikel
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                updatePost(editingPost.id, {
                  published: !editingPost.published,
                })
              }
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                editingPost.published
                  ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                  : "bg-gray-100 border border-gray-300 text-gray-600"
              }`}
            >
              {editingPost.published ? "● Published" : "○ Draft"}
            </button>
            {editingPost.published && (
              <Link
                href={`/blog/${editingPost.slug}`}
                target="_blank"
                className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Lihat ↗
              </Link>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-5">
            <ImageUploadField
              label="Cover Artikel (16:9)"
              value={editingPost.coverImage}
              onChange={(url) =>
                updatePost(editingPost.id, { coverImage: url })
              }
              previewClassName="w-full aspect-video"
              hint="Disarankan rasio 16:9 agar tampil rapi di daftar blog & Open Graph."
            />
          </div>

          <div className="md:col-span-7 space-y-3.5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
                Judul Artikel
              </label>
              <input
                type="text"
                value={editingPost.title}
                onChange={(e) =>
                  updatePost(editingPost.id, { title: e.target.value })
                }
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm font-semibold text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Slug URL
                </label>
                <button
                  type="button"
                  onClick={() =>
                    updatePost(editingPost.id, {
                      slug:
                        slugifyTitle(editingPost.title) ||
                        `article-${Date.now()}`,
                    })
                  }
                  className="text-xs font-semibold text-gray-600 hover:text-gray-900 hover:underline"
                >
                  Buat otomatis dari judul
                </button>
              </div>
              <div className="flex items-center rounded-xl border border-gray-300 overflow-hidden bg-gray-50">
                <span className="px-3 text-xs text-gray-500">/blog/</span>
                <input
                  type="text"
                  value={editingPost.slug}
                  onChange={(e) =>
                    updatePost(editingPost.id, {
                      slug: slugifyTitle(e.target.value),
                    })
                  }
                  className="flex-1 bg-white px-3 py-2 text-xs text-gray-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                  Kategori
                </label>
                <input
                  type="text"
                  value={editingPost.category}
                  onChange={(e) =>
                    updatePost(editingPost.id, { category: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-2.5 py-2 text-xs text-gray-900 focus:border-gray-900 focus:outline-none"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                  Baca
                </label>
                <input
                  type="text"
                  value={editingPost.readTime}
                  onChange={(e) =>
                    updatePost(editingPost.id, { readTime: e.target.value })
                  }
                  placeholder="4 min read"
                  className="w-full rounded-lg border border-gray-300 px-2.5 py-2 text-xs text-gray-900 focus:border-gray-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                  Tanggal
                </label>
                <input
                  type="date"
                  value={editingPost.publishedAt}
                  onChange={(e) =>
                    updatePost(editingPost.id, { publishedAt: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-2.5 py-2 text-xs text-gray-900 focus:border-gray-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500 mb-1">
                  Penulis
                </label>
                <input
                  type="text"
                  value={editingPost.author}
                  onChange={(e) =>
                    updatePost(editingPost.id, { author: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-2.5 py-2 text-xs text-gray-900 focus:border-gray-900 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
            Ringkasan (Excerpt &amp; Meta Description SEO)
          </label>
          <textarea
            rows={2}
            value={editingPost.excerpt}
            onChange={(e) =>
              updatePost(editingPost.id, { excerpt: e.target.value })
            }
            className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
          />
        </div>

        {/* Content Editor / Preview */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Isi Artikel
              </label>
              <p className="text-[11px] text-gray-400">
                Gunakan <code className="bg-gray-100 px-1 rounded">## Judul</code> untuk subjudul dan <code className="bg-gray-100 px-1 rounded">- poin</code> untuk daftar.
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-gray-200 p-0.5 bg-gray-100">
              <button
                type="button"
                onClick={() => setPreviewMode(false)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                  !previewMode ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
                }`}
              >
                Tulis
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode(true)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                  previewMode ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
                }`}
              >
                Preview
              </button>
            </div>
          </div>

          {previewMode ? (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 min-h-[260px]">
              <BlogContent content={editingPost.content} />
            </div>
          ) : (
            <textarea
              rows={12}
              value={editingPost.content}
              onChange={(e) =>
                updatePost(editingPost.id, { content: e.target.value })
              }
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 leading-relaxed font-mono focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10 focus:outline-none"
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-gray-100">
        <div>
          <h3 className="text-base font-bold text-gray-900">
            Artikel Blog Cycling ({settings.blogPosts.length})
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Artikel yang berstatus <strong>Published</strong> otomatis tampil di{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">/blog</code>{" "}
            dan masuk ke <code className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">/sitemap.xml</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={createNewPost}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gray-800 text-white px-4 py-2 text-xs font-semibold hover:bg-gray-700 active:scale-[0.98] transition shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tulis Artikel Baru
        </button>
      </div>

      {settings.blogPosts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center text-sm text-gray-500">
          Belum ada artikel. Klik <strong>Tulis Artikel Baru</strong> untuk membuat postingan pertama.
        </div>
      ) : (
        <div className="space-y-3">
          {settings.blogPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 flex flex-col sm:flex-row gap-4 sm:items-center hover:border-gray-300 transition"
            >
              <div className="relative w-full sm:w-36 aspect-video rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  unoptimized
                  sizes="160px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span
                    className={`rounded-full px-2 py-0.5 font-semibold ${
                      post.published
                        ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                  <span className="font-semibold text-gray-600">
                    {post.category}
                  </span>
                  <span className="text-gray-400">&bull;</span>
                  <span className="text-gray-500">{post.publishedAt}</span>
                </div>
                <h4 className="text-sm font-bold text-gray-900 truncate">
                  {post.title}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-1">
                  /blog/{post.slug}
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(post.id);
                    setPreviewMode(false);
                  }}
                  className="rounded-lg bg-gray-800 text-white px-3 py-1.5 text-xs font-semibold hover:bg-gray-700 transition"
                >
                  Edit
                </button>
                {post.published && (
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition"
                  >
                    ↗
                  </Link>
                )}
                {confirmDeleteId === post.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => deletePost(post.id)}
                      className="rounded-lg bg-red-600 text-white px-2 py-1.5 text-xs font-semibold"
                    >
                      Ya
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="rounded-lg bg-white border border-gray-300 px-2 py-1.5 text-xs font-semibold text-gray-700"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(post.id)}
                    className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 transition"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
