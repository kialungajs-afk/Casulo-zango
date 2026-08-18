import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, CheckCircle, Award } from 'lucide-react';
import { testimonialsData } from '../data/casuloData';
import { motion } from 'motion/react';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[activeIndex];

  // Helper for initial avatar monogram
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .slice(0, 2)
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <section id="depoimentos" className="relative bg-[#f8fafc] text-slate-900 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Topographic Light Contour Background */}
      <div className="absolute inset-0 bg-topo-light opacity-60 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="h-0.5 w-12 bg-amber-500 rounded-full"></div>
              <span className="font-heading font-black text-xs sm:text-sm tracking-[0.25em] text-slate-800 uppercase">
                HISTÓRIAS DE SUCESSO &bull; RESULTADOS REAIS
              </span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#0f2b48] uppercase">
              DEPOIMENTOS DE <span className="text-cyan-600">FORMANDOS</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm text-xs font-semibold text-slate-700">
            <Award className="w-5 h-5 text-amber-500" />
            <span>Formados com Certificado INEFOP</span>
          </div>
        </motion.div>

        {/* Featured Testimonial Highlight Card + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Showcase Card */}
          <motion.div 
            key={current.id}
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 bg-white rounded-3xl p-8 sm:p-12 shadow-[0_15px_40px_rgba(15,43,72,0.08)] border border-slate-200/80 flex flex-col justify-between relative overflow-hidden"
          >
            <Quote className="absolute top-6 right-8 w-28 h-28 text-slate-100 pointer-events-none" />

            <div className="relative z-10">
              {/* Stars & Category Tag */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-1.5 text-amber-400">
                  {[...Array(current.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                  <span className="ml-2 text-xs font-bold text-slate-600 uppercase tracking-wider font-mono">
                    Avaliação 5.0 &bull; Aluno Casulo
                  </span>
                </div>

                <span className="bg-cyan-50 text-cyan-800 border border-cyan-200 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                  {current.course}
                </span>
              </div>

              {/* Quote text */}
              <blockquote className="font-heading font-medium text-lg sm:text-2xl text-slate-800 leading-relaxed mb-8 italic">
                "{current.quote}"
              </blockquote>
            </div>

            {/* Author details without photo */}
            <div className="relative z-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {/* Monogram Icon Badge */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0f2b48] to-cyan-700 text-white font-display font-black text-xl flex items-center justify-center shadow-md">
                  {getInitials(current.name)}
                </div>
                <div>
                  <h4 className="font-heading font-black text-xl text-[#0f2b48]">
                    {current.name}
                  </h4>
                  <p className="text-xs sm:text-sm font-semibold text-cyan-700">
                    {current.role}
                  </p>
                  <p className="text-xs text-slate-500 font-light">
                    {current.company} &bull; <strong className="text-slate-700">{current.year}</strong>
                  </p>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  id="testimonial-prev-btn"
                  onClick={prevTestimonial}
                  className="p-3 rounded-full bg-slate-100 hover:bg-cyan-500 hover:text-white text-slate-700 transition-colors shadow-sm"
                  aria-label="Depoimento anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  id="testimonial-next-btn"
                  onClick={nextTestimonial}
                  className="p-3 rounded-full bg-[#0f2b48] hover:bg-cyan-500 text-white transition-colors shadow-md"
                  aria-label="Próximo depoimento"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </motion.div>

          {/* Quick List of Testimonials */}
          <div className="lg:col-span-4 flex flex-col gap-3.5">
            {testimonialsData.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`w-full text-left p-5 rounded-2xl transition-all border ${
                  activeIndex === idx
                    ? 'bg-[#0f2b48] text-white border-cyan-500 shadow-lg scale-[1.02]'
                    : 'bg-white text-slate-800 border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${
                    activeIndex === idx ? 'bg-cyan-500 text-slate-950 font-black' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {getInitials(item.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-bold text-sm truncate">
                      {item.name}
                    </div>
                    <div className={`text-xs truncate font-medium ${activeIndex === idx ? 'text-cyan-300' : 'text-slate-600'}`}>
                      {item.course}
                    </div>
                    <div className={`text-[11px] mt-0.5 font-light ${activeIndex === idx ? 'text-slate-300' : 'text-slate-500'}`}>
                      {item.role}
                    </div>
                  </div>
                  {activeIndex === idx && (
                    <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  )}
                </div>
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
