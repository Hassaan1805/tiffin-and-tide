"use client";

import { MessageCircle, Printer, Search, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";

import { CartProvider, useCart } from "@/components/menu/cart-context";
import { MenuItemRow } from "@/components/menu/menu-item-row";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { t } from "@/lib/i18n";
import { emptyFilters, filterCategories, hasActiveFilters, type MenuFilters } from "@/lib/menu-utils";
import type { MenuCategory, MenuItem, MenuTag } from "@/types/menu";
import type { HoursConfig, WhatsAppOrderingConfig } from "@/types/site";

// Drawers (and their form libraries) load only when ordering is on.
const OrderDrawer = dynamic(() => import("@/components/menu/order-drawer").then((m) => m.OrderDrawer));
const CustomizeDrawer = dynamic(() => import("@/components/menu/customize-drawer").then((m) => m.CustomizeDrawer));

const TAG_FILTERS: { tag: MenuTag; label: string }[] = [
  { tag: "bestseller", label: "Bestsellers" },
  { tag: "vegan", label: "Vegan" },
  { tag: "spicy", label: "Spicy" },
];

export interface MenuBrowserProps {
  categories: MenuCategory[];
  /** "qr" is the light table menu: no photos, no ordering, sticky tabs at the very top. */
  mode: "full" | "qr";
  ordering: WhatsAppOrderingConfig | null;
  hours: HoursConfig;
  whatsapp: string;
  storageKey: string;
}

/** Highlights the category tab for the section currently in view. */
function useScrollSpy(ids: string[], offset: number) {
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    if (ids.length === 0) return;
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const first = ids.find((id) => visible.get(id));
        if (first) setActive(first);
      },
      { rootMargin: `-${offset}px 0px -55% 0px` },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids, offset]);
  return [active, setActive] as const;
}

function OrderBar({ onOpen }: { onOpen: () => void }) {
  const { count, subtotal } = useCart();
  if (count === 0) return null;
  return (
    <div
      data-hide-when-drawer
      data-print-hide
      className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 px-4 pb-3 md:bottom-6 md:left-1/2 md:w-[26rem] md:-translate-x-1/2 md:px-0 md:pb-0"
    >
      <Button variant="whatsapp" size="lg" fullWidth onClick={onOpen} className="justify-between shadow-lg">
        <span className="flex items-center gap-2">
          <MessageCircle className="size-5" aria-hidden />
          View order
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-caption tabular-nums">{count}</span>
        </span>
        <span className="tabular-nums">{formatPrice(subtotal)}</span>
      </Button>
    </div>
  );
}

function LiveAnnouncer() {
  const { announcement } = useCart();
  return (
    <p className="sr-only" aria-live="polite">
      {announcement}
    </p>
  );
}

