import React from 'react';
import { HeartHandshake, Globe, Sprout } from 'lucide-react';
import { motion } from 'motion/react';

export const WelcomeSection: React.FC = () => {
  return (
    <section id="welcome" className="relative bg-[#071828] text-white pt-16 pb-24 lg:pb-32 overflow-hidden">
      
      {/* Topographic Lines Background */}
      <div className="absolute inset-0 bg-topo-dark opacity-40 pointer-events-none"></div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Motion */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-14"
        >
          <div className="h-0.5 w-16 bg-cyan-400"></div>
          <h2 className="font-heading font-black text-sm sm:text-base tracking-[0.25em] text-white uppercase">
            BEM-VINDO AO CENTRO DE FORMAÇÃO CASULO
          </h2>
        </motion.div>

        {/* 3 Pillars Grid: VALORES, MISSÃO, VISÃO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative z-10">
          
          {/* 1. NOSSOS VALORES */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8 }}
            className="relative group p-6 sm:p-8 rounded-3xl bg-[#0b243d]/80 border border-slate-700/60 backdrop-blur-md hover:border-yellow-400/60 shadow-xl transition-all duration-300"
          >
            <HeartHandshake className="absolute top-4 right-4 w-20 h-20 text-slate-600/10 pointer-events-none group-hover:text-yellow-400/15 transition-colors" />

            <div className="flex gap-4">
              <div className="w-1.5 bg-yellow-400 rounded-full flex-shrink-0"></div>

              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="font-display font-black text-2xl sm:text-3xl tracking-tight text-stroke-white uppercase">
                    NOSSOS
                  </span>
                  <span className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white uppercase -mt-1">
                    VALORES
                  </span>
                </div>

                <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light">
                  <strong className="font-semibold text-yellow-300">Relações.</strong>{' '}
                  <strong className="font-semibold text-yellow-300">Excelência.</strong>{' '}
                  <strong className="font-semibold text-yellow-300">Inovação.</strong>{' '}
                  <strong className="font-semibold text-yellow-300">Integridade.</strong>{' '}
                  <strong className="font-semibold text-yellow-300">Empoderamento.</strong>{' '}
                  <strong className="font-semibold text-yellow-300">Impacto.</strong>
                </p>

                <p className="text-xs text-slate-400 font-normal leading-normal pt-2 border-t border-slate-700/50">
                  Princípios inegociáveis que moldam a conduta dos nossos formadores e a postura profissional dos nossos formandos.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 2. NOSSA MISSÃO */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8 }}
            className="relative group p-6 sm:p-8 rounded-3xl bg-[#0b243d]/80 border border-slate-700/60 backdrop-blur-md hover:border-rose-500/60 shadow-xl transition-all duration-300"
          >
            <Globe className="absolute top-4 right-4 w-20 h-20 text-slate-600/10 pointer-events-none group-hover:text-rose-400/15 transition-colors" />

            <div className="flex gap-4">
              <div className="w-1.5 bg-rose-500 rounded-full flex-shrink-0"></div>

              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="font-display font-black text-2xl sm:text-3xl tracking-tight text-stroke-white uppercase">
                    NOSSA
                  </span>
                  <span className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white uppercase -mt-1">
                    MISSÃO
                  </span>
                </div>

                <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light">
                  <strong className="font-semibold text-rose-300">Educar.</strong>{' '}
                  <strong className="font-semibold text-rose-300">Enriquecer vidas.</strong>{' '}
                  <strong className="font-semibold text-rose-300">Garantir futuros económicos.</strong>
                </p>

                <p className="text-xs text-slate-400 font-normal leading-normal pt-2 border-t border-slate-700/50">
                  Oferecer ensino prático com estrutura de excelência, impulsionando famílias, jovens e empresas no Zango e em Angola.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 3. NOSSA VISÃO */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -8 }}
            className="relative group p-6 sm:p-8 rounded-3xl bg-[#0b243d]/80 border border-slate-700/60 backdrop-blur-md hover:border-amber-400/60 shadow-xl transition-all duration-300"
          >
            <Sprout className="absolute top-4 right-4 w-20 h-20 text-slate-600/10 pointer-events-none group-hover:text-amber-400/15 transition-colors" />

            <div className="flex gap-4">
              <div className="w-1.5 bg-amber-400 rounded-full flex-shrink-0"></div>

              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="font-display font-black text-2xl sm:text-3xl tracking-tight text-stroke-white uppercase">
                    NOSSA
                  </span>
                  <span className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white uppercase -mt-1">
                    VISÃO
                  </span>
                </div>

                <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light">
                  <strong className="font-semibold text-amber-300">Uma experiência extraordinária de aprendizagem.</strong>{' '}
                  Um parceiro apaixonado pelo sucesso de cada formando.
                </p>

                <p className="text-xs text-slate-400 font-normal leading-normal pt-2 border-t border-slate-700/50">
                  Ser a principal referência em capacitação técnico-profissional e homologação pelo INEFOP, gerando empregabilidade sustentável.
                </p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Large Decorative "CRESÇA MAIS / VÁ MAIS LONGE" */}
        <div className="mt-14 pt-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm text-slate-300">
              No Casulo, aliamos a <span className="text-cyan-400 font-semibold">filosofia Kaizen</span> de melhoria contínua a turmas com vagas limitadas para assegurar atenção individualizada e formação em equipamentos reais.
            </p>
          </div>

          <div className="relative text-right self-end select-none pointer-events-none">
            <div className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-slate-800/40 uppercase leading-none">
              VÁ MAIS LONGE
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-cyan-400/60 mt-1">
              CRESÇA MAIS &bull; CASULO ZANGO
            </div>
          </div>
        </div>

      </div>

      {/* Angled Diagonal White Transition Cut to next section */}
      <div className="absolute -bottom-1 left-0 right-0 h-16 sm:h-24 bg-[#f8fafc] clip-diagonal-reverse pointer-events-none"></div>
    </section>
  );
};
