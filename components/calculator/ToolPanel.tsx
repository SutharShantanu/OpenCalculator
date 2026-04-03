"use client"

import { Globe2, Clock3 } from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

type ToolPanelProps = {
  activeView: string
  setActiveView: (view: string) => void
  className?: string
}

export function ToolPanel({ activeView, setActiveView, className }: ToolPanelProps) {
  return (
    <Card className={cn("h-full overflow-hidden", className)}>
      <CardHeader className="pb-4">
        <CardTitle>Quick tools</CardTitle>
        <CardDescription>
          Switch only when you need conversions or history.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-2">
        <ToggleGroup
          type="single"
          value={activeView}
          onValueChange={(val) => {
            if (val) setActiveView(val)
          }}
          className="flex flex-col gap-3 justify-start"
        >
          <ToggleGroupItem
            value="currency"
            className="w-full rounded-[1.75rem] px-4 py-6 justify-start text-sm font-semibold"
          >
            <div className="flex items-center gap-2">
              <Globe2 size={18} />
              <span>Currency & units</span>
            </div>
          </ToggleGroupItem>

          <ToggleGroupItem
            value="history"
            className="w-full rounded-[1.75rem] px-4 py-6 justify-start text-sm font-semibold"
          >
            <div className="flex items-center gap-2">
              <Clock3 size={18} />
              <span>History log</span>
            </div>
          </ToggleGroupItem>
        </ToggleGroup>
      </CardContent>
    </Card>
  )
}
