"use client";

import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { useLanguage } from "@/features/i18n/language-provider";
import Link from "next/link";

export default function ContactSection() {
  const { t } = useLanguage();

  return (
    <div className="relative rounded-xl border bg-card/70 p-10 backdrop-blur-md">
      <div className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 rounded-xl border bg-primary px-4 py-1">
        <span className="text-sm font-medium text-background">
          {t.contactBadge}
        </span>
      </div>
      <div className="absolute inset-0 left-0 right-0 top-0 h-1/2 overflow-hidden rounded-xl">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          {t.contact}
        </h2>
        <p className="mx-auto max-w-lg text-balance text-muted-foreground">
          {t.contactIntro}
          <Link
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm text-blue-500 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            LinkedIn
          </Link>
          {t.contactOr}
          <Link
            href={DATA.contact.social.Email.url}
            className="rounded-sm text-blue-500 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {t.email}
          </Link>
          {t.contactEnd}
        </p>
      </div>
    </div>
  );
}
