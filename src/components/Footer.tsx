import { Shield } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    produto: [
      { name: 'Recursos', href: '#recursos' },
      { name: 'Relatórios', href: '#relatorios' },
      { name: 'Projetos', href: '#projetos' },
      { name: 'KplaWY', href: '#projetos' },
    ],
    empresa: [
      { name: 'Como funciona', href: '#como-funciona' },
      { name: 'Privacidade', href: '#privacidade' },
      { name: 'Segurança', href: '#privacidade' },
      { name: 'Blog', href: '#' },
    ],
    suporte: [
      { name: 'Documentação', href: '#' },
      { name: 'Perguntas frequentes', href: '#' },
      { name: 'Fale conosco', href: '#' },
    ],
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Logo and Pitch Column */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-2">
              <img 
                src="/vorx-icon.png" 
                alt="Vorx Finance Logo" 
                className="w-8 h-8 object-contain drop-shadow-[0_0_10px_rgba(0,245,212,0.2)]"
              />
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                Vorx <span className="text-brand-teal">Finance</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              Seu hub financeiro privado e local-first para vida pessoal, projetos e freelas.
            </p>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-left">
            {/* Column 1: Produto */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Produto</h3>
              <ul className="space-y-2 text-xs">
                {footerLinks.produto.map((l, i) => (
                  <li key={i}>
                    <a href={l.href} className="text-slate-500 hover:text-white transition-colors duration-200">
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Empresa */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Empresa</h3>
              <ul className="space-y-2 text-xs">
                {footerLinks.empresa.map((l, i) => (
                  <li key={i}>
                    <a href={l.href} className="text-slate-500 hover:text-white transition-colors duration-200">
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Suporte */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Suporte</h3>
              <ul className="space-y-2 text-xs">
                {footerLinks.suporte.map((l, i) => (
                  <li key={i}>
                    <a href={l.href} className="text-slate-500 hover:text-white transition-colors duration-200">
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Footer Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs text-center sm:text-left">
            &copy; 2026 Vorx Finance. Todos os direitos reservados.
          </p>

          {/* Privacy Seal */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/40 border border-slate-900 text-slate-500 text-[10px] font-bold select-none">
            <Shield className="w-3.5 h-3.5 text-brand-emerald" />
            <span>Feito com privacidade</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
