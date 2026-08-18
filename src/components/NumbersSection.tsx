import React, { useEffect, useState, useRef } from 'react';
import { Clock, ShieldCheck, Users, ArrowRight, MessageCircle, Award, Sparkles } from 'lucide-react';
import { statsData } from '../data/casuloData';
import { motion } from 'motion/react';

interface NumbersSectionProps {
  onOpenCampuses: () => void;
}

export const NumbersSection: React.FC<NumbersSectionProps> = ({ onOpenCampuses }) => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<{ [key: string]: number }>({
    hours: 0,
    certificate: 0,
    students: 0,
  });

  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const duration = 1600; // ms
          const frameRate = 30; // ms
          const totalFrames = duration / frameRate;
          let frame = 0;

          const timer = setInterval(() => {
            frame++;
            const progress = Math.min(frame / totalFrames, 1);
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            setCounts({
              hours: Math.floor(easeProgress * 504),
              certificate: Math.floor(easeProgress * 100),
              students: Math.floor(easeProgress * 100),
            });

            if (frame >= totalFrames) {
              clearInterval(timer);
              setCounts({
                hours: 504,
                certificate: 100,
                students: 100,
              });
            }
          }, frameRate);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const openWhatsApp = () => {
    const text = encodeURIComponent('Olá Centro de Formação Casulo! Gostaria de consultar os horários, turmas e requisitos dos cursos homologados pelo INEFOP.');
    window.open(`https://wa.me/244931325716?text=${text}`, '_blank');
  };

  const renderIcon = (type: string, color: string) => {
    switch (type) {
      case 'clock':
        return (
          <div className="relative group-hover:scale-110 transition-transform duration-500">
            <div className="w-18 h-18 rounded-3xl bg-gradient-to-br from-lime-500/20 via-emerald-500/10 to-transparent border border-lime-400/40 p-4 flex items-center justify-center text-lime-600 shadow-[0_8px_20px_rgba(132,204,22,0.15)] relative">
              <Clock className="w-9 h-9 text-lime-600" strokeWidth={2.2} />
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-lime-400 rounded-full animate-ping opacity-75"></div>
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-lime-500 rounded-full"></div>
            </div>
          </div>
        );
      case 'certificate':
        return (
          <div className="relative group-hover:scale-110 transition-transform duration-500">
            <div className="w-18 h-18 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-transparent border border-cyan-400/40 p-4 flex items-center justify-center text-cyan-600 shadow-[0_8px_20px_rgba(0,163,224,0.15)] relative">
              <ShieldCheck className="w-9 h-9 text-cyan-600" strokeWidth={2.2} />
              <div className="absolute -bottom-1 -right-1 bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded-md shadow-sm border border-amber-300">
                ★ 100%
              </div>
            </div>
          </div>
        );
      case 'students':
        return (
          <div className="relative group-hover:scale-110 transition-transform duration-500">
            <div className="w-18 h-18 rounded-3xl bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-transparent border border-amber-400/40 p-4 flex items-center justify-center text-amber-600 shadow-[0_8px_20px_rgba(234,179,8,0.15)] relative">
              <Users className="w-9 h-9 text-amber-600" strokeWidth={2.2} />
              <div className="absolute -top-1 -left-1 bg-cyan-500 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                +100
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="relative group-hover:scale-110 transition-transform duration-500">
            <div className="w-18 h-18 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-transparent border border-indigo-400/40 p-4 flex items-center justify-center text-indigo-600 shadow-md">
              <Award className="w-9 h-9 text-indigo-600" strokeWidth={2.2} />
            </div>
          </div>
        );
    }
  };

  return (
    <section 
      id="numeros" 
      ref={sectionRef} 
      className="relative bg-[#f8fafc] text-slate-900 pt-20 pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Topographic Light Contour Background */}
      <div className="absolute inset-0 bg-topo-light opacity-60 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header with Red Horizontal Accent and Section Label */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-16"
        >
          <div className="flex items-center gap-4">
            <div className="h-0.5 w-12 bg-rose-500 rounded-full"></div>
            <span className="font-heading font-black text-xs sm:text-sm tracking-[0.25em] text-slate-800 uppercase">
              DE RELANCE
            </span>
          </div>

          {/* Main "EM NÚMEROS" Heading */}
          <div className="flex items-baseline gap-2">
            <span className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-stroke-dark uppercase">
              EM
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#0f2b48] uppercase">
              NÚMEROS
            </h2>
          </div>
        </motion.div>

        {/* 3 Elevated Stats Cards (504+ Horas, Certificado 100% Reconhecido, 100+ Alunos) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-16">
          {statsData.map((stat, idx) => {
            const currentVal = counts[stat.id] ?? stat.number;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-3xl p-8 sm:p-10 shadow-[0_10px_30px_rgba(15,43,72,0.06)] border border-slate-200/80 hover:border-slate-300 hover:shadow-[0_20px_45px_rgba(15,43,72,0.12)] transition-all duration-500 flex flex-col items-center text-center justify-between min-h-[340px] group relative overflow-hidden"
              >
                {/* Colored accent top line */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1.5 transition-all duration-300 group-hover:h-2"
                  style={{ backgroundColor: stat.color }}
                ></div>

                {/* Icon Container */}
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {renderIcon(stat.iconType, stat.color)}
                </div>

                {/* Stat Number */}
                <div className="mb-3">
                  <div className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#0f2b48]">
                    {currentVal}
                    <span style={{ color: stat.color }}>{stat.suffix}</span>
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="font-heading font-black text-base sm:text-lg text-slate-900 mb-2">
                    {stat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-[260px] font-light">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Centered Action Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <button
            id="numbers-btn-results"
            onClick={openWhatsApp}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-heading font-bold text-sm sm:text-base px-8 py-4 rounded-full shadow-lg shadow-cyan-600/25 uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-5 h-5 fill-white text-cyan-600" />
            <span>Falar com um Consultor de Carreira no WhatsApp</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>

      </div>
    </section>
  );
};
