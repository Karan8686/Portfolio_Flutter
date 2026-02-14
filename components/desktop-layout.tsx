"use client"

import { useState, useCallback, useRef, useMemo, useEffect } from "react"
import { Dock } from "@/components/dock"
import { Window } from "@/components/window-manager"
import { Browser } from "@/components/browser"
import { Terminal } from "@/components/terminal"
import { About } from "@/components/about"
import { Projects } from "@/components/projects"
import { Contact } from "@/components/contact"
import { SettingsApp, type DesktopThemeOption } from "@/components/settings"
import {
    Terminal as TerminalIcon,
    User,
    Briefcase,
    Mail,
    Gamepad2,
    Chrome,
    Settings
} from "lucide-react"
import { cn } from "@/lib/utils"

interface WindowState {
    id: string
    title: string
    isOpen: boolean
    isMinimized: boolean
    isMinimizing: boolean
    icon: React.ElementType
    component: React.ReactNode
}

export function DesktopLayout() {
    const themes: DesktopThemeOption[] = useMemo(() => ([
        {
            id: "midnight",
            name: "Midnight Bloom",
            description: "Deep violet glow with a subtle nebula haze.",
            wallpaperClass: "bg-gradient-to-br from-[#0b0f1f] via-[#2b145c] to-[#5a189a]",
            windowBg: "rgba(10, 10, 12, 0.82)",
            dockBg: "rgba(10, 10, 12, 0.55)",
            accent: "#8b5cf6",
            accentGlow: "rgba(139, 92, 246, 0.35)",
        },
        {
            id: "aurora",
            name: "Aurora Drift",
            description: "Cold greens and blues with soft aurora flow.",
            wallpaperClass: "bg-gradient-to-br from-[#081a1c] via-[#0b4d4b] to-[#2dd4bf]",
            windowBg: "rgba(5, 16, 18, 0.82)",
            dockBg: "rgba(5, 16, 18, 0.55)",
            accent: "#22d3ee",
            accentGlow: "rgba(34, 211, 238, 0.35)",
        },
        {
            id: "sunset",
            name: "Sunset Circuit",
            description: "Warm ambers with a cinematic fade.",
            wallpaperClass: "bg-gradient-to-br from-[#1a0b1c] via-[#7f1d1d] to-[#f97316]",
            windowBg: "rgba(22, 9, 14, 0.82)",
            dockBg: "rgba(22, 9, 14, 0.55)",
            accent: "#f97316",
            accentGlow: "rgba(249, 115, 22, 0.35)",
        },
        {
            id: "mono",
            name: "Mono Quartz",
            description: "Minimal graphite tones with crisp contrast.",
            wallpaperClass: "bg-gradient-to-br from-[#0f0f0f] via-[#1c1c1e] to-[#3f3f46]",
            windowBg: "rgba(12, 12, 13, 0.85)",
            dockBg: "rgba(12, 12, 13, 0.6)",
            accent: "#e5e7eb",
            accentGlow: "rgba(229, 231, 235, 0.25)",
        },
        {
            id: "wall-1",
            name: "Coder Fuel",
            description: "Monochrome desk energy.",
            wallpaperUrl: "/wallpapers/wall1.png",
            windowBg: "rgba(12, 12, 13, 0.86)",
            dockBg: "rgba(12, 12, 13, 0.6)",
            accent: "#f97316",
            accentGlow: "rgba(249, 115, 22, 0.35)",
        },
        {
            id: "wall-2",
            name: "Cloud Servers",
            description: "Minimal humor, max contrast.",
            wallpaperUrl: "/wallpapers/wall2.png",
            windowBg: "rgba(12, 12, 13, 0.86)",
            dockBg: "rgba(12, 12, 13, 0.6)",
            accent: "#60a5fa",
            accentGlow: "rgba(96, 165, 250, 0.35)",
        },
    ]), [])

    const [themeId, setThemeId] = useState<string>(themes[0]?.id ?? "midnight")
    const activeTheme = themes.find((t) => t.id === themeId) ?? themes[0]

    const [activeId, setActiveId] = useState<string | null>(null)
    const [dockIconPositions, setDockIconPositions] = useState<Record<string, { x: number; y: number }>>({})
    const windowRefs = useRef<Record<string, HTMLDivElement | null>>({})
    const windowRectsRef = useRef<Record<string, DOMRect | undefined>>({})
    const dockTargetsRef = useRef<Record<string, { x: number; y: number } | undefined>>({})
    const [windows, setWindows] = useState<WindowState[]>([
        { id: "about", title: "About Me", isOpen: true, isMinimized: false, isMinimizing: false, icon: User, component: <About /> },
        { id: "projects", title: "Projects", isOpen: false, isMinimized: false, isMinimizing: false, icon: Briefcase, component: <Projects /> },
        { id: "contact", title: "Contact", isOpen: false, isMinimized: false, isMinimizing: false, icon: Mail, component: <Contact /> },
        { id: "terminal", title: "Terminal", isOpen: true, isMinimized: false, isMinimizing: false, icon: TerminalIcon, component: <Terminal onCommand={(cmd) => handleCommandFromTerminal(cmd)} /> },
        { id: "resume", title: "Chrome", isOpen: false, isMinimized: false, isMinimizing: false, icon: Chrome, component: <Browser /> },
        { id: "settings", title: "System Settings", isOpen: false, isMinimized: false, isMinimizing: false, icon: Settings, component: <SettingsApp themeId={themeId} themes={themes} onThemeChange={setThemeId} /> },
    ])

    useEffect(() => {
        setWindows((prev) =>
            prev.map((win) =>
                win.id === "settings"
                    ? { ...win, component: <SettingsApp themeId={themeId} themes={themes} onThemeChange={setThemeId} /> }
                    : win
            )
        )
    }, [themeId, themes])

    const handleCommandFromTerminal = (cmd: string) => {
        if (cmd === "about") openWindow("about")
        if (cmd === "projects") openWindow("projects")
        if (cmd === "contact") openWindow("contact")
        if (cmd === "resume") openWindow("resume")
    }

    const openWindow = (id: string) => {
        windowRectsRef.current[id] = undefined
        dockTargetsRef.current[id] = undefined
        setWindows((prev) =>
            prev.map((w) => (w.id === id ? { ...w, isOpen: true, isMinimized: false, isMinimizing: false } : w))
        )
        setActiveId(id)
    }

    const ensureDockPosition = (id: string) => {
        if (dockIconPositions[id]) return dockIconPositions[id]
        const el = document.querySelector(`[data-dock-id="${id}"]`) as HTMLElement | null
        if (!el) return
        const rect = el.getBoundingClientRect()
        const pos = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        setDockIconPositions((prev) => ({ ...prev, [id]: pos }))
        return pos
    }

    const closeWindow = (id: string) => {
        windowRectsRef.current[id] = undefined
        dockTargetsRef.current[id] = undefined
        setWindows((prev) =>
            prev.map((w) => (w.id === id ? { ...w, isOpen: false, isMinimized: false, isMinimizing: false } : w))
        )
    }

    const minimizeWindow = (id: string, rect?: DOMRect) => {
        const dockTarget = ensureDockPosition(id)
        if (dockTarget) {
            dockTargetsRef.current[id] = dockTarget
        }
        if (rect) {
            windowRectsRef.current[id] = rect
        }
        setWindows((prev) =>
            prev.map((w) => (w.id === id ? { ...w, isMinimizing: true } : w))
        )
        // If this was the active window, clear active
        if (activeId === id) {
            setActiveId(null)
        }
    }

    const finalizeMinimize = (id: string) => {
        setWindows((prev) =>
            prev.map((w) => (w.id === id ? { ...w, isMinimized: true, isMinimizing: false } : w))
        )
    }

    const restoreWindow = (id: string) => {
        windowRectsRef.current[id] = undefined
        dockTargetsRef.current[id] = undefined
        setWindows((prev) =>
            prev.map((w) => (w.id === id ? { ...w, isMinimized: false, isMinimizing: false } : w))
        )
        setActiveId(id)
    }

    const toggleWindow = (id: string) => {
        const win = windows.find((w) => w.id === id)
        if (!win) return

        if (win.isOpen && win.isMinimized) {
            // Restore from minimized state
            restoreWindow(id)
        } else if (win.isOpen && activeId === id) {
            // Active window clicked again — minimize it
            const rect = windowRefs.current[id]?.getBoundingClientRect()
            minimizeWindow(id, rect)
        } else if (win.isOpen) {
            // Window is open but not active — bring to front
            setActiveId(id)
        } else {
            // Window is closed — open it
            openWindow(id)
        }
    }

    const handleIconPositionsUpdate = useCallback((positions: Record<string, { x: number; y: number }>) => {
        setDockIconPositions(positions)
    }, [])

    return (
        <div
            className={cn(
                "relative w-full h-screen overflow-hidden",
                activeTheme?.wallpaperClass
            )}
            style={{
                backgroundImage: activeTheme?.wallpaperUrl ? `url(${activeTheme.wallpaperUrl})` : undefined,
                backgroundSize: activeTheme?.wallpaperUrl ? "cover" : undefined,
                backgroundPosition: activeTheme?.wallpaperUrl ? "center" : undefined,
                ["--window-bg" as string]: activeTheme?.windowBg,
                ["--dock-bg" as string]: activeTheme?.dockBg,
                ["--accent-glow" as string]: activeTheme?.accentGlow,
            }}
        >
            {/* Background Overlay with animated mesh gradient effect */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

            {/* Windows Container */}
            <div className="relative z-10 w-full h-full">
                {windows.map((win) => (
                    <Window
                        key={win.id}
                        id={win.id}
                        title={win.title}
                        isOpen={win.isOpen}
                        isMinimized={win.isMinimized}
                        isMinimizing={win.isMinimizing}
                        isActive={activeId === win.id}
                        onClose={() => closeWindow(win.id)}
                        onMinimize={(rect) => minimizeWindow(win.id, rect)}
                        onMinimizeComplete={() => finalizeMinimize(win.id)}
                        onFocus={() => setActiveId(win.id)}
                        initialPosition={{ x: 50 + Math.random() * 50, y: 50 + Math.random() * 50 }}
                        dockIconPosition={dockIconPositions[win.id]}
                        dockTargetOverride={dockTargetsRef.current[win.id]}
                        windowRectOverride={windowRectsRef.current[win.id]}
                        onRef={(el) => { windowRefs.current[win.id] = el }}
                    >
                        {win.component}
                    </Window>
                ))}
            </div>

            {/* Dock */}
            <Dock
                items={windows.map(w => ({
                    id: w.id,
                    label: w.title,
                    icon: w.icon,
                    isOpen: w.isOpen,
                    isMinimized: w.isMinimized,
                }))}
                onItemClick={toggleWindow}
                onIconPositionsUpdate={handleIconPositionsUpdate}
            />
        </div>
    )
}
