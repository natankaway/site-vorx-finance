import Header from './components/Header';
import Hero from './components/Hero';
import TrustChips from './components/TrustChips';
import Benefits from './components/Benefits';
import FeatureImport from './components/FeatureImport';
import FeatureBudgets from './components/FeatureBudgets';
import FeatureReports from './components/FeatureReports';
import FeatureProjects from './components/FeatureProjects';
import FeaturePrivacy from './components/FeaturePrivacy';
import DataHighlight from './components/DataHighlight';
import AudienceSection from './components/AudienceSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-brand-teal/20 selection:text-brand-teal overflow-x-hidden">
      {/* Background decorations */}
      <div className="fixed inset-0 grid-grid opacity-[0.02] pointer-events-none z-0"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header Navigation */}
        <Header />

        {/* Main Content Layout */}
        <main className="flex-1">
          {/* Section 2: Hero */}
          <Hero />

          {/* Section 3: Trust Chips */}
          <TrustChips />

          {/* Section 4: Benefits Grid */}
          <Benefits />

          {/* Section 5: Imports Sandbox */}
          <FeatureImport />

          {/* Section 6: Budgets Sandbox */}
          <FeatureBudgets />

          {/* Section 7: Reports Sandbox */}
          <FeatureReports />

          {/* Section 8: Projects Sandbox */}
          <FeatureProjects />

          {/* Section 9: System Configuration Backup Sandbox */}
          <FeaturePrivacy />

          {/* Section 10: "Seus dados ficam com você" Highlighting Block */}
          <DataHighlight />

          {/* Section 11: Audience Segment */}
          <AudienceSection />

          {/* Section 12: Final CTA Action Banner */}
          <FinalCTA />
        </main>

        {/* Section 13: Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
