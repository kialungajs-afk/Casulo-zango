import React, { useState } from 'react';
import { 
  Camera, 
  X, 
  ZoomIn, 
  MessageCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { photoGalleryData } from '../data/casuloData';

export const PhotoGallerySection: React.FC = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % photoGalleryData.length);
    }
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + photoGalleryData.length) % photoGalleryData.length);
    }
  };

  return (
    <section className="relative bg-[#071828] text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Topo */}
      <div className="absolute inset-0 bg-topo-dark opacity-30 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-0.5 w-12 bg-cyan-400"></span>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-cyan-300 font-heading">
                REGISTOS REAIS DAS NOSSAS TURMAS
              </span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase">
              VIDA NO CASULO & <span className="text-amber-400">AULAS PRÁTICAS</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mt-3 font-light">
              Espreite o dia a dia dos nossos alunos nos polos do Zango: salas de computadores climatizadas (1 PC por aluno), entrega de certificados homologados pelo INEFOP e corpo docente qualificado.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#0b243d] border border-slate-700 p-3 rounded-2xl">
            <Camera className="w-5 h-5 text-cyan-400" />
            <span className="text-xs font-mono text-slate-300 font-bold uppercase">
              {photoGalleryData.length} Registos Fotográficos Oficiais
            </span>
          </div>
        </motion.div>

        {/* Gallery 2x2 Grid with Motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {photoGalleryData.map((item, index) => {
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => openLightbox(index)}
                className="group relative rounded-3xl overflow-hidden cursor-pointer border border-slate-700/80 hover:border-cyan-400 bg-slate-900 shadow-xl transition-all h-80 sm:h-96"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071828] via-black/20 to-transparent"></div>

                {/* Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-[#081a2d]/90 backdrop-blur-md text-cyan-300 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-cyan-400/40">
                    {item.category}
                  </span>
                </div>

                {/* Zoom Icon indicator */}
                <div className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Bottom Title & Description */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-heading font-black text-lg sm:text-2xl text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2 font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <div 
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#081c30] rounded-3xl border border-cyan-500/50 shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/70 hover:bg-black text-white transition-colors"
                aria-label="Fechar visualizador"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Lightbox Main Image */}
              <div className="relative max-h-[65vh] overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={photoGalleryData[selectedPhotoIndex].image}
                  alt={photoGalleryData[selectedPhotoIndex].title}
                  className="max-h-[65vh] w-full object-contain"
                  referrerPolicy="no-referrer"
                />

                {/* Prev / Next Controls */}
                <button
                  onClick={prevPhoto}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextPhoto}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
                  aria-label="Próxima foto"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Caption & WhatsApp Action */}
              <div className="p-6 bg-[#0b243d] border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider block mb-1">
                    {photoGalleryData[selectedPhotoIndex].category} ({selectedPhotoIndex + 1} de {photoGalleryData.length})
                  </span>
                  <h4 className="font-heading font-black text-lg sm:text-xl text-white">
                    {photoGalleryData[selectedPhotoIndex].title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 font-light max-w-xl">
                    {photoGalleryData[selectedPhotoIndex].description}
                  </p>
                </div>

                <button
                  onClick={() => {
                    const msg = encodeURIComponent(`Olá Centro de Formação Casulo! Vi a foto "${photoGalleryData[selectedPhotoIndex].title}" no site e gostaria de saber informações sobre turmas e inscrições.`);
                    window.open(`https://wa.me/244931325716?text=${msg}`, '_blank');
                  }}
                  className="flex-shrink-0 bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Saber Mais no WhatsApp</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
