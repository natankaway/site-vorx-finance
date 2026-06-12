import { Check } from 'lucide-react';

export default function FeatureBudgets() {
  const bullets = [
    'Orçamentos mensais por categoria',
    'Metas financeiras com prazos',
    'Controle de dívidas e juros',
    'Progresso claro e visual',
  ];

  return (
    <section className="py-20 bg-slate-950/20 relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 aurora-emerald -z-10 pointer-events-none opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Real Screenshot Cards Grid */}
          <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
            <div className="space-y-4">
              
              {/* Card 1: Budgets Screenshot */}
              <div className="rounded-2xl border border-slate-900/80 bg-slate-950 overflow-hidden shadow-xl hover:scale-[1.01] transition-transform duration-300">
                <div className="px-4 py-2 bg-slate-900/40 border-b border-slate-900/60 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Orçamentos Mensais</span>
                  <span className="w-2 h-2 rounded-full bg-brand-teal"></span>
                </div>
                <div className="relative aspect-[21/9] overflow-hidden">
                  <img 
                    src="/08-budgets.png" 
                    alt="Orçamentos Vorx Finance" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Grid for Goals & Debts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Card 2: Goals Screenshot */}
                <div className="rounded-2xl border border-slate-900/80 bg-slate-950 overflow-hidden shadow-xl hover:scale-[1.01] transition-transform duration-300">
                  <div className="px-4 py-2 bg-slate-900/40 border-b border-slate-900/60 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Metas Financeiras</span>
                    <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src="/06-goals.png" 
                      alt="Metas Financeiras Vorx" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Card 3: Debts Screenshot */}
                <div className="rounded-2xl border border-slate-900/80 bg-slate-950 overflow-hidden shadow-xl hover:scale-[1.01] transition-transform duration-300">
                  <div className="px-4 py-2 bg-slate-900/40 border-b border-slate-900/60 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Controle de Dívidas</span>
                    <span className="w-2 h-2 rounded-full bg-brand-coral"></span>
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src="/07-debts.png" 
                      alt="Controle de Dívidas Vorx" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Right Column: Headline and bullet list */}
          <div className="lg:col-span-5 text-left order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-teal mb-3 block">Orçamentos, Metas e Dívidas</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6">
              Planeje, acompanhe e elimine dívidas.
            </h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Defina limites mensais, acompanhe metas financeiras e organize dívidas com juros, parcelas e estratégia de quitação.
            </p>
            
            <ul className="space-y-4">
              {bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-teal/10 flex items-center justify-center border border-brand-teal/30">
                    <Check className="w-3 h-3 text-brand-teal" />
                  </div>
                  <span className="text-slate-200 font-semibold text-sm">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
