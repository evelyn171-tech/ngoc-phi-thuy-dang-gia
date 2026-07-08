import "server-only";

import { supabase } from "@/lib/supabase/server";
import type { ProductDetail, ProductImage, ProductSummary } from "@/types/product";

const PRODUCT_LIST_SELECT = `
  id, name, slug, price,
  category:categories(id, slug, name),
  product_images(id, image_url, alt_text, display_order)
`;

const PRODUCT_DETAIL_SELECT = `
  id, name, slug, price, description,
  category:categories(id, slug, name),
  product_images(id, image_url, alt_text, display_order)
`;

interface ProductImageRow {
  id: string;
  image_url: string;
  alt_text: string | null;
  display_order: number;
}

interface ProductCategoryRow {
  id: string;
  slug: string;
  name: string;
}

interface ProductListRow {
  id: string;
  name: string;
  slug: string;
  price: number | null;
  category: ProductCategoryRow;
  product_images: ProductImageRow[];
}

interface ProductDetailRow extends ProductListRow {
  description: string | null;
}

function sortImages(images: ProductImageRow[]): ProductImageRow[] {
  return [...images].sort((a, b) => a.display_order - b.display_order);
}

function toProductImage(row: ProductImageRow): ProductImage {
  return {
    id: row.id,
    url: row.image_url,
    altText: row.alt_text,
    displayOrder: row.display_order,
  };
}

function toProductSummary(row: ProductListRow): ProductSummary {
  const [primary] = sortImages(row.product_images);

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    price: row.price,
    category: row.category,
    primaryImageUrl: primary ? primary.image_url : null,
  };
}

function toProductDetail(row: ProductDetailRow): ProductDetail {
  return {
    ...toProductSummary(row),
    description: row.description,
    images: sortImages(row.product_images).map(toProductImage),
  };
}

export interface ProductListParams {
  categorySlug?: string;
  page?: number;
  pageSize?: number;
}

export interface ProductListResult {
  products: ProductSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

const DEFAULT_PAGE_SIZE = 6;

export async function getProducts({
  categorySlug,
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE,
}: ProductListParams): Promise<ProductListResult> {
  let categoryId: string | undefined;

  if (categorySlug) {
    const { data: category, error: categoryError } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", categorySlug)
      .maybeSingle();

    if (categoryError) throw categoryError;
    if (!category) return { products: [], total: 0, page: 1, pageSize, totalPages: 0 };

    categoryId = category.id;
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("products")
    .select(PRODUCT_LIST_SELECT, { count: "exact" })
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .range(from, to);

  if (categoryId) {
    query = query.eq("category_id", categoryId);
  }

  const { data, error, count } = await query;
  if (error) throw error;

  const rows = data as unknown as ProductListRow[];
  const total = count ?? 0;

  return {
    products: rows.map(toProductSummary),
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getFeaturedProducts(limit = 3): Promise<ProductSummary[]> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_LIST_SELECT)
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("display_order", { ascending: true })
    .limit(limit);

  if (error) throw error;

  return (data as unknown as ProductListRow[]).map(toProductSummary);
}

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_DETAIL_SELECT)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return toProductDetail(data as unknown as ProductDetailRow);
}

async function fetchActiveProducts(params: {
  categoryId?: string;
  excludeIds: string[];
  limit: number;
}): Promise<ProductSummary[]> {
  if (params.limit <= 0) return [];

  let query = supabase
    .from("products")
    .select(PRODUCT_LIST_SELECT)
    .eq("is_active", true)
    .order("display_order", { ascending: true })
    .limit(params.limit);

  if (params.categoryId) {
    query = query.eq("category_id", params.categoryId);
  }
  if (params.excludeIds.length > 0) {
    query = query.not("id", "in", `(${params.excludeIds.join(",")})`);
  }

  const { data, error } = await query;
  if (error) throw error;

  return (data as unknown as ProductListRow[]).map(toProductSummary);
}

export async function getRelatedProducts(
  product: Pick<ProductDetail, "id" | "category">,
  limit = 3,
): Promise<ProductSummary[]> {
  const sameCategory = await fetchActiveProducts({
    categoryId: product.category.id,
    excludeIds: [product.id],
    limit,
  });

  if (sameCategory.length >= limit) return sameCategory;

  const backfill = await fetchActiveProducts({
    excludeIds: [product.id, ...sameCategory.map((p) => p.id)],
    limit: limit - sameCategory.length,
  });

  return [...sameCategory, ...backfill];
}
