"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Github, Download, ExternalLink } from "lucide-react"
import { ModernPhoneCarousel } from "@/components/modern-phone-carousel"
import Link from "next/link"

export function Projects() {
  const projects = [
    {
      title: "Lions Gyms",
      description:
        "A comprehensive gym membership management application with Google Sheets integration for seamless data synchronization. Features member tracking, payment management, and automated renewal system.",
      images: [
        "/images/lions-gyms-4.png",
        "/images/lions-gyms-1.png",
      ],
      technologies: ["Flutter", "Google Sheets API", "Local DB", "Notifications"],
      features: ["Cloud Integration", "Member Tracking", "Renewal System"],
      type: "Client Project",
      status: "Completed",
      isPrivate: true,
    },
    {
      title: "Food Delivery App",
      description:
        "Full-featured food delivery platform with real-time tracking, payment integration, and advanced search. Built with Flutter and Firebase.",
      images: [
        "/images/food-delivery-hero.png",
        "/images/food-delivery-1.png",
      ],
      technologies: ["Flutter", "Firebase", "Google Maps", "Stripe"],
      features: ["Real-time Tracking", "Order Management", "Push Notifications"],
      type: "Personal Project",
      status: "Completed",
      githubUrl: "https://github.com/Karan8686/Bachlores-Kitchen",
      apkUrl: "https://github.com/Karan8686/Bachlores-Kitchen/releases/download/V1.0.0/app-release.apk",
      hasApk: true,
    },
    {
      title: "Car Rental Manager",
      description:
        "Professional car rental management system with admin dashboard, inventory management, and booking workflows.",
      images: [
        "/images/car-rental-hero.png",
        "/images/car-rental-1.png",
      ],
      technologies: ["Flutter", "REST API", "Admin Panel", "Analytics"],
      features: ["Inventory Management", "Booking System", "Multi-outlet"],
      type: "Client Project",
      status: "Revamped",
      isPrivate: true,
    },
  ]

  const packages = [
    {
      name: "adaptive_image_loader",
      description: "A powerful Flutter package for adaptive and efficient image loading with caching and optimization.",
      url: "https://pub.dev/packages/adaptive_image_loader",
      tags: ["Flutter", "Image", "Cache"]
    }
  ]

  return (
    <div className="h-full w-full overflow-y-auto custom-scrollbar p-6 bg-background relative">
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20 space-y-4"
        >
          <Badge variant="outline" className="py-1.5 px-4 text-sm border-primary/20 bg-primary/5 text-primary">
            Portfolio
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Featured <span className="text-gradient-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of my recent work, featuring complex state management and beautiful UI integrations.
          </p>
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col gap-12 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
            >
              {/* Visual Side */}
              <div className="lg:w-1/2">
                <ModernPhoneCarousel images={project.images} title={project.title} />
              </div>

              {/* Content Side */}
              <div className="lg:w-1/2 flex flex-col justify-center space-y-6">
                <div className="flex flex-wrap gap-2 text-sm font-medium">
                  <span className="text-primary">{project.type}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{project.status}</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold">{project.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Key Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" className="glass bg-white/5 hover:bg-white/10">{tech}</Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-4">
                  {!project.isPrivate && project.githubUrl && (
                    <Button asChild variant="outline" className="gap-2">
                      <Link href={project.githubUrl} target="_blank">
                        <Github className="w-4 h-4" /> Code
                      </Link>
                    </Button>
                  )}
                  {project.hasApk && project.apkUrl && (
                    <Button asChild className="gap-2">
                      <Link href={project.apkUrl} target="_blank">
                        <Download className="w-4 h-4" /> Download APK
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Open Source Section */}
        <div className="mt-32">
          <h3 className="text-3xl font-bold text-center mb-12">Open Source Contributions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {packages.map((pkg, i) => (
              <Link key={i} href={pkg.url} target="_blank">
                <Card className="glass-card h-full border-none p-6 hover:scale-[1.02] transition-transform">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-xl font-bold mb-2">{pkg.name}</h4>
                      <p className="text-muted-foreground">{pkg.description}</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex gap-2">
                    {pkg.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-secondary/50">{tag}</Badge>
                    ))}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
