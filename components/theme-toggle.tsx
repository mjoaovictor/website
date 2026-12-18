"use client"

import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"

import { Button } from "@/components/ui/button"

const options = [
  {
    value: "system",
    label: "System",
    Icon: Monitor,
  },
  {
    value: "light",
    label: "Light",
    Icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    Icon: Moon,
  },
]

const subscribe = () => () => {}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  // The stored theme is unknown on the server, so nothing is marked active until hydration.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)

  return (
    <div
      aria-label="Theme"
      className="inline-flex gap-0.5 rounded-full border p-0.5"
      role="group"
    >
      {options.map(({ value, label, Icon }) => (
        <Button
          key={value}
          aria-label={label}
          aria-pressed={mounted && theme === value}
          className="rounded-full text-muted-foreground aria-pressed:bg-foreground/10 aria-pressed:text-foreground"
          size="icon-sm"
          variant="ghost"
          onClick={() => setTheme(value)}
        >
          <Icon aria-hidden />
        </Button>
      ))}
    </div>
  )
}
