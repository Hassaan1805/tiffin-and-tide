"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";
import type { NavItem } from "@/lib/nav";

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation with an underline on the current page. */
export function NavLinks({ items, className, label }: { items: NavItem[]; className?: string; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-12 items-center px-3 text-small font-medium transition-colors duration-150",
                  "after:absolute after:inset-x-3 after:bottom-2.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-250 after:ease-soft",
                  active ? "text-text after:scale-x-100" : "text-muted hover:text-text after:scale-x-0 hover:after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Large stacked links for the mobile drawer. */
export function MobileNavLinks({
  items,
  label,
  onNavigate,
}: {
  items: NavItem[];
  label: string;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label={label}>
      <ul className="flex flex-col">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href} className="border-b border-border last:border-b-0">
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 items-center font-display text-h3",
                  active ? "text-primary" : "text-text",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
