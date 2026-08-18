import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  Award, 
  CheckCircle2, 
  Sparkles,
  MessageCircle,
  Tag,
  Gift,
  Calendar,
  FileText,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { coursesData } from '../data/casuloData';
import { CourseItem } from '../types';

export const CoursesSection: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  const handleContactForCourse = (course: CourseItem) => {
    const message = encodeURIComponent(
      `Olá Centro de Formação Casulo! Gostaria de obter mais informações e garantir minha vaga no *${course.title}* (${course.duration}${course.investment ? ` - ${course.investment}` : ''}) com certificado homologado pelo INEFOP.`
    );
    window.open(`https://wa.me/244931325716?text=${message}`, '_blank');
  };

  return (
    <section id="cursos" className="relative bg-[#0c233c] text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Topographic Dark Overlay */}
      <div className="absolute inset-0 bg-topo-dark opacity-50 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header with Motion */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-0.5 w-12 bg-amber-400 rounded-full"></span>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-amber-300 font-heading">
                OFERTA FORMATIVA HOMOLOGADA
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase">
              CURSOS & CAPACITAÇÕES <span className="text-cyan-400">PROFISSIONAIS</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3 font-light leading-relaxed">
              Catálogo completo de formações práticas, mentoria especializada, turmas contínuas e emissão de Certificado Nacional do <strong className="text-amber-400 font-semibold">INEFOP</strong> válido em todo o território nacional e internacional.
            </p>
          </div>

          {/* INEFOP Official Accreditation Tag */}
          <motion.div 
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-4 bg-[#081a2d] border border-cyan-500/40 p-4 rounded-2xl shadow-xl backdrop-blur-sm"
          >
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Award className="w-8 h-8 flex-shrink-0 animate-pulse" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-white uppercase tracking-wider">Homologado INEFOP / MAPTSS</div>
              <div className="text-cyan-300 font-mono mt-0.5">Polos no Zango 0, 1 e IV</div>
              <div className="text-[11px] text-emerald-400 font-semibold mt-0.5">Vagas Abertas & Início Imediato</div>
            </div>
          </motion.div>
        </motion.div>

        {/* All Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="bg-[#081c30] rounded-3xl overflow-hidden border border-slate-700/80 hover:border-cyan-400 shadow-xl hover:shadow-2xl hover:shadow-cyan-950/50 transition-all duration-500 flex flex-col justify-between group"
            >
              {/* Top Image Banner */}
              <div className="relative h-60 overflow-hidden bg-slate-900">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081c30] via-black/30 to-black/60"></div>

                {/* Category Pill */}
                <div className="absolute top-4 left-4">
                  <span className="bg-[#0f2b48]/90 backdrop-blur-md text-cyan-300 text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-cyan-400/40 shadow-sm">
                    {course.category}
                  </span>
                </div>

                {/* Badge (50% Off / Popular / Vagas Limitadas) */}
                {course.discountBadge ? (
                  <div className="absolute top-4 right-4">
                    <span className="bg-rose-600 text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg animate-pulse">
                      <Gift className="w-3.5 h-3.5" /> {course.discountBadge}
                    </span>
                  </div>
                ) : course.popular ? (
                  <div className="absolute top-4 right-4">
                    <span className="bg-amber-500 text-slate-950 text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                      <Sparkles className="w-3.5 h-3.5" /> Turmas Abertas
                    </span>
                  </div>
                ) : null}

                {/* Duration & Investment Tag Overlay */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
                  <div className="flex items-center gap-1.5 bg-[#081c30]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/60">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-semibold text-white">{course.duration}</span>
                  </div>
                  {course.investment ? (
                    <div className="flex items-center gap-1.5 bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 font-black px-3.5 py-1.5 rounded-lg text-xs shadow-md">
                      <Tag className="w-3.5 h-3.5" />
                      <span>{course.investment}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg text-xs">
                      <span>Consulte Valor</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="font-heading font-black text-lg sm:text-xl text-white group-hover:text-cyan-300 transition-colors leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-3 line-clamp-3 leading-relaxed font-light">
                    {course.description}
                  </p>
                </div>

                {/* Benefits Pill list */}
                <div className="space-y-2 pt-3 border-t border-slate-800/80">
                  <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center justify-between">
                    <span>Benefícios Inclusos:</span>
                    <span className="text-[10px] text-cyan-400 font-mono">INEFOP</span>
                  </div>
                  {course.benefits.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 font-light">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Dual Interactive Buttons */}
                <div className="pt-2 grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setSelectedCourse(course)}
                    className="w-full bg-[#0f2b48] hover:bg-[#153a61] text-slate-200 border border-slate-700 font-heading font-bold text-xs uppercase tracking-wider py-3 px-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Detalhes</span>
                  </button>

                  <button
                    onClick={() => handleContactForCourse(course)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-heading font-black text-xs uppercase tracking-wider py-3 px-2 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-950/40 transition-all group-hover:shadow-emerald-600/30"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white text-emerald-600" />
                    <span>Inscrever-se</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Bottom CTA Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-[#081c30] via-[#0f2e4e] to-[#081c30] border border-cyan-500/40 rounded-3xl p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl"
        >
          <div className="space-y-2 max-w-2xl">
            <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
              Procura formação para a sua equipa ou empresa em Luanda?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light">
              Dispomos de planos de capacitação corporativa in-company e formação customizada para empresas nos nossos 3 polos no Zango com certificação oficial do INEFOP.
            </p>
          </div>
          <button
            onClick={() => {
              const msg = encodeURIComponent('Olá Centro de Formação Casulo! Gostaria de solicitar uma proposta de capacitação corporativa para a minha empresa.');
              window.open(`https://wa.me/244931325716?text=${msg}`, '_blank');
            }}
            className="flex-shrink-0 inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-heading font-black text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Solicitar Proposta Corporativa</span>
          </button>
        </motion.div>

      </div>

      {/* Interactive Course Details Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl bg-[#081c30] text-white rounded-3xl border border-cyan-500/50 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            >
              {/* Modal Banner */}
              <div className="relative h-52 sm:h-64 overflow-hidden bg-slate-900">
                <img
                  src={selectedCourse.image}
                  alt={selectedCourse.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081c30] via-black/40 to-black/60"></div>
                
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
                  aria-label="Fechar modal"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className="bg-cyan-500 text-slate-950 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-md mb-2 inline-block">
                      {selectedCourse.category}
                    </span>
                    <h3 className="font-heading font-black text-xl sm:text-3xl text-white">
                      {selectedCourse.title}
                    </h3>
                  </div>
                  {selectedCourse.investment && (
                    <div className="bg-emerald-500 text-white font-black text-base sm:text-lg px-4 py-2 rounded-xl shadow-lg">
                      {selectedCourse.investment}
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <h4 className="font-heading font-bold text-sm text-cyan-400 uppercase tracking-wider mb-2">
                    Descrição do Curso
                  </h4>
                  <p className="text-sm sm:text-base text-slate-200 font-light leading-relaxed">
                    {selectedCourse.description}
                  </p>
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="font-heading font-bold text-sm text-amber-400 uppercase tracking-wider mb-3">
                    Principais Módulos & Competências Desenvolvidas:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedCourse.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 bg-[#0b233a] p-3 rounded-xl border border-slate-700/60 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inclusions */}
                <div className="bg-[#0b243d] border border-cyan-500/30 rounded-2xl p-5 space-y-3">
                  <div className="font-heading font-bold text-xs text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>Garantias e Benefícios Inclusos no Valor:</span>
                  </div>
                  <div className="space-y-2">
                    {selectedCourse.benefits.map((b, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300 pt-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span><strong>Duração:</strong> {selectedCourse.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cyan-400" />
                    <span><strong>Início:</strong> {selectedCourse.startDate || 'Turmas Contínuas'}</span>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-5 sm:p-6 bg-[#071828] border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-400 text-center sm:text-left">
                  Atendimento em qualquer polo: <strong className="text-white">Zango 0, Zango 1 e Zango IV</strong>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold uppercase transition-colors"
                  >
                    Fechar
                  </button>
                  <button
                    onClick={() => {
                      handleContactForCourse(selectedCourse);
                      setSelectedCourse(null);
                    }}
                    className="flex-1 sm:flex-initial px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Garantir Vaga no WhatsApp</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
