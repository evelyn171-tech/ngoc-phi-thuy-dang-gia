"use client";

import { useState } from "react";

import { ImageBox } from "@/components/common/image-card";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types/product";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = images[selectedIndex];

  return (
    <div>
      <ImageBox
        imageUrl={selected?.url ?? null}
        imageAlt={selected?.altText ?? productName}
        className="mb-4"
        sizes="(min-width: 1024px) 56vw, 100vw"
      />

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((image, index) => {
            const isSelected = index === selectedIndex;

            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Xem ảnh ${index + 1}`}
                aria-current={isSelected}
                className="cursor-pointer"
              >
                <ImageBox
                  imageUrl={image.url}
                  imageAlt={image.altText ?? `${productName} - ảnh ${index + 1}`}
                  aspectRatio="1/1"
                  sizes="12vw"
                  className={cn(
                    "ring-1 transition-opacity",
                    isSelected
                      ? "ring-ink opacity-100"
                      : "ring-hairline opacity-60 hover:opacity-100",
                  )}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
