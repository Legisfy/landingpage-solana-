
import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ComparisonSection: React.FC = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="bg-glass rounded-3xl p-8 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[100px] rounded-full"></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Por que migrar para o <span className="text-white">Legisfy</span>?</h2>
          <p className="text-gray-400 text-lg">Substitua a burocracia lenta por uma democracia ágil, segura e totalmente digital.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-black/20 p-8 rounded-2xl border border-red-500/20"
          >
            <h3 className="text-2xl font-bold mb-8 text-red-400 flex items-center gap-2">
              <XCircle size={24} />
              Método Tradicional
            </h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/50"></span>
                Processos físicos burocráticos e lentos
              </li>
              <li className="flex items-center gap-4 text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/50"></span>
                Falta de transparência e auditabilidade
              </li>
              <li className="flex items-center gap-4 text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/50"></span>
                Baixa participação por barreiras geográficas
              </li>
              <li className="flex items-center gap-4 text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/50"></span>
                Resultados demorados e difíceis de verificar
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="bg-white/5 p-8 rounded-2xl border border-white/20 ring-1 ring-white/10"
          >
            <h3 className="text-2xl font-bold mb-8 text-white flex items-center gap-2">
              <CheckCircle2 size={24} />
              Legisfy Digital
            </h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-gray-200">
                <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                Votações seguras e acessíveis de qualquer lugar
              </li>
              <li className="flex items-center gap-4 text-gray-200">
                <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                Transparência total com registros em blockchain
              </li>
              <li className="flex items-center gap-4 text-gray-200">
                <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                Engajamento direto da comunidade em propostas locais
              </li>
              <li className="flex items-center gap-4 text-gray-200">
                <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                Resultados auditáveis e verificáveis em tempo real
              </li>
              <li className="flex items-center gap-4 text-gray-200">
                <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                Segurança total de dados conforme a LGPD
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
