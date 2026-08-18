import React from 'react';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  MessageCircle,
  Clock
} from 'lucide-react';
import { CasuloLogo } from './CasuloLogo';

interface FooterProps {
  onOpenCampuses: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCampuses }) => {
  const openWhatsApp = () => {
    const text = encodeURIComponent('Olá Centro de Formação Casulo! Gostaria de esclarecer dúvidas sobre os cursos homologados pelo INEFOP.');
    window.open(`https://wa.me/244931325716?text=${text}`, '_blank');
  };

  return (
    <footer className="bg-[#081e36] text-white pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800 relative overflow-hidden">
      
      {/* Topographic Background */}
      <div className="absolute inset-0 bg-topo-dark opacity-30 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          
          {/* Col 1: Logo & Social (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <CasuloLogo variant="light" size="lg" />

            <p className="text-xs text-slate-300 leading-relaxed font-light">
              <strong className="text-amber-400">"Ressignificando Vidas"</strong> &bull; Oferecendo ensino de qualidade, conforto estrutural com 1 computador por formando, laboratórios equipados e certificação oficial homologada pelo INEFOP no Zango.
            </p>

            {/* Direct WhatsApp Callout */}
            <div className="pt-1">
              <button
                onClick={openWhatsApp}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-xl shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Atendimento WhatsApp (+244 931 325 716)</span>
              </button>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <h4 className="font-heading font-bold text-xs text-slate-300 mb-3 tracking-wider uppercase">
                Redes Sociais Oficiais
              </h4>
              <div className="flex items-center gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-600 bg-[#0b243d] flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400 hover:bg-cyan-500/20 transition-colors"
                  aria-label="Facebook do Casulo"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-600 bg-[#0b243d] flex items-center justify-center text-slate-300 hover:text-white hover:border-pink-400 hover:bg-pink-500/20 transition-colors"
                  aria-label="Instagram do Casulo"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-600 bg-[#0b243d] flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-400 hover:bg-blue-500/20 transition-colors"
                  aria-label="LinkedIn do Casulo"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-600 bg-[#0b243d] flex items-center justify-center text-slate-300 hover:text-white hover:border-red-400 hover:bg-red-500/20 transition-colors"
                  aria-label="YouTube do Casulo"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Polo Zango 0 (Sede) (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-2 text-cyan-400">
              <MapPin className="w-4 h-4" />
              <h4 className="font-heading font-black text-base text-white uppercase tracking-wider">
                Polo Zango 0 (Sede)
              </h4>
            </div>
            <div className="text-xs text-slate-300 space-y-2 font-light">
              <p>
                Telefone:{' '}
                <a href="tel:931325716" className="text-cyan-300 hover:underline font-mono">
                  (+244) 931 325 716
                </a>
              </p>
              <p>
                Geral:{' '}
                <a href="tel:923942544" className="text-cyan-300 hover:underline font-mono">
                  (+244) 923 942 544
                </a>
              </p>
              <p className="pt-1 text-slate-300">
                Centralidade Vida Pacífica, Prédio da Cuca, Bloco 10, Zona 2, Apartamento 201 &bull; Zango 0
              </p>
              <p className="pt-1">
                <a href="mailto:casulo-geral@outlook.com" className="text-cyan-400 hover:underline">
                  casulo-geral@outlook.com
                </a>
              </p>
            </div>
          </div>

          {/* Col 3: Polos Zango 1 & Zango IV (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            {/* Polo Zango 1 */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-400">
                <MapPin className="w-4 h-4" />
                <h4 className="font-heading font-black text-base text-white uppercase tracking-wider">
                  Polo Zango 1
                </h4>
              </div>
              <div className="text-xs text-slate-300 space-y-1 font-light">
                <p>
                  Telefone:{' '}
                  <a href="tel:931325716" className="text-cyan-300 hover:underline font-mono">
                    (+244) 931 325 716
                  </a>
                </p>
                <p>Estrada Principal do Zango, Próximo ao Hotel Pousada &bull; Viana</p>
              </div>
            </div>

            {/* Polo Zango 4 */}
            <div className="space-y-2 pt-2 border-t border-slate-700/60">
              <div className="flex items-center gap-2 text-rose-400">
                <MapPin className="w-4 h-4" />
                <h4 className="font-heading font-black text-base text-white uppercase tracking-wider">
                  Polo Zango IV
                </h4>
              </div>
              <div className="text-xs text-slate-300 space-y-1 font-light">
                <p>
                  Telefone:{' '}
                  <a href="tel:923942544" className="text-cyan-300 hover:underline font-mono">
                    (+244) 923 942 544
                  </a>
                </p>
                <p>Paragem do SIAC, Edifício Amarelo &bull; Luanda</p>
              </div>
            </div>
          </div>

          {/* Col 4: Links Rápidos (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-light">
              <li>
                <button onClick={onOpenCampuses} className="hover:text-cyan-400 transition-colors text-left">
                  Mapa dos Polos
                </button>
              </li>
              <li>
                <a href="#cursos" className="hover:text-cyan-400 transition-colors">
                  Catálogo de Cursos
                </a>
              </li>
              <li>
                <a href="#welcome" className="hover:text-cyan-400 transition-colors">
                  Sobre o Casulo
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-cyan-400 transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-cyan-400 transition-colors">
                  Certificado INEFOP
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Non-discrimination clause */}
        <div className="pt-8 border-t border-slate-700/60 text-center text-xs text-slate-400 leading-relaxed max-w-4xl mx-auto font-light">
          <p className="mb-4">
            O <strong>Centro de Formação Casulo</strong> não compactua com qualquer forma de discriminação baseada em género, raça, etnia, religião, condição física ou estatuto social em nenhum dos seus programas ou atividades formativas. O nosso compromisso é com a educação inclusiva, a capacitação técnica de excelência e a valorização do ser humano em toda a extensão do Zango e de Angola.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500 font-mono">
            <span>&copy; {new Date().getFullYear()} Centro de Formação Casulo &bull; Todos os direitos reservados.</span>
            <span>&bull;</span>
            <span className="text-cyan-400 font-semibold">Homologado pelo INEFOP</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
