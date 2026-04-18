import type { Norma } from '../data/legislation';

interface TabelaMestraProps {
  normas: Norma[];
}

const statusColors: Record<string, string> = {
  'Vigente': 'text-green-700 bg-green-50 border-green-200',
  'Vigente com alterações': 'text-blue-700 bg-blue-50 border-blue-200',
  'Parcialmente revogada': 'text-orange-700 bg-orange-50 border-orange-200',
  'Revogada': 'text-red-700 bg-red-50 border-red-200',
};

export default function TabelaMestra({ normas }: TabelaMestraProps) {
  return (
    <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm bg-white">
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-5 py-4 flex items-center gap-3">
        <span className="text-2xl">📊</span>
        <div>
          <h2 className="text-white font-bold text-lg">Tabela Mestra — Índice Normativo</h2>
          <p className="text-blue-200 text-xs">Todas as normas catalogadas · Fontes oficiais</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Norma</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider hidden md:table-cell">Tema</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Esfera</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Vigência</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider hidden xl:table-cell">Fonte Oficial</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {normas.map((norma, index) => (
              <tr 
                key={norma.id} 
                className={`hover:bg-blue-50/30 transition-colors ${norma.isNuclear ? 'bg-yellow-50/50' : index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-start gap-2">
                    {norma.isNuclear && <span className="text-yellow-500 flex-shrink-0 text-xs mt-0.5">⭐</span>}
                    <span className={`font-semibold text-xs leading-tight ${norma.isNuclear ? 'text-blue-900' : 'text-gray-800'}`}>
                      {norma.numero}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <p className="text-gray-600 text-xs leading-tight line-clamp-2 max-w-xs">{norma.ementa}</p>
                </td>
                <td className="px-4 py-3 hidden lg:table-cell">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    norma.esfera === 'Federal' 
                      ? 'bg-indigo-100 text-indigo-700' 
                      : 'bg-teal-100 text-teal-700'
                  }`}>
                    {norma.esfera}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${statusColors[norma.status]}`}>
                    {norma.status.split(' ').slice(0, 2).join(' ')}
                  </span>
                </td>
                <td className="px-4 py-3 hidden xl:table-cell">
                  <a 
                    href={norma.fonteUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 hover:underline transition-colors line-clamp-1 max-w-xs"
                  >
                    {norma.fonte}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
