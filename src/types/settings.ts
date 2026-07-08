export interface StoreLocation {
  label: string;
  address: string;
}

export interface HeroQuote {
  text: string;
}

export interface SeoDefaults {
  title: string;
  description: string;
  ogImage: string | null;
}

export interface SiteSettings {
  heroQuote: HeroQuote;
  storeLocations: StoreLocation[];
  hotlines: string[];
  seoDefaults: SeoDefaults;
}
