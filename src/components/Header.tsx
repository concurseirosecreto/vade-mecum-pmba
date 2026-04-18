import { useState } from 'react';

interface HeaderProps {
  onSearch: (term: string) => void;
  searchTerm: string;
}

export default function Header({ onSearch, searchTerm }: HeaderProps) {
  const [inputValue, setInputValue] = useState(searchTerm);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-800 to-yellow-700 shadow-2xl">
      {/* Decorative background shapes */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-10 -left-10 w-72 h-72 bg-white rounded-full"></div>
        <div className="absolute -bottom-20 -right-10 w-96 h-96 bg-yellow-400 rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-blue-300 rounded-full"></div>
      </div>
      
      {/* Stars pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-yellow-300 opacity-20 text-lg font-bold select-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 16 + 8}px`,
            }}
          >
            ★
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        {/* Logo and Title Row */}
        <div className="flex items-center justify-center gap-6 mb-4">
          {/* Badge/Shield Icon */}
          <div className="flex-shrink-0">
            <div className="w-20 h-20 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-yellow-300 relative">
              <div className="text-blue-900 font-black text-2xl tracking-tighter">PM</div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                <span className="text-white text-xs font-bold">BA</span>
              </div>
            </div>
          </div>
          
          {/* Title */}
          <div className="text-center">
            <div className="text-yellow-400 font-bold text-xs tracking-widest uppercase mb-1 opacity-90">
              Estado da Bahia — Segurança Pública
            </div>
            <h1 className="text-white font-black text-3xl md:text-4xl tracking-tight leading-tight drop-shadow-lg">
              VADE MECUM
            </h1>
            <h2 className="text-yellow-300 font-bold text-xl md:text-2xl tracking-wide">
              POLÍCIA MILITAR DA BAHIA
            </h2>
            <div className="mt-1 text-blue-200 text-sm font-medium tracking-wide">
              Concurso PMBA · Legislação Atualizada · Edição 2024/2025
            </div>
          </div>
          
          {/* Right Badge */}
          <div className="flex-shrink-0 hidden md:flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl border-4 border-yellow-300">
              <span className="text-4xl">⚔️</span>
            </div>
          </div>
        </div>

        {/* Subtitle bar */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-yellow-400 opacity-60"></div>
          <div className="flex gap-2 text-yellow-200 text-xs font-medium tracking-widest uppercase">
            <span>LEGISLAÇÃO</span>
            <span>·</span>
            <span>DICAS</span>
            <span>·</span>
            <span>EXEMPLOS</span>
            <span>·</span>
            <span>JURISPRUDÊNCIA</span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-yellow-400 opacity-60"></div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={inputValue}
              onChange={handleChange}
              placeholder="Buscar norma, artigo, tema ou palavra-chave..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/90 backdrop-blur text-gray-800 placeholder-gray-400 shadow-lg border-2 border-yellow-400/40 focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30 transition text-sm font-medium"
            />
            {inputValue && (
              <button
                onClick={() => { setInputValue(''); onSearch(''); }}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Stats bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-xs text-blue-200 font-medium">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
            22 Normas
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            9 Capítulos
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-blue-300 rounded-full"></span>
            Fontes Oficiais
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-red-400 rounded-full"></span>
            Concurso PMBA
          </span>
        </div>
      </div>
    </header>
  );
}
