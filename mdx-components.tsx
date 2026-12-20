import { cn } from "cn"
import type { MDXComponents } from "mdx/types"

import { ChannelRasterTable } from "@/components/channel-raster-table"
import { CopyButton } from "@/components/copy-button"
import { QosModelDiagram } from "@/components/qos-model-diagram"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// Element classes override the `prose` defaults set on the post wrapper.
// className is merged so classes added by rehype plugins are kept.
const components: MDXComponents = {
  h2: ({ className, ...props }) => (
    <h2 className={cn("mt-14 font-semibold tracking-tight", className)} {...props} />
  ),
  h3: ({ className, ...props }) => (
    <h3 className={cn("tracking-tight", className)} {...props} />
  ),
  a: ({ className, href, ...props }) => (
    <a
      className={cn("underline-offset-6", className)}
      href={href}
      {...(href?.startsWith("http") && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
      {...props}
    />
  ),
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(
        "font-normal text-muted-foreground not-italic [&_p]:before:content-none [&_p]:after:content-none",
        className,
      )}
      {...props}
    />
  ),
  // Asides the reader needs (definitions, worked examples), so text stays full contrast.
  Callout: ({ children }) => (
    <div
      className="my-8 rounded-lg border border-accent/30 bg-accent/10 px-5 py-1 dark:border-accent/40 dark:bg-accent/15"
      role="note"
    >
      {children}
    </div>
  ),
  ChannelRasterTable,
  QosModelDiagram,
  // Markdown tables share the shadcn Table styling used by the tools.
  table: Table,
  thead: TableHeader,
  tbody: TableBody,
  tr: TableRow,
  th: TableHead,
  // Prose cells can hold sentences, so they wrap instead of scrolling the table.
  td: ({ className, ...props }) => (
    <TableCell className={cn("whitespace-normal", className)} {...props} />
  ),
  // Focusable so keyboard users can scroll wide code in browsers that don't do it natively.
  // text-foreground replaces prose's pre color, which assumes a dark background
  // and is all that plaintext tokens get, since Shiki gives them no theme color.
  pre: ({ className, ...props }) => (
    <div className="relative my-6">
      <pre
        className={cn(
          "my-0 rounded-lg border bg-muted pr-12 pl-0 text-sm leading-6 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          className,
        )}
        tabIndex={0}
        {...props}
      />
      <CopyButton />
    </div>
  ),
  // rehype-pretty-code tags block code with data-language; anything else is inline.
  code: ({ className, ...props }) =>
    "data-language" in props ? (
      <code className={className} {...props} />
    ) : (
      <code
        className={cn(
          "rounded bg-muted px-1.5 py-0.5 before:content-none after:content-none",
          className,
        )}
        {...props}
      />
    ),
}

export function useMDXComponents(): MDXComponents {
  return components
}
