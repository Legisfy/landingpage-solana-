
import React from 'react';
import { Github, Twitter, Linkedin, Mail, ArrowRight, Play, CheckCircle2, ShieldCheck, BarChart3, Zap, Layers, Globe, Users, Menu, X, ChevronRight, ClipboardList } from 'lucide-react';
import { motion } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Hero from './components/Hero.tsx';
import FeatureGrid from './components/FeatureGrid.tsx';
import HowItWorks from './components/HowItWorks.tsx';
import ComparisonSection from './components/ComparisonSection.tsx';
import TestimonialsSection from './components/TestimonialsSection.tsx';
import SecuritySection from './components/SecuritySection.tsx';
import CTASection from './components/CTASection.tsx';
import FAQSection from './components/FAQSection.tsx';
import Footer from './components/Footer.tsx';

const Home: React.FC = () => (
  <div className="relative z-10">
    <main>
      <Hero />
      <section id="funcionalidades" className="pt-2 pb-24 px-6 max-w-7xl mx-auto scroll-mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Participe. Vote. Acompanhe.
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl">
            Uma nova forma de se envolver nas decisões da sua comunidade com transparência e simplicidade.
          </p>
        </motion.div>
        <FeatureGrid />
      </section>
      <HowItWorks />
      <SecuritySection />
      <div id="sobre" className="scroll-mt-20">
        <ComparisonSection />
      </div>
      <TestimonialsSection />
      <CTASection />
      <FAQSection />
    </main>
    <Footer />
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-[#000] text-gray-100 selection:bg-gray-800 selection:text-white overflow-x-hidden">
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-0">
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[100vw] h-[60vh] bg-white/[0.03] blur-[120px] rounded-[100%]"></div>
          <div className="absolute top-[20%] left-[-10%] w-[40vw] h-[40vh] bg-white/[0.02] blur-[100px] rounded-full rotate-45"></div>
          <div className="absolute top-[10%] right-[-10%] w-[30vw] h-[50vh] bg-white/[0.01] blur-[100px] rounded-full -rotate-12"></div>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
};

const TechItem: React.FC<{ icon: React.ReactNode; title: string; description: string; delay?: number }> = ({ icon, title, description, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex gap-4 items-start p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
  >
    <div className="p-3 bg-white/10 rounded-lg shrink-0">
      {icon}
    </div>
    <div>
      <h3 className="text-xl font-semibold mb-1">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

export default App;
