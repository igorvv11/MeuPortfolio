"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiCode } from "react-icons/fi";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/Footer";
import Image from "next/image";
import { projects } from "@/app/_constants";


const categories = ["Todos", "Full-stack", "Front-end", "Backend"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("Todos");

  const filteredProjects = projects.filter(p => 
    filter === "Todos" ? true : p.category === filter
  );

  return (
    <main className="bg-[#0A0A0A] min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                Projetos<span className="text-indigo-500">.</span>
              </h1>
              <p className="text-zinc-400 max-w-xl text-lg">
                Uma seleção de trabalhos onde apliquei arquiteturas modernas, 
                foco em segurança e alta performance.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === cat 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" 
                    : "bg-zinc-900 text-zinc-500 hover:text-zinc-300 border border-white/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden hover:border-indigo-500/30 transition-colors"
                >
                  <div className="relative h-60 w-full">
                    <Image 
                      src={project.image} 
                      alt={project.title} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 flex gap-2">
                      <a href={project.github} className="p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-indigo-600 transition-colors">
                        <FiGithub size={18} />
                      </a>
                      <a href={project.demo} className="p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-indigo-600 transition-colors">
                        <FiExternalLink size={18} />
                      </a>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <FiCode className="text-indigo-500" />
                      <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
                        {project.category}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tech => (
                        <span key={tech} className="px-3 py-1 bg-zinc-800 rounded-md text-[10px] font-bold text-zinc-300 uppercase">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      <Footer />s
    </main>
  );
}