import { motion } from 'framer-motion';
import { UserCheck, Briefcase, Rocket, EyeOff } from 'lucide-react';

export default function AudienceSection() {
  const audiences = [
    {
      title: 'Pessoas organizadas',
      desc: 'Tenha controle total das suas finanças pessoais e alcance suas metas.',
      icon: UserCheck,
      color: 'group-hover:text-brand-teal',
    },
    {
      title: 'Freelancers',
      desc: 'Gerencie clientes, projetos, receitas, despesas e impostos com eficiência.',
      icon: Briefcase,
      color: 'group-hover:text-cyan-400',
    },
    {
      title: 'Criadores e founders',
      desc: 'Acompanhe o runway, burn rate e resultados dos seus projetos em tempo real.',
      icon: Rocket,
      color: 'group-hover:text-purple-400',
    },
    {
      title: 'Quem valoriza privacidade',
      desc: 'Mantenha seus dados longe da nuvem e das mãos de terceiros.',
      icon: EyeOff,
      color: 'group-hover:text-brand-emerald',
    },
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
    hidden: { opacity: 0, y: 20 },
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
    <section className="py-20 bg-slate-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-teal mb-3 block">Público-Alvo</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Feito para quem quer autonomia e clareza.
          </h2>
          <p className="text-base text-slate-400 mt-4">
            Uma ferramenta completa para diferentes perfis que buscam eficiência e privacidade.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {audiences.map((aud, idx) => {
            const Icon = aud.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glassmorphism-interactive p-6 rounded-2xl text-left flex flex-col justify-between min-h-[200px] group relative overflow-hidden"
              >
                <div>
                  <div className={`w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 transition-colors duration-300 mb-5 ${aud.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 tracking-tight group-hover:text-slate-100 transition-colors">
                    {aud.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {aud.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
