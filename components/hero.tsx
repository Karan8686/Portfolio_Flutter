"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background px-4 py-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] animate-float opacity-50" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-float animation-delay-2000 opacity-50" />
      </div>

      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex glass px-4 py-2 rounded-full text-blue-400 font-medium text-sm tracking-wide"
          >
            Open to Work
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold tracking-tight leading-tight"
            >
              Building Digital <br />
              <span className="text-gradient-primary">Experiences</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              I'm a passionate Full Stack Developer specializing in building exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-primary/25"
            >
              View My Work
              <ArrowDown className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="glass hover:bg-white/10 text-lg px-8 py-6 rounded-full border-white/10 transition-all duration-300"
            >
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex gap-6 justify-center lg:justify-start pt-4"
          >
            {[
              { icon: Github, href: "https://github.com/Karan8686" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/karan-palav-88557124b" },
              { icon: Mail, href: "mailto:kpalav098@gmail.com" }
            ].map((social, index) => (
              <Link
                key={index}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-300 transform hover:scale-110"
              >
                <social.icon className="w-8 h-8" />
              </Link>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative lg:h-[600px] flex items-center justify-center select-none pointer-events-none"
        >
          {/* Decorative Circles */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] border border-white/5 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          </div>

          {/* Main Content can go here, e.g., 3D element or specific image composition */}
          <div className="relative glass p-6 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl">
            <div className="relative w-64 h-64 md:w-80 md:h-80 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full overflow-hidden">
              <Image
                src="/images/portfolio-avatar.png"
                alt="Avatar"
                fill
                className="object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

