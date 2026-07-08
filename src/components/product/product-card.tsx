import { ImageCard } from "@/components/common/image-card";
import { ROUTES } from "@/constants/routes";
import { formatPrice } from "@/lib/utils/format-price";
import type { ProductSummary } from "@/types/product";

export function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <ImageCard
      href={`${ROUTES.listing}/${product.slug}`}
      imageUrl={product.primaryImageUrl}
      imageAlt={product.name}
      gapClassName="gap-3.5"
    >
      <div>
        <div className="text-ink font-serif text-[15px] sm:text-[20px]">
          {product.name}
        </div>
        <div className="text-ink-muted mt-1 text-[13px] sm:mt-1.5 sm:text-[17px]">
          {formatPrice(product.price)}
        </div>
      </div>
    </ImageCard>
  );
}
