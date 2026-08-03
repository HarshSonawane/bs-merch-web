"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/about", label: "About" },
  { href: "/quote", label: "Get Quote" },
] as const;

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex items-center justify-center gap-6 border-b border-neutral-100 px-4 py-2.5 sm:gap-8"
      aria-label="Primary"
    >
      {LINKS.map((link) => {
        const active =
          link.href === "/"
            ? pathname === "/"
            : pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={[
              "text-sm font-medium transition-colors",
              active ? "text-ink" : "text-muted hover:text-ink",
            ].join(" ")}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
