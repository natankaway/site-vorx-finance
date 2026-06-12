import { motion } from 'framer-motion';
import { Database, ShieldCheck, Cpu, HardDrive } from 'lucide-react';

export default function DataHighlight() {
  const highlights = [
    { title: 'SQLite local', desc: 'Todos os dados ficam no seu dispositivo.', icon: Database },
    { title: 'Backup local', desc: 'Backups automáticos em arquivos SQLite .db.', icon: HardDrive },
    { title: 'Máxima privacidade', desc: 'Sem compartilhamento, sem rastreamento.', icon: ShieldCheck },
    { title: 'Sem APIs bancárias', desc: 'Zero dependência de terceiros.', icon: Cpu },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Massive ambient glow behind text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-brand-teal/10 to-brand-emerald/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-brand-teal mb-3 block">Independência Total</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-none mb-6">
            Seus dados ficam com você. <span className="text-brand-teal">Ponto final.</span>
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Sem nuvem forçada. Sem vender seus dados. Sem depender de APIs bancárias pagas. O Vorx Finance foi pensado para controle financeiro privado e local.
          </p>
        </motion.div>

        {/* 4 columns cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {highlights.map((h, idx) => {
            const Icon = h.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="p-6 rounded-2xl bg-slate-900/30 border border-slate-900/80 backdrop-blur-md hover:bg-slate-900/60 hover:border-brand-teal/20 transition-all duration-300 group text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-brand-teal group-hover:border-brand-teal/20 transition-colors mx-auto mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{h.title}</h3>
                <p className="text-xs text-slate-500 group-hover:text-slate-400 leading-relaxed transition-colors">
                  {h.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
