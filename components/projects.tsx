"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

export function Projects() {
  const projects = [
    {
      title: "AI Resume-Builder",
      description:
        "AI Resume Builder is a smart tool that helps users create professional resumes quickly and easily, offering personalized templates, real-time suggestions, and a seamless editing experience.",
      image:"/images/ai-resume.png",
        
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      liveUrl: "https://ai-resume-builder-frontend-drab.vercel.app/",
      githubUrl: "https://github.com/rxtzahid/ai-resume-builder-frontend",
      accent: "emerald",
    },
   
    {
      title: "Sweet-Deel",
      description:
        "Sweet-Deal is a clean and responsive frontend e-commerce website featuring product listings, category browsing, a shopping cart, and a smooth checkout flow with integrated payment methods for a complete shopping experience.",
       image: "/images/sweet-deel.png", 

      technologies: ["JavaScript", "HTML5", "CSS3",  "React.js"],
      liveUrl: "https://sweet-deal.vercel.app/",
      githubUrl:
        "https://github.com/rxtzahid/sweet-deal",
      accent: "orange",
    },
    {
      title: "School Attendance-System",
      description:
        "This project is a complete school system where teachers can take attendance and create tasks or homework. Each task is automatically generated as a PDF file, and the teacher can download the PDF anytime. It makes attendance, task creation, and PDF management simple and fast.",
      image: "/images/attendance-system.png",
      technologies: [
        "HTml",
        "Tailwind CSS",
        "Php",
        "MySql",
      ],
      liveUrl: "http://school-attendance.great-site.net/",
      githubUrl: "https://github.com/rxtzahid/School-Attendance-System",
      accent: "purple",
    },
   
  
  ];

  const getAccentClasses = (accent: string) => {
    const classes = {
      emerald: "hover:border-emerald-300 group-hover:shadow-emerald-100",
      blue: "hover:border-blue-300 group-hover:shadow-blue-100",
      orange: "hover:border-orange-300 group-hover:shadow-orange-100",
      purple: "hover:border-purple-300 group-hover:shadow-purple-100",
      teal: "hover:border-teal-300 group-hover:shadow-teal-100",
      pink: "hover:border-pink-300 group-hover:shadow-pink-100",
    };
    return classes[accent as keyof typeof classes] || classes.emerald;
  };

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4 text-emerald-600 dark:text-emerald-400">
            My Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Here are some projects I've built while learning web development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card
                className={`project-card overflow-hidden hover:shadow-xl transition-all duration-300 group border-0 shadow-lg ${getAccentClasses(
                  project.accent
                )}`}
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={600}
                    height={300}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        className="bg-white/90 text-gray-900 hover:bg-white"
                        asChild
                      >
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-white/90 border-white/50 text-gray-900 hover:bg-white"
                        asChild
                      >
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-bold group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900/50 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
