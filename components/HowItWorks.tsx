
import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, MessageSquare, ThumbsUp, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: <UserCheck size={32} />,
    title: "Identificação Segura",
    description: "Acesse a plataforma com sua identidade digital verificada, garantindo que você é um cidadão real da comunidade."
  },
  {
    icon: <MessageSquare size={32} />,
    title: "Proposição de Ideias",
    description: "Envie sugestões de melhorias, propostas de projetos ou indique necessidades do seu bairro de forma simples."
  },
  {
    icon: <ThumbsUp size={32} />,
    title: "Apoio Comunitário",
    description: "As propostas ganham visibilidade e recebem apoios. As mais votadas seguem para a pauta oficial de decisões."
  },
  {
    icon: <CheckCircle size={32} />,
    title: "Votação e Resultado",
    description: "Participe da votação final com registro em blockchain. Acompanhe a execução e o impacto real na sua comunidade."
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-black/20">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6 text-white"
          >
            Como funciona a <br />
            <span className="text-gradient">sua participação</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Um processo transparente e democrático em quatro passos simples.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white mb-8 group-hover:scale-110 group-hover:border-white/30 group-hover:bg-white/10 transition-all duration-500 relative z-10 backdrop-blur-xl shadow-2xl">
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white text-black font-black text-sm flex items-center justify-center">
                  {index + 1}
                </div>
                {step.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-gradient transition-colors duration-300">
                {step.title}
              </h3>
              
              <p className="text-gray-500 leading-relaxed text-sm px-4">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
