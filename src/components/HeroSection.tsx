export default function HeroSection() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 shadow-xl mb-6">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-8 -right-8 w-64 h-64 bg-yellow-400 rounded-full"></div>
        <div className="absolute -bottom-16 -left-8 w-80 h-80 bg-blue-300 rounded-full"></div>
      </div>

      {/* Shield watermark */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-5 text-9xl font-black text-white select-none pointer-events-none hidden lg:block">
        ⚔️
      </div>

      <div className="relative z-10 p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Main content */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/40 rounded-full px-3 py-1 mb-4">
              <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
              <span className="text-yellow-300 text-xs font-bold uppercase tracking-wider">Concurso Público PMBA 2024/2025</span>
            </div>
            <h2 className="text-white text-2xl md:text-3xl font-black leading-tight mb-3">
              Vade Mecum Completo<br />
              <span className="text-yellow-400">Polícia Militar da Bahia</span>
            </h2>
            <p className="text-blue-200 text-sm leading-relaxed max-w-xl mb-4">
              Material técnico-jurídico elaborado para candidatos ao concurso da PMBA. 
              Reúne a legislação constitucional, institucional, penal militar e especial 
              com foco na carreira policial militar.
            </p>
            
            {/* Feature badges */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: '⚖️', text: 'Fontes Oficiais' },
                { icon: '📌', text: 'Artigos Destacados' },
                { icon: '💡', text: 'Dicas de Prova' },
                { icon: '🎯', text: 'Exemplos Práticos' },
                { icon: '🔄', text: 'Normas Atualizadas' },
                { icon: '⚠️', text: 'Alertas de Incompatibilidade' },
              ].map(badge => (
                <span key={badge.text} className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-full px-3 py-1 text-white text-xs font-medium backdrop-blur-sm">
                  <span>{badge.icon}</span>
                  {badge.text}
                </span>
              ))}
            </div>
          </div>

          {/* Quick stats */}
          <div className="flex md:flex-col gap-3 md:gap-4 flex-wrap">
            {[
              { num: '22', label: 'Normas', icon: '📜' },
              { num: '9', label: 'Capítulos', icon: '📂' },
              { num: '8', label: 'Nucleares', icon: '⭐' },
              { num: '100+', label: 'Artigos', icon: '⚖️' },
            ].map(stat => (
              <div key={stat.label} className="bg-white/10 backdrop-blur rounded-xl px-4 py-3 text-center border border-white/20 min-w-[80px]">
                <div className="text-xl mb-0.5">{stat.icon}</div>
                <div className="text-white font-black text-2xl leading-none">{stat.num}</div>
                <div className="text-blue-200 text-xs mt-0.5 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hierarchy bar */}
        <div className="mt-6 pt-5 border-t border-white/20">
          <p className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-3">Hierarquia PMBA — Do Maior ao Menor Posto/Graduação</p>
          <div className="flex flex-wrap gap-2">
            {[
              { posto: 'Cel PM', tipo: 'Oficial', cor: 'from-yellow-600 to-yellow-700' },
              { posto: 'Ten-Cel PM', tipo: 'Oficial', cor: 'from-yellow-600 to-yellow-700' },
              { posto: 'Major PM', tipo: 'Oficial', cor: 'from-yellow-600 to-yellow-700' },
              { posto: 'Cap PM', tipo: 'Oficial', cor: 'from-yellow-600 to-yellow-700' },
              { posto: '1º Ten PM', tipo: 'Oficial', cor: 'from-yellow-600 to-yellow-700' },
              { posto: '2º Ten PM', tipo: 'Oficial', cor: 'from-yellow-600 to-yellow-700' },
              { posto: 'ST PM', tipo: 'Praça', cor: 'from-blue-500 to-blue-600' },
              { posto: '1º Sgt PM', tipo: 'Praça', cor: 'from-blue-500 to-blue-600' },
              { posto: '2º Sgt PM', tipo: 'Praça', cor: 'from-blue-500 to-blue-600' },
              { posto: '3º Sgt PM', tipo: 'Praça', cor: 'from-blue-500 to-blue-600' },
              { posto: 'Cb PM', tipo: 'Praça', cor: 'from-blue-400 to-blue-500' },
              { posto: 'Sd 1ª Cl', tipo: 'Praça', cor: 'from-blue-300 to-blue-400' },
              { posto: 'Sd 2ª Cl', tipo: 'Praça', cor: 'from-blue-300 to-blue-400' },
            ].map((item, i) => (
              <div key={i} className={`bg-gradient-to-b ${item.cor} rounded-lg px-2.5 py-1.5 text-center shadow-md`}>
                <div className="text-white font-bold text-xs whitespace-nowrap">{item.posto}</div>
                <div className="text-white/70 text-xs">{item.tipo}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
