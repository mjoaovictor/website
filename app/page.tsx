import type { Metadata } from "next"
import Link from "next/link"

import { getAllPosts } from "@/lib/blog"
import { tools } from "@/lib/tools"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

const LATEST_POST_COUNT = 3

const rowLinkClass = "text-lg font-medium tracking-tight underline-offset-6 after:absolute after:inset-0 hover:underline"

function Section({
  title,
  href,
  linkLabel,
  children,
}: {
  title: string
  href: string
  linkLabel: string
  children: React.ReactNode
}) {
  return (
    <section className="grid gap-4 border-t py-8 sm:grid-cols-[8rem_1fr]">
      <h2 className="font-mono text-sm text-muted-foreground sm:pt-1.5">
        {title}
      </h2>
      <div>
        {children}
        <Link
          className="mt-6 inline-block text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground"
          href={href}
        >
          {linkLabel}
        </Link>
      </div>
    </section>
  )
}

export default async function Page() {
  const posts = (await getAllPosts()).slice(0, LATEST_POST_COUNT)

  return (
    <div className="py-8 sm:py-16">
      <h1 className="text-4xl leading-snug font-semibold tracking-tight text-balance">
        Hi, I&apos;m João. I&nbsp;automate and explain Telecom Engineering.
      </h1>
      <p className="mt-3 mb-16 max-w-prose text-muted-foreground">
        This site is my playground for tools, automation, and whatever I&apos;m learning next.
      </p>

      <Section href="/tools" linkLabel="All Tools" title="Tools">
        <ul className="flex flex-col gap-8">
          {tools.map(({ href, title, description }) => (
            <li key={href} className="relative">
              <Link className={rowLinkClass} href={href}>
                {title}
              </Link>
              <p className="mt-1 max-w-prose text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {posts.length > 0 && (
        <Section href="/blog" linkLabel="All Posts" title="Blog">
          <ul className="flex flex-col gap-8">
            {posts.map(({ slug, title, description }) => (
              <li key={slug} className="relative">
                <Link className={rowLinkClass} href={`/blog/${slug}`}>
                  {title}
                </Link>
                <p className="mt-1 max-w-prose text-muted-foreground">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  )
}
