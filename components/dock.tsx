"use client"

import { useRef, useCallback, useEffect } from "react"
import { motion } from "framer-motion"
import {
    Terminal,
    User,
    Briefcase,
    Mail,
    Code2,
    LayoutGrid
} from "lucide-react"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface DockProps {
    items: {
        id: string
        label: string
        icon: React.ElementType
        isOpen: boolean
        isMinimized?: boolean
    }[]
    onItemClick: (id: string) => void
    onIconPositionsUpdate?: (positions: Record<string, { x: number; y: number }>) => void
}

export function Dock({ items, onItemClick, onIconPositionsUpdate }: DockProps) {
    const iconRefs = useRef<Record<string, HTMLButtonElement | null>>({})
    // Store callback in a ref to avoid re-triggering the useEffect
    const onPositionsUpdateRef = useRef(onIconPositionsUpdate)
    onPositionsUpdateRef.current = onIconPositionsUpdate

    // Stable item IDs for the ref-based lookup
    const itemIds = items.map(i => i.id)
    const itemIdsKey = itemIds.join(",")

    const updatePositions = useCallback(() => {
        const callback = onPositionsUpdateRef.current
        if (!callback) return
        const positions: Record<string, { x: number; y: number }> = {}
        for (const id of itemIds) {
            const el = iconRefs.current[id]
            if (el) {
                const rect = el.getBoundingClientRect()
                positions[id] = {
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                }
            }
        }
        callback(positions)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [itemIdsKey])

    // Update positions on mount and resize only
    useEffect(() => {
        // Small delay to ensure DOM layout is settled
        const timer = setTimeout(updatePositions, 50)
        window.addEventListener("resize", updatePositions)
        return () => {
            clearTimeout(timer)
            window.removeEventListener("resize", updatePositions)
        }
    }, [updatePositions])

    // Also update after the dock animation completes
    const handleDockAnimationComplete = useCallback(() => {
        updatePositions()
    }, [updatePositions])

    return (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                onAnimationComplete={handleDockAnimationComplete}
                className="flex items-end gap-2 px-4 py-3 bg-[color:var(--dock-bg)] backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl"
            >
                <TooltipProvider>
                    {items.map((item) => (
                        <Tooltip key={item.id}>
                            <TooltipTrigger asChild>
                                <motion.button
                                    ref={(el) => { iconRefs.current[item.id] = el }}
                                    data-dock-id={item.id}
                                    whileHover={{ scale: 1.2, y: -5 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => onItemClick(item.id)}
                                    className={cn(
                                        "relative w-12 h-12 flex items-center justify-center rounded-xl transition-colors",
                                        "bg-white/5 hover:bg-white/10 border border-white/5",
                                        item.isOpen && "bg-white/10 border-white/20 after:content-[''] after:absolute after:-bottom-2 after:w-1 after:h-1 after:bg-white after:rounded-full",
                                        item.isMinimized && "after:bg-yellow-400"
                                    )}
                                >
                                    <item.icon className="w-6 h-6 text-white" />
                                </motion.button>
                            </TooltipTrigger>
                            <TooltipContent sideOffset={10} className="bg-black/80 border-white/10 text-white backdrop-blur-md">
                                <p>{item.label}</p>
                            </TooltipContent>
                        </Tooltip>
                    ))}
                </TooltipProvider>
            </motion.div>
        </div>
    )
}
