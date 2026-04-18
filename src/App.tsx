import { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HeroSection from './components/HeroSection';
import TabelaMestra from './components/TabelaMestra';
import CapituloSection from './components/CapituloSection';
import IndiceRemissivo from './components/IndiceRemissivo';
import { normas, capitulos } from './data/legislation';

type View = 'tabela' | 'normas' | 'indices';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCapitulo, setActiveCapitulo] = useState<number | null>(null);
  const [view, setView] = useState<View>('normas');
  const [highlightedNorma, setHighlightedNorma] = useState<string | null>(null);


  const filteredNormas = useMemo(() => {
    let result = normas;
    
    if (activeCapitulo !== null) {
      result = result.filter(n => n.capitulo === activeCapitulo);
    }
    
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(n =>
        n.numero.toLowerCase().includes(term) ||
        n.ementa.toLowerCase().includes(term) ||
        n.resumo.toLowerCase().includes(term) ||
        n.artigos.some(a => a.texto.toLowerCase().includes(term) || a.relevancia?.toLowerCase().includes(term)) ||
        n.dicas?.some(d => d.toLowerCase().includes(term)) ||
        n.alteradores.some(a => a.toLowerCase().includes(term))
      );
    }
    
    return result;
  }, [searchTerm, activeCapitulo]);

  const normasByCapitulo = useMemo(() => {
    const map: Record<number, typeof normas> = {};
    filteredNormas.forEach(n => {
      if (!map[n.capitulo]) map[n.capitulo] = [];
      map[n.capitulo].push(n);
    });
    return map;
  }, [filteredNormas]);

  const countByCapitulo = useMemo(() => {
    const map: Record<number, number> = {};
    normas.forEach(n => {
      map[n.capitulo] = (map[n.capitulo] || 0) + 1;
    });
    return map;
  }, []);

  const handleSelectNorma = (id: string) => {
    const norma = normas.find(n => n.id === id);
    if (norma) {
      setView('normas');
      setActiveCapitulo(norma.capitulo);
      setSearchTerm('');
      setHighlightedNorma(id);
    }
  };

  useEffect(() => {
    if (highlightedNorma) {
      const timeout = setTimeout(() => {
        const el = document.getElementById(`norma-${highlightedNorma}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.add('ring-4', 'ring-yellow-400', 'ring-offset-2');
          setTimeout(() => {
            el.classList.remove('ring-4', 'ring-yellow-400', 'ring-offset-2');
            setHighlightedNorma(null);
          }, 2500);
        }
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [highlightedNorma, view, activeCapitulo]);

  const nucleares = normas.filter(n => n.isNuclear);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onSearch={setSearchTerm} searchTerm={searchTerm} />

      {/* Main navigation tabs */}
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide">
            {[
              { id: 'normas' as View, label: '📚 Legislação', desc: 'Todas as normas organizadas' },
              { id: 'tabela' as View, label: '📊 Tabela Mestra', desc: 'Visão geral das normas' },
              { id: 'indices' as View, label: '🔎 Índices e Anexos', desc: 'Remissivo, alteradores e nota técnica' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setView(tab.id)}
                className={`flex-shrink-0 flex flex-col items-start px-5 py-3 border-b-2 transition-all ${
                  view === tab.id
                    ? 'border-blue-800 text-blue-900'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="font-bold text-sm">{tab.label}</span>
                <span className="text-xs text-gray-400 hidden sm:block">{tab.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* NORMAS VIEW */}
        {view === 'normas' && (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar */}
            <Sidebar
              activeCapitulo={activeCapitulo}
              onSelectCapitulo={(id) => {
                setActiveCapitulo(id);
                setSearchTerm('');
              }}
              countByCapitulo={countByCapitulo}
            />

            {/* Main content */}
            <main className="flex-1 min-w-0">
              {/* Hero section — shown only when no filter */}
              {activeCapitulo === null && !searchTerm && (
                <HeroSection />
              )}

              {/* Normas Nucleares highlight */}
              {activeCapitulo === null && !searchTerm && (
                <div className="mb-6 rounded-2xl border-2 border-yellow-400 bg-yellow-50 overflow-hidden shadow-sm">
                  <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 px-5 py-3 flex items-center gap-3">
                    <span className="text-2xl">⭐</span>
                    <div>
                      <h3 className="text-white font-black text-base">Normas Nucleares da PMBA</h3>
                      <p className="text-yellow-100 text-xs">Prioridade máxima no estudo para o concurso</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex flex-wrap gap-2">
                      {nucleares.map(n => (
                        <button
                          key={n.id}
                          onClick={() => {
                            setActiveCapitulo(n.capitulo);
                            setHighlightedNorma(n.id);
                          }}
                          className="bg-white border-2 border-yellow-300 rounded-xl px-3 py-2 text-left hover:bg-yellow-100 hover:border-yellow-500 transition-all shadow-sm group"
                        >
                          <div className="font-bold text-blue-900 text-xs group-hover:text-blue-700 leading-tight">
                            ⭐ {n.numero}
                          </div>
                          <div className={`text-xs mt-0.5 font-medium ${
                            n.status === 'Vigente' ? 'text-green-600' : 'text-blue-600'
                          }`}>
                            {n.status}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Search results info */}
              {searchTerm && (
                <div className="mb-4 flex items-center gap-3 bg-white rounded-xl border border-blue-200 p-4 shadow-sm">
                  <span className="text-2xl">🔍</span>
                  <div>
                    <p className="text-gray-800 font-semibold text-sm">
                      {filteredNormas.length} resultado{filteredNormas.length !== 1 ? 's' : ''} para "{searchTerm}"
                    </p>
                    <p className="text-gray-500 text-xs">
                      {filteredNormas.length === 0 ? 'Nenhuma norma encontrada. Tente outro termo.' : 'Clique em cada norma para expandir os detalhes.'}
                    </p>
                  </div>
                </div>
              )}

              {/* No results */}
              {filteredNormas.length === 0 && (
                <div className="text-center py-16 text-gray-400">
                  <div className="text-6xl mb-4">📭</div>
                  <p className="text-lg font-semibold">Nenhuma norma encontrada</p>
                  <p className="text-sm mt-1">Tente ajustar os filtros ou o termo de busca.</p>
                  <button
                    onClick={() => { setSearchTerm(''); setActiveCapitulo(null); }}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    Limpar filtros
                  </button>
                </div>
              )}

              {/* Render by chapter */}
              {activeCapitulo === null && !searchTerm ? (
                capitulos.map(cap => (
                  normasByCapitulo[cap.id] ? (
                    <div key={cap.id} id={`norma-section-${cap.id}`}>
                      <CapituloSection
                        capituloId={cap.id}
                        normas={normasByCapitulo[cap.id]}
                      />
                    </div>
                  ) : null
                ))
              ) : activeCapitulo !== null ? (
                <div>
                  {normasByCapitulo[activeCapitulo]?.length > 0 && (
                    <CapituloSection
                      capituloId={activeCapitulo}
                      normas={normasByCapitulo[activeCapitulo]}
                    />
                  )}
                </div>
              ) : (
                // Search results across chapters
                <div>
                  {capitulos.map(cap => (
                    normasByCapitulo[cap.id] ? (
                      <div key={cap.id}>
                        <CapituloSection
                          capituloId={cap.id}
                          normas={normasByCapitulo[cap.id]}
                        />
                      </div>
                    ) : null
                  ))}
                </div>
              )}
            </main>
          </div>
        )}

        {/* TABELA VIEW */}
        {view === 'tabela' && (
          <div>
            <TabelaMestra normas={normas} />
          </div>
        )}

        {/* INDICES VIEW */}
        {view === 'indices' && (
          <IndiceRemissivo onSelectNorma={handleSelectNorma} />
        )}
      </div>

      {/* Footer */}
      <footer className="bg-blue-950 text-white mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center font-black text-blue-900 text-sm">PM</div>
            <div>
              <div className="font-black text-lg">VADE MECUM PMBA</div>
              <div className="text-blue-300 text-xs">Polícia Militar do Estado da Bahia</div>
            </div>
          </div>
          <p className="text-blue-300 text-xs max-w-2xl mx-auto leading-relaxed">
            Material elaborado para fins de estudo e consulta. Sempre verifique a versão oficial e atualizada das normas 
            nas fontes indicadas: Portal do Planalto, LegislaBahia/Casa Civil e ALBA. 
            A legislação é dinâmica — leis são alteradas e revogadas constantemente.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-4 text-xs text-blue-400">
            <a href="https://www.planalto.gov.br" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">Portal Planalto</a>
            <span>·</span>
            <a href="https://www.legislabahia.ba.gov.br" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">LegislaBahia</a>
            <span>·</span>
            <a href="https://www.al.ba.gov.br" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">ALBA</a>
            <span>·</span>
            <a href="https://www.pm.ba.gov.br" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">PMBA</a>
          </div>
          <p className="text-blue-500 text-xs mt-4">
            © 2024/2025 · Vade Mecum PMBA · Todos os direitos sobre as normas pertencem ao Estado e à União
          </p>
        </div>
      </footer>
    </div>
  );
}
