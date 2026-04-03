"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiSend } from "react-icons/fi";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0A0A0A] pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Lado Esquerdo: Chamada para Ação */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Vamos construir <br /> 
              <span className="text-indigo-500">algo incrível?</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-md">
              Estou sempre aberto a novas oportunidades, colaborações em projetos 
              open-source ou apenas para um café virtual sobre tecnologia.
            </p>
            
            <div className="flex flex-col gap-4 mt-4">
              <a 
                href="mailto:seuemail@exemplo.com" 
                className="flex items-center gap-3 text-white hover:text-indigo-400 transition-colors group"
              >
                <div className="p-3 bg-zinc-900 rounded-lg group-hover:bg-indigo-500/10 transition-colors">
                  <FiMail size={20} />
                </div>
                <span className="text-xl font-medium">igor.viegas@exemplo.com</span>
                <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </a>
            </div>
          </motion.div>

          {/* Lado Direito: Formulário Minimalista */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-white/5 backdrop-blur-sm"
          >
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Nome" 
                  className="bg-zinc-800/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                />
                <input 
                  type="email" 
                  placeholder="E-mail" 
                  className="bg-zinc-800/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
              <textarea 
                placeholder="Sua mensagem" 
                rows={4}
                className="bg-zinc-800/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              />
              <button 
                type="submit"
                className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all active:scale-95"
              >
                Enviar Mensagem
                <FiSend size={18} />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Rodapé Inferior */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-zinc-500 text-sm font-mono">
            © {currentYear} IGOR VIEGAS DE SOUSA. Todos os direitos reservados.
          </div>

          {/* Links Sociais */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-zinc-400 hover:text-white transition-colors"><FiGithub size={22} /></a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors"><FiLinkedin size={22} /></a>
          </div>

          <div className="text-zinc-500 text-xs uppercase tracking-tighter">
            Desenvolvido com <span className="text-indigo-500">Next.js</span> & <span className="text-indigo-500">Tailwind</span>
          </div>
        </div>

      </div>
    </footer>
  );
}