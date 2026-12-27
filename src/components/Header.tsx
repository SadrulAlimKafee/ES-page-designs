import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppPage = 'calculator' | 'london';

interface HeaderProps {
  activePage: AppPage;
  onNavigate: (page: AppPage, sectionId?: string) => void;
  onPrimaryAction: () => void;
}

export function Header({ activePage, onNavigate, onPrimaryAction }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: Array<{ label: string; page: AppPage; sectionId?: string }> =
    activePage === 'london'
      ? [
          { label: 'Bill Calculator', page: 'calculator' },
          { label: 'Market Prices', page: 'london', sectionId: 'market-prices' },
          { label: 'Suppliers', page: 'london', sectionId: 'suppliers' },
          { label: 'Case Study', page: 'london', sectionId: 'case-study' },
          { label: 'FAQs', page: 'london', sectionId: 'london-faqs' },
        ]
      : [
          { label: 'London Comparison', page: 'london' },
          { label: 'How It Works', page: 'calculator', sectionId: 'how-to-calculate' },
          { label: 'Examples', page: 'calculator', sectionId: 'worked-example' },
          { label: 'FAQs', page: 'calculator', sectionId: 'faqs' },
        ];

  const primaryLabel = activePage === 'london' ? 'Compare Prices' : 'Request Free Review';

  const handleNavClick = (page: AppPage, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick(activePage)}
          className="font-display text-lg font-bold tracking-tight text-[#0F1E2E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] rounded-sm"
        >
          Energy Solutions
        </button>

        {/* Zone 2: 4–5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#475569]"
        >
          {navLinks.map((link) => {
            const isPageSwitch = link.page !== activePage;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => handleNavClick(link.page, link.sectionId)}
                className={`hover:text-[#0F1E2E] hover:underline underline-offset-4 decoration-[#0D7A67]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] rounded-sm ${
                  isPageSwitch ? 'text-[#0D7A67] font-semibold' : ''
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0D7A67] hover:bg-[#095F50] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] focus-visible:ring-offset-2"
          >
            {primaryLabel}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F1E2E] hover:bg-[#F1F5F9] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#E2E8EE] px-4 pt-3 pb-5 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isPageSwitch = link.page !== activePage;
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link.page, link.sectionId)}
                  className={`text-left px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                    isPageSwitch
                      ? 'text-[#0D7A67] font-semibold bg-[#EBF5F3]/60 hover:bg-[#EBF5F3]'
                      : 'text-[#334155] hover:text-[#0F1E2E] hover:bg-[#F6F8F9]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-[#E2E8EE]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPrimaryAction();
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0D7A67] hover:bg-[#095F50] rounded-lg transition-colors cursor-pointer"
            >
              {primaryLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
