import "server-only";

import { supabase } from "@/lib/supabase/server";
import type { Category } from "@/types/product";

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  display_order: number;
}

function toCategory(row: CategoryRow): Category {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    displayOrder: row.display_order,
  };
}

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, display_order")
    .order("display_order", { ascending: true });

  if (error) throw error;

  return data.map(toCategory);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, display_order")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return toCategory(data);
}
