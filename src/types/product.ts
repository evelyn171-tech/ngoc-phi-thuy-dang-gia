export interface Category {
  id: string;
  name: string;
  slug: string;
  displayOrder: number;
}

export interface ProductImage {
  id: string;
  url: string;
  altText: string | null;
  displayOrder: number;
}

export interface ProductSummary {
  id: string;
  name: string;
  slug: string;
  price: number | null;
  category: Pick<Category, "id" | "slug" | "name">;
  primaryImageUrl: string | null;
}

export interface ProductDetail extends ProductSummary {
  description: string | null;
  images: ProductImage[];
}
