import { Geist, JetBrains_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import Navbar from "@/components/layouts/navbar"
import Footer from "@/components/layouts/footer"
import { Toaster } from "@/components/ui/sonner"
import { ClientWrapper } from "@/components/layouts/ClientWrapper"

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontSans.variable,
        "font-mono",
        jetbrainsMono.variable
      )}
    >
      <body
        suppressHydrationWarning
        className="mx-auto flex h-svh max-w-7xl flex-col overflow-hidden"
      >
        <ThemeProvider>
          <TooltipProvider>
            <ClientWrapper>
              <div className="relative flex min-h-screen flex-col">
                <Navbar />
                <div className="mt-24 h-full w-[95%] max-w-7xl mx-auto">
                  {children}
                </div>
                <Footer />
                <Toaster />
              </div>
            </ClientWrapper>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
