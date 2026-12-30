/* eslint-disable @next/next/no-img-element */
"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { getLocalizedResume } from "@/data/resume";
import { useLanguage } from "@/features/i18n/language-provider";

const BLUR_FADE_DELAY = 0.04;

export default function InterestsSection() {
  const { locale, t } = useLanguage();
  const resume = getLocalizedResume(locale);

  return (
    <section id="interests">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col items-center justify-center gap-y-4">
          <div className="flex w-full items-center">
            <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="z-10 rounded-xl border bg-primary px-4 py-1">
              <span className="text-sm font-medium text-background">
                {t.interestsBadge}
              </span>
            </div>
            <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col items-center justify-center gap-y-3">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              {t.interests}
            </h2>
            <p className="text-balance text-center text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
              {t.interestsIntro}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {resume.interests.map((interest, idx) => (
            <BlurFade
              key={interest.image}
              delay={BLUR_FADE_DELAY * 14 + idx * 0.05}
            >
              <div className="flex items-start gap-4 rounded-xl border border-border bg-card/70 p-4 backdrop-blur-md">
                <div className="flex size-11 flex-none items-center justify-center rounded-full border border-border bg-white p-2 shadow-xs">
                  <img
                    src={interest.image}
                    alt={interest.title}
                    className="size-full object-contain"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <h3 className="font-semibold leading-tight">
                    {interest.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {interest.description}
                  </p>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
