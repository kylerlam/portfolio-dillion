"use client";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Check, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./language-provider";
import { localeNames, locales } from "./locales";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative flex size-full items-center justify-center">
      <Tooltip
        open={!isOpen && isTooltipOpen}
        onOpenChange={setIsTooltipOpen}
      >
        <TooltipTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => {
              setIsOpen((prev) => !prev);
              setIsTooltipOpen(false);
            }}
            aria-haspopup="menu"
            aria-expanded={isOpen}
            aria-label={`${t.changeLanguage}: ${localeNames[locale]}`}
            className={cn(
              "size-full cursor-pointer rounded-3xl p-0",
              className
            )}
          >
            <Languages className="size-4" aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent
          side="top"
          sideOffset={8}
          className="rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
        >
          <p>{t.language}</p>
          <TooltipArrow className="fill-primary" />
        </TooltipContent>
      </Tooltip>

      {isOpen && (
        <div
          role="menu"
          aria-label={t.language}
          className="absolute bottom-full left-1/2 z-50 mb-3 min-w-36 -translate-x-1/2 rounded-xl border border-border bg-popover/95 p-1.5 text-popover-foreground shadow-lg backdrop-blur-xl"
        >
          <div className="px-2.5 py-1.5 text-xs font-medium text-muted-foreground">
            {t.language}
          </div>
          <div className="my-1 h-px bg-border" />
          {locales.map((language) => {
            const isSelected = locale === language;
            return (
              <button
                key={language}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                lang={language}
                onClick={() => {
                  setLocale(language);
                  setIsOpen(false);
                }}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                  isSelected && "bg-accent/60 font-medium text-foreground"
                )}
              >
                <span>{localeNames[language]}</span>
                {isSelected && <Check className="size-3.5" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
