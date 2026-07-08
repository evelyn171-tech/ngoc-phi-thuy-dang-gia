import Link from "next/link";

import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  buildHref: (page: number) => string;
}

export function Pagination({ currentPage, totalPages, buildHref }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <nav
      aria-label="Phân trang"
      className="mt-[72px] flex items-center justify-center gap-8 text-[14px] tracking-[0.05em]"
    >
      {hasPrev ? (
        <Link
          href={buildHref(currentPage - 1)}
          className="text-ink hover:text-gold transition-colors"
        >
          TRƯỚC
        </Link>
      ) : (
        <span className="text-ink-muted-2 cursor-not-allowed">TRƯỚC</span>
      )}

      <div className="flex items-center gap-4">
        {pages.map((page) => {
          const isActive = page === currentPage;

          return (
            <Link
              key={page}
              href={buildHref(page)}
              aria-current={isActive || undefined}
              className={cn(
                "transition-colors",
                isActive
                  ? "text-gold font-semibold underline underline-offset-4"
                  : "text-ink-muted-2 hover:text-deep-green",
              )}
            >
              {page}
            </Link>
          );
        })}
      </div>

      {hasNext ? (
        <Link
          href={buildHref(currentPage + 1)}
          className="text-ink hover:text-gold transition-colors"
        >
          SAU
        </Link>
      ) : (
        <span className="text-ink-muted-2 cursor-not-allowed">SAU</span>
      )}
    </nav>
  );
}
