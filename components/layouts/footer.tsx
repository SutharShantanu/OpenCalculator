"use client"

import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CalendarDays, Heart } from "lucide-react"
import { RiLinkedinBoxFill, RiGithubFill } from "@remixicon/react"

export default function Footer() {
  return (
    <footer className="sticky bottom-0 z-20 mx-auto flex min-h-14 w-full max-w-6xl items-center justify-between border-x border-t bg-background px-4">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <HoverCard>
          <HoverCardTrigger asChild>
            <div className="flex cursor-help items-center gap-1.5 py-1 transition-colors hover:text-foreground">
              Built by{" "}
              <span className="font-bold text-primary dark:text-chart-1">
                Shantanu
              </span>{" "}
              with <Heart className="h-3 w-3 fill-red-500 text-red-500" />
            </div>
          </HoverCardTrigger>
          <HoverCardContent className="w-80">
            <div className="flex justify-between space-x-4">
              <Avatar>
                <AvatarImage src="https://github.com/SutharShantanu.png" />
                <AvatarFallback>SS</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold">@SutharShantanu</h4>
                <p className="text-sm">
                  Crafting beautiful & functional digital experiences. Open
                  source enthusiast.
                </p>
                <div className="flex items-center pt-2">
                  <CalendarDays className="mr-2 h-4 w-4 opacity-70" />{" "}
                  <span className="text-xs text-muted-foreground">
                    Joined GitHub 2021
                  </span>
                </div>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
      <div className="flex items-center gap-2">
        <Link
          href="https://www.linkedin.com/in/shantanu-suthar"
          target="_blank"
          rel="noreferrer"
          className="flex items-center"
          aria-label="LinkedIn"
        >
          <RiLinkedinBoxFill className="h-6 w-6 text-muted-foreground transition-colors hover:text-[#0a66c2]" />
        </Link>
        <Separator orientation="vertical" className="mx-1 h-7!" />
        <Link
          href="https://github.com/SutharShantanu"
          target="_blank"
          rel="noreferrer"
          className="flex items-center"
          aria-label="GitHub"
        >
          <RiGithubFill className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
        </Link>
      </div>
    </footer>
  )
}
