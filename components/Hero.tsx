
import React from 'react';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

import CitizenDashboard from './CitizenDashboard';

const Hero: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative pt-12 pb-12 md:pt-20 md:pb-16 px-6 z-30 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column: Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Logo */}
            <motion.div
              variants={itemVariants}
              className="mb-10"
            >
              <img
                src="https://wvvxstgpjodmfxpekhkf.supabase.co/storage/v1/object/public/LEGISFY/legisfy%20branco.png"
                alt="Legisfy Logo"
                className="h-20 md:h-24 w-auto brightness-125"
              />
            </motion.div>

            {/* Social Proof Pill */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm"
            >
              <div className="flex -space-x-2.5">
                {[
                  "1560250097-0b93528c311a",
                  "1506794778202-cad84cf45f1d",
                  "1580489944761-15a19d654956",
                  "1519085360753-af0119f7cbe7"
                ].map((id) => (
                  <img
                    key={id}
                    src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=100&h=100`}
                    alt="Parlamentar"
                    className="w-6 h-6 rounded-full border-2 border-[#000] object-cover"
                  />
                ))}
              </div>
              <span className="text-gray-300 text-xs font-medium pr-1">
                <span className="text-white font-bold">+600 participações</span> registradas
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]"
              style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 700, letterSpacing: '-0.02em' }}
            >
              <span className="text-gradient">Aproximando</span> <br />
              <span className="text-gradient">cidadãos das</span> <br />
              <span className="text-gradient">decisões públicas</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants} 
              className="text-gray-400 text-lg md:text-xl mb-8 max-w-xl leading-relaxed mx-auto lg:mx-0"
            >
              Vote, sugira e acompanhe propostas do seu bairro ou comunidade com total transparência. Tudo registrado de forma segura e verificável.
            </motion.p>
            
            {/* CTAs Removidos para Hackathon */}
          </motion.div>

          {/* Right Column: Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="absolute -inset-10 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
            <CitizenDashboard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
