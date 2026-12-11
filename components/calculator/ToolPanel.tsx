"use client"

import { formatCalculator } from "@/lib/format-calculator"

import { RotateCcw, Search } from "lucide-react"
import { useState } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardAction,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import {
  Item,
  ItemGroup,
  ItemContent,
  ItemTitle,
  ItemDescription,
} from "@/components/ui/item"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { HistoryEntry, TabValue } from "@/app/page"

type ToolPanelProps = {
  action: React.ReactNode
  activeView: TabValue
  searchRef: React.RefObject<HTMLInputElement | null>
  history: HistoryEntry[]
  className?: string
}

export function ToolPanel({
  action,
  activeView,
  searchRef,
  history = [],
  className,
}: ToolPanelProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredHistory = history
    .filter((item) => item.type === activeView)
    .filter(
      (item) =>
        item.label
          .toLowerCase()
          .includes(searchQuery.replaceAll(",", "").toLowerCase()) ||
        item.value
          .toLowerCase()
          .includes(searchQuery.replaceAll(",", "").toLowerCase())
    )

  return (
    <Card className={cn("flex flex-col overflow-hidden", className)}>
      <CardHeader>
        <CardTitle>Session history</CardTitle>
        <CardAction>{action}</CardAction>
        <CardDescription>History clears when you reload.</CardDescription>

        <div className="relative col-span-full">
          <Search className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={searchRef}
            aria-label="Search session history"
            placeholder="Search history"
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </CardHeader>

      <CardContent>
        <ScrollArea className="[&>[data-slot=scroll-area-viewport]]:max-h-[calc(100dvh-16rem)]">
          <div className="space-y-3">
            {filteredHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                <div className="mb-3">
                  {searchQuery ? (
                    <Search className="h-6 w-6 opacity-20" />
                  ) : (
                    <RotateCcw className="h-6 w-6 opacity-20" />
                  )}
                </div>
                <p className="text-sm font-medium">
                  {searchQuery
                    ? "No results found"
                    : activeView === "calculator"
                      ? "No calculations yet"
                      : "No saved conversions"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {searchQuery
                    ? "Try a different search term."
                    : activeView === "calculator"
                      ? "Press Calculate to add a result."
                      : "Choose Save to history to keep a result here."}
                </p>
              </div>
            ) : (
              <ItemGroup aria-label="History entries">
                {filteredHistory.map((entry) => (
                  <Item
                    key={entry.id}
                    role="listitem"
                    size="sm"
                    variant="outline"
                  >
                    <ItemContent>
                      <ItemDescription>
                        {entry.type === "calculator"
                          ? formatCalculator(entry.label)
                          : entry.label}
                      </ItemDescription>
                      <ItemTitle className="break-all tabular-nums">
                        {entry.type === "calculator"
                          ? formatCalculator(entry.value)
                          : entry.value}
                      </ItemTitle>
                    </ItemContent>
                    <time
                      className="text-xs text-muted-foreground tabular-nums"
                      dateTime={new Date(entry.timestamp).toISOString()}
                    >
                      {new Date(entry.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </time>
                  </Item>
                ))}
              </ItemGroup>
            )}
          </div>
          <ScrollBar orientation="vertical" />
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
