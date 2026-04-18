import { capitulos } from '../data/legislation';

interface SidebarProps {
  activeCapitulo: number | null;
  onSelectCapitulo: (id: number | null) => void;
  countByCapitulo: Record<number, number>;
}

export default function Sidebar({ activeCapitulo, onSelectCapitulo, countByCapitulo }: SidebarProps) {
  return (
    <aside className="w-full lg:w-72 flex-shrink-0">
      <div className="sticky top-4 space-y-2">
        {/* All button */}
        <button
          onClick={() => onSelectCapitulo(null)}
          className={`w-full text-left rounded-xl px-4 py-3 transition-all font-semibold text-sm flex items-center gap-3 shadow-sm ${
            activeCapitulo === null
              ? 'bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg shadow-blue-200'
              : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-200 hover:border-blue-300'
          }`}
        >
          <span className="text-xl">📚</span>
          <div className="flex-1 min-w-0">
            <div>Todas as Normas</div>
            <div className={`text-xs font-normal ${activeCapitulo === null ? 'text-blue-200' : 'text-gray-400'}`}>
              {Object.values(countByCapitulo).reduce((a, b) => a + b, 0)} normas
            </div>
          </div>
        </button>

        <div className="pt-2 pb-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">Capítulos</p>
        </div>

        {capitulos.map(cap => (
          <button
            key={cap.id}
            onClick={() => onSelectCapitulo(cap.id)}
            className={`w-full text-left rounded-xl px-4 py-3 transition-all font-medium text-sm flex items-center gap-3 shadow-sm ${
              activeCapitulo === cap.id
                ? `bg-gradient-to-r ${cap.cor} text-white shadow-lg`
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-gray-300'
            }`}
          >
            <span className="text-lg flex-shrink-0">{cap.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="leading-tight line-clamp-2 text-xs font-semibold">{cap.titulo}</div>
              {countByCapitulo[cap.id] !== undefined && (
                <div className={`text-xs font-normal mt-0.5 ${activeCapitulo === cap.id ? 'text-white/70' : 'text-gray-400'}`}>
                  {countByCapitulo[cap.id]} norma{countByCapitulo[cap.id] !== 1 ? 's' : ''}
                </div>
              )}
            </div>
          </button>
        ))}

        {/* Quick tips box */}
        <div className="mt-4 rounded-xl bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">🏆</span>
            <span className="font-bold text-yellow-800 text-xs uppercase tracking-wide">Dica de Ouro</span>
          </div>
          <p className="text-yellow-900 text-xs leading-relaxed">
            As normas marcadas com <span className="font-bold text-yellow-700">⭐ Nuclear</span> são as mais cobradas nos concursos da PMBA. Priorize estudá-las!
          </p>
        </div>

        {/* Legend */}
        <div className="rounded-xl bg-white border border-gray-200 p-4 space-y-2">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Legenda de Status</p>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500 flex-shrink-0"></span>
            <span className="text-xs text-gray-600">Vigente</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500 flex-shrink-0"></span>
            <span className="text-xs text-gray-600">Vigente com alterações</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-orange-500 flex-shrink-0"></span>
            <span className="text-xs text-gray-600">Parcialmente revogada</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0"></span>
            <span className="text-xs text-gray-600">Revogada</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
