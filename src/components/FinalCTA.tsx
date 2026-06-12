import { motion } from 'framer-motion';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';

export default function FinalCTA() {
  const highlights = [
    'Sem cartão de crédito',
    'Configuração em minutos',
    '100% local',
  ];

  return (
    <section id="comecar" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background decorative glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] aurora-teal -z-10 pointer-events-none opacity-40"></div>
      <div className="absolute bottom-0 right-10 w-[400px] h-[200px] aurora-purple -z-10 pointer-events-none opacity-20"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-slate-900 bg-gradient-to-tr from-slate-950 via-slate-900/40 to-slate-950/80 p-8 sm:p-14 text-center glow-teal-strong relative overflow-hidden"
        >
          {/* Inner Grid design */}
          <div className="absolute inset-0 grid-grid opacity-10 pointer-events-none"></div>

          <div className="max-w-2xl mx-auto space-y-6 sm:space-y-8 relative z-10">
            {/* Top Indicator badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-[10px] font-bold tracking-wider text-brand-teal uppercase mx-auto">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Seguro & Offline
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              Pare de controlar sua vida financeira no improviso.
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-400 max-w-lg mx-auto font-medium">
              Organize, planeje e conquiste seus objetivos com o Vorx Finance. Privado, completo e feito para você.
            </p>

            {/* Actions button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="#comecar-agora"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-emerald to-brand-teal text-slate-950 font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-xl shadow-brand-teal/20"
              >
                Começar agora
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            {/* Microcopy below button */}
            <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-500 font-semibold pt-4 border-t border-slate-900 max-w-md mx-auto">
              {highlights.map((h, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-brand-emerald shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
