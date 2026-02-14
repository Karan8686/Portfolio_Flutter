"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Skills() {
  const skillCategories = [
    {
      title: "Mobile Development",
      skills: ["Flutter", "Dart", "Android (Kotlin)", "iOS (Swift)", "React Native"],
      className: "md:col-span-2",
    },
    {
      title: "Backend & Cloud",
      skills: ["Firebase", "Node.js", "Express", "Supabase", "REST APIs", "GraphQL"],
      className: "md:col-span-1",
    },
    {
      title: "Frontend Web",
      skills: ["React", "Next.js", "Tailwind CSS", "TypeScript", "HTML5", "CSS3"],
      className: "md:col-span-1",
    },
    {
      title: "Tools & DevOps",
      skills: ["Git", "GitHub Actions", "Docker", "Figma", "VS Code", "Android Studio"],
      className: "md:col-span-2",
    },
  ]

  const achievements = [
    { number: "3+", label: "Years Experience" },
    { number: "10+", label: "Projects Delivered" },
    { number: "5+", label: "Happy Clients" },
    { number: "99%", label: "Code Quality" },
  ]

  return (
    <section id="skills" className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Technical <span className="text-gradient-primary">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A curated set of technologies and tools I use to build scalable and performant applications.
          </p>
        </motion.div>

        {/* Categories Bento Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`${category.className}`}
            >
              <Card className="h-full glass-card border-none">
                <CardHeader>
                  <CardTitle className="text-xl font-bold">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="py-1.5 px-3 bg-secondary/50 hover:bg-secondary cursor-default transition-colors text-sm font-normal"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center glass-card border-none py-8">
                <CardContent className="p-0">
                  <div className="text-4xl md:text-5xl font-bold text-gradient-primary mb-2">
                    {achievement.number}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground font-medium">
                    {achievement.label}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

