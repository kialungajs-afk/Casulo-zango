import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  CheckCircle2, 
  MessageCircle,
  TrendingUp,
  Cpu,
  Calculator,
  Users2,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { careerBoostersData } from '../data/casuloData';

export const CareerBoostersSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % careerBoostersData.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + careerBoostersData.length) % careerBoostersData.length);
  };

  const current = careerBoostersData[activeSlide];

  const getIcon = (num: string) => {
    switch (num) {
      case '01': return <Cpu className="w-5 h-5" />;
      case '02': return <Calculator className="w-5 h-5" />;
      case '03': return <Users2 className="w-5 h-5" />;
      case '04': return <Briefcase className="w-5 h-5" />;
      default: return <TrendingUp className="w-5 h-5" />;
    }
  };

  return (
    <section className="relative bg-[#081b2f] text-white py-24 px-4 sm:px-6 lg:px-8 border-t border-b border-slate-800/80 overflow-hidden">
      {/* Background Topo */}
      <div className="absolute inset-0 bg-topo-dark opacity-40 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-300 border border-amber-500/30 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Guia Estratégico de Carreiras</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white uppercase">
            4 FORMAÇÕES QUE <span className="text-cyan-400">ALAVANCAM QUALQUER</span> CARREIRA
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 font-light">
            Descubra as competências universais mais procuradas pelas empresas em Angola e como o Centro de Formação Casulo prepara o seu salto profissional.
          </p>

          {/* Interactive Slide Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {careerBoostersData.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveSlide(idx)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeSlide === idx
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/30 scale-105 font-black'
                    : 'bg-[#0f2b48] text-slate-300 hover:bg-[#163a60] border border-slate-700/60'
                }`}
              >
                <span>{item.num}.</span>
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Carousel Showcase Card */}
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-5xl mx-auto"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.98, x: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#0b243d] rounded-3xl border border-cyan-500/40 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Image Showcase */}
              <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px] bg-slate-900 overflow-hidden group">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b243d] via-black/30 to-black/60"></div>
                
                {/* Number Badge */}
                <div className="absolute top-6 left-6">
                  <div className="flex items-center gap-2 bg-[#081a2d]/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-cyan-400/40 text-cyan-400 font-mono font-black text-sm shadow-md">
                    {getIcon(current.num)}
                    <span>PILAR {current.num}</span>
                  </div>
                </div>

                <div className="absolute top-6 right-6">
                  <span className="bg-amber-400 text-slate-950 font-black text-xs uppercase px-3 py-1.5 rounded-lg shadow-md">
                    {current.badge}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-cyan-300 font-bold text-xs uppercase tracking-wider block mb-1">
                    {current.subtitle}
                  </span>
                  <h3 className="font-heading font-black text-2xl sm:text-3xl text-white">
                    {current.title}
                  </h3>
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <div className="inline-block text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
                    Porquê esta formação transforma o seu futuro?
                  </div>
                  <p className="text-slate-200 text-sm sm:text-base font-light leading-relaxed mb-6">
                    {current.description}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-slate-700/60">
                    <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                      Competências Chave Desenvolvidas:
                    </div>
                    {current.keyTakeaways.map((takeaway, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 font-light">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Row */}
                <div className="pt-4 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    onClick={() => {
                      const msg = encodeURIComponent(`Olá Centro de Formação Casulo! Gostaria de me matricular no curso de *${current.title}* e obter informações sobre as turmas.`);
                      window.open(`https://wa.me/244931325716?text=${msg}`, '_blank');
                    }}
                    className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-heading font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inscrever em {current.title}</span>
                  </button>

                  {/* Navigation Arrows */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={prevSlide}
                      className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      aria-label="Slide anterior"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-xs font-mono text-slate-400 font-bold">
                      {activeSlide + 1} / {careerBoostersData.length}
                    </span>
                    <button
                      onClick={nextSlide}
                      className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                      aria-label="Próximo slide"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
