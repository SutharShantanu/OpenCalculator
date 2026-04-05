"use client"

import { useSyncExternalStore } from "react"
import { DashboardSkeleton } from "./DashboardSkeleton"

const subscribe = () => () => {}

export function ClientWrapper({ children }: { children: React.ReactNode }) {
  const isMounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )

  if (!isMounted) {
    return <DashboardSkeleton />
  }

  return <>{children}</>
}
