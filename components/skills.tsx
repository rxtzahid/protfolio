"use client"

import { motion } from "framer-motion"

// React Icons
import { FaReact, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa"
import { SiCplusplus, SiMongodb, SiMysql, SiNextdotjs, SiGo, SiKotlin } from "react-icons/si"

// Lucide icon for C and JavaScript
import { Code } from "lucide-react"

export function Skills() {
  const skills = [
    { name: "C", icon: <Code className="w-6 h-6" />, color: "text-blue-500" },
    { name: "C++", icon: <SiCplusplus className="w-6 h-6" />, color: "text-blue-700" },
    { name: "JavaScript", icon: <Code className="w-6 h-6" />, color: "text-yellow-500" },
    { name: "React", icon: <FaReact className="w-6 h-6" />, color: "text-cyan-500" },
    { name: "CSS", icon: <FaCss3Alt className="w-6 h-6" />, color: "text-blue-500" },
    { name: "HTML", icon: <FaHtml5 className="w-6 h-6" />, color: "text-orange-500" },
    { name: "MongoDB", icon: <SiMongodb className="w-6 h-6" />, color: "text-green-600" },
    { name: "MySQL", icon: <SiMysql className="w-6 h-6" />, color: "text-blue-700" },
    { name: "Next.js", icon: <SiNextdotjs className="w-6 h-6" />, color: "text-gray-900 dark:text-gray-200" },
    { name: "Go", icon: <SiGo className="w-6 h-6" />, color: "text-cyan-400" },
    { name: "Kotlin", icon: <SiKotlin className="w-6 h-6" />, color: "text-purple-500" },
    { name: "Git", icon: <FaGitAlt className="w-6 h-6" />, color: "text-orange-600" },
  ]

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-br from-emerald-50/30 to-teal-50/30 dark:from-emerald-950/10 dark:to-teal-950/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4 text-emerald-600 dark:text-emerald-400">
            Technical Skills
          </h2>
          <p className="text-muted-foreground text-lg">
            Technologies I've learned and worked with during my studies
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              viewport={{ once: true }}
              className="skill-card p-4 rounded-xl text-center group cursor-pointer flex items-center justify-center gap-2"
            >
              <div className={`w-6 h-6 ${skill.color} group-hover:scale-110 transition-transform duration-200`}>
                {skill.icon}
              </div>
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200">
                {skill.name}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
