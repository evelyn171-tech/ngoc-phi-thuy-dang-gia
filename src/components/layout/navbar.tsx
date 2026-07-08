"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { LogoMark } from "@/components/common/logo-mark";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

const NAV_LEFT = [
  { href: ROUTES.home, label: "TRANG CHỦ", newTab: false },
  { href: ROUTES.listing, label: "DANH MỤC", newTab: true },
];

function NavLink({
  href,
  label,
  isActive,
  newTab,
  className,
  onClick,
}: {
  href: string;
  label: string;
  isActive: boolean;
  newTab?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={cn(
        "text-cream hover:text-gold whitespace-nowrap text-[13px] tracking-[0.08em] transition-colors",
        isActive && "text-gold font-semibold",
        className,
      )}
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === ROUTES.home ? pathname === ROUTES.home : pathname.startsWith(href);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="bg-deep-green fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-[88px] w-full max-w-[1280px] items-center justify-between px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:px-10">
        <nav className="hidden gap-7 md:flex">
          {NAV_LEFT.map((item) => (
            <NavLink key={item.href} {...item} isActive={isActive(item.href)} />
          ))}
        </nav>

        <Link
          href={ROUTES.home}
          className="text-cream flex items-center gap-2 whitespace-nowrap font-serif text-[13px] font-semibold tracking-[0.02em] min-[360px]:gap-2.5 min-[360px]:text-[17px] min-[360px]:tracking-[0.04em] md:text-[22px]"
        >
          <LogoMark className="text-gold size-5 shrink-0 min-[360px]:size-6 md:size-7" />
          NGỌC PHỈ THÚY ĐẶNG GIA
        </Link>

        <nav className="hidden justify-end gap-7 md:flex">
          <NavLink href="#footer" label="LIÊN HỆ" isActive={false} />
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          onClick={() => setMobileOpen((open) => !open)}
          className="text-cream -mr-2 p-2 md:hidden"
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="bg-deep-green border-deep-green-lighter flex flex-col border-t px-6 py-2 md:hidden">
          {NAV_LEFT.map((item) => (
            <NavLink
              key={item.href}
              {...item}
              isActive={isActive(item.href)}
              className="border-deep-green-lighter border-b py-4 last:border-b-0"
              onClick={closeMobile}
            />
          ))}
          <NavLink
            href="#footer"
            label="LIÊN HỆ"
            isActive={false}
            className="py-4"
            onClick={closeMobile}
          />
        </nav>
      )}
    </header>
  );
}
