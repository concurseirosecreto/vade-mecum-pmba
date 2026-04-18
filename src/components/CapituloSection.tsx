import NormaCard from './NormaCard';
import type { Norma } from '../data/legislation';
import { capitulos } from '../data/legislation';

interface CapituloSectionProps {
  capituloId: number;
  normas: Norma[];
}

export default function CapituloSection({ capituloId, normas }: CapituloSectionProps) {
  const cap = capitulos.find(c => c.id === capituloId);
  if (!cap || normas.length === 0) return null;

  return (
    <section className="mb-8" id={`cap-${capituloId}`}>
      {/* Chapter header */}
      <div className={`rounded-xl bg-gradient-to-r ${cap.cor} p-4 mb-4 flex items-center gap-3 shadow-md`}>
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
          {cap.icon}
        </div>
        <div>
          <div className="text-white/70 text-xs font-bold uppercase tracking-widest">Capítulo {capituloId}</div>
          <h2 className="text-white font-black text-lg leading-tight">{cap.titulo}</h2>
          <div className="text-white/60 text-xs mt-0.5">{normas.length} norma{normas.length !== 1 ? 's' : ''} neste capítulo</div>
        </div>
        {normas.some(n => n.isNuclear) && (
          <div className="ml-auto flex-shrink-0 bg-yellow-400/20 border border-yellow-400/40 rounded-full px-3 py-1">
            <span className="text-yellow-300 text-xs font-bold">⭐ Inclui Nucleares</span>
          </div>
        )}
      </div>

      {/* Normas */}
      <div className="space-y-4">
        {normas.map(norma => (
          <NormaCard key={norma.id} norma={norma} />
        ))}
      </div>
    </section>
  );
}
