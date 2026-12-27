import { useState } from 'react';
import { LondonPricingSections } from '../components/london/LondonPricingSections';
import { LondonTrustAndFaqSections } from '../components/london/LondonTrustAndFaqSections';
import { LondonCompareFormSection } from '../components/london/LondonCompareFormSection';

interface LondonComparisonPageProps {
  onOpenCalculator: () => void;
}

export function LondonComparisonPage({ onOpenCalculator }: LondonComparisonPageProps) {
  const [preferredSupplier, setPreferredSupplier] = useState<string | null>(null);

  const handleCompareClick = (supplier?: string) => {
    if (supplier) {
      setPreferredSupplier(supplier);
    }
    const el = document.getElementById('compare-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="flex-1">
      <LondonPricingSections
        onCompareClick={handleCompareClick}
        onOpenCalculator={onOpenCalculator}
      />
      <LondonTrustAndFaqSections onCompareClick={() => handleCompareClick()} />
      <LondonCompareFormSection preferredSupplier={preferredSupplier} />
    </main>
  );
}
