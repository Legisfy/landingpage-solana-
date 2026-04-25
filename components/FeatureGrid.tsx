import React from 'react';
import { ClipboardList, Users, ShieldCheck, Globe, CheckCircle2, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureGrid: React.FC = () => {
  const features = [
    {
      icon: <ClipboardList className="text-white" />,
      title: "Votações Públicas",
      description: "Permita que cidadãos votem em propostas e decisões da comunidade de forma simples e acessível."
    },
    {
      icon: <Users className="text-white" />,
      title: "Propostas da Comunidade",
      description: "Crie e compartilhe propostas abertas para que a população participe com sugestões e ideias."
    },
    {
      icon: <ShieldCheck className="text-white" />,
      title: "Transparência Total",
      description: "Acompanhe votos e decisões com registro público e verificável, garantindo confiança no processo."
    },
    {
      icon: <Globe className="text-white" />,
      title: "Comunidades e Grupos",
      description: "Organize votações por bairro, associação ou comunidade, facilitando a participação local."
    },
    {
      icon: <CheckCircle2 className="text-white" />,
      title: "Eleições Comunitárias",
      description: "Realize eleições locais com mais organização, segurança e auditabilidade."
    },
    {
      icon: <Layers className="text-white" />,
      title: "Registro On-Chain",
      description: "Utilize blockchain para garantir integridade e imutabilidade das votações e decisões."
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((f, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/50 hover:bg-white/5 transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            {f.icon}
          </div>
          <h3 className="text-xl font-bold mb-4">{f.title}</h3>
          <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">
            {f.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default FeatureGrid;
