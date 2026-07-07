"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, Moon, Sun, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/navigation";
import { Logo } from "@/components/layout/Logo";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { Button } from "@/components/ui/Button";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { useThemeToggle } from "@/components/providers/Providers";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrolled } = useScrollPosition(24);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { computed, toggle } = useThemeToggle();

  // Solid when scrolled OR when the mobile sheet is open.
  const solid = scrolled || mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-border bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
      style={{ height: "var(--header-h)" }}
    >
      <div className="mx-auto flex h-full max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <div className={cn(!solid && "[&_span]:text-white [&_.font-display]:text-white")}>
          <Logo invert={!solid} />
        </div>

        {/* desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors",
                    solid ? "text-fg hover:text-accent" : "text-white/90 hover:text-white",
                    isActive(pathname, item.href) && "text-accent",
                  )}
                  aria-expanded={servicesOpen}
                >
                  {item.label}
                  <ChevronDown className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")} />
                </Link>
                <AnimatePresence>
                  {servicesOpen && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                      <MegaMenu onNavigate={() => setServicesOpen(false)} />
                    </div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors",
                  solid ? "text-fg hover:text-accent" : "text-white/90 hover:text-white",
                  isActive(pathname, item.href) && "text-accent",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle color scheme"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-sm transition-colors",
              solid ? "text-fg hover:bg-bg-subtle" : "text-white hover:bg-white/10",
            )}
          >
            {computed === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <Button href="/contact" className="hidden sm:inline-flex">
            Request a quote
            <ArrowRight className="h-4 w-4" />
          </Button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-sm lg:hidden",
              solid ? "text-fg" : "text-white",
            )}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-bg lg:hidden"
            aria-label="Mobile"
          >
            <div className="max-h-[calc(100vh-var(--header-h))] overflow-y-auto px-5 py-6">
              {NAV_ITEMS.map((item) => (
                <div key={item.href} className="border-b border-border/60 last:border-0">
                  <Link
                    href={item.href}
                    className="flex items-center justify-between py-4 text-lg font-semibold tracking-tight text-fg"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pb-4 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block py-2 text-sm text-fg-muted hover:text-accent"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Button href="/contact" size="lg" className="mt-6 w-full">
                Request a quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}
