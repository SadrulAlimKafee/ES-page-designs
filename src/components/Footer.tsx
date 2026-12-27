import type { AppPage } from './Header';

interface FooterProps {
  onNavigate: (page: AppPage, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1622] text-[#A8B9CA] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="font-display text-base font-bold tracking-tight text-white hover:text-[#5CE1C7] transition-colors cursor-pointer"
          >
            Energy Solutions
          </button>
          <p className="text-xs text-[#8FA2B5]">
            Suite 215, Nile Business Centre, 56–60 Nelson Street, London E1 2DE ·{' '}
            <a href="tel:03301358266" className="hover:text-white transition-colors">
              0330 135 8266
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium"
        >
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Bill Calculator
          </button>
          <button
            type="button"
            onClick={() => onNavigate('london')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            London Comparison
          </button>
          <button
            type="button"
            onClick={() => onNavigate('london', 'suppliers')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Supplier Prices
          </button>
          <button
            type="button"
            onClick={() => onNavigate('london', 'case-study')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Case Study
          </button>
          <button
            type="button"
            onClick={() => onNavigate('london', 'compare-form')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Compare Prices
          </button>
        </nav>
      </div>
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-[#7D90A3]">
          <p>© {new Date().getFullYear()} Energy Solutions. All rights reserved.</p>
          <p>
            Illustrative estimates exclude CCL and contract charges unless stated otherwise.
          </p>
        </div>
      </div>
    </footer>
  );
}