function MenuBody({ categories, mode, ordering, hours, whatsapp }: Omit<MenuBrowserProps, "storageKey">) {
  const [filters, setFilters] = useState<MenuFilters>(emptyFilters);
  const [customizing, setCustomizing] = useState<MenuItem | null>(null);
  const [orderOpen, setOrderOpen] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const isQr = mode === "qr";

  const visible = useMemo(() => filterCategories(categories, filters), [categories, filters]);
  const ids = useMemo(() => visible.map((c) => c.id), [visible]);
  const [active, setActive] = useScrollSpy(ids, isQr ? 72 : 150);
  const resultCount = visible.reduce((n, c) => n + c.items.length, 0);

  // Keep the active tab visible in the horizontally scrolling tab bar.
  useEffect(() => {
    const bar = tabsRef.current;
    const tab = bar?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (bar && tab) bar.scrollTo({ left: tab.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  const toggleTag = (tag: MenuTag) =>
    setFilters((f) => ({ ...f, tags: f.tags.includes(tag) ? f.tags.filter((x) => x !== tag) : [...f.tags, tag] }));

  return (
    <>
      {/* Search and filters */}
      <Container size="page" className="flex flex-col gap-4 pb-4" data-print-hide>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <input
              type="search"
              value={filters.query}
              onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
              placeholder="Search: chai, eggs, vegan…"
              aria-label="Search the menu"
              className="h-12 w-full rounded-full border-[1.5px] border-input-border bg-surface pr-12 pl-11 text-base placeholder:text-muted focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/25 focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {filters.query && (
              <button
                type="button"
                onClick={() => setFilters((f) => ({ ...f, query: "" }))}
                className="absolute top-0 right-0 inline-flex size-12 items-center justify-center text-muted hover:text-text"
                aria-label="Clear search"
              >
                <X className="size-4" aria-hidden />
              </button>
            )}
          </div>
          {!isQr && (
            <Button variant="secondary" className="hidden px-4 md:inline-flex" onClick={() => window.print()}>
              <Printer className="size-4" aria-hidden />
              Print
            </Button>
          )}
        </div>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filters">
          <Chip pressed={filters.vegOnly} onClick={() => setFilters((f) => ({ ...f, vegOnly: !f.vegOnly }))}>
            <span className="size-2.5 rounded-full bg-veg" aria-hidden />
            Veg only
          </Chip>
          {TAG_FILTERS.map(({ tag, label }) => (
            <Chip key={tag} pressed={filters.tags.includes(tag)} onClick={() => toggleTag(tag)}>
              {label}
            </Chip>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {hasActiveFilters(filters) ? `${resultCount} dishes match` : ""}
        </p>
      </Container>

      {/* Sticky category tabs (anchor links with scroll-spy) */}
      <nav
        aria-label="Menu categories"
        className={cn("sticky z-20 border-y border-border bg-bg/95 backdrop-blur-md", isQr ? "top-0" : "top-16 lg:top-20")}
        data-print-hide
      >
        <Container size="page" className="px-0 sm:px-0 lg:px-0">
          <div ref={tabsRef} className="flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:px-8 lg:px-12 [&::-webkit-scrollbar]:hidden">
            {visible.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-tab={c.id}
                onClick={() => setActive(c.id)}
                aria-current={active === c.id ? "true" : undefined}
                className={cn(
                  "relative inline-flex h-12 shrink-0 items-center px-3 text-small font-medium whitespace-nowrap transition-colors",
                  "after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors",
                  active === c.id ? "text-text after:bg-primary" : "text-muted after:bg-transparent hover:text-text",
                )}
              >
                {t(c.name)}
              </a>
            ))}
          </div>
        </Container>
      </nav>

      {/* Categories */}
      <Container size="page" className="pt-6 pb-16">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <p className="font-display text-h3">Nothing matches that, sorry.</p>
            <p className="text-muted">Try another word, or clear the filters.</p>
            <Button variant="secondary" onClick={() => setFilters(emptyFilters)}>
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-x-16 lg:grid-cols-2">
            {visible.map((category) => (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-title`}
                className={cn("menu-category pt-8", isQr ? "scroll-mt-14" : "scroll-mt-32 lg:scroll-mt-36")}
              >
                <h2 id={`${category.id}-title`} className="text-h2">
                  {t(category.name)}
                </h2>
                {category.description && <p className="mt-2 text-small text-muted">{t(category.description)}</p>}
                <ul className="mt-4 divide-y divide-border border-t border-border">
                  {category.items.map((item) => (
                    <MenuItemRow
                      key={item.id}
                      item={item}
                      showImage={!isQr}
                      ordering={Boolean(ordering)}
                      onCustomize={setCustomizing}
                    />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </Container>

      {ordering && (
        <>
          <LiveAnnouncer />
          <OrderBar onOpen={() => setOrderOpen(true)} />
          <CustomizeDrawer item={customizing} onClose={() => setCustomizing(null)} />
          <OrderDrawer open={orderOpen} onClose={() => setOrderOpen(false)} ordering={ordering} hours={hours} whatsapp={whatsapp} />
        </>
      )}
    </>
  );
}

/** The interactive menu: search, filters, sticky category tabs, and (optionally) WhatsApp ordering. */
export function MenuBrowser({ storageKey, ...props }: MenuBrowserProps) {
  if (!props.ordering) return <MenuBody {...props} />;
  return (
    <CartProvider storageKey={storageKey} categories={props.categories}>
      <MenuBody {...props} />
    </CartProvider>
  );
}
