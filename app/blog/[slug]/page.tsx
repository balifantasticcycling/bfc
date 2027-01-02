import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogContent } from "@/components/BlogContent";
import { getSiteSettings } from "@/lib/settingsStore";
import { SITE_URL } from "@/lib/siteData";

export const dynamic = "force-dynamic";

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const settings = await getSiteSettings();
  const post = settings.blogPosts.find(
    (p) => p.slug === params.slug && p.published
  );

  if (!post) {
    return {
      title: `Article Not Found | ${settings.siteName}`,
    };
  }

  return {
    title: `${post.title} | ${settings.siteName}`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [post.coverImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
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

export default async function BlogDetailPage({ params }: Props) {
  const settings = await getSiteSettings();
  const post = settings.blogPosts.find(
    (p) => p.slug === params.slug && p.published
  );

  if (!post) {
    notFound();
  }

  const related = settings.blogPosts
    .filter((p) => p.published && p.slug !== post.slug)
    .slice(0, 2);

  const absCover = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${SITE_URL}${post.coverImage}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: absCover,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: settings.siteName,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_URL}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <main className="flex flex-col flex-1 bg-gray-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="container mx-auto px-4 py-10 max-w-4xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-gray-900 mb-6"
        >
          &larr; Back to Cycling Blog
        </Link>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="relative w-full aspect-video bg-gray-200">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-4">
              <span className="inline-block rounded-full bg-gray-800 text-white px-3 py-1 font-semibold">
                {post.category}
              </span>
              <span>{formatDate(post.publishedAt)}</span>
              <span>&bull;</span>
              <span>{post.readTime}</span>
              <span>&bull;</span>
              <span>By {post.author}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-black mb-4 leading-tight">
              {post.title}
            </h1>

            <p className="text-lg text-gray-600 mb-8 pb-6 border-b border-gray-200">
              {post.excerpt}
            </p>

            <BlogContent content={post.content} />
          </div>
        </div>

        {/* Related Posts */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold text-black mb-5">
              More Cycling Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="bg-white rounded-lg shadow overflow-hidden flex flex-col group"
                >
                  <div className="relative aspect-video bg-gray-200 overflow-hidden">
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 440px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-gray-500">
                      {item.category} &bull; {item.readTime}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mt-1 group-hover:underline">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Bottom Dark CTA */}
      <section className="bg-gray-800 text-white py-12 text-center px-4 mt-8">
        <h2 className="text-3xl font-bold mb-3">
          Plan Your Bali Cycling Adventure
        </h2>
        <p className="text-gray-200 mb-6 md:text-lg">
          Enjoy scenic downhill routes, local hospitality, and Indonesian lunch.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/tours"
            className="inline-block bg-white text-gray-800 font-bold px-7 py-3 rounded-full hover:bg-gray-200 transition"
          >
            View Tour Packages
          </Link>
          <a
            href={`https://wa.me/${settings.contact.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-white text-white font-bold px-7 py-3 rounded-full hover:bg-white hover:text-gray-800 transition"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
