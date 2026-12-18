import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"
import { siteConfig } from "@/lib/site-config"

const linkClassName =
  "inline-flex min-h-11 items-center px-3 hover:text-foreground"

export function Footer() {
  return (
    <footer className="mt-8">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 p-4 text-sm tracking-tight text-muted-foreground">
        <nav className="-ml-3 flex">
          {Object.entries(siteConfig.socials).map(([label, href]) => (
            <a
              key={label}
              className={linkClassName}
              href={href}
              rel="me noopener noreferrer"
              target="_blank"
            >
              {label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Link className={linkClassName} href="/privacy">
            Privacy
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  )
}
