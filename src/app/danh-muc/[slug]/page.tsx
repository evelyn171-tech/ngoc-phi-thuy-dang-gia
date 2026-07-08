import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Container } from "@/components/common/container";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { ROUTES } from "@/constants/routes";
import { getProductBySlug, getRelatedProducts } from "@/lib/repositories/products";
import { formatPrice } from "@/lib/utils/format-price";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name} | Ngọc Phỉ Thúy Đặng Gia`,
    description: product.description ?? undefined,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product, 3);

  return (
    <Container className="pt-16 pb-[140px]">
      <Link
        href={ROUTES.listing}
        className="text-ink-muted hover:text-deep-green mb-10 inline-block text-[13px] tracking-[0.06em] transition-colors"
      >
        ← QUAY LẠI DANH MỤC
      </Link>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-[72px]">
        <ProductGallery images={product.images} productName={product.name} />

        <div>
          <h1 className="text-ink mb-3 font-serif text-[34px] font-semibold">
            {product.name}
          </h1>
          <div className="text-ink-muted mb-8 text-[20px]">
            {formatPrice(product.price)}
          </div>

          {product.description && (
            <div className="border-hairline border-t py-6 text-[15px] leading-[1.8] text-[#4a473e]">
              <Markdown
                remarkPlugins={[remarkGfm]}
                components={{
                  p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
                  ul: ({ children }) => (
                    <ul className="mb-4 list-disc space-y-1 pl-5 last:mb-0">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="mb-4 list-decimal space-y-1 pl-5 last:mb-0">
                      {children}
                    </ol>
                  ),
                  strong: ({ children }) => (
                    <strong className="text-ink font-semibold">{children}</strong>
                  ),
                }}
              >
                {product.description}
              </Markdown>
            </div>
          )}

          <div className="border-hairline text-deep-green flex items-center gap-2.5 border-t py-5 text-[14px]">
            <span>✓</span>
            <span>Có giấy kiểm định đi kèm</span>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-[140px]">
          <h2 className="text-ink mb-10 font-serif text-[24px] font-semibold">
            Sản phẩm liên quan
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-8 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}
