"use client"

import { cn } from "cn"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { siteConfig } from "@/lib/site-config"

const navItems = [
  {
    label: "Career",
    href: "/career",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Tools",
    href: "/tools",
  },
]

export function Header() {
  const pathname = usePathname()

  const isActive = (href: string) => (
    pathname === href || pathname.startsWith(`${href}/`)
  )

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:p-2"
        href="#main"
      >
        Skip To Content
      </a>
      <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4 tracking-tight">
        <Link
          aria-current={isActive("/") ? "page" : undefined}
          className="inline-flex min-h-11 items-center font-mono tracking-normal text-foreground"
          href="/"
        >
          {siteConfig.name}
        </Link>
        <div className="flex gap-1">
          {navItems.map(({ label, href }) => (
            <Link
              key={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center px-3",
                isActive(href)
                  ? "text-foreground underline decoration-2 underline-offset-6"
                  : "text-muted-foreground hover:text-foreground",
              )}
              href={href}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
