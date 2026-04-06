"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiSend, FiCheckCircle } from "react-icons/fi";

// 1. Definindo o esquema de validação com Zod
const contactSchema = z.object({
  name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("Insira um e-mail válido"),
  message: z.string().min(10, "A mensagem deve ter pelo menos 10 caracteres"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "83804b2b-6bcd-477f-8d9c-f0303cd3fe53",
        ...data,
      }),
    });

    if (response.ok) {
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    }
    setIsSubmitting(false);
  };

  return (
    <footer id="contact" className="bg-[#0A0A0A] pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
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
              Estou sempre aberto a novas oportunidades ou colaborações.
            </p>
            
            <div className="flex flex-col gap-4 mt-4">
              <a href="mailto:igor.viana560@gmail.com" className="flex items-center gap-3 text-white hover:text-indigo-400 transition-colors group">
                <div className="p-3 bg-zinc-900 rounded-lg group-hover:bg-indigo-500/10 transition-colors">
                  <FiMail size={20} />
                </div>
                <span className="text-xl font-medium">igor.viana560@gmail.com</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-white/5 backdrop-blur-sm relative"
          >
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4 py-12">
                <FiCheckCircle size={50} className="text-green-500 animate-bounce" />
                <h3 className="text-white text-2xl font-bold">Mensagem enviada!</h3>
                <p className="text-zinc-400">Responderei o mais breve possível.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <input 
                      {...register("name")}
                      placeholder="Nome" 
                      className={`bg-zinc-800/50 border ${errors.name ? 'border-red-500' : 'border-white/5'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors`}
                    />
                    {errors.name && <span className="text-red-500 text-xs ml-1">{errors.name.message}</span>}
                  </div>

                  <div className="flex flex-col gap-1">
                    <input 
                      {...register("email")}
                      placeholder="E-mail" 
                      className={`bg-zinc-800/50 border ${errors.email ? 'border-red-500' : 'border-white/5'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors`}
                    />
                    {errors.email && <span className="text-red-500 text-xs ml-1">{errors.email.message}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <textarea 
                    {...register("message")}
                    placeholder="Sua mensagem" 
                    rows={4}
                    className={`bg-zinc-800/50 border ${errors.message ? 'border-red-500' : 'border-white/5'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none`}
                  />
                  {errors.message && <span className="text-red-500 text-xs ml-1">{errors.message.message}</span>}
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-700 text-white font-bold py-4 rounded-xl transition-all active:scale-95"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                  <FiSend size={18} />
                </button>
              </form>
            )}
          </motion.div>
        </div>

        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-zinc-500 text-sm font-mono text-center md:text-left">
            © {currentYear} IGOR VIANA VIEGAS. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-6">
            <a href="https://github.com/igorvv11" target="_blank" className="text-zinc-400 hover:text-white transition-colors"><FiGithub size={22} /></a>
            <a href="https://www.linkedin.com/in/igor-viana-viegas/" target="_blank" className="text-zinc-400 hover:text-white transition-colors"><FiLinkedin size={22} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}