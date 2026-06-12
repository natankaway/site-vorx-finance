import { motion } from 'framer-motion';
import { ArrowRight, Play, Check, Shield } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [showDemoNotification, setShowDemoNotification] = useState(false);

  const triggerDemo = () => {
    setShowDemoNotification(true);
    setTimeout(() => setShowDemoNotification(false), 3000);
  };

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden grid-grid">
      {/* Aurora glow backdrops */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] aurora-teal -z-10 pointer-events-none opacity-60"></div>
      <div className="absolute top-1/3 left-3/4 w-[400px] h-[400px] aurora-purple -z-10 pointer-events-none opacity-40"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold text-brand-teal shadow-[0_0_15px_rgba(0,245,212,0.1)] mb-6"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>100% privado • Local-first • Sem APIs bancárias</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6"
            >
              Controle sua vida financeira, projetos e freelas em um <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-emerald">painel privado</span>.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-slate-400 font-medium mb-8 max-w-xl"
            >
              O Vorx Finance centraliza contas, cartões, metas, dívidas, orçamentos, projetos e relatórios em uma experiência local-first, privada e completa.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-4"
            >
              <a
                href="#comecar"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-to-r from-brand-emerald to-brand-teal text-slate-950 font-bold hover:brightness-110 active:scale-[0.98] transition-all shadow-lg shadow-brand-teal/20"
              >
                Testar Vorx Finance
                <ArrowRight className="w-5 h-5" />
              </a>
              <button
                onClick={triggerDemo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-900 border border-slate-800 text-white font-semibold hover:bg-slate-800 hover:border-slate-700 active:scale-[0.98] transition-all"
              >
                <Play className="w-4 h-4 fill-white" />
                Ver demonstração
              </button>
            </motion.div>

            {/* Microcopy */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-xs text-slate-500 font-medium tracking-wide flex flex-wrap gap-2 items-center"
            >
              <span>Sem cartão de crédito</span>
              <span className="text-slate-700">•</span>
              <span>Sem nuvem forçada</span>
              <span className="text-slate-700">•</span>
              <span>Sem pegadinhas</span>
            </motion.p>
          </div>

          {/* Right Column: Dashboard Mockup */}
          <div className="lg:col-span-7 relative">
            {/* Ambient Background glow right behind mockup */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-teal/15 via-transparent to-brand-emerald/10 rounded-2xl blur-3xl -z-10"></div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="browser-chrome shadow-2xl border border-slate-800/80 bg-slate-950 text-left max-w-full lg:max-w-none overflow-hidden"
            >
              {/* Window Controls */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/60 border-b border-slate-900/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-xs font-semibold text-slate-500 select-none flex items-center gap-1.5 bg-slate-950 px-4 py-1 rounded border border-slate-900">
                  <Shield className="w-3 h-3 text-brand-teal" />
                  vorx.finance/local-app
                </div>
                <div className="w-12"></div>
              </div>

              {/* App Layout - Real Screenshot */}
              <div className="relative overflow-hidden aspect-[16/10]">
                <img 
                  src="/01-dashboard.png" 
                  alt="Vorx Finance Dashboard Real Screenshot" 
                  className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Demo Triggered Toast */}
      {showDemoNotification && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-900 border border-brand-teal text-white shadow-2xl animate-bounce">
          <div className="w-5 h-5 rounded-full bg-brand-teal flex items-center justify-center">
            <Check className="w-3.5 h-3.5 text-slate-950" />
          </div>
          <span className="text-xs font-semibold">Simulando painel... Role para explorar!</span>
        </div>
      )}
    </section>
  );
}
