"use client";

import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiLayers } from "react-icons/fi";
import Image from "next/image";

const projects = [
  {
    title: "E-commerce Premium",
    description: "Plataforma completa com Next.js 14, Stripe e dashboard administrativo integrado.",
    image: "/project1.jpg", // Coloca as imagens em /public
    tags: ["Next.js", "TypeScript", "Tailwind", "Stripe"],
    github: "https://github.com/igviegas",
    demo: "https://demo.com",
  },
  {
    title: "SaaS de Autenticação",
    description: "Sistema de gestão de utilizadores com Better Auth e fluxos de permissões avançados.",
    image: "/project2.jpg",
    tags: ["React", "Better Auth", "PostgreSQL", "Prisma"],
    github: "https://github.com/igviegas",
    demo: "https://demo.com",
  },
  {
    title: "DevWorkflow Tool",
    description: "Ferramenta CLI para automatizar estratégias de branching e gestão de histórico Git.",
    image: "/project3.jpg",
    tags: ["Node.js", "Git API", "Commander"],
    github: "https://github.com/igviegas",
    demo: "https://demo.com",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header da Secção */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-indigo-500 font-mono text-sm tracking-widest uppercase"
            >
              04. Portfólio
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-white mt-2"
            >
              Projetos em Destaque
            </motion.h2>
          </div>
          <motion.a 
            href="https://github.com/igviegas"
            target="_blank"
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
          >
            Ver todos no GitHub 
            <FiGithub className="group-hover:translate-y-[-2px] transition-transform" />
          </motion.a>
        </div>

        {/* Grid de Projetos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 hover:border-indigo-500/50 transition-all duration-500"
            >
              {/* Container da Imagem */}
              <div className="relative h-64 w-full overflow-hidden">
                <div className="absolute inset-0 bg-indigo-600/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Image 
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay com Botões (Aparece no Hover) */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <a href={project.github} className="p-3 bg-white text-black rounded-full hover:bg-indigo-500 hover:text-white transition-colors">
                    <FiGithub size={20} />
                  </a>
                  <a href={project.demo} className="p-3 bg-white text-black rounded-full hover:bg-indigo-500 hover:text-white transition-colors">
                    <FiExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Conteúdo do Card */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-indigo-500 font-mono text-xs uppercase">
                  <FiLayers size={14} />
                  <span>{project.tags[0]}</span>
                </div>
                
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-[10px] font-bold tracking-tighter text-zinc-500 uppercase py-1 px-2 border border-zinc-800 rounded"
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
  );
}