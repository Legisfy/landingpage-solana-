
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
    {
        question: "Como os votos são validados?",
        answer: "Utilizamos um sistema de identidade única para garantir que cada cidadão vote apenas uma vez. Além disso, cada voto é registrado em uma rede segura (blockchain), tornando-o imutável e auditável."
    },
    {
        question: "Qualquer pessoa pode criar uma proposta?",
        answer: "Sim! Dependendo da configuração da sua comunidade, qualquer cidadão pode enviar propostas. Elas passam por uma fase de apoio popular antes de irem para votação oficial."
    },
    {
        question: "A plataforma é acessível para idosos?",
        answer: "Sim. Desenvolvemos uma interface ultra-simplificada, com textos claros e botões grandes, focada em garantir que qualquer pessoa com um celular básico consiga participar."
    },
    {
        question: "Como os resultados são divulgados?",
        answer: "Os resultados são apurados em tempo real e ficam disponíveis publicamente na plataforma assim que a votação é encerrada, com total transparência dos dados."
    },
    {
        question: "Existe custo para o cidadão?",
        answer: "Nenhum. A participação é 100% gratuita para o cidadão. A plataforma é mantida pela organização, prefeitura ou associação que gerencia a comunidade."
    },
    {
        question: "Meus dados pessoais estão seguros?",
        answer: "Seguimos rigorosamente a LGPD. Seus dados de cadastro são protegidos e nunca são compartilhados. O que é público é apenas o seu voto (se configurado assim) ou a sua participação agregada."
    }
];

export const FAQSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 px-6 bg-gray-900/10">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-4 text-white text-[10px] uppercase tracking-widest font-bold">
                            <HelpCircle size={14} />
                            Perguntas Frequentes
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Tire suas dúvidas <br /><span className="text-gradient">sobre a participação.</span></h2>
                        <p className="text-gray-400 text-lg">
                            Saiba como estamos transformando a democracia local com tecnologia.
                        </p>
                    </motion.div>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className={`w-full p-6 text-left flex items-center justify-between gap-4 rounded-2xl border transition-all duration-300 ${openIndex === i
                                    ? 'bg-white/10 border-white/30'
                                    : 'bg-white/5 border-white/10 hover:border-white/20'
                                    }`}
                            >
                                <span className={`font-bold transition-colors ${openIndex === i ? 'text-white' : 'text-gray-100'}`}>
                                    {faq.question}
                                </span>
                                <div className={`shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-white' : 'text-gray-500'}`}>
                                    {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="p-6 text-gray-400 leading-relaxed text-base pt-2">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>


            </div>
        </section>
    );
};

export default FAQSection;
