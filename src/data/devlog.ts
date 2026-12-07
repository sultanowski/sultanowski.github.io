import type { ImageMetadata } from "astro";
import type { Locale } from "./i18n";

export type DevlogKind = "blog" | "case-study" | "project";
export type DevlogStatus = "live" | "in-progress" | "archived";

export interface DevlogEntry {
  id: string;
  locale: Locale;
  kind: DevlogKind;
  title: string;
  excerpt: string;
  publishedAt?: string;
  updatedAt?: string;
  readingTimeMinutes?: number;
  status?: DevlogStatus;
  tags: string[];
  image?: ImageMetadata;
  href: string;
  external?: boolean;
  featured?: boolean;
}

const devlogEntries: Record<Locale, DevlogEntry[]> = {
  pl: [],
  en: [],
};

export function getDevlogEntries(locale: Locale = "pl"): DevlogEntry[] {
  return [...devlogEntries[locale]]
    .filter((entry) => entry.status !== "archived")
    .sort((a, b) => {
      const dateA = a.publishedAt ?? "";
      const dateB = b.publishedAt ?? "";
      return dateB.localeCompare(dateA);
    });
}
