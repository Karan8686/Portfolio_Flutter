"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface TerminalProps {
    onCommand?: (command: string) => void
}

export function Terminal({ onCommand }: TerminalProps) {
    const [history, setHistory] = useState<string[]>([
        "Welcome to PortfolioOS v1.0.0",
        "Type 'help' for a list of available commands.",
    ])
    const [input, setInput] = useState("")
    const bottomRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [history])

    const handleCommand = (cmd: string) => {
        const cleanCmd = cmd.trim().toLowerCase()

        let response = ""
        switch (cleanCmd) {
            case "help":
                response = `Available commands:
  - about:    Display profile information
  - projects: List featured projects
  - contact:  Show contact details
  - cv:       Download Resume/CV
  - clear:    Clear the terminal
  - whoami:   Display current user`
                break
            case "about":
                response = "User: Karan Palav\nRole: Flutter Developer\nStatus: Open to Work"
                if (onCommand) onCommand("about")
                break
            case "projects":
                response = "Opening Projects folder...\n- Lions Gyms\n- Food Delivery App\n- Car Rental Manager"
                if (onCommand) onCommand("projects")
                break
            case "contact":
                response = "Email: kpalav098@gmail.com\nTwitter: @karan_palav"
                if (onCommand) onCommand("contact")
                break
            case "cv":
            case "resume":
                response = "Opening resume in browser..."
                if (onCommand) onCommand("resume")
                break
            case "clear":
                setHistory([])
                return
            case "whoami":
                response = "visitor@portfolio-os"
                break
            case "sudo":
                response = "Permission denied: You are not root."
                break
            default:
                response = `Command not found: ${cleanCmd}. Type 'help' for available commands.`
        }

        setHistory((prev) => [...prev, `visitor@portfolio:~$ ${cmd}`, response])
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleCommand(input)
            setInput("")
        }
    }

    return (
        <div className="h-full bg-black/90 font-mono text-sm p-4 text-green-400 overflow-hidden flex flex-col">
            <div className="flex-1 overflow-auto custom-scrollbar space-y-1">
                {history.map((line, i) => (
                    <div key={i} className="whitespace-pre-wrap">{line}</div>
                ))}
                <div ref={bottomRef} />
            </div>
            <div className="flex items-center gap-2 mt-2">
                <span className="text-blue-400">visitor@portfolio:~$</span>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent border-none outline-none text-green-400 focus:ring-0"
                    autoFocus
                />
            </div>
        </div>
    )
}
