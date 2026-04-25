
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Ricardo Mello",
    role: "Presidente de Assoc. de Bairro",
    content: "Pela primeira vez conseguimos ouvir todos os moradores sem burocracia. A votação para a reforma do parquinho foi um sucesso absoluto de engajamento.",
    rating: 5,
    tag: "Engajamento Real"
  },
  {
    name: "Ana Clara Pontes",
    role: "Cidadã",
    content: "É muito simples participar. Recebo as propostas no celular, voto em segundos e acompanho o resultado em tempo real. Sinto que minha voz finalmente importa.",
    rating: 5,
    tag: "Praticidade"
  },
  {
    name: "Carlos Eduardo",
    role: "Líder Comunitário",
    content: "A transparência da blockchain traz uma confiança que não existia antes. Ninguém questiona o resultado porque tudo é auditável por qualquer pessoa.",
    rating: 5,
    tag: "Transparência Total"
  }
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
          </div>
          <span className="text-gray-400 font-medium">4.9/5 estrelas de satisfação</span>
        </motion.div>
        <h2 className="text-3xl md:text-5xl font-bold mb-6">A voz de quem está <br /><span className="text-gradient">construindo o futuro da comunidade.</span></h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 relative group hover:border-white/30 transition-all"
          >
            <Quote className="absolute top-6 right-6 text-white/5 group-hover:text-white/20 transition-colors" size={40} />
            <div className="inline-block px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold mb-6 uppercase tracking-wider">
              {t.tag}
            </div>
            <p className="text-gray-300 mb-8 italic leading-relaxed">
              "{t.content}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center font-bold text-white shadow-lg border border-white/10">
                {t.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-white">{t.name}</h4>
                <p className="text-gray-500 text-sm">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
