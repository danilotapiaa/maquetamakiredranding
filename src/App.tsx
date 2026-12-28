import { useCallback, useEffect, useRef, useState } from 'react';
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
import { MakiPosPage } from './pages/MakiPosPage';
import { MakiVendorPage } from './pages/MakiVendorPage';

type AppRoute = 'home' | 'maki-pos' | 'maki-vendor';

function parseRouteFromHash(hash: string): AppRoute {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (
    normalized === '/maki-pos' ||
    normalized.startsWith('/maki-pos/') ||
    normalized.startsWith('/maki-pos?')
  ) {
    return 'maki-pos';
  }
  if (
    normalized === '/maki-vendor' ||
    normalized.startsWith('/maki-vendor/') ||
    normalized.startsWith('/maki-vendor?')
  ) {
    return 'maki-vendor';
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromHash(window.location.hash) : 'home',
  );
  const [selectedPlan, setSelectedPlan] = useState<string>(PLAN_OPTIONS[0]);
  const [planPulseTick, setPlanPulseTick] = useState(0);
  const [requestedPlanCategory, setRequestedPlanCategory] = useState<{
    category: PlanCategory;
    tick: number;
  } | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const pendingHomeSectionRef = useRef<string | null>(null);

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

  const scrollToElementById = useCallback((targetId: string) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

    if (targetId === 'inicio') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const section = document.getElementById(targetId);
    if (!section) return;

    const navOffset = 64;
    const top = section.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: Math.max(0, top), behavior });
  }, []);

  const navigateToMakiPos = useCallback(() => {
    pendingHomeSectionRef.current = null;
    setRoute('maki-pos');
    try {
      if (window.location.hash !== '#/maki-pos') {
        window.location.hash = '#/maki-pos';
      }
    } catch {
      // Ignore hash restrictions in sandboxed iframes
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateToMakiVendor = useCallback(() => {
    pendingHomeSectionRef.current = null;
    setRoute('maki-vendor');
    try {
      if (window.location.hash !== '#/maki-vendor') {
        window.location.hash = '#/maki-vendor';
      }
    } catch {
      // Ignore hash restrictions in sandboxed iframes
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateToHome = useCallback(
    (sectionId?: string) => {
      const targetSection = sectionId ?? 'inicio';
      if (route === 'home') {
        try {
          if (window.location.hash !== '#/') {
            window.history.replaceState(null, '', '#/');
          }
        } catch {
          // Ignore history API restrictions in sandboxed iframes
        }
        scrollToElementById(targetSection);
        return;
      }

      pendingHomeSectionRef.current = targetSection;
      setRoute('home');
      try {
        if (window.location.hash !== '#/') {
          window.location.hash = '#/';
        }
      } catch {
        // Ignore hash restrictions in sandboxed iframes
      }
    },
    [route, scrollToElementById],
  );

  // Sync route with browser back/forward and manual hash edits
  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseRouteFromHash(window.location.hash);
      setRoute((prevRoute) => {
        if (nextRoute !== 'home' && prevRoute !== nextRoute) {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
        return nextRoute;
      });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll to requested Home section after transitioning back from subpage
  useEffect(() => {
    if (route !== 'home' || !pendingHomeSectionRef.current) return;
    const targetId = pendingHomeSectionRef.current;
    pendingHomeSectionRef.current = null;

    if (targetId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        scrollToElementById(targetId);
      });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [route, scrollToElementById]);

  // Smooth internal anchor scrolling that respects hash routes
  useEffect(() => {
    const handleInternalAnchorClick = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }

      const targetNode = event.target as HTMLElement | null;
      const anchor = targetNode?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref || !rawHref.startsWith('#') || rawHref.length <= 1 || rawHref.startsWith('#/')) {
        return;
      }

      const targetId = rawHref.slice(1);
      const section = document.getElementById(targetId);
      if (!section) return;

      // Prevent embedded preview environments (<base target="_blank">) from opening a new tab
      event.preventDefault();
      scrollToElementById(targetId);

      if (route === 'home') {
        try {
          window.history.replaceState(null, '', `#${targetId}`);
        } catch {
          // Ignore history API restrictions in sandboxed iframes
        }
      }
    };

    document.addEventListener('click', handleInternalAnchorClick, true);
    return () => document.removeEventListener('click', handleInternalAnchorClick, true);
  }, [route, scrollToElementById]);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body">
      <Navbar
        onOpenLogin={() => setActiveModal('login')}
        currentRoute={route}
        onNavigateHome={navigateToHome}
      />

      <main>
        {route === 'maki-pos' ? (
          <MakiPosPage onNavigateHome={navigateToHome} />
        ) : route === 'maki-vendor' ? (
          <MakiVendorPage onNavigateHome={navigateToHome} />
        ) : (
          <>
            <HeroSection />
            <ClientsMarquee />
            <ServicesSection
              onSelectPlan={handleSelectPlan}
              onSelectPlanCategory={handleSelectPlanCategory}
              onNavigateMakiPos={navigateToMakiPos}
              onNavigateMakiVendor={navigateToMakiVendor}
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
          </>
        )}
      </main>

      <Footer
        onOpenPrivacy={() => setActiveModal('privacidad')}
        onOpenTerms={() => setActiveModal('terminos')}
        currentRoute={route}
        onNavigateHome={navigateToHome}
      />

      <Modals activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
