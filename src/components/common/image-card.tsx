import { ImageOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { isOptimizableImageUrl } from "@/lib/utils/image-url";

interface ImageBoxProps {
  imageUrl: string | null;
  imageAlt: string;
  aspectRatio?: string;
  sizes?: string;
  hoverScale?: boolean;
  className?: string;
}

export function ImageBox({
  imageUrl,
  imageAlt,
  aspectRatio = "4/5",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  hoverScale = false,
  className,
}: ImageBoxProps) {
  return (
    <div
      className={cn("bg-muted relative overflow-hidden", className)}
      style={{ aspectRatio }}
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          sizes={sizes}
          unoptimized={!isOptimizableImageUrl(imageUrl)}
          className={cn(
            "object-cover",
            hoverScale &&
              "transition-transform duration-500 ease-out group-hover:scale-[1.02]",
          )}
        />
      ) : (
        <div className="text-muted-foreground/40 flex h-full w-full items-center justify-center">
          <ImageOff className="size-8" strokeWidth={1.25} />
        </div>
      )}
    </div>
  );
}

interface ImageCardProps {
  href?: string;
  imageUrl: string | null;
  imageAlt: string;
  aspectRatio?: string;
  sizes?: string;
  gapClassName?: string;
  className?: string;
  children?: React.ReactNode;
}

export function ImageCard({
  href,
  imageUrl,
  imageAlt,
  aspectRatio,
  sizes,
  gapClassName = "gap-4",
  className,
  children,
}: ImageCardProps) {
  const body = (
    <div className={cn("flex flex-col", gapClassName, className)}>
      <ImageBox
        imageUrl={imageUrl}
        imageAlt={imageAlt}
        aspectRatio={aspectRatio}
        sizes={sizes}
        hoverScale
      />
      {children}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="group block cursor-pointer">
        {body}
      </Link>
    );
  }

  return <div className="group">{body}</div>;
}
