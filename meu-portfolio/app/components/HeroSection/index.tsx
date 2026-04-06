"use client";

import { motion, Variants } from "framer-motion"; // Adicionei Variants aqui
import { FiGithub, FiArrowRight } from "react-icons/fi";
import FotoPerfil from "@/public/assests/images/fotoPerfil.jpeg";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  // Tipando explicitamente para evitar o erro de build na Vercel
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.5, 
        ease: "easeOut" 
      } 
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0A0A0A]">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-2">
            <span className="w-8 h-[1px] bg-indigo-500" />
            <span className="text-indigo-500 font-mono text-sm tracking-widest uppercase">
              Disponível para novos desafios
            </span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1]"
          >
            Olá, eu sou o <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400">
              Igor Viegas.
            </span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-zinc-400 text-lg md:text-xl max-w-lg leading-relaxed"
          >
            Transformando ideias complexas em código performático. Especialista em
            <strong className="text-white font-semibold"> React</strong>, <strong className="text-white font-semibold">Next.js</strong> e experiências digitais focadas no usuário.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <Link href="/projects" className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold transition-all hover:scale-105 shadow-lg shadow-indigo-500/20">
              Ver Projetos
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a 
              href="https://github.com/igorvv11" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 border border-zinc-800 hover:bg-zinc-900 text-white px-8 py-4 rounded-full font-bold transition-all"
            >
              <FiGithub size={20} />
              GitHub
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[450px] md:h-[450px] border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] md:w-[380px] md:h-[380px] border border-indigo-500/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />

          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/10 p-2 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm">
            <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 relative">
              <Image 
                src={FotoPerfil}
                alt="Foto de Perfil Igor Viegas"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}