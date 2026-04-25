
import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-[#111827] to-[#030712] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-white/5 border border-white/5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Pronto para transformar a participação na sua comunidade?</h2>
          <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto opacity-90">
            Junte-se a cidadãos e líderes que estão construindo o futuro das decisões públicas com total transparência e tecnologia blockchain.
          </p>
          <p className="mt-8 text-gray-500 text-sm">Tecnologia Blockchain para a Democracia Real.</p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
