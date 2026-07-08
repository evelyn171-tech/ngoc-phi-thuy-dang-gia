import "server-only";

import { SETTINGS_KEYS } from "@/constants/settings-keys";
import { supabase } from "@/lib/supabase/server";
import type {
  HeroQuote,
  SeoDefaults,
  SiteSettings,
  StoreLocation,
} from "@/types/settings";

const DEFAULT_SEO: SeoDefaults = {
  title: "Ngọc Phỉ Thúy Đặng Gia",
  description: "",
  ogImage: null,
};

export async function getSiteSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase.from("settings").select("key, value");
  if (error) throw error;

  const byKey = new Map(data.map((row) => [row.key, row.value]));

  return {
    heroQuote: (byKey.get(SETTINGS_KEYS.heroQuote) as HeroQuote | undefined) ?? {
      text: "",
    },
    storeLocations:
      (byKey.get(SETTINGS_KEYS.storeLocations) as StoreLocation[] | undefined) ?? [],
    hotlines: (byKey.get(SETTINGS_KEYS.hotlines) as string[] | undefined) ?? [],
    seoDefaults:
      (byKey.get(SETTINGS_KEYS.seoDefaults) as SeoDefaults | undefined) ?? DEFAULT_SEO,
  };
}
