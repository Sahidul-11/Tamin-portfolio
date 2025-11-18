"use client";

import { motion } from "framer-motion";
import { Code, Brush, Users } from "lucide-react";

const skills = [
  {
    title: "Technical Skills",
    icon: Code,
    list: ["C Programming", "Python", "SQL", "Canva", "ChatGPT & Gemini"]
  },
  {
    title: "Creative Skills",
    icon: Brush,
    list: ["Photography", "Video Editing (Intermediate)"]
  },
  {
    title: "Soft Skills",
    icon: Users,
    list: ["Leadership", "Teamwork", "Communication", "Critical Thinking", "Event Management"]
  }
];

// Motion variants for scroll reveal
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

const SkillsSection = () => {
  return (
    <section className="w-full py-16 mt-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center bg-gray-900/10">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-16 text-white text-center tracking-tight"
      >
        Key <span className="text-blue-400">Skills</span>
      </motion.h2>

      <motion.div
        className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full max-w-7xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {skills.map((skill, i) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={i}
              variants={cardVariants}
              className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/10 hover:shadow-blue-500/50 transition-all duration-300 hover:scale-[1.02] text-white overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-16 h-16 bg-blue-500/10 rounded-br-3xl"></div>

              <div className="flex items-center mb-6">
                <Icon className="w-8 h-8 text-blue-400 mr-3" />
                <h3 className="text-3xl font-bold tracking-wide">{skill.title}</h3>
              </div>

              <ul className="space-y-3 text-lg font-light">
                {skill.list.map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-400 mr-2 mt-1">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default SkillsSection;
