import { motion } from 'framer-motion';
import { Database, ShieldAlert, FileSpreadsheet, Eye, FileText, RefreshCw } from 'lucide-react';

export default function TrustChips() {
  const chips = [
    { label: 'Local-first', desc: 'Dados no seu dispositivo', icon: Database },
    { label: 'Sem APIs pagas', desc: 'Livre de mensalidades', icon: ShieldAlert },
    { label: 'Importação OFX/CSV', desc: 'Compatível com bancos', icon: FileSpreadsheet },
    { label: 'OCR local', desc: 'Escaneamento privado', icon: Eye },
    { label: 'Relatórios PDF', desc: 'Exportações completas', icon: FileText },
    { label: 'Backups locais', desc: 'Controle dos seus arquivos', icon: RefreshCw },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-8 bg-slate-950/40 border-y border-slate-900/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {chips.map((chip, idx) => {
            const Icon = chip.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group flex flex-col items-center justify-center p-4 rounded-xl bg-slate-900/30 border border-slate-900/60 backdrop-blur-sm hover:bg-slate-900/60 hover:border-brand-teal/30 hover:shadow-[0_0_15px_rgba(0,245,212,0.05)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-800 text-slate-400 group-hover:text-brand-teal group-hover:border-brand-teal/20 group-hover:shadow-[0_0_10px_rgba(0,245,212,0.1)] transition-all duration-300 mb-2.5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xs font-bold text-slate-100 group-hover:text-white transition-colors duration-200">
                  {chip.label}
                </h3>
                <p className="text-[10px] text-slate-500 mt-0.5 group-hover:text-slate-400 text-center transition-colors">
                  {chip.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
