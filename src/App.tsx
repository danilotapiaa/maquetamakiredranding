import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ClientsMarquee } from './components/ClientsMarquee';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntegrationsSection } from './components/IntegrationsSection';
import { ActiveModal, Modals } from './components/Modals';
import { Navbar } from './components/Navbar';
import { PlansSection } from './components/PlansSection';
import { PromoHardwareSection } from './components/PromoHardwareSection';
import { PromoWorkshopSection } from './components/PromoWorkshopSection';
import { ServicesSection } from './components/ServicesSection';
import { PLAN_OPTIONS } from './data/makiData';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<string>(PLAN_OPTIONS[0]);
  const [planPulseTick, setPlanPulseTick] = useState(0);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const handleSelectPlan = useCallback((planName: string) => {
    setSelectedPlan(planName);
    setPlanPulseTick((prev) => prev + 1);
  }, []);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body">
      <Navbar onOpenLogin={() => setActiveModal('login')} />

      <main>
        <HeroSection />
        <ClientsMarquee />
        <ServicesSection />
        <PromoHardwareSection onSelectPlan={handleSelectPlan} />
        <AboutSection />
        <PlansSection onSelectPlan={handleSelectPlan} />
        <PromoWorkshopSection />
        <IntegrationsSection />
        <ContactSection
          selectedPlan={selectedPlan}
          planPulseTick={planPulseTick}
          onChangeSelectedPlan={setSelectedPlan}
        />
      </main>

      <Footer
        onOpenPrivacy={() => setActiveModal('privacidad')}
        onOpenTerms={() => setActiveModal('terminos')}
      />

      <Modals activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
