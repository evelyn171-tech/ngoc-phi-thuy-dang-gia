import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/common/container";
import { CategoryMenu } from "@/components/product/category-menu";
import { Pagination } from "@/components/product/pagination";
import { ProductCard } from "@/components/product/product-card";
import { ProductFilter } from "@/components/product/product-filter";
import { ROUTES } from "@/constants/routes";
import { getCategories } from "@/lib/repositories/categories";
import { getProducts } from "@/lib/repositories/products";

export const metadata: Metadata = {
  title: "Danh mục sản phẩm | Ngọc Phỉ Thúy Đặng Gia",
};

interface ListingPageProps {
  searchParams: Promise<{ category?: string; page?: string }>;
}

function buildHref(page: number, categorySlug?: string) {
  const params = new URLSearchParams();
  if (categorySlug) params.set("category", categorySlug);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${ROUTES.listing}?${query}` : ROUTES.listing;
}

export default async function ListingPage({ searchParams }: ListingPageProps) {
  const { category: categorySlug, page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);

  const [categories, result] = await Promise.all([
    getCategories(),
    getProducts({ categorySlug, page }),
  ]);

  return (
    <Container className="pt-10 pb-[100px] sm:pt-16 sm:pb-[140px]">
      <div className="mb-8 sm:mb-14 sm:text-center">
        <div className="mb-3 flex justify-end sm:hidden">
          <CategoryMenu categories={categories} activeSlug={categorySlug} />
        </div>
        <h1 className="text-ink font-serif text-[26px] font-semibold sm:text-[34px]">
          Danh mục sản phẩm
        </h1>
      </div>

      <div className="mb-16 hidden sm:block">
        <ProductFilter categories={categories} activeSlug={categorySlug} />
      </div>

      {result.products.length === 0 ? (
        <div className="text-ink-muted py-24 text-center text-[16px]">
          Chưa có sản phẩm nào trong danh mục này.
          <div className="mt-4">
            <Link
              href={ROUTES.listing}
              className="text-deep-green hover:text-gold underline underline-offset-4"
            >
              Xem tất cả sản phẩm
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-3">
            {result.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={result.page}
            totalPages={result.totalPages}
            buildHref={(targetPage) => buildHref(targetPage, categorySlug)}
          />
        </>
      )}
    </Container>
  );
}
