import { useCallback, useEffect, useState } from 'react';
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
import { PLAN_OPTIONS, PlanCategory } from './data/makiData';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<string>(PLAN_OPTIONS[0]);
  const [planPulseTick, setPlanPulseTick] = useState(0);
  const [requestedPlanCategory, setRequestedPlanCategory] = useState<{
    category: PlanCategory;
    tick: number;
  } | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const handleSelectPlan = useCallback((planName: string) => {
    setSelectedPlan(planName);
    setPlanPulseTick((prev) => prev + 1);
  }, []);

  const handleSelectPlanCategory = useCallback((category: PlanCategory) => {
    setRequestedPlanCategory((prev) => ({
      category,
      tick: (prev?.tick ?? 0) + 1,
    }));
  }, []);

  useEffect(() => {
    const handleInternalAnchorClick = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }

      const targetNode = event.target as HTMLElement | null;
      const anchor = targetNode?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || !rawHref.startsWith('#') || rawHref.length <= 1) return;

      const targetId = rawHref.slice(1);
      const section = document.getElementById(targetId);
      if (!section) return;

      // Prevent embedded preview environments (<base target="_blank">) from opening a new tab
      event.preventDefault();

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

      if (targetId === 'inicio') {
        window.scrollTo({ top: 0, behavior });
      } else {
        const navOffset = 64;
        const top = section.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top: Math.max(0, top), behavior });
      }

      try {
        window.history.replaceState(null, '', `#${targetId}`);
      } catch {
        // Ignore history API restrictions in sandboxed iframes
      }
    };

    document.addEventListener('click', handleInternalAnchorClick, true);
    return () => document.removeEventListener('click', handleInternalAnchorClick, true);
  }, []);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body">
      <Navbar onOpenLogin={() => setActiveModal('login')} />

      <main>
        <HeroSection />
        <ClientsMarquee />
        <ServicesSection
          onSelectPlan={handleSelectPlan}
          onSelectPlanCategory={handleSelectPlanCategory}
        />
        <PromoHardwareSection onSelectPlan={handleSelectPlan} />
        <AboutSection />
        <PlansSection
          onSelectPlan={handleSelectPlan}
          requestedCategory={requestedPlanCategory}
        />
        <PromoWorkshopSection onSelectPlan={handleSelectPlan} />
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
