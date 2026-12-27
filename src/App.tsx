import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Header, type AppPage } from './components/Header';
import { EnergyCalculator } from './components/EnergyCalculator';
import { GuideSections } from './components/GuideSections';
import { FaqSection } from './components/FaqSection';
import { ReviewCtaSection } from './components/ReviewCtaSection';
import { Footer } from './components/Footer';
import { LondonComparisonPage } from './pages/LondonComparisonPage';
import type { CalculatorPrefill } from './types/calculator';

function getInitialPage(): AppPage {
  if (typeof window === 'undefined') return 'calculator';
  const hash = window.location.hash.toLowerCase();
  if (hash.includes('london')) return 'london';
  return 'calculator';
}

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>(getInitialPage);
  const [reviewPrefill, setReviewPrefill] = useState<CalculatorPrefill | null>(null);
  const [loadExampleSignal, setLoadExampleSignal] = useState(0);

  // Sync browser back/forward navigation with hash routing
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update page title when switching between pages
  useEffect(() => {
    document.title =
      activePage === 'london'
        ? 'Commercial Energy Comparison in London | Energy Solutions'
        : 'Business Energy Bill Calculator UK | Energy Solutions';
  }, [activePage]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (page: AppPage, sectionId?: string) => {
    const switchingPage = page !== activePage;
    if (switchingPage) {
      setActivePage(page);
      window.location.hash = page === 'london' ? '/london-energy-comparison' : '/';
      if (sectionId) {
        window.setTimeout(() => scrollToId(sectionId), 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (sectionId) {
      scrollToId(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrimaryAction = () => {
    if (activePage === 'london') {
      scrollToId('compare-form');
    } else {
      scrollToId('review');
    }
  };

  const handleRequestReview = () => {
    scrollToId('review');
  };

  const handleSendToReview = (prefill: CalculatorPrefill) => {
    setReviewPrefill(prefill);
    scrollToId('review');
  };

  const handleLoadWorkedExample = () => {
    setLoadExampleSignal((prev) => prev + 1);
    scrollToId('calculator');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F9] text-[#0F172A]">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onPrimaryAction={handlePrimaryAction}
      />

      {activePage === 'london' ? (
        <LondonComparisonPage onOpenCalculator={() => handleNavigate('calculator')} />
      ) : (
        <main className="flex-1">
          {/* Hero Section with Interactive Calculator as Focal Anchor */}
          <section id="calculator" className="pt-10 pb-12 sm:pt-14 sm:pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Left Proposition Column */}
                <div className="lg:col-span-5 lg:pt-6 space-y-6">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#556476]">
                    <span>UK Commercial Energy</span>
                    <span aria-hidden="true">·</span>
                    <span>Electricity &amp; Gas</span>
                    <span aria-hidden="true">·</span>
                    <span>Instant Estimate</span>
                  </div>

                  <h1 className="text-[clamp(2.15rem,4vw,3.25rem)] font-bold tracking-[-0.025em] text-[#0F1E2E] leading-[1.1]">
                    Business Energy Bill Calculator UK
                  </h1>

                  <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#334155]">
                    <p>
                      Use our business energy bill calculator to estimate your monthly and annual
                      electricity or gas costs. Enter your annual consumption, unit rate and daily
                      standing charge to see how much your business could spend.
                    </p>
                    <p>
                      Don&apos;t know your annual energy consumption? You can also calculate your
                      yearly costs using your average monthly energy spend.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E2E8EE]">
                    <a
                      href="#worked-example"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1E2E] hover:text-[#0D7A67] transition-colors pt-4 whitespace-nowrap"
                    >
                      See worked example
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleNavigate('london')}
                      className="text-sm font-medium text-[#0D7A67] hover:text-[#095F50] underline underline-offset-4 decoration-[#0D7A67]/40 hover:decoration-[#0D7A67] transition-colors pt-4 whitespace-nowrap cursor-pointer"
                    >
                      Compare London prices
                    </button>
                  </div>
                </div>

                {/* Right Embedded Interactive Calculator */}
                <div className="lg:col-span-7">
                  <EnergyCalculator
                    onSendToReview={handleSendToReview}
                    loadExampleSignal={loadExampleSignal}
                  />
                </div>
              </div>

              {/* Full-width Calculator Note & Inline Tariff Review Prompt */}
              <div className="border-t border-b border-[#DCE3EA] py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#475569] lg:max-w-3xl">
                  <strong className="font-semibold text-[#0F1E2E]">Calculator note:</strong>{' '}
                  Estimates based on consumption and unit rates assume your rates remain unchanged
                  over 365 days. Check whether VAT, Climate Change Levy (CCL) and other applicable
                  charges are included before comparing your result with your energy bill.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0 lg:text-right">
                  <p className="text-xs sm:text-[13px] text-[#334155] lg:max-w-xs">
                    Are you paying competitive business energy rates? Request a free, no-obligation
                    review of your current electricity or gas tariff.
                  </p>
                  <button
                    type="button"
                    onClick={handleRequestReview}
                    className="inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-[#0D7A67] bg-[#EBF5F3] hover:bg-[#DCEEE9] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67]"
                  >
                    Free Tariff Review
                  </button>
                </div>
              </div>
            </div>
          </section>

          <GuideSections
            onLoadWorkedExample={handleLoadWorkedExample}
            onRequestReview={handleRequestReview}
          />

          <FaqSection onRequestReview={handleRequestReview} />

          <ReviewCtaSection prefill={reviewPrefill} />
        </main>
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
