import { useState } from 'react';
import type { Norma } from '../data/legislation';

interface NormaCardProps {
  norma: Norma;
}

const statusColors: Record<string, string> = {
  'Vigente': 'bg-green-100 text-green-800 border-green-300',
  'Vigente com alterações': 'bg-blue-100 text-blue-800 border-blue-300',
  'Parcialmente revogada': 'bg-orange-100 text-orange-800 border-orange-300',
  'Revogada': 'bg-red-100 text-red-800 border-red-300',
};

const esfereColors: Record<string, string> = {
  'Federal': 'bg-indigo-100 text-indigo-800 border-indigo-300',
  'Estadual': 'bg-teal-100 text-teal-800 border-teal-300',
};

export default function NormaCard({ norma }: NormaCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'artigos' | 'resumo' | 'dicas' | 'exemplos'>('resumo');

  const tabs = [
    { id: 'resumo' as const, label: '📋 Resumo', show: true },
    { id: 'artigos' as const, label: `⚖️ Artigos (${norma.artigos.length})`, show: norma.artigos.length > 0 },
    { id: 'dicas' as const, label: `💡 Dicas (${norma.dicas?.length ?? 0})`, show: (norma.dicas?.length ?? 0) > 0 },
    { id: 'exemplos' as const, label: `🎯 Exemplos`, show: (norma.exemplos?.length ?? 0) > 0 },
  ].filter(t => t.show);

  return (
    <div className={`rounded-2xl border-2 shadow-md transition-all duration-300 bg-white overflow-hidden ${
      norma.isNuclear 
        ? 'border-yellow-400 shadow-yellow-100' 
        : 'border-gray-200 hover:border-blue-300'
    }`}>
      {/* Nuclear badge */}
      {norma.isNuclear && (
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 px-4 py-1.5 flex items-center gap-2">
          <span className="text-white text-xs font-bold tracking-widest uppercase">⭐ Norma Nuclear da PMBA — Prioridade Máxima no Concurso</span>
        </div>
      )}

      {/* Header */}
      <div 
        className="p-5 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Badges row */}
            <div className="flex flex-wrap gap-2 mb-2">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${esfereColors[norma.esfera]}`}>
                {norma.esfera}
              </span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${statusColors[norma.status]}`}>
                {norma.status}
              </span>
              {norma.isNuclear && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-800 border border-yellow-400">
                  ⭐ Nuclear
                </span>
              )}
            </div>
            
            {/* Title */}
            <h3 className={`font-bold text-gray-900 text-base leading-snug ${norma.isNuclear ? 'text-blue-900' : ''}`}>
              {norma.numero}
            </h3>
            <p className="text-gray-500 text-xs mt-0.5">{norma.data}</p>
            
            {/* Ementa */}
            <p className="text-gray-700 text-sm mt-2 leading-relaxed line-clamp-2">
              {norma.ementa}
            </p>

            {/* Source */}
            <a 
              href={norma.fonteUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 mt-2 transition-colors"
              onClick={e => e.stopPropagation()}
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              {norma.fonte}
            </a>
          </div>

          {/* Expand button */}
          <div className="flex-shrink-0 mt-1">
            <button 
              className="w-8 h-8 rounded-full bg-blue-50 hover:bg-blue-100 flex items-center justify-center text-blue-600 transition-all"
              aria-label={expanded ? 'Recolher' : 'Expandir'}
            >
              <svg 
                className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} 
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-gray-100">
          {/* Tabs */}
          <div className="flex overflow-x-auto bg-gray-50 border-b border-gray-200 scrollbar-hide">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-700 bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5">
            {/* RESUMO TAB */}
            {activeTab === 'resumo' && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Resumo Objetivo</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">{norma.resumo}</p>
                </div>

                {norma.alteradores.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">📝 Normas Alteradoras</h4>
                    <ul className="space-y-1">
                      {norma.alteradores.map((alt, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="text-orange-500 mt-0.5 flex-shrink-0">•</span>
                          <span>{alt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {norma.observacoes && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
                    <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <span>⚠️</span> Observações Práticas
                    </h4>
                    <p className="text-amber-900 text-sm leading-relaxed">{norma.observacoes}</p>
                  </div>
                )}
              </div>
            )}

            {/* ARTIGOS TAB */}
            {activeTab === 'artigos' && (
              <div className="space-y-4">
                {norma.artigos.map((art, i) => (
                  <div key={i} className="rounded-xl border border-gray-200 overflow-hidden">
                    <div className="bg-blue-800 px-4 py-2 flex items-center gap-2">
                      <span className="text-yellow-300 font-black text-sm">{art.numero}</span>
                    </div>
                    <div className="p-4">
                      <p className="text-gray-700 text-sm leading-relaxed mb-2">{art.texto}</p>
                      {art.relevancia && (
                        <div className="flex items-start gap-2 bg-blue-50 rounded-lg p-3 mt-2">
                          <span className="text-blue-600 font-bold text-xs flex-shrink-0 mt-0.5">📌 RELEVÂNCIA:</span>
                          <span className="text-blue-800 text-xs leading-relaxed">{art.relevancia}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* DICAS TAB */}
            {activeTab === 'dicas' && norma.dicas && (
              <div className="space-y-3">
                {norma.dicas.map((dica, i) => (
                  <div key={i} className="rounded-xl bg-green-50 border border-green-200 p-4">
                    <p className="text-green-900 text-sm leading-relaxed font-medium">{dica}</p>
                  </div>
                ))}
              </div>
            )}

            {/* EXEMPLOS TAB */}
            {activeTab === 'exemplos' && norma.exemplos && (
              <div className="space-y-3">
                {norma.exemplos.map((ex, i) => (
                  <div key={i} className="rounded-xl bg-purple-50 border border-purple-200 p-4">
                    <p className="text-purple-900 text-sm leading-relaxed">{ex}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
