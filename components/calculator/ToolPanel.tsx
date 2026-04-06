"use client"

import { Globe2, Clock3, RotateCcw, Search, Filter } from "lucide-react"
import { useState } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { HistoryEntry, TabValue } from "@/app/page"

type ToolPanelProps = {
  activeView: TabValue
  setActiveView: (view: TabValue) => void
  history: HistoryEntry[]
  className?: string
}

export function ToolPanel({ activeView, setActiveView, history = [], className }: ToolPanelProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredHistory = history
    .filter(item => item.type === activeView)
    .filter(item => 
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.value.toLowerCase().includes(searchQuery.toLowerCase())
    )

  return (
    <Card className={cn("flex flex-col overflow-hidden", className)}>
      <CardHeader className="pb-4 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock3 className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Track History</CardTitle>
          </div>
          <Filter className="h-4 w-4 text-muted-foreground/50" />
        </div>
        <CardDescription>
          {activeView.charAt(0).toUpperCase() + activeView.slice(1)} logs
        </CardDescription>
        
        <div className="relative mt-4">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search logs..." 
            className="pl-8 h-8 text-xs bg-muted/40"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </CardHeader>
      
      <CardContent className="p-0 overflow-hidden">
        <ScrollArea className="px-4 pb-4">
          <div className="space-y-3">
            {filteredHistory.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
                <div className="rounded-full bg-muted p-3 mb-3">
                  {searchQuery ? <Search className="h-6 w-6 opacity-20" /> : <RotateCcw className="h-6 w-6 opacity-20" />}
                </div>
                <p className="text-sm font-medium">
                  {searchQuery ? "No results found" : "No history yet"}
                </p>
                <p className="text-xs opacity-70">
                  {searchQuery ? "Try a different search term" : `Complete a ${activeView} to see it here.`}
                </p>
              </div>
            ) : (
              filteredHistory.map((entry) => (
                <div
                  key={entry.id}
                  className="group relative rounded-2xl border bg-muted/30 p-3 transition-all hover:bg-muted/50 hover:shadow-sm"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70">
                      {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground break-all line-clamp-2 leading-relaxed mb-1">
                    {entry.label}
                  </div>
                  <div className="text-base font-bold text-foreground break-all">
                    {entry.value}
                  </div>
                </div>
              ))
            )}
          </div>
          <ScrollBar orientation="vertical" />
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
