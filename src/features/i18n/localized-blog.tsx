"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { mdxComponents } from "@/mdx-components";
import { MDXContent } from "@content-collections/mdx/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "./language-provider";
import type { Locale } from "./locales";

export interface SerializedBlogPost {
  slug: string;
  title: string;
  publishedAt: string;
  summary: string;
  mdx: string;
}

export type LocalizedPostMap = {
  slug: string;
  variants: Partial<Record<Locale, SerializedBlogPost>> & {
    en: SerializedBlogPost;
  };
};

const PAGE_SIZE = 5;
const BLUR_FADE_DELAY = 0.04;

function pickVariant(post: LocalizedPostMap, locale: Locale) {
  return post.variants[locale] ?? post.variants.en;
}

export function LocalizedBlogList({ posts }: { posts: LocalizedPostMap[] }) {
  const { locale, t } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pagePosts = posts.slice(startIndex, startIndex + PAGE_SIZE);

  return (
    <section id="blog">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="mb-2 text-2xl font-semibold tracking-tight">
          {t.blogTitle}{" "}
          <span className="ml-1 rounded-md border border-border bg-card/80 px-2 py-1 text-sm text-muted-foreground">
            {posts.length} {t.blogPostsUnit}
          </span>
        </h1>
        <p className="mb-8 text-sm text-muted-foreground">{t.blogIntro}</p>
      </BlurFade>

      {pagePosts.length > 0 ? (
        <>
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <div className="flex flex-col gap-5">
              {pagePosts.map((item, idx) => {
                const post = pickVariant(item, locale);
                const indexNumber = startIndex + idx + 1;
                return (
                  <BlurFade
                    delay={BLUR_FADE_DELAY * 3 + idx * 0.05}
                    key={item.slug}
                  >
                    <Link
                      className="group flex cursor-pointer items-start gap-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      href={`/blog/${item.slug}`}
                    >
                      <span className="mt-[5px] font-mono text-xs font-medium tabular-nums">
                        {String(indexNumber).padStart(2, "0")}.
                      </span>
                      <div className="flex flex-1 flex-col gap-y-2">
                        <p className="text-lg font-medium tracking-tight">
                          <span className="transition-colors group-hover:text-foreground">
                            {post.title}
                            <ChevronRight
                              className="ml-1 inline-block size-4 -translate-x-2 stroke-3 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                              aria-hidden
                            />
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {post.publishedAt}
                        </p>
                      </div>
                    </Link>
                  </BlurFade>
                );
              })}
            </div>
          </BlurFade>

          {totalPages > 1 && (
            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <div className="mt-8 flex flex-row items-center justify-between gap-3">
                <div className="text-sm text-muted-foreground">
                  {t.pageLabel} {safePage} {t.ofLabel} {totalPages}
                </div>
                <div className="flex gap-2 sm:justify-end">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="flex h-8 w-fit cursor-pointer items-center justify-center rounded-lg border border-border px-2 text-sm transition-colors hover:bg-accent/50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {t.previous}
                  </button>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    className="flex h-8 w-fit cursor-pointer items-center justify-center rounded-lg border border-border px-2 text-sm transition-colors hover:bg-accent/50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {t.next}
                  </button>
                </div>
              </div>
            </BlurFade>
          )}
        </>
      ) : (
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <div className="flex flex-col items-center justify-center rounded-xl border border-border px-4 py-12">
            <p className="text-center text-muted-foreground">{t.blogEmpty}</p>
          </div>
        </BlurFade>
      )}
    </section>
  );
}

export function LocalizedBlogPost({
  post,
  previousPost,
  nextPost,
}: {
  post: LocalizedPostMap;
  previousPost: LocalizedPostMap | null;
  nextPost: LocalizedPostMap | null;
}) {
  const { locale, t } = useLanguage();
  const current = pickVariant(post, locale);
  const prev = previousPost ? pickVariant(previousPost, locale) : null;
  const next = nextPost ? pickVariant(nextPost, locale) : null;

  return (
    <section id="blog">
      <div className="flex items-center justify-start gap-4">
        <Link
          href="/blog"
          className="group mb-6 inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          aria-label={t.backToBlog}
        >
          <ChevronLeft className="size-3 transition-transform group-hover:-translate-x-px" />
          {t.backToBlog}
        </Link>
      </div>
      <div className="flex flex-col gap-4">
        <h1 className="title text-3xl font-semibold leading-tight tracking-tighter md:text-4xl">
          {current.title}
        </h1>
        <p className="text-sm text-muted-foreground">{current.publishedAt}</p>
      </div>
      <div className="my-6 flex w-full items-center">
        <div
          className="h-px flex-1 bg-border"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          }}
        />
      </div>
      <article className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
        <MDXContent code={current.mdx} components={mdxComponents} />
      </article>

      {(previousPost || nextPost) && (
        <nav className="mt-12 max-w-2xl pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            {previousPost && prev ? (
              <Link
                href={`/blog/${previousPost.slug}`}
                className="group flex flex-1 flex-col gap-1 rounded-lg border border-border p-4 transition-colors hover:bg-accent/50"
              >
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ChevronLeft className="size-3" />
                  {t.previous}
                </span>
                <span className="whitespace-normal break-words text-sm font-medium transition-colors group-hover:text-foreground">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div className="hidden flex-1 sm:block" />
            )}

            {nextPost && next ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group flex flex-1 flex-col gap-1 rounded-lg border border-border p-4 text-right transition-colors hover:bg-accent/50"
              >
                <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  {t.next}
                  <ChevronRight className="size-3" />
                </span>
                <span className="whitespace-normal break-words text-sm font-medium transition-colors group-hover:text-foreground">
                  {next.title}
                </span>
              </Link>
            ) : (
              <div className="hidden flex-1 sm:block" />
            )}
          </div>
        </nav>
      )}
    </section>
  );
}
