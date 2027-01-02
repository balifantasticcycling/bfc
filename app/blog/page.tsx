import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AosInit } from "@/components/AosInit";
import { getSiteSettings } from "@/lib/settingsStore";
import { SITE_URL } from "@/lib/siteData";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `Cycling Blog, Guides & Tips | ${settings.siteName}`;
  const description =
    "Read cycling guides, route stories, packing tips, and local Balinese culture highlights from Bali Fantastic Cycling in Tampaksiring & Ubud.";
  const previewImg =
    settings.blogPosts.find((p) => p.published)?.coverImage ||
    settings.heroSlides[0]?.src ||
    "/background1.jpg";

  return {
    title,
    description,
    keywords: [
      "Bali cycling blog",
      "Ubud cycling guide",
      "Kintamani downhill cycling tips",
      "Bali rice field bike route",
      "Tampaksiring travel blog",
    ],
    alternates: { canonical: "/blog" },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/blog`,
      type: "website",
      images: [previewImg],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [previewImg],
    },
  };
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  const settings = await getSiteSettings();
  const posts = settings.blogPosts
    .filter((p) => p.published)
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
    ],
  };

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${settings.siteName} Cycling Blog`,
    description:
      "Stories, route guides, and tips for cycling through Bali's rice fields, villages, and temples.",
    url: `${SITE_URL}/blog`,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      image: post.coverImage.startsWith("http")
        ? post.coverImage
        : `${SITE_URL}${post.coverImage}`,
      author: {
        "@type": "Organization",
        name: post.author,
      },
    })),
  };

  return (
    <main className="flex flex-col flex-1 bg-gray-100">
      <AosInit duration={600} delay={150} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      {/* Header Band */}
      <section className="bg-white py-12 text-center px-4">
        <h1 data-aos="fade-up" className="text-4xl font-bold mb-2 text-black">
          Cycling Blog
        </h1>
        <p data-aos="fade-up" className="text-lg text-gray-700 max-w-2xl mx-auto">
          Stories, route guides, and practical tips for exploring Bali on two wheels.
        </p>
      </section>

      {/* Articles Grid */}
      <section className="container mx-auto px-4 md:px-10 py-12 flex-1">
        {posts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600 text-lg font-medium">
              No articles published yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, idx) => (
              <article
                key={post.id}
                data-aos="fade-up"
                data-aos-delay={80 * idx}
                className="bg-white rounded-lg shadow overflow-hidden flex flex-col group"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-video overflow-hidden block bg-gray-200"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-gray-500 mb-3">
                    <span className="inline-block rounded-full bg-gray-100 px-3 py-1 font-semibold text-gray-800">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:underline leading-snug">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-sm text-gray-700 leading-relaxed mb-5 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                    <span className="text-gray-500">
                      {formatDate(post.publishedAt)}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-bold text-gray-800 hover:underline"
                    >
                      Read More &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="bg-white text-black py-10 text-center px-4">
        <h2 className="text-2xl font-bold mb-3">
          Ready to Experience It Yourself?
        </h2>
        <p className="mb-6 text-gray-700">
          Turn reading into riding — book your Bali downhill cycling tour today.
        </p>
        <Link
          href="/tours"
          className="inline-block bg-gray-800 border border-gray-800 text-white px-7 py-3 rounded-full font-bold hover:bg-gray-300 hover:text-black transition duration-300"
        >
          Explore Tour Packages
        </Link>
      </section>
    </main>
  );
}
