import { DATA } from "@/data/resume";
import {
  LocalizedBlogPost,
  type LocalizedPostMap,
} from "@/features/i18n/localized-blog";
import { isLocale } from "@/features/i18n/locales";
import { allPosts } from "content-collections";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

function getGroupedPosts(): LocalizedPostMap[] {
  const bySlug = new Map<string, LocalizedPostMap>();

  for (const post of allPosts) {
    const cleanPath = post._meta.path.replace(/\.mdx$/, "");
    const parts = cleanPath.split("/");
    const hasLocalePrefix = parts.length > 1 && isLocale(parts[0]);
    const locale = hasLocalePrefix ? parts[0] : "en";
    const slug = hasLocalePrefix ? parts.slice(1).join("/") : cleanPath;

    if (!isLocale(locale)) continue;

    const existing = bySlug.get(slug);
    const serialized = {
      slug,
      title: post.title,
      publishedAt: post.publishedAt,
      summary: post.summary,
      mdx: post.mdx,
    };

    if (existing) {
      existing.variants[locale] = serialized;
    } else if (locale === "en") {
      bySlug.set(slug, { slug, variants: { en: serialized } });
    } else {
      bySlug.set(slug, {
        slug,
        variants: { en: serialized, [locale]: serialized },
      });
    }
  }

  return [...bySlug.values()].sort(
    (a, b) =>
      new Date(b.variants.en.publishedAt).getTime() -
      new Date(a.variants.en.publishedAt).getTime()
  );
}

export async function generateStaticParams() {
  return getGroupedPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const entry = getGroupedPosts().find((p) => p.slug === slug);
  if (!entry) return undefined;

  const { title, publishedAt, summary } = entry.variants.en;
  return {
    title,
    description: summary,
    openGraph: {
      title,
      description: summary,
      type: "article",
      publishedTime: publishedAt,
      url: `${DATA.url}/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = getGroupedPosts();
  const currentIndex = posts.findIndex((p) => p.slug === slug);
  const current = posts[currentIndex];

  if (!current) {
    notFound();
  }

  const previousPost = currentIndex > 0 ? posts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

  return (
    <LocalizedBlogPost
      post={current}
      previousPost={previousPost}
      nextPost={nextPost}
    />
  );
}
