"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/product";

interface CategoryMenuProps {
  categories: Category[];
  activeSlug?: string;
}

/** Mobile-only corner dropdown for picking a category (replaces the tab row, which wraps awkwardly on small screens). */
export function CategoryMenu({ categories, activeSlug }: CategoryMenuProps) {
  const items = [{ slug: undefined, name: "Tất cả" }, ...categories];
  const active = items.find((item) => item.slug === activeSlug) ?? items[0];
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onClickOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  const hrefFor = (slug?: string) =>
    slug ? `${ROUTES.listing}?category=${slug}` : ROUTES.listing;

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="border-hairline text-ink flex max-w-[70vw] items-center gap-1.5 border px-3.5 py-2 text-[12px] tracking-[0.04em]"
      >
        <span className="min-w-0 truncate">{active.name}</span>
        <ChevronDown
          className={cn("size-3.5 shrink-0 transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <div className="border-hairline bg-background absolute top-full right-0 z-10 mt-2 min-w-[190px] border py-1 shadow-md">
          {items.map((item) => {
            const isActive = activeSlug === item.slug;

            return (
              <Link
                key={item.name}
                href={hrefFor(item.slug)}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-4 py-2.5 text-[13px] transition-colors",
                  isActive ? "text-deep-green font-semibold" : "text-ink-muted-2",
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
