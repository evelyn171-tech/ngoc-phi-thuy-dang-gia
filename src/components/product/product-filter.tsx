import Link from "next/link";

import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/product";

interface ProductFilterProps {
  categories: Category[];
  activeSlug?: string;
}

export function ProductFilter({ categories, activeSlug }: ProductFilterProps) {
  const items = [{ slug: undefined, name: "Tất cả" }, ...categories];

  return (
    <div className="hidden flex-wrap justify-center gap-8 text-[14px] tracking-[0.04em] sm:flex">
      {items.map((item) => {
        const isActive = activeSlug === item.slug;
        const href = item.slug
          ? `${ROUTES.listing}?category=${item.slug}`
          : ROUTES.listing;

        return (
          <Link
            key={item.name}
            href={href}
            className={cn(
              "hover:text-deep-green border-b pb-0.5 transition-colors",
              isActive
                ? "border-deep-green text-deep-green"
                : "text-ink-muted-2 border-transparent",
            )}
          >
            {item.name}
          </Link>
        );
      })}
    </div>
  );
}
