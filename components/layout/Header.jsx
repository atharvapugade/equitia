"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { BRAND } from "@/data/brand";
import EquitiaLogo from "@/components/common/EquitiaLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/skin-concerns", label: "Skin Concerns" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, hydrated, openDrawer } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const [searchOpenPath, setSearchOpenPath] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const mobileOpen = mobileOpenPath === pathname;
  const searchOpen = searchOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      router.push("/search");
    } else {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
    setSearchOpenPath(null);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-hairline shadow-[0_1px_12px_rgba(27,30,27,0.04)]"
            : "bg-ivory/95 backdrop-blur-sm border-b border-hairline/70"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 sm:h-[72px] flex items-center justify-between gap-4">
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileOpenPath(pathname)}
                aria-label="Open navigation menu"
                className="p-2.5 -ml-2 text-ink hover:text-olive transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0 py-1"
              aria-label="Equitia Home"
            >
              <EquitiaLogo className="w-[122px] sm:w-[152px] h-9 sm:h-11" priority />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-sm tracking-wide transition-colors relative py-1 ${
                      active
                        ? "text-olive font-medium"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-olive"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Utility Actions */}
            <div className="flex items-center gap-0.5 sm:gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setSearchOpenPath((prev) =>
                    prev === pathname ? null : pathname
                  )
                }
                aria-label="Search products"
                aria-expanded={searchOpen}
                className="p-2.5 text-ink hover:text-olive transition-colors rounded-full hover:bg-beige/60"
              >
                <Search className="w-5 h-5 stroke-[1.75]" />
              </button>

              <a
                href="https://equitia.in/my-account/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Customer account on Equitia store"
                title="My Account (equitia.in)"
                className="hidden sm:inline-flex p-2.5 text-ink hover:text-olive transition-colors rounded-full hover:bg-beige/60"
              >
                <User className="w-5 h-5 stroke-[1.75]" />
              </a>

              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Shopping bag (${hydrated ? itemCount : 0} items)`}
                className="relative p-2 text-ink hover:text-olive transition-colors rounded-full hover:bg-beige/60 flex items-center gap-1.5"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-olive text-ivory text-[11px] font-medium flex items-center justify-center">
                  {hydrated ? itemCount : 0}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Inline Expandable Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-hairline bg-white"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="max-w-3xl mx-auto px-4 sm:px-6 py-3.5 flex items-center gap-3"
              >
                <Search className="w-4 h-4 text-ink-muted shrink-0" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cleansers, serums, salicylic acid, kojic acid, gray hair..."
                  autoFocus
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-olive text-ivory text-xs font-medium rounded-sm hover:bg-olive-hover transition-colors shrink-0"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpenPath(null)}
                  aria-label="Close search"
                  className="p-1 text-ink-muted hover:text-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpenPath(null)}
              className="fixed inset-0 bg-ink/30 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 left-0 bottom-0 w-[84%] max-w-sm bg-ivory border-r border-hairline flex flex-col justify-between p-6 overflow-y-auto"
              aria-label="Mobile Navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-hairline">
                  <Link
                    href="/"
                    onClick={() => setMobileOpenPath(null)}
                    className="flex items-center"
                    aria-label="Equitia Home"
                  >
                    <EquitiaLogo className="w-[130px] h-9" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpenPath(null)}
                    aria-label="Close navigation menu"
                    className="p-2 -mr-2 text-ink-secondary hover:text-ink"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => {
                    const active =
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMobileOpenPath(null)}
                        className={`py-3 px-3 rounded-sm text-base transition-colors ${
                          active
                            ? "bg-beige text-olive font-medium"
                            : "text-ink hover:bg-beige/60"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                  <Link
                    href="/search"
                    onClick={() => setMobileOpenPath(null)}
                    className="py-3 px-3 rounded-sm text-base text-ink hover:bg-beige/60"
                  >
                    Search Catalog
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setMobileOpenPath(null)}
                    className="py-3 px-3 rounded-sm text-base text-ink hover:bg-beige/60"
                  >
                    Shopping Bag ({hydrated ? itemCount : 0})
                  </Link>
                </nav>
              </div>

              <div className="pt-6 border-t border-hairline space-y-2 text-xs text-ink-secondary">
                <p className="font-medium text-ink">Customer Care</p>
                <p>{BRAND.contact.email}</p>
                <p>{BRAND.contact.phone}</p>
                <a
                  href="https://equitia.in/my-account/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block pt-2 text-olive underline underline-offset-4"
                >
                  Customer Account (equitia.in)
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
