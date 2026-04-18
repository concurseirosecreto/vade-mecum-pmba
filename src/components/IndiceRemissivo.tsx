import { indiceRemissivo, normas, notaTecnicaCompatibilidade } from '../data/legislation';

interface IndiceRemissivoProps {
  onSelectNorma: (id: string) => void;
}

export default function IndiceRemissivo({ onSelectNorma }: IndiceRemissivoProps) {
  const assuntos = Object.keys(indiceRemissivo).sort();

  const getNormaById = (id: string) => normas.find(n => n.id === id);

  return (
    <div className="space-y-8">
      {/* Índice Remissivo por Assunto */}
      <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm bg-white">
        <div className="bg-gradient-to-r from-teal-800 to-teal-700 px-5 py-4 flex items-center gap-3">
          <span className="text-2xl">🔎</span>
          <div>
            <h2 className="text-white font-bold text-lg">Índice Remissivo por Assunto</h2>
            <p className="text-teal-200 text-xs">Encontre a norma pelo tema que precisa estudar</p>
          </div>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {assuntos.map(assunto => (
              <div key={assunto} className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                <div className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0"></span>
                  {assunto}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {indiceRemissivo[assunto].map(id => {
                    const norma = getNormaById(id);
                    if (!norma) return null;
                    return (
                      <button
                        key={id}
                        onClick={() => onSelectNorma(id)}
                        className="text-xs bg-teal-50 text-teal-700 border border-teal-200 rounded-full px-2 py-0.5 hover:bg-teal-100 transition-colors font-medium"
                      >
                        {norma.numero.length > 30 ? norma.numero.slice(0, 30) + '…' : norma.numero}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Índice por Número de Norma */}
      <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm bg-white">
        <div className="bg-gradient-to-r from-purple-800 to-purple-700 px-5 py-4 flex items-center gap-3">
          <span className="text-2xl">🔢</span>
          <div>
            <h2 className="text-white font-bold text-lg">Índice por Número de Norma</h2>
            <p className="text-purple-200 text-xs">Localização direta da legislação</p>
          </div>
        </div>
        <div className="p-5">
          <div className="space-y-2">
            {normas
              .slice()
              .sort((a, b) => a.numero.localeCompare(b.numero))
              .map(norma => (
                <div 
                  key={norma.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 transition-colors border border-transparent hover:border-purple-200 cursor-pointer group"
                  onClick={() => onSelectNorma(norma.id)}
                >
                  {norma.isNuclear && <span className="text-yellow-500 flex-shrink-0">⭐</span>}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-800 text-sm group-hover:text-purple-800 transition-colors leading-tight">
                      {norma.numero}
                    </div>
                    <div className="text-gray-500 text-xs mt-0.5 line-clamp-1">{norma.ementa}</div>
                  </div>
                  <div className="flex-shrink-0">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      norma.esfera === 'Federal' 
                        ? 'bg-indigo-100 text-indigo-700' 
                        : 'bg-teal-100 text-teal-700'
                    }`}>
                      {norma.esfera}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Lista de Normas Alteradoras */}
      <div className="rounded-2xl border border-orange-200 overflow-hidden shadow-sm bg-white">
        <div className="bg-gradient-to-r from-orange-700 to-orange-600 px-5 py-4 flex items-center gap-3">
          <span className="text-2xl">🔄</span>
          <div>
            <h2 className="text-white font-bold text-lg">Lista de Normas Alteradoras a Conferir</h2>
            <p className="text-orange-200 text-xs">Verifique sempre o texto consolidado nas fontes oficiais</p>
          </div>
        </div>
        <div className="p-5">
          <div className="mb-4 bg-orange-50 border border-orange-200 rounded-xl p-4">
            <p className="text-orange-900 text-sm font-medium">
              ⚠️ <strong>Atenção:</strong> Para o concurso, sempre consulte as normas na versão mais recente (texto consolidado). 
              As alterações abaixo podem ter modificado artigos importantes. Verifique nas fontes oficiais indicadas neste Vade Mecum.
            </p>
          </div>
          <div className="space-y-4">
            {normas.filter(n => n.alteradores.length > 0).map(norma => (
              <div key={norma.id} className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                  <span className="font-semibold text-gray-800 text-sm">
                    {norma.isNuclear ? '⭐ ' : ''}{norma.numero}
                  </span>
                </div>
                <div className="px-4 py-3">
                  <ul className="space-y-1">
                    {norma.alteradores.map((alt, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                        <span className="text-orange-500 flex-shrink-0 mt-0.5">→</span>
                        <span>{alt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nota Técnica */}
      <div className="rounded-2xl border border-red-200 overflow-hidden shadow-sm bg-white">
        <div className="bg-gradient-to-r from-red-800 to-red-700 px-5 py-4 flex items-center gap-3">
          <span className="text-2xl">📌</span>
          <div>
            <h2 className="text-white font-bold text-lg">Nota Técnica de Compatibilidade Normativa</h2>
            <p className="text-red-200 text-xs">RDPM-BA × Legislação Federal Superveniente</p>
          </div>
        </div>
        <div className="p-5">
          <div className="prose prose-sm max-w-none">
            {notaTecnicaCompatibilidade.split('\n').filter(Boolean).map((line, i) => {
              if (line.startsWith('## ')) return (
                <h3 key={i} className="text-lg font-bold text-red-900 mt-4 mb-2">{line.replace('## ', '')}</h3>
              );
              if (line.startsWith('### ')) return (
                <h4 key={i} className="text-base font-bold text-gray-800 mt-3 mb-1">{line.replace('### ', '')}</h4>
              );
              if (line.startsWith('**') && line.endsWith('**')) return (
                <p key={i} className="font-bold text-gray-800 mt-2 text-sm">{line.replace(/\*\*/g, '')}</p>
              );
              return (
                <p key={i} className="text-gray-700 text-sm leading-relaxed mt-1">{line}</p>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
