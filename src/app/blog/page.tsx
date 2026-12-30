import {
  LocalizedBlogList,
  type LocalizedPostMap,
} from "@/features/i18n/localized-blog";
import { isLocale } from "@/features/i18n/locales";
import { allPosts } from "content-collections";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts on software development, life, and more.",
};

function groupLocalizedPosts(): LocalizedPostMap[] {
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

export default function BlogPage() {
  const posts = groupLocalizedPosts();
  return <LocalizedBlogList posts={posts} />;
}
