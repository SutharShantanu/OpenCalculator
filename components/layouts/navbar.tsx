"use client";

import * as React from "react";
import { Calculator } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";

export default function Navbar() {
    return (
        <header className="w-[95%] max-w-7xl mx-auto border px-4 shadow-xs bg-background/60 backdrop-blur-md fixed left-0 right-0 top-2 rounded-2xl z-50">
            <div className="flex h-16 items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg overflow-hidden group">
                        <div className="absolute inset-0 bg-linear-to-br from-white/20 to-transparent pointer-events-none" />
                        <Calculator className="h-5.5 w-5.5 relative z-10 transition-transform group-hover:scale-110" />
                        <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-emerald-500 rounded-full border-2 border-background animate-pulse" />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-lg font-black tracking-tighter leading-none md:text-xl">
                            OPEN<span className="text-primary">CALCULATOR</span>
                        </h1>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60 mt-0.5">
                            Unified Tools
                        </span>
                    </div>
                </div>

                <ThemeSwitcher />
            </div>
        </header>
    );
}
