"use client";

import { motion } from "framer-motion";
import {  FiCalendar, FiMapPin } from "react-icons/fi";
import { experiences } from "@/app/_constants";



export default function Experience() {
  return (
    <>
      
      <section id="experience" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-indigo-500 font-mono text-sm tracking-widest uppercase"
          >
            03. Jornada Profissional
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white mt-2"
          >
            Minhas Experiências
          </motion.h2>
        </div>

        <div className="relative border-l border-zinc-800 ml-4 md:ml-8 pl-8 md:pl-12 space-y-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[41px] md:-left-[57px] top-0 w-4 h-4 bg-indigo-600 rounded-full border-4 border-[#0A0A0A] z-10 shadow-[0_0_15px_rgba(79,70,229,0.5)]" />

              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                      {exp.role}
                    </h3>
                   {
                      exp.company === "Instituto Residência Travessia" ? ( <a href="https://www.linkedin.com/company/residencia-travessia/" className="text-indigo-500 font-medium text-lg">{exp.company}</a> ) : (
                         <p className="text-indigo-500 font-medium text-lg">{exp.company}</p>
                      )
                   }
                  </div>
                  <div className="flex flex-col items-end text-zinc-500 text-sm font-mono">
                    <span className="flex items-center gap-2"><FiCalendar /> {exp.period}</span>
                    <span className="flex items-center gap-2"><FiMapPin /> {exp.location}</span>
                  </div>
                </div>

                <p className="text-zinc-400 max-w-3xl text-lg leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.highlights.map((tag) => (
                    <span 
                    key={tag} 
                    className="px-3 py-1 bg-zinc-900 border border-white/5 rounded-full text-xs text-zinc-300 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        </div>
        </section>
  
      </>
      );
}