import { Check } from 'lucide-react';

export default function FeatureReports() {
  const bullets = [
    'Comparativo mês atual vs anterior',
    'Exportação CSV',
    'Relatório mensal PDF',
    'Resultado por categoria e projeto',
  ];

  return (
    <section id="relatorios" className="py-20 bg-slate-950/40 relative">
      <div className="absolute top-1/4 right-0 w-80 h-80 aurora-purple -z-10 pointer-events-none opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Headline and bullet list */}
          <div className="lg:col-span-5 text-left order-2 lg:order-1">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-teal mb-3 block">Relatórios e Exportações</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6">
              Relatórios que mostram o que realmente importa.
            </h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Compare meses, analise receitas e despesas, exporte CSV e gere relatórios executivos em PDF.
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

          {/* Right Column: Screenshot Visual */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="browser-chrome bg-slate-950 border-slate-900 overflow-hidden relative shadow-2xl">
              {/* Fake Chrome Address Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/40 border-b border-slate-900/80">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                </div>
                <div className="text-[10px] text-slate-500 font-semibold select-none flex items-center gap-1 px-3 py-0.5 bg-slate-950 rounded border border-slate-900">
                  vorx.finance/relatorios
                </div>
                <div className="w-8"></div>
              </div>

              {/* Real Screenshot */}
              <div className="relative overflow-hidden aspect-[16/10] bg-slate-950">
                <img 
                  src="/16-reports.png" 
                  alt="Relatórios e Fechamento PDF Vorx Finance" 
                  className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
