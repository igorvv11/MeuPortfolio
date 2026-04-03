"use client";

import { motion } from "framer-motion";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, 
  SiNodedotjs, SiPostgresql, SiPrisma, SiFigma 
} from "react-icons/si";

const skills = [
  { name: "React", icon: <SiReact />, color: "text-[#61DAFB]", bg: "group-hover:bg-[#61DAFB]/10" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "text-white", bg: "group-hover:bg-white/10" },
  { name: "TypeScript", icon: <SiTypescript />, color: "text-[#3178C6]", bg: "group-hover:bg-[#3178C6]/10" },
  { name: "Tailwind", icon: <SiTailwindcss />, color: "text-[#06B6D4]", bg: "group-hover:bg-[#06B6D4]/10" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "text-[#339933]", bg: "group-hover:bg-[#339933]/10" },
  { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-[#4169E1]", bg: "group-hover:bg-[#4169E1]/10" },
  { name: "Prisma", icon: <SiPrisma />, color: "text-white", bg: "group-hover:bg-white/10" },
  { name: "Figma", icon: <SiFigma />, color: "text-[#F24E1E]", bg: "group-hover:bg-[#F24E1E]/10" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-indigo-500 font-mono text-sm tracking-tighter"
          >
            02. Competências
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white mt-2"
          >
            Tecnologias & Ferramentas
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-2xl bg-zinc-900/50 border border-white/5 overflow-hidden transition-all hover:border-indigo-500/50"
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${skill.bg}`} />
              
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className={`text-5xl transition-transform duration-500 group-hover:scale-110 ${skill.color}`}>
                  {skill.icon}
                </div>
                <h3 className="text-zinc-400 font-medium group-hover:text-white transition-colors">
                  {skill.name}
                </h3>
              </div>

              {/* Detalhe visual de canto */}
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-indigo-500/10 blur-2xl group-hover:bg-indigo-500/20" />
            </motion.div>
          ))}
        </div>

        {/* Badge de "Sempre Aprendendo" */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center text-zinc-500 mt-12 text-sm italic"
        >
          ...e explorando constantemente novas stack de desenvolvimento.
        </motion.p>

      </div>
    </section>
  );
}