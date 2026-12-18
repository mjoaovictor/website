import type { Metadata } from "next"

import Content from "@/content/privacy.mdx"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "What this site collects and why.",
  path: "/privacy",
})

export default function Page() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-semibold tracking-tight">
        Privacy
      </h1>
      <p className="mt-2 text-muted-foreground">
        What this site collects and why.
      </p>

      <div className="prose mt-8 max-w-none border-t pt-8 prose-neutral *:first:mt-0 dark:prose-invert">
        <Content />
      </div>
    </div>
  )
}
