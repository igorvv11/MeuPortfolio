"use client";

import { motion } from "framer-motion";
import { FiUser, FiCode, FiCpu, FiTerminal } from "react-icons/fi";

export default function About() {
  const fadeIn = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 bg-zinc-900/50 p-1">
              <div className="aspect-square bg-gradient-to-br from-zinc-800 to-black rounded-xl flex items-center justify-center p-8">
                 <FiTerminal size={120} className="text-indigo-500/50 group-hover:text-indigo-400 transition-colors" />
              </div>
            </div>
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 p-4 bg-indigo-600 rounded-xl shadow-xl hidden md:block"
            >
              <FiCode size={24} className="text-white" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -left-6 p-4 bg-zinc-800 border border-white/10 rounded-xl shadow-xl hidden md:block"
            >
              <FiCpu size={24} className="text-cyan-400" />
            </motion.div>
          </motion.div>

          <motion.div 
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-2 text-indigo-500 font-mono text-sm uppercase tracking-widest">
              <FiUser />
              <span>01. Sobre Mim</span>
            </div>

            <h2 className="text-4xl font-bold text-white leading-tight">
              Desenvolvendo soluções <br /> 
              <span className="text-zinc-500 text-3xl">com precisão e estratégia.</span>
            </h2>

           <div className="space-y-4 text-zinc-400 leading-relaxed text-lg">
  <p>
    Meu nome é <span className="text-white font-medium">Igor Viegas</span>. 
    Sou desenvolvedor de software com foco em front-end, especializado em construir 
    aplicações escaláveis, bem estruturadas e orientadas à experiência do usuário.
  </p>

 

  <p>
    Tenho como princípio que código bom vai além de funcionar: ele precisa ser legível, 
    sustentável e fácil de evoluir. Por isso, valorizo boas práticas de versionamento com Git, 
    clareza na comunicação entre camadas e decisões técnicas que façam sentido no longo prazo.
  </p>

  <p>
    Meu objetivo é entregar soluções que não apenas resolvam problemas, mas que elevem o nível 
    do produto como um todo — tanto em performance quanto em experiência.
  </p>
</div>

           <div className="grid grid-cols-2 gap-4 mt-4">
  {[
    "Arquitetura Escalável",
    "Fluxos Complexos (Multi-step)",
    "Validação com Zod",
    "Autenticação Segura",
    "Gerenciamento de Estado",
    "Código Limpo e Sustentável"
  ].map((item) => (
    <div
      key={item}
      className="flex items-center gap-3 text-sm text-zinc-300"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
      {item}
    </div>
  ))}
</div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}