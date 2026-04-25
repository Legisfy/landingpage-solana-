
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Vote, MessageSquare, ThumbsUp, Activity, CheckCircle2, User, MapPin } from 'lucide-react';

const CitizenDashboard: React.FC = () => {
  const [votes, setVotes] = useState(1284);
  const [activeActions] = useState([
    { id: 1, name: "Voto registrado", user: "Ana Paula", status: "Confirmado", value: "Reforma Praça Central", time: "Agora", icon: <ThumbsUp size={14} className="text-green-400" /> },
    { id: 2, name: "Nova sugestão", user: "Marcos Lima", status: "Em análise", value: "Iluminação Rua 7", time: "3m", icon: <MessageSquare size={14} className="text-blue-400" /> },
    { id: 3, name: "Proposta enviada", user: "Comunidade Sol", status: "Publicado", value: "Horta Comunitária", time: "10m", icon: <CheckCircle2 size={14} className="text-amber-400" /> },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVotes(prev => prev + (Math.random() > 0.8 ? 1 : 0));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[420px] bg-white/[0.03] rounded-3xl border border-white/10 p-6 overflow-hidden backdrop-blur-md shadow-2xl">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="relative h-full flex flex-col gap-6">
        {/* Header Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/[0.08] transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <Vote size={14} className="text-blue-400" />
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Votos Computados</span>
            </div>
            <div className="text-2xl font-black text-white flex items-center gap-2">
              {votes.toLocaleString()}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-1.5 h-1.5 rounded-full bg-blue-500"
              />
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/[0.08] transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <Activity size={14} className="text-green-400" />
              <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Propostas Ativas</span>
            </div>
            <div className="text-2xl font-black text-white">42</div>
          </div>
        </div>

        {/* Live Feed */}
        <div className="flex-grow flex flex-col gap-3 min-h-0">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Atividade em Tempo Real</span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] text-green-500/80 font-bold tracking-tighter uppercase">Sistema Online</span>
            </div>
          </div>
          
          <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {activeActions.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex items-center justify-between hover:border-white/20 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white tracking-tight">{item.name}</div>
                      <div className="flex items-center gap-1 text-[10px] text-gray-500 font-medium">
                        <User size={10} /> {item.user} • {item.time}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-blue-400 font-bold truncate max-w-[100px]">{item.value}</div>
                    <div className="text-[8px] text-gray-600 uppercase font-black">{item.status}</div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Element Mockup */}
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-4 relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-2">
              <MapPin size={12} /> Próximo de você:
            </h4>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-gray-300">Ciclovia do Bairro Norte</span>
              <button className="bg-white text-black text-[10px] font-black px-3 py-1 rounded-full hover:bg-gray-200 transition-colors">
                VOTAR AGORA
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
