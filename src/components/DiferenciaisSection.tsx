import React from 'react';
import { Award, Zap, Users2, Building, Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface DiferenciaisSectionProps {
  onOpenCampuses: () => void;
}

export const DiferenciaisSection: React.FC<DiferenciaisSectionProps> = ({ onOpenCampuses }) => {
  const pilares = [
    {
      icon: Award,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-400/30',
      title: 'Certificação Oficial INEFOP',
      description: 'Todos os nossos cursos conferem certificados reconhecidos e homologados pelo Instituto Nacional de Emprego e Formação Profissional.',
      points: ['Validade nacional e internacional', 'Registo oficial no sistema', 'Maior aceitação em processos de recrutamento'],
    },
    {
      icon: Zap,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-400/30',
      title: 'Filosofia Kaizen & 80% Prática',
      description: 'Cultura de melhoria contínua onde o aluno aprende executando tarefas reais em laboratórios e bancadas técnicas equipadas.',
      points: ['Aprenda fazendo desde o 1º dia', 'Resolução de problemas do mercado', 'Foco em produtividade e qualidade'],
    },
    {
      icon: Users2,
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/10',
      borderColor: 'border-rose-400/30',
      title: 'Mentoria & Apoio à Carreira',
      description: 'Acompanhamento próximo por instrutores experientes do mercado, orientação para entrevistas e conexão com a nossa rede de empresas.',
      points: ['Feedback individualizado', 'Orientação para estágios e empregos', 'Workshops de desenvolvimento pessoal'],
    },
    {
      icon: Building,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-400/30',
      title: '3 Polos no Zango & Turmas Reduzidas',
      description: 'Estruturas com ar condicionado, projetores e computadores no Zango 0, Zango 1 e Zango 4, limitando alunos por turma.',
      points: ['Salas climatizadas e seguras', 'Máximo 15 a 20 alunos por turma', 'Localizações de fácil acesso no Zango'],
    },
  ];

  return (
    <section id="diferenciais" className="relative bg-[#07192b] text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Topographic Background */}
      <div className="absolute inset-0 bg-topo-dark opacity-40 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-cyan-500/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-cyan-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>POR QUE ESCOLHER O CASULO?</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-tight">
            A NOSSA FÓRMULA DE <span className="text-cyan-400">EXCELÊNCIA</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-4 font-light leading-relaxed">
            Combinamos rigor pedagógico, infraestrutura de ponta e acompanhamento humano para transformar o potencial dos nossos alunos em resultados reais de mercado.
          </p>
        </motion.div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pilares.map((pilar, idx) => {
            const Icon = pilar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="bg-[#0b243d]/80 rounded-3xl p-7 border border-slate-700/60 hover:border-cyan-400/50 hover:bg-[#0e2f50] transition-all duration-500 flex flex-col justify-between group shadow-xl"
              >
                <div>
                  <div className={`w-16 h-16 rounded-2xl ${pilar.bgColor} ${pilar.borderColor} border flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-[0_8px_25px_rgba(0,163,224,0.2)] transition-all duration-500 relative`}>
                    <Icon className={`w-8 h-8 ${pilar.color}`} strokeWidth={2.2} />
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400"></div>
                  </div>
                  <h3 className="font-heading font-black text-lg text-white mb-3 leading-snug group-hover:text-cyan-300 transition-colors">
                    {pilar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mb-6">
                    {pilar.description}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-slate-700/50">
                  {pilar.points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300 font-light">
                      <Check className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Callout Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-[#0d3054] to-[#081e35] border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl"
        >
          <div>
            <h4 className="font-heading font-bold text-lg text-white">
              Deseja conhecer as instalações físicas dos nossos polos?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-light">
              Visite-nos no Zango 0 (Vida Pacífica), Zango 1 (Hotel Pousada) ou Zango 4 (Paragem do SIAC).
            </p>
          </div>
          <button
            onClick={onOpenCampuses}
            className="whitespace-nowrap px-6 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-heading font-black text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg"
          >
            Ver Moradas & Contactos dos Polos
          </button>
        </motion.div>

      </div>
    </section>
  );
};
