/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { WelcomeSection } from './components/WelcomeSection';
import { NumbersSection } from './components/NumbersSection';
import { CareerBoostersSection } from './components/CareerBoostersSection';
import { CoursesSection } from './components/CoursesSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { DiferenciaisSection } from './components/DiferenciaisSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { CampusesModal } from './components/CampusesModal';
import { MessageCircle, PhoneCall } from 'lucide-react';

export default function App() {
  const [campusesOpen, setCampusesOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#071828] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* 1. Header & Hero Section com Fotos Reais & Meridian Tech Style */}
      <Header
        onOpenCampuses={() => setCampusesOpen(true)}
      />

      {/* 2. Welcome / Sobre Nós Section (Valores, Missão, Visão) */}
      <WelcomeSection />

      {/* 3. Numbers / De Relance Section (4000+, 93%, 435, 700+) */}
      <NumbersSection 
        onOpenCampuses={() => setCampusesOpen(true)} 
      />

      {/* 4. 4 Formações Estratégicas que Alavancam Qualquer Carreira (Carrossel Interativo) */}
      <div id="carreiras">
        <CareerBoostersSection />
      </div>

      {/* 5. Cursos & Formações Homologadas INEFOP (Sem Filtros - Exibição Completa) */}
      <CoursesSection />

      {/* 6. Galeria de Fotos Reais das Aulas Práticas, Formaturas e Equipa */}
      <div id="galeria">
        <PhotoGallerySection />
      </div>

      {/* 7. Diferenciais & Filosofia Kaizen */}
      <DiferenciaisSection onOpenCampuses={() => setCampusesOpen(true)} />

      {/* 8. Depoimentos de Alunos Certificados */}
      <TestimonialsSection />

      {/* 9. Rodapé Oficial (3 Polos Zango 0, 1 e 4 + Contactos + INEFOP) */}
      <Footer
        onOpenCampuses={() => setCampusesOpen(true)}
      />

      {/* Floating Fast WhatsApp Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <a
          href="https://wa.me/244931325716?text=Ol%C3%A1%20Centro%20de%20Forma%C3%A7%C3%A3o%20Casulo!%20Gostaria%20de%20obter%20informa%C3%A7%C3%B5es%20sobre%20as%20vagas%20e%20matr%C3%ADculas."
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-3.5 rounded-full shadow-2xl shadow-emerald-950/80 transition-all hover:scale-105 active:scale-95 border border-emerald-300/30"
          aria-label="Falar no WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-white text-emerald-500" />
          <span className="font-bold text-xs uppercase tracking-wider hidden sm:inline">
            Falar no WhatsApp
          </span>
        </a>
      </div>

      {/* Polos & Campuses Modal */}
      <CampusesModal
        isOpen={campusesOpen}
        onClose={() => setCampusesOpen(false)}
      />

    </div>
  );
}
