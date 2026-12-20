"use client"

import { Check, Copy, X } from "lucide-react"
import { type MouseEvent, useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"

type CopyStatus = "idle" | "copied" | "failed"

const copyLabels: Record<CopyStatus, string> = {
  idle: "Copy Code",
  copied: "Copied!",
  failed: "Couldn't Copy",
}

const copyIcons: Record<CopyStatus, typeof Copy> = {
  idle: Copy,
  copied: Check,
  failed: X,
}

// Reads the sibling <pre> so the code block itself stays server-rendered.
export function CopyButton() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle")
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  async function handleCopy(event: MouseEvent<HTMLButtonElement>) {
    const code = event.currentTarget.parentElement?.querySelector("pre")?.textContent ?? ""
    try {
      await navigator.clipboard.writeText(code)
      setCopyStatus("copied")
    } catch {
      // Clipboard is blocked outside secure contexts or when permission is denied
      setCopyStatus("failed")
    }
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopyStatus("idle"), 2000)
  }

  const Icon = copyIcons[copyStatus]

  return (
    <Button
      className="absolute top-2.5 right-2.5 text-muted-foreground"
      size="icon-sm"
      variant="ghost"
      onClick={handleCopy}
    >
      <Icon />
      <span aria-live="polite" className="sr-only">
        {copyLabels[copyStatus]}
      </span>
    </Button>
  )
}
