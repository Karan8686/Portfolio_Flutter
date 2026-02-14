"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Smartphone, Code, Database, Zap } from "lucide-react"

export function About() {
  const highlights = [
    {
      icon: <Smartphone className="w-8 h-8 text-blue-400" />,
      title: "Mobile-First",
      description: "Responsive, user-friendly mobile applications",
    },
    {
      icon: <Code className="w-8 h-8 text-purple-400" />,
      title: "Clean Code",
      description: "Maintainable, scalable code following best practices",
    },
    {
      icon: <Database className="w-8 h-8 text-pink-400" />,
      title: "Backend",
      description: "Firebase, REST APIs, and real-time data sync",
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: "Performance",
      description: "Optimized for speed, efficiency, and smooth UX",
    },
  ]

  return (
    <div className="h-full w-full overflow-y-auto custom-scrollbar p-6 bg-background relative">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            About <span className="text-gradient-primary">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            I'm a passionate Flutter developer with expertise in creating high-quality mobile applications with real-time features, advanced integrations, and beautiful UI/UX design.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full glass-card border-none text-center">
                <CardContent className="p-6 flex flex-col items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-full">{item.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-3xl border border-white/10"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold">My Development Journey</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                As a fresh Flutter developer, I've successfully delivered 3 major projects including a comprehensive food delivery platform, advanced car rental management system, and business communication app with real-time capabilities.
              </p>

              <div className="space-y-4">
                {[
                  "Fresh Flutter developer with strong foundation",
                  "Successfully delivered 3 major projects",
                  "Expert in Firebase and real-time applications",
                  "Passionate about clean code and best practices"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6">Core Competencies</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "Flutter",
                  "Dart",
                  "Firebase",
                  "REST APIs",
                  "State Management",
                  "UI/UX Design",
                  "Google Maps",
                  "Push Notifications",
                  "Real-time Database",
                  "Authentication",
                  "Payment Integration",
                  "App Store Deployment",
                ].map((skill, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="py-1.5 px-3 glass hover:bg-white/10 transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
