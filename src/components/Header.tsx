import React, { useState, useRef } from 'react';
import { 
  Globe, 
  MapPin, 
  Radio, 
  Calendar, 
  Menu as MenuIcon, 
  X, 
  ArrowRight, 
  PhoneCall, 
  BookOpen, 
  Award,
  Sparkles,
  MessageCircle,
  Clock,
  Images,
  TrendingUp
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CasuloLogo } from './CasuloLogo';
import { casuloImages } from '../data/casuloData';

interface HeaderProps {
  onOpenCampuses: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCampuses }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLang, setActiveLang] = useState<'PT' | 'EN'>('PT');

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent('Olá Centro de Formação Casulo! Gostaria de obter informações sobre vagas, matrículas e turmas abertas homologadas pelo INEFOP.');
    window.open(`https://wa.me/244931325716?text=${text}`, '_blank');
  };

  return (
    <header className="relative w-full bg-[#0b2239] text-white overflow-hidden">
      {/* Topographic Contour lines background layer */}
      <div className="absolute inset-0 bg-topo-dark opacity-70 pointer-events-none z-0"></div>

      {/* Top Utility Bar - Meridian Tech Style */}
      <div className="relative z-20 border-b border-slate-700/50 bg-[#071828]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 py-3 flex items-center justify-between">
          
          {/* Authentic Casulo Logo with Motion */}
          <motion.a 
            href="#" 
            className="flex items-center group"
            whileHover={{ scale: 1.02 }}
          >
            <CasuloLogo variant="light" size="md" />
          </motion.a>

          {/* Right Action & Menu */}
          <div className="hidden lg:flex items-center gap-4 text-xs font-bold tracking-wider uppercase text-slate-200">

            {/* Direct Contact Action Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={openWhatsApp}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-emerald-950/40"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
              <span>FALE CONNOSCO</span>
            </motion.button>

            {/* Meridian-style separator & Menu button */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-700">
              <span className="text-cyan-400 font-extrabold text-lg select-none">//</span>
              <button 
                id="header-btn-menu-desktop"
                onClick={() => setMobileMenuOpen(true)}
                className="flex items-center gap-2 bg-transparent hover:text-cyan-400 font-bold transition-colors"
              >
                <span>MENU</span>
                <MenuIcon className="w-5 h-5 text-cyan-400" />
              </button>
            </div>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={openWhatsApp}
              className="bg-emerald-600 hover:bg-emerald-500 text-white p-2.5 rounded-lg flex items-center justify-center shadow-lg"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </button>
            <button
              id="header-btn-menu-mobile"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-200 hover:text-white focus:outline-none"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden relative z-30 bg-[#071828] border-b border-slate-700 px-6 py-6 space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 gap-3 text-sm font-bold tracking-wider uppercase">
            <button 
              onClick={() => scrollToSection('welcome')} 
              className="text-left py-2 hover:text-cyan-400 border-b border-slate-800"
            >
              Sobre o Casulo (Missão & Visão)
            </button>
            <button 
              onClick={() => scrollToSection('carreiras')} 
              className="text-left py-2 hover:text-cyan-400 border-b border-slate-800 text-cyan-300"
            >
              4 Formações que Alavancam Carreiras
            </button>
            <button 
              onClick={() => scrollToSection('cursos')} 
              className="text-left py-2 hover:text-cyan-400 border-b border-slate-800"
            >
              Cursos Homologados INEFOP
            </button>
            <button 
              onClick={() => scrollToSection('galeria')} 
              className="text-left py-2 hover:text-cyan-400 border-b border-slate-800 text-amber-300"
            >
              Galeria de Fotos & Aulas Práticas
            </button>
            <button 
              onClick={() => scrollToSection('depoimentos')} 
              className="text-left py-2 hover:text-cyan-400 border-b border-slate-800"
            >
              Depoimentos de Sucesso
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenCampuses(); }} 
              className="text-left py-2 hover:text-cyan-400 border-b border-slate-800 flex items-center justify-between"
            >
              <span>Nossos Polos (Zango 0, 1 e IV)</span>
              <MapPin className="w-4 h-4 text-amber-400" />
            </button>
          </div>
          
          <div className="pt-4 flex flex-col gap-3">
            <button
              onClick={() => { setMobileMenuOpen(false); openWhatsApp(); }}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase rounded-lg shadow-lg text-center tracking-wider flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Contactar via WhatsApp</span>
            </button>
            <a
              href="tel:931325716"
              className="w-full py-2.5 border border-cyan-500/50 text-cyan-300 font-semibold rounded-lg text-center text-xs uppercase flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Ligar: (+244) 931 325 716</span>
            </a>
          </div>
        </div>
      )}

      {/* Main Hero Banner with Parallax Effect & Enhanced Brightness */}
      <div ref={heroRef} className="relative z-10 min-h-[650px] sm:min-h-[730px] flex items-center overflow-hidden">
        
        {/* Parallax Background Image Layer */}
        <motion.div 
          style={{ y: backgroundY, scale: backgroundScale }}
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
        >
          <img
            src={casuloImages.graduation}
            alt="Alunos celebrando graduação no Centro de Formação Casulo Zango com certificados INEFOP"
            className="w-full h-[120%] object-cover object-center filter brightness-[0.78] sm:brightness-[0.82] contrast-[1.08]"
            referrerPolicy="no-referrer"
          />
          {/* Subtle Vignette Overlay: Light gradient on left for text readability while leaving image bright & clear */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071828]/95 via-[#071828]/60 to-[#071828]/25"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#071828] via-transparent to-black/20"></div>
          <div className="absolute inset-0 bg-topo-dark opacity-30"></div>
        </motion.div>

        {/* Hero Content Container with Motion & Subtle Parallax Translation */}
        <motion.div 
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 w-full"
        >
          <div className="max-w-4xl">
            
            {/* Left Main Copy */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="w-full"
            >
              {/* Eyebrow Tag */}
              <div className="flex items-center gap-3 mb-4">
                <span className="h-0.5 w-10 bg-cyan-400"></span>
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-cyan-300 font-heading">
                  CENTRO DE FORMAÇÃO CASULO &bull; ZANGO
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white uppercase leading-[0.93] mb-6">
                NADA ENSINA COMO A <span className="text-cyan-400">EXPERIÊNCIA</span>
              </h1>

              {/* Slogan & Purpose */}
              <p className="text-lg sm:text-2xl font-light text-slate-200 mb-8 max-w-3xl leading-relaxed">
                <span className="font-semibold text-amber-400">"Ressignificando Vidas"</span> através de ensino profissional prático, salas climatizadas com 1 computador por formando e certificação oficial homologada pelo <strong className="text-white">INEFOP</strong>.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  id="hero-btn-whatsapp"
                  onClick={openWhatsApp}
                  className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-700 hover:from-emerald-400 hover:to-emerald-600 text-white font-heading font-black text-sm sm:text-base px-8 py-4 rounded-xl shadow-xl shadow-emerald-950/40 uppercase tracking-wider transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                  <span>SOLICITAR INFORMAÇÕES</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  id="hero-btn-courses"
                  onClick={() => scrollToSection('cursos')}
                  className="inline-flex items-center gap-2 bg-[#0e3153]/90 hover:bg-[#14426e] text-white border border-cyan-400/40 font-heading font-bold text-sm sm:text-base px-7 py-4 rounded-xl backdrop-blur-sm uppercase tracking-wider transition-all"
                >
                  <BookOpen className="w-4 h-4 text-cyan-400" />
                  <span>Ver Cursos & Valores</span>
                </motion.button>

                <button
                  id="hero-btn-campuses"
                  onClick={onOpenCampuses}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-cyan-400 font-semibold text-xs sm:text-sm px-3 py-2 transition-colors uppercase tracking-wider"
                >
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>Polos: Zango 0 &bull; Zango 1 &bull; Zango IV</span>
                </button>
              </div>

              {/* Badges Ribbon */}
              <div className="mt-10 pt-6 border-t border-slate-700/60 flex flex-wrap items-center gap-6 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span className="font-semibold text-white">Homologado pelo INEFOP / MAPTSS</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span className="font-semibold">Mentoria & Manuais Inclusos</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span className="font-semibold font-mono text-cyan-300">(+244) 931 325 716</span>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* Diagonal Bottom Edge */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-[#071828] clip-diagonal pointer-events-none"></div>

      </div>
    </header>
  );
};
