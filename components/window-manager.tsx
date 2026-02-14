"use client"

import { useState, useRef, useEffect, useMemo, useCallback } from "react"
import { motion, useDragControls, AnimatePresence, useMotionValue } from "framer-motion"
import { X, Minus, Maximize2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface WindowProps {
    id: string
    title: string
    children: React.ReactNode
    isOpen: boolean
    isMinimized: boolean
    isMinimizing: boolean
    isActive: boolean
    onClose: () => void
    onMinimize: (rect?: DOMRect) => void
    onMinimizeComplete: () => void
    onFocus: () => void
    initialPosition?: { x: number; y: number }
    dockIconPosition?: { x: number; y: number }
    dockTargetOverride?: { x: number; y: number }
    windowRectOverride?: DOMRect
    onRef?: (el: HTMLDivElement | null) => void
}

// Multi-phase Genie animation keyframes
function getGenieExitAnimation(dockPos?: { x: number; y: number }, windowRect?: DOMRect) {
    let targetX = 0
    let targetY = 400

    if (dockPos && windowRect) {
        const windowAnchorX = windowRect.left + windowRect.width / 2
        const windowAnchorY = windowRect.top + windowRect.height
        targetX = dockPos.x - windowAnchorX
        targetY = dockPos.y - windowAnchorY
    }

    return {
        scaleX: [1, 0.85, 0.55, 0.15],
        scaleY: [1, 1.12, 1.35, 0.2],
        x: [0, targetX * 0.12, targetX * 0.6, targetX],
        y: [0, targetY * 0.18, targetY * 0.8, targetY],
        clipPath: [
            "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            "polygon(2% 0%, 98% 0%, 92% 100%, 8% 100%)",
            "polygon(14% 0%, 86% 0%, 68% 100%, 32% 100%)",
            "polygon(45% 0%, 55% 0%, 52% 100%, 48% 100%)"
        ],
        opacity: [1, 1, 0.85, 0],
        transition: {
            duration: 0.52,
            ease: [0.2, 0, 0.1, 1] as const,
            times: [0, 0.25, 0.7, 1],
        }
    }
}

function getGenieEnterAnimation(dockPos?: { x: number; y: number }, initialPos?: { x: number; y: number }) {
    let startX = 0
    let startY = 400

    if (dockPos && initialPos) {
        startX = dockPos.x - initialPos.x - 400
        startY = dockPos.y - initialPos.y - 300
    }

    return {
        initial: {
            scale: 0,
            x: startX,
            y: startY,
            opacity: 0,
            clipPath: "polygon(45% 0%, 55% 0%, 52% 100%, 48% 100%)",
        },
        animate: {
            scale: 1,
            x: 0,
            y: 0,
            opacity: 1,
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            transition: {
                duration: 0.35,
                ease: [0.16, 1, 0.3, 1] as const,
            }
        }
    }
}

export function Window({
    id,
    title,
    children,
    isOpen,
    isMinimized,
    isMinimizing,
    isActive,
    onClose,
    onMinimize,
    onMinimizeComplete,
    onFocus,
    initialPosition = { x: 50, y: 50 },
    dockIconPosition,
    dockTargetOverride,
    windowRectOverride,
    onRef,
}: WindowProps) {
    const dragControls = useDragControls()
    const [isMaximized, setIsMaximized] = useState(false)
    const [size, setSize] = useState({ width: 800, height: 600 })
    const windowRef = useRef<HTMLDivElement>(null)
    const windowRectRef = useRef<DOMRect | undefined>(undefined)
    const resizeStateRef = useRef<{
        dir: string
        startX: number
        startY: number
        startW: number
        startH: number
        startLeft: number
        startTop: number
    } | null>(null)
    const x = useMotionValue(initialPosition.x)
    const y = useMotionValue(initialPosition.y)
    // Use a ref instead of state to avoid re-render loops
    const isRestoringRef = useRef(false)
    const prevMinimizedRef = useRef(isMinimized)
    const prevBoundsRef = useRef<{ x: number; y: number; width: number; height: number } | null>(null)

    // Capture the window's position when it's about to minimize
    const handleMinimize = useCallback(() => {
        if (windowRef.current) {
            windowRectRef.current = windowRef.current.getBoundingClientRect()
        }
        onMinimize(windowRectRef.current)
    }, [onMinimize])

    // Track if we're restoring from minimized (ref-based, no re-render)
    useEffect(() => {
        if (prevMinimizedRef.current && !isMinimized && isOpen) {
            isRestoringRef.current = true
            const timer = setTimeout(() => { isRestoringRef.current = false }, 600)
            prevMinimizedRef.current = isMinimized
            return () => clearTimeout(timer)
        }
        prevMinimizedRef.current = isMinimized
    }, [isMinimized, isOpen])

    useEffect(() => {
        if (!windowRef.current) return
        const width = Math.min(window.innerWidth * 0.9, 800)
        const height = Math.min(window.innerHeight * 0.8, 600)
        setSize({ width, height })
    }, [])

    useEffect(() => {
        if (!isMaximized) return
        prevBoundsRef.current = {
            x: x.get(),
            y: y.get(),
            width: size.width,
            height: size.height,
        }
        x.set(0)
        y.set(0)
        setSize({ width: window.innerWidth, height: window.innerHeight })
    }, [isMaximized, size.height, size.width, x, y])

    const restoreFromMaximize = useCallback(() => {
        const prev = prevBoundsRef.current
        if (!prev) return
        x.set(prev.x)
        y.set(prev.y)
        setSize({ width: prev.width, height: prev.height })
        prevBoundsRef.current = null
    }, [x, y])

    const handleToggleMaximize = useCallback(() => {
        if (isMaximized) {
            setIsMaximized(false)
            restoreFromMaximize()
        } else {
            setIsMaximized(true)
        }
    }, [isMaximized, restoreFromMaximize])

    const handleResizeStart = useCallback((dir: string, e: React.PointerEvent) => {
        if (isMaximized) return
        e.preventDefault()
        e.stopPropagation()
        resizeStateRef.current = {
            dir,
            startX: e.clientX,
            startY: e.clientY,
            startW: size.width,
            startH: size.height,
            startLeft: x.get(),
            startTop: y.get(),
        }
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }, [isMaximized, size.height, size.width, x, y])

    const handleResizeMove = useCallback((e: PointerEvent) => {
        const state = resizeStateRef.current
        if (!state) return
        const dx = e.clientX - state.startX
        const dy = e.clientY - state.startY
        let nextW = state.startW
        let nextH = state.startH
        let nextX = state.startLeft
        let nextY = state.startTop

        if (state.dir.includes("e")) {
            nextW = state.startW + dx
        }
        if (state.dir.includes("s")) {
            nextH = state.startH + dy
        }
        if (state.dir.includes("w")) {
            nextW = state.startW - dx
            nextX = state.startLeft + dx
        }
        if (state.dir.includes("n")) {
            nextH = state.startH - dy
            nextY = state.startTop + dy
        }

        const minW = 420
        const minH = 300
        const maxW = window.innerWidth - 40
        const maxH = window.innerHeight - 40

        if (nextW < minW) {
            if (state.dir.includes("w")) nextX -= (minW - nextW)
            nextW = minW
        }
        if (nextH < minH) {
            if (state.dir.includes("n")) nextY -= (minH - nextH)
            nextH = minH
        }

        nextW = Math.min(nextW, maxW)
        nextH = Math.min(nextH, maxH)

        x.set(nextX)
        y.set(nextY)
        setSize({ width: nextW, height: nextH })
    }, [x, y])

    const handleResizeEnd = useCallback(() => {
        resizeStateRef.current = null
    }, [])

    useEffect(() => {
        window.addEventListener("pointermove", handleResizeMove)
        window.addEventListener("pointerup", handleResizeEnd)
        return () => {
            window.removeEventListener("pointermove", handleResizeMove)
            window.removeEventListener("pointerup", handleResizeEnd)
        }
    }, [handleResizeMove, handleResizeEnd])

    // Determine if the window should be shown
    const shouldShow = isOpen && (!isMinimized || isMinimizing)

    // Calculate exit animation based on dock icon position
    const exitAnimation = useMemo(
        () => getGenieExitAnimation(dockTargetOverride ?? dockIconPosition, windowRectOverride ?? windowRectRef.current),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [dockIconPosition, dockTargetOverride, windowRectOverride, isMinimizing, isMinimized]
    )

    // Calculate enter animation from dock
    const restoreAnimation = useMemo(
        () => getGenieEnterAnimation(dockIconPosition, initialPosition),
        [dockIconPosition, initialPosition]
    )

    // Determine if this mount is a restore
    const isRestoring = isRestoringRef.current

    const baseAnimate = {
        opacity: 1,
        scale: 1,
        x: isMaximized ? 0 : undefined,
        y: isMaximized ? 0 : undefined,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        width: isMaximized ? "100%" : size.width,
        height: isMaximized ? "100%" : size.height,
        borderRadius: isMaximized ? 0 : "12px",
        zIndex: isActive ? 50 : 10,
        transition: isRestoring && dockIconPosition
            ? restoreAnimation.animate.transition
            : undefined,
    }

    const minimizeAnimate = {
        opacity: 0,
        scale: 0.8,
        transition: {
            duration: 0.2,
            ease: [0.2, 0, 0.2, 1] as const,
        },
        zIndex: isActive ? 50 : 10,
    }

    const closeExit = {
        opacity: 0,
        scale: 0.8,
        transition: {
            duration: 0.2,
            ease: [0.2, 0, 0.2, 1] as const,
        },
    }

    const minimizeCompleteRef = useRef(false)

    useEffect(() => {
        if (!isMinimizing) minimizeCompleteRef.current = false
    }, [isMinimizing])

    return (
        <AnimatePresence>
            {shouldShow && (
                <motion.div
                    ref={(el) => {
                        windowRef.current = el
                        onRef?.(el)
                    }}
                    drag={!isMaximized}
                    dragControls={dragControls}
                    dragListener={false}
                    dragMomentum={false}
                    initial={
                        isRestoring && dockIconPosition
                            ? restoreAnimation.initial
                            : {
                                opacity: 0,
                                scale: 0.8,
                                x: initialPosition.x,
                                y: initialPosition.y,
                            }
                    }
                    animate={isMinimizing ? minimizeAnimate : baseAnimate}
                    exit={isMinimizing ? {} : closeExit}
                    onAnimationComplete={() => {
                        if (isMinimizing && !minimizeCompleteRef.current) {
                            minimizeCompleteRef.current = true
                            onMinimizeComplete()
                        }
                    }}
                    onPointerDown={onFocus}
                    className={cn(
                        "absolute flex flex-col bg-[color:var(--window-bg)] backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden transition-colors duration-200",
                        isActive ? "border-white/25 shadow-[0_0_45px_var(--accent-glow)]" : "border-white/5"
                    )}
                    style={{
                        x,
                        y,
                        transformOrigin: "bottom center",
                        perspective: "800px",
                        willChange: "transform, opacity, clip-path",
                    }}
                >
                    {/* Title Bar */}
                    <div
                        className="h-10 bg-white/5 border-b border-white/5 flex items-center justify-between px-4 select-none cursor-default"
                        onPointerDown={(e) => {
                            onFocus()
                            if (!isMaximized) dragControls.start(e)
                        }}
                        onDoubleClick={handleToggleMaximize}
                    >
                        <div className="flex items-center gap-2">
                            <div className="flex gap-1.5 group">
                                <button
                                    onClick={(e) => { e.stopPropagation(); onClose(); }}
                                    className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-colors"
                                >
                                    <X className="w-2 h-2 text-black/50 opacity-0 group-hover:opacity-100" />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleMinimize(); }}
                                    className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center transition-colors"
                                >
                                    <Minus className="w-2 h-2 text-black/50 opacity-0 group-hover:opacity-100" />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleToggleMaximize(); }}
                                    className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center transition-colors"
                                >
                                    <Maximize2 className="w-2 h-2 text-black/50 opacity-0 group-hover:opacity-100" />
                                </button>
                            </div>
                        </div>
                        <div className="text-sm font-medium text-white/50">{title}</div>
                        <div className="w-14" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-auto custom-scrollbar p-6 relative">
                        {children}
                    </div>

                    {!isMaximized && (
                        <>
                            <div
                                onPointerDown={(e) => handleResizeStart("n", e)}
                                className="absolute top-0 left-3 right-3 h-2 cursor-n-resize"
                            />
                            <div
                                onPointerDown={(e) => handleResizeStart("s", e)}
                                className="absolute bottom-0 left-3 right-3 h-2 cursor-s-resize"
                            />
                            <div
                                onPointerDown={(e) => handleResizeStart("w", e)}
                                className="absolute left-0 top-3 bottom-3 w-2 cursor-w-resize"
                            />
                            <div
                                onPointerDown={(e) => handleResizeStart("e", e)}
                                className="absolute right-0 top-3 bottom-3 w-2 cursor-e-resize"
                            />
                            <div
                                onPointerDown={(e) => handleResizeStart("nw", e)}
                                className="absolute left-0 top-0 w-3 h-3 cursor-nw-resize"
                            />
                            <div
                                onPointerDown={(e) => handleResizeStart("ne", e)}
                                className="absolute right-0 top-0 w-3 h-3 cursor-ne-resize"
                            />
                            <div
                                onPointerDown={(e) => handleResizeStart("sw", e)}
                                className="absolute left-0 bottom-0 w-3 h-3 cursor-sw-resize"
                            />
                            <div
                                onPointerDown={(e) => handleResizeStart("se", e)}
                                className="absolute right-0 bottom-0 w-3 h-3 cursor-se-resize"
                            />
                        </>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    )
}
