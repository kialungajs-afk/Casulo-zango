import React from 'react';
import { X, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { campusesData } from '../data/casuloData';

interface CampusesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CampusesModal: React.FC<CampusesModalProps> = ({ 
  isOpen, 
  onClose 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#081c30] text-white rounded-3xl border border-slate-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-[#0b243d] border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-xl border border-cyan-500/30">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-black text-xl sm:text-2xl text-white uppercase tracking-tight">
                Polos & Unidades Casulo no Zango
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Presença estratégica no Zango 0, Zango 1 e Zango IV
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {campusesData.map((campus) => (
              <div
                key={campus.id}
                className="bg-[#0b233a] rounded-2xl p-6 border border-slate-700/60 flex flex-col justify-between hover:border-cyan-400/50 transition-all group"
              >
                <div>
                  <div className="inline-block bg-cyan-500/10 text-cyan-400 text-xs font-bold px-3 py-1 rounded-full border border-cyan-500/30 uppercase tracking-wider mb-3">
                    {campus.badge}
                  </div>
                  <h4 className="font-heading font-black text-lg text-white mb-2">
                    {campus.name}
                  </h4>
                  <p className="text-xs text-slate-300 mb-4 font-light leading-relaxed">
                    {campus.address}
                  </p>

                  <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-700/60 pt-4">
                    <div className="flex items-start gap-2">
                      <Phone className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <div>
                        {campus.phone.map((p, i) => (
                          <div key={i} className="font-mono">{p}</div>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                      <span className="truncate">{campus.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span>{campus.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700/60 flex flex-col gap-2">
                  <a
                    href={`https://wa.me/244931325716?text=Ol%C3%A1%20Centro%20de%20Forma%C3%A7%C3%A3o%20Casulo!%20Gostaria%20de%20obter%20informa%C3%A7%C3%B5es%20sobre%20as%20turmas%20no%20${encodeURIComponent(campus.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Falar no WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-[#071828] border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            Linha Geral de Apoio: <strong className="text-white">(+244) 931 325 716 / 923 942 544</strong>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold uppercase rounded-lg text-xs"
          >
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
};
