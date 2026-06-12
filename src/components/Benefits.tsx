import { motion } from 'framer-motion';
import { ShieldCheck, LayoutGrid, BarChart3 } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      title: 'Privacidade real',
      text: 'Seus dados ficam com você. Tudo local, sem nuvem obrigatória e sem APIs bancárias.',
      icon: ShieldCheck,
      color: 'from-emerald-500/20 to-brand-teal/20',
      iconColor: 'text-brand-teal',
    },
    {
      title: 'Tudo em um só lugar',
      text: 'Contas, cartões, lançamentos, metas, dívidas, orçamentos, projetos e freelas em um único painel.',
      icon: LayoutGrid,
      color: 'from-cyan-500/20 to-blue-500/20',
      iconColor: 'text-cyan-400',
    },
    {
      title: 'Planejamento além do básico',
      text: 'Orçamentos, metas, relatórios e visão executiva para tomar decisões melhores.',
      icon: BarChart3,
      color: 'from-purple-500/20 to-pink-500/20',
      iconColor: 'text-purple-400',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section id="recursos" className="py-20 bg-slate-950/20 relative">
      {/* Background soft light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 aurora-teal -z-10 pointer-events-none opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-teal mb-3">Diferenciais Vorx</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Desenhado para máxima autonomia e clareza
          </p>
          <p className="text-base text-slate-400 mt-4">
            Uma abordagem local-first inovadora combinada com recursos profissionais de controle pessoal e freelancer.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glassmorphism-interactive p-8 rounded-2xl text-left flex flex-col justify-between h-72 group relative overflow-hidden"
              >
                {/* Accent top-corner glow */}
                <div className={`absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br ${b.color} rounded-full blur-2xl opacity-50 group-hover:scale-125 transition-transform duration-500`}></div>
                
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center ${b.iconColor} mb-6 group-hover:border-brand-teal/30 group-hover:shadow-[0_0_15px_rgba(0,245,212,0.1)] transition-all duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-brand-teal transition-colors">
                    {b.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {b.text}
                  </p>
                </div>
                
                <div className="text-xs font-semibold text-brand-teal/80 group-hover:text-brand-teal flex items-center gap-1 select-none cursor-pointer mt-4">
                  Saiba mais <span className="transform group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
