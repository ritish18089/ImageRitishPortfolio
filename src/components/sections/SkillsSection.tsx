"use client";

import { motion } from "framer-motion";
import { Code2, Layout, Server, Database, BrainCircuit, Cloud, Wrench, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { skillsData } from "@/data/skills";
import type { LucideIcon } from "lucide-react";

// Explicit icon mapping to ensure bundler compatibility
const iconMap: Record<string, LucideIcon> = {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Cloud,
  Wrench,
  Users,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* Animated gradient orbs for premium tech feel */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] opacity-20 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] opacity-20 bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={cardVariants}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-outfit text-foreground">
            Technical <span className="text-primary">Arsenal</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A comprehensive overview of the tools, languages, and frameworks I leverage to build enterprise-grade applications.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {skillsData.map((category) => {
            const Icon = iconMap[category.iconName] || Code2;
            
            return (
              <motion.div key={category.id} variants={cardVariants} className="group relative">
                {/* Gradient border effect on hover */}
                <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-br from-primary/50 to-indigo-500/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <Card className="relative h-full bg-background/80 backdrop-blur-xl border-border group-hover:border-transparent transition-all duration-300 flex flex-col group-hover:-translate-y-1">
                  <CardHeader className="pb-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-outfit">{category.title}</CardTitle>
                    <CardDescription className="text-sm mt-1 leading-relaxed">
                      {category.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto pt-2">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Tooltip key={skill.name}>
                          <TooltipTrigger>
                            <Badge
                              variant="secondary"
                              className="px-3 py-1 bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-colors cursor-help border border-border/50"
                            >
                              {skill.name}
                            </Badge>
                          </TooltipTrigger>
                          <TooltipContent className="bg-popover text-popover-foreground border-border shadow-lg">
                            <div className="flex flex-col gap-1 text-xs">
                              <span className="font-semibold text-primary">{skill.level}</span>
                              <span className="text-muted-foreground">{skill.experience} of experience</span>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
