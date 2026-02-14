"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import {
    Palette,
    User,
    Cpu,
    Sparkles,
    Settings,
    Wifi,
    Bluetooth,
    BatteryCharging,
    Shield,
    Monitor,
    Dock,
    Globe,
    Search,
    Folder,
    Image,
    Sun,
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface DesktopThemeOption {
    id: string
    name: string
    description: string
    wallpaperClass?: string
    wallpaperUrl?: string
    windowBg: string
    dockBg: string
    accent: string
    accentGlow: string
}

interface SettingsProps {
    themeId: string
    themes: DesktopThemeOption[]
    onThemeChange: (id: string) => void
}

export function SettingsApp({ themeId, themes, onThemeChange }: SettingsProps) {
    const [activeSection, setActiveSection] = useState<"appearance" | "about" | "software">("appearance")

    const aboutHighlights = [
        "Flutter developer focused on polished UI/UX",
        "Real-time apps with Firebase + REST APIs",
        "3 major projects delivered end-to-end",
        "Performance-first and clean architecture",
    ]

    const softwareStack = [
        { name: "VS Code", role: "Daily editor", vibe: "Extensions + snippets heavy" },
        { name: "Android Studio", role: "Device lab", vibe: "Builds + profiling" },
        { name: "Figma", role: "Design system", vibe: "UI kits + prototypes" },
        { name: "Postman", role: "API workflow", vibe: "Tests + mock data" },
        { name: "GitHub", role: "Source control", vibe: "PRs + CI checks" },
        { name: "Notion", role: "Project brain", vibe: "Specs + milestones" },
    ]

    const navItems = useMemo(
        () => [
            { id: "appearance", label: "Appearance", icon: Palette },
            { id: "about", label: "About", icon: User },
            { id: "software", label: "Software", icon: Cpu },
        ],
        []
    )

    const systemItems = [
        { label: "Wi-Fi", icon: Wifi },
        { label: "Bluetooth", icon: Bluetooth },
        { label: "Network", icon: Globe },
        { label: "Energy", icon: BatteryCharging },
        { label: "General", icon: Settings },
        { label: "Accessibility", icon: Shield },
        { label: "Desktop & Dock", icon: Dock },
        { label: "Displays", icon: Monitor },
    ]

    return (
        <div className="h-full w-full overflow-hidden bg-background relative">
            <div className="absolute top-10 right-10 w-[420px] h-[420px] bg-white/5 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative z-10 h-full min-h-0 grid grid-cols-[260px_1fr]">
                <aside className="h-full min-h-0 overflow-y-auto custom-scrollbar border-r border-white/10 bg-white/5 backdrop-blur-xl p-4">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                            <Settings className="w-5 h-5 text-white/80" />
                        </div>
                        <div>
                            <div className="text-sm font-semibold">System Settings</div>
                            <div className="text-xs text-muted-foreground">Karan Palav</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/10 text-xs text-white/70 mb-4">
                        <Search className="w-3.5 h-3.5" />
                        Search
                    </div>

                    <div className="space-y-3 text-sm">
                        <div className="text-xs uppercase tracking-widest text-white/40">Favorites</div>
                        {navItems.map((item) => {
                            const active = item.id === activeSection
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveSection(item.id as typeof activeSection)}
                                    className={cn(
                                        "w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors",
                                        active ? "bg-blue-600 text-white shadow-lg" : "hover:bg-white/10 text-white/80"
                                    )}
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.label}
                                </button>
                            )
                        })}
                    </div>

                    <div className="mt-6 space-y-3 text-sm">
                        <div className="text-xs uppercase tracking-widest text-white/40">System</div>
                        {systemItems.map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center gap-3 px-3 py-2 rounded-xl text-white/60"
                            >
                                <item.icon className="w-4 h-4" />
                                {item.label}
                            </div>
                        ))}
                    </div>
                </aside>

                <main className="h-full min-h-0 overflow-y-auto custom-scrollbar p-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="flex items-center justify-between mb-6"
                    >
                        <div>
                            <h2 className="text-2xl font-semibold capitalize">{activeSection}</h2>
                            <p className="text-muted-foreground text-sm">
                                {activeSection === "appearance"
                                    ? "Customize colors, accents, and window tinting."
                                    : activeSection === "about"
                                        ? "A quick snapshot of who I am and how I work."
                                        : "The tools I use to design, build, and ship."}
                            </p>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Sparkles className="w-4 h-4 text-primary" />
                            Theme: {themes.find(t => t.id === themeId)?.name ?? "Default"}
                        </div>
                    </motion.div>

                    {activeSection === "appearance" && (
                        <div className="space-y-6">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
                                <div className="text-xs uppercase tracking-widest text-white/50">Wallpapers</div>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {themes.map((theme) => {
                                        const selected = theme.id === themeId
                                        return (
                                            <button
                                                key={theme.id}
                                                onClick={() => onThemeChange(theme.id)}
                                                className={cn(
                                                    "group rounded-2xl border overflow-hidden text-left transition-all",
                                                    selected
                                                        ? "border-white/40 shadow-2xl"
                                                        : "border-white/10 hover:border-white/30"
                                                )}
                                            >
                                                <div
                                                    className={cn("h-28 w-full", theme.wallpaperClass)}
                                                    style={theme.wallpaperUrl ? { backgroundImage: `url(${theme.wallpaperUrl})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
                                                />
                                                <div className="p-3 bg-black/40 backdrop-blur-lg">
                                                    <div className="text-sm font-semibold">{theme.name}</div>
                                                    <div className="text-xs text-white/60">{theme.description}</div>
                                                </div>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
                                <div className="text-xs uppercase tracking-widest text-white/50">Theme</div>
                                <div className="flex flex-wrap items-center gap-3">
                                    {themes.map((theme) => {
                                        const selected = theme.id === themeId
                                        return (
                                            <button
                                                key={theme.id}
                                                onClick={() => onThemeChange(theme.id)}
                                                className={cn(
                                                    "flex items-center gap-3 rounded-full border px-2 py-1.5 transition-colors",
                                                    selected ? "border-white/30 bg-white/10" : "border-white/10 bg-white/5 hover:bg-white/10"
                                                )}
                                            >
                                                <span
                                                    className={cn("h-7 w-7 rounded-full border border-white/20 overflow-hidden", theme.wallpaperClass)}
                                                    style={theme.wallpaperUrl ? { backgroundImage: `url(${theme.wallpaperUrl})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
                                                />
                                                <span className="text-sm">{theme.name}</span>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
                                <div className="text-xs uppercase tracking-widest text-white/50">Colour</div>
                                <div className="flex items-center gap-3">
                                    {themes.map((theme) => {
                                        const selected = theme.id === themeId
                                        return (
                                            <button
                                                key={theme.id}
                                                onClick={() => onThemeChange(theme.id)}
                                                className={cn(
                                                    "h-9 w-9 rounded-full border-2 transition-all",
                                                    selected ? "border-white/80 scale-110" : "border-white/30 hover:scale-105"
                                                )}
                                                style={{ background: theme.accent }}
                                                aria-label={theme.name}
                                            />
                                        )
                                    })}
                                    <button className="h-9 w-9 rounded-full border-2 border-white/30 bg-gradient-to-tr from-pink-500 via-yellow-500 to-blue-500" aria-label="Multicolor" />
                                </div>
                                <div className="flex items-center justify-between text-sm text-muted-foreground">
                                    <span>Text highlight colour</span>
                                    <span>Automatic</span>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
                                <div className="text-xs uppercase tracking-widest text-white/50">Icon & widget style</div>
                                <div className="flex items-center gap-4">
                                    {["Default", "Dark", "Clear", "Tinted"].map((label, index) => (
                                        <div key={label} className="text-center space-y-2">
                                            <div
                                                className={cn(
                                                    "h-12 w-12 rounded-xl border border-white/10 bg-white/10 flex items-center justify-center",
                                                    index === 1 && "bg-white/20"
                                                )}
                                            >
                                                <Image className="w-5 h-5 text-white/70" />
                                            </div>
                                            <div className="text-xs text-white/60">{label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
                                <div className="text-xs uppercase tracking-widest text-white/50">Windows</div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-white/80">Tint window background with wallpaper colour</span>
                                    <div className="h-6 w-11 rounded-full bg-blue-500 relative">
                                        <div className="h-5 w-5 rounded-full bg-white absolute right-0.5 top-0.5" />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-white/80">Show scroll bars</span>
                                    <span className="text-xs text-muted-foreground">Automatically</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === "about" && (
                        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6">
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
                                <div className="text-xs uppercase tracking-widest text-white/50">Role</div>
                                <div className="text-2xl font-semibold">Flutter Developer</div>
                                <p className="text-sm text-muted-foreground">
                                    Building mobile-first experiences with a focus on clean architecture and smooth UX.
                                </p>
                                <div className="grid gap-3">
                                    {aboutHighlights.map((item, i) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <div className="mt-2 h-2 w-2 rounded-full bg-primary" />
                                            <p className="text-sm text-muted-foreground">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
                                <div className="text-xs uppercase tracking-widest text-white/50">Snapshot</div>
                                <div className="flex items-center justify-between rounded-2xl bg-white/5 border border-white/10 p-4">
                                    <div>
                                        <div className="text-xs uppercase tracking-widest text-muted-foreground">Projects</div>
                                        <div className="text-2xl font-semibold">3 Major</div>
                                    </div>
                                    <Badge className="bg-white/20 text-white">Delivered</Badge>
                                </div>
                                <div className="flex items-center justify-between rounded-2xl bg-white/5 border border-white/10 p-4">
                                    <div>
                                        <div className="text-xs uppercase tracking-widest text-muted-foreground">Specialty</div>
                                        <div className="text-lg font-semibold">Realtime + Maps</div>
                                    </div>
                                    <Badge className="bg-white/20 text-white">Core</Badge>
                                </div>
                                <div className="flex items-center justify-between rounded-2xl bg-white/5 border border-white/10 p-4">
                                    <div>
                                        <div className="text-xs uppercase tracking-widest text-muted-foreground">Focus</div>
                                        <div className="text-lg font-semibold">Clean Code</div>
                                    </div>
                                    <Badge className="bg-white/20 text-white">Always</Badge>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeSection === "software" && (
                        <div className="grid md:grid-cols-2 gap-5">
                            {softwareStack.map((tool) => (
                                <div key={tool.name} className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-2">
                                    <div className="flex items-center justify-between">
                                        <div className="text-lg font-semibold">{tool.name}</div>
                                        <Badge className="bg-white/20 text-white">{tool.role}</Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{tool.vibe}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}
