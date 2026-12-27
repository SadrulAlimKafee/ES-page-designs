import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, ArrowLeftRight } from 'lucide-react';
import type {
  CalculatorMode,
  CalculatorPrefill,
  FuelEstimate,
  FuelSelection,
  TariffInputs,
} from '../types/calculator';

interface EnergyCalculatorProps {
  onSendToReview: (prefill: CalculatorPrefill) => void;
  loadExampleSignal: number;
}

const DEFAULT_ELECTRICITY: TariffInputs = {
  annualKwh: '10000',
  unitRatePence: '24',
  standingChargePence: '120',
};

const DEFAULT_GAS: TariffInputs = {
  annualKwh: '15000',
  unitRatePence: '6.5',
  standingChargePence: '80',
};

const DEFAULT_PROPOSED: Pick<TariffInputs, 'unitRatePence' | 'standingChargePence'> = {
  unitRatePence: '21.5',
  standingChargePence: '105',
};

function parsePositive(value: string): number {
  const num = Number.parseFloat(value);
  if (!Number.isFinite(num) || num < 0) return 0;
  return num;
}

function calculateFuel(inputs: TariffInputs): FuelEstimate {
  const kwh = parsePositive(inputs.annualKwh);
  const unitPence = parsePositive(inputs.unitRatePence);
  const standingPence = parsePositive(inputs.standingChargePence);

  const usageCost = (kwh * unitPence) / 100;
  const standingCost = (standingPence * 365) / 100;
  const annualTotal = usageCost + standingCost;
  const monthlyAverage = annualTotal / 12;

  return { usageCost, standingCost, annualTotal, monthlyAverage };
}

function formatGBP(amount: number, showPence = true): string {
  const hasCents = Math.abs(amount - Math.round(amount)) > 0.004;
  const fractionDigits = showPence && hasCents ? 2 : 0;
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: showPence ? 2 : 0,
  }).format(amount);
}

function formatGBPExact(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatNumber(amount: number): string {
  return new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 }).format(amount);
}

export function EnergyCalculator({
  onSendToReview,
  loadExampleSignal,
}: EnergyCalculatorProps) {
  const [mode, setMode] = useState<CalculatorMode>('rates');
  const [fuel, setFuel] = useState<FuelSelection>('electricity');

  const [elec, setElec] = useState<TariffInputs>(DEFAULT_ELECTRICITY);
  const [gas, setGas] = useState<TariffInputs>(DEFAULT_GAS);
  const [monthlySpend, setMonthlySpend] = useState<string>('400');

  const [showCompare, setShowCompare] = useState(false);
  const [proposed, setProposed] = useState(DEFAULT_PROPOSED);
  const [includeVat20, setIncludeVat20] = useState(false);

  // Allow page sections (e.g., Worked Example) to load the 10,000 kWh benchmark into the calculator
  useEffect(() => {
    if (loadExampleSignal > 0) {
      setMode('rates');
      setFuel('electricity');
      setElec(DEFAULT_ELECTRICITY);
      setIncludeVat20(false);
      setShowCompare(false);
    }
  }, [loadExampleSignal]);

  const vatMultiplier = includeVat20 ? 1.2 : 1;

  const estimate = useMemo(() => {
    if (mode === 'monthly') {
      const monthly = parsePositive(monthlySpend);
      const annual = monthly * 12;
      return {
        mode: 'monthly' as const,
        usageCost: 0,
        standingCost: 0,
        baseAnnual: annual,
        annualTotal: annual,
        monthlyAverage: monthly,
        totalKwh: undefined,
        elecCalc: null,
        gasCalc: null,
      };
    }

    const elecCalc = calculateFuel(elec);
    const gasCalc = calculateFuel(gas);

    let usageCost = 0;
    let standingCost = 0;
    let totalKwh = 0;

    if (fuel === 'electricity') {
      usageCost = elecCalc.usageCost;
      standingCost = elecCalc.standingCost;
      totalKwh = parsePositive(elec.annualKwh);
    } else if (fuel === 'gas') {
      usageCost = gasCalc.usageCost;
      standingCost = gasCalc.standingCost;
      totalKwh = parsePositive(gas.annualKwh);
    } else {
      usageCost = elecCalc.usageCost + gasCalc.usageCost;
      standingCost = elecCalc.standingCost + gasCalc.standingCost;
      totalKwh = parsePositive(elec.annualKwh) + parsePositive(gas.annualKwh);
    }

    const baseAnnual = usageCost + standingCost;
    const annualTotal = baseAnnual * vatMultiplier;
    const monthlyAverage = annualTotal / 12;

    return {
      mode: 'rates' as const,
      usageCost: usageCost * vatMultiplier,
      standingCost: standingCost * vatMultiplier,
      baseAnnual,
      annualTotal,
      monthlyAverage,
      totalKwh,
      elecCalc,
      gasCalc,
    };
  }, [mode, fuel, elec, gas, monthlySpend, vatMultiplier]);

  const comparison = useMemo(() => {
    if (mode !== 'rates' || !showCompare || fuel === 'both') return null;
    const currentInputs = fuel === 'electricity' ? elec : gas;
    const proposedCalc = calculateFuel({
      annualKwh: currentInputs.annualKwh,
      unitRatePence: proposed.unitRatePence,
      standingChargePence: proposed.standingChargePence,
    });
    const currentTotal =
      (fuel === 'electricity' ? estimate.elecCalc?.annualTotal : estimate.gasCalc?.annualTotal) ??
      0;
    const proposedAnnualWithTax = proposedCalc.annualTotal * vatMultiplier;
    const currentAnnualWithTax = currentTotal * vatMultiplier;
    const diff = proposedAnnualWithTax - currentAnnualWithTax;
    const pct = currentAnnualWithTax > 0 ? (diff / currentAnnualWithTax) * 100 : 0;

    return {
      proposedAnnual: proposedAnnualWithTax,
      proposedMonthly: proposedAnnualWithTax / 12,
      diff,
      pct,
    };
  }, [mode, showCompare, fuel, elec, gas, proposed, estimate, vatMultiplier]);

  const usagePct =
    estimate.annualTotal > 0 ? Math.min(100, (estimate.usageCost / estimate.annualTotal) * 100) : 0;
  const standingPct = Math.max(0, 100 - usagePct);

  const handleReset = () => {
    if (mode === 'monthly') {
      setMonthlySpend('400');
    } else if (fuel === 'electricity') {
      setElec(DEFAULT_ELECTRICITY);
      setProposed(DEFAULT_PROPOSED);
    } else if (fuel === 'gas') {
      setGas(DEFAULT_GAS);
      setProposed({ unitRatePence: '5.5', standingChargePence: '70' });
    } else {
      setElec(DEFAULT_ELECTRICITY);
      setGas(DEFAULT_GAS);
    }
    setIncludeVat20(false);
  };

  const handleFuelSwitch = (nextFuel: FuelSelection) => {
    setFuel(nextFuel);
    if (nextFuel === 'both') {
      setShowCompare(false);
    } else if (nextFuel === 'gas' && proposed.unitRatePence === DEFAULT_PROPOSED.unitRatePence) {
      setProposed({ unitRatePence: '5.5', standingChargePence: '70' });
    } else if (nextFuel === 'electricity' && proposed.unitRatePence === '5.5') {
      setProposed(DEFAULT_PROPOSED);
    }
  };

  const handleSendToReview = () => {
    onSendToReview({
      mode,
      fuelType: mode === 'monthly' ? 'both' : fuel,
      estimatedAnnualSpend: Math.round(estimate.annualTotal * 100) / 100,
      estimatedMonthlySpend: Math.round(estimate.monthlyAverage * 100) / 100,
      annualKwh: estimate.totalKwh,
      includesVatNote:
        mode === 'monthly'
          ? 'Based on average monthly spend entered'
          : includeVat20
          ? 'Includes illustrative 20% VAT; excludes CCL and other charges'
          : 'Excludes VAT, CCL and other applicable charges',
    });
  };

  return (
    <div className="bg-white border border-[#DCE3EA] rounded-2xl shadow-[0_8px_30px_rgba(15,30,46,0.06)] overflow-hidden">
      {/* Mode selector toolbar */}
      <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-[#E2E8EE] flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Calculation method"
          className="inline-flex p-1 bg-[#F1F5F8] rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'rates'}
            onClick={() => setMode('rates')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] ${
              mode === 'rates'
                ? 'bg-white text-[#0F1E2E] shadow-xs'
                : 'text-[#475569] hover:text-[#0F1E2E]'
            }`}
          >
            Consumption and rates
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'monthly'}
            onClick={() => setMode('monthly')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] ${
              mode === 'monthly'
                ? 'bg-white text-[#0F1E2E] shadow-xs'
                : 'text-[#475569] hover:text-[#0F1E2E]'
            }`}
          >
            Monthly spend
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#556476] hover:text-[#0F1E2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer px-2 py-1.5 rounded-md hover:bg-[#F1F5F8]"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Main calculator body */}
      <div className="p-5 sm:p-6 space-y-6">
        {mode === 'rates' ? (
          <div className="space-y-5">
            {/* Fuel type switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5" role="group" aria-label="Fuel type">
                {(
                  [
                    { key: 'electricity', label: 'Electricity' },
                    { key: 'gas', label: 'Gas' },
                    { key: 'both', label: 'Both fuels' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleFuelSwitch(item.key)}
                    aria-pressed={fuel === item.key}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] ${
                      fuel === item.key
                        ? 'bg-[#EBF5F3] border-[#0D7A67]/40 text-[#095F50]'
                        : 'bg-white border-[#E2E8EE] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F1E2E]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {fuel !== 'both' && (
                <button
                  type="button"
                  onClick={() => setShowCompare((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer px-2.5 py-1.5 rounded-md ${
                    showCompare
                      ? 'text-[#095F50] bg-[#EBF5F3]'
                      : 'text-[#475569] hover:text-[#0F1E2E] hover:bg-[#F1F5F8]'
                  }`}
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                  {showCompare ? 'Hide tariff comparison' : 'Compare proposed tariff'}
                </button>
              )}
            </div>

            {/* Fuel input blocks */}
            {fuel === 'both' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                <FuelInputGroup
                  idPrefix="elec"
                  heading="Electricity"
                  values={elec}
                  onChange={setElec}
                />
                <FuelInputGroup
                  idPrefix="gas"
                  heading="Gas"
                  values={gas}
                  onChange={setGas}
                />
              </div>
            ) : (
              <div className="space-y-4">
                <FuelInputGroup
                  idPrefix={fuel}
                  heading={fuel === 'electricity' ? 'Current electricity tariff' : 'Current gas tariff'}
                  values={fuel === 'electricity' ? elec : gas}
                  onChange={fuel === 'electricity' ? setElec : setGas}
                />

                {showCompare && (
                  <div className="pt-4 border-t border-dashed border-[#DCE3EA] space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#0F1E2E]">
                        Proposed {fuel} tariff (uses same annual kWh)
                      </p>
                      <span className="font-mono text-xs text-[#556476] tabular-nums">
                        {formatNumber(parsePositive((fuel === 'electricity' ? elec : gas).annualKwh))}{' '}
                        kWh/yr
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="proposed-unit-rate"
                          className="block text-xs font-medium text-[#475569] mb-1.5"
                        >
                          Proposed unit rate
                        </label>
                        <div className="relative">
                          <input
                            id="proposed-unit-rate"
                            type="number"
                            min="0"
                            step="0.1"
                            inputMode="decimal"
                            value={proposed.unitRatePence}
                            onChange={(e) =>
                              setProposed((prev) => ({ ...prev, unitRatePence: e.target.value }))
                            }
                            className="w-full h-11 pl-3.5 pr-16 font-mono text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 tabular-nums transition-colors"
                          />
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#556476] pointer-events-none">
                            p/kWh
                          </span>
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="proposed-standing"
                          className="block text-xs font-medium text-[#475569] mb-1.5"
                        >
                          Proposed standing charge
                        </label>
                        <div className="relative">
                          <input
                            id="proposed-standing"
                            type="number"
                            min="0"
                            step="1"
                            inputMode="decimal"
                            value={proposed.standingChargePence}
                            onChange={(e) =>
                              setProposed((prev) => ({
                                ...prev,
                                standingChargePence: e.target.value,
                              }))
                            }
                            className="w-full h-11 pl-3.5 pr-14 font-mono text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 tabular-nums transition-colors"
                          />
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#556476] pointer-events-none">
                            p/day
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] font-mono text-[#556476] tabular-nums">
                          {formatGBPExact(parsePositive(proposed.standingChargePence) / 100)} per day
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tax basis switch */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF2F6]">
              <label className="inline-flex items-center gap-2.5 text-xs text-[#334155] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeVat20}
                  onChange={(e) => setIncludeVat20(e.target.checked)}
                  className="w-4 h-4 rounded border-[#94A3B8] text-[#0D7A67] accent-[#0D7A67] cursor-pointer focus:ring-[#0D7A67]"
                />
                <span>Add illustrative 20% VAT to result (CCL still excluded)</span>
              </label>
              <span className="text-[11px] text-[#556476]">
                {includeVat20 ? 'VAT included (20%)' : 'Excludes VAT & CCL'}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-1">
            <div>
              <label
                htmlFor="monthly-spend-input"
                className="block text-sm font-semibold text-[#0F1E2E] mb-1.5"
              >
                Average monthly energy spend (£)
              </label>
              <p className="text-xs text-[#556476] mb-3">
                Use the average of your previous 12 months of bills rather than your Direct Debit payment.
              </p>
              <div className="relative max-w-xs">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-medium text-[#556476] pointer-events-none">
                  £
                </span>
                <input
                  id="monthly-spend-input"
                  type="number"
                  min="0"
                  step="10"
                  inputMode="decimal"
                  value={monthlySpend}
                  onChange={(e) => setMonthlySpend(e.target.value)}
                  className="w-full h-12 pl-8 pr-16 font-mono text-base font-medium text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 tabular-nums transition-colors"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#556476] pointer-events-none">
                  / month
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-[#556476]">Quick amounts:</span>
              {['250', '400', '750', '1500'].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setMonthlySpend(val)}
                  className={`px-2.5 py-1 text-xs font-mono rounded-md border transition-colors cursor-pointer tabular-nums ${
                    monthlySpend === val
                      ? 'bg-[#EBF5F3] border-[#0D7A67]/40 text-[#095F50]'
                      : 'bg-white border-[#E2E8EE] text-[#475569] hover:border-[#CBD5E1]'
                  }`}
                >
                  £{formatNumber(Number(val))}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Result Output Panel */}
        <div
          aria-live="polite"
          className="bg-[#0F1E2E] text-white rounded-xl p-5 sm:p-6 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
            <div>
              <p className="text-xs font-medium text-[#B8C7D6] tracking-wide">
                Estimated annual cost
              </p>
              <p className="mt-1 font-mono text-3xl sm:text-4xl font-medium tracking-tight text-white tabular-nums">
                {formatGBP(estimate.annualTotal, true)}
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs font-medium text-[#B8C7D6] tracking-wide">
                Average monthly cost
              </p>
              <p className="mt-1 font-mono text-2xl font-medium text-[#E2EBF3] tabular-nums">
                {formatGBPExact(estimate.monthlyAverage)}
              </p>
            </div>
          </div>

          {mode === 'rates' ? (
            <div className="space-y-3 pt-4 border-t border-white/12">
              {/* Proportional cost split bar */}
              <div className="space-y-1.5">
                <div className="h-2.5 w-full rounded-full bg-white/12 overflow-hidden flex">
                  <div
                    className="h-full bg-[#1CA48B] transition-all duration-200"
                    style={{ width: `${usagePct}%` }}
                    aria-hidden="true"
                  />
                  <div
                    className="h-full bg-[#8FA8BF] transition-all duration-200"
                    style={{ width: `${standingPct}%` }}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1] tabular-nums">
                  <span>
                    Usage cost: <strong className="font-mono font-medium text-white">{formatGBP(estimate.usageCost)}</strong>{' '}
                    ({usagePct.toFixed(0)}%)
                  </span>
                  <span>
                    Standing charges:{' '}
                    <strong className="font-mono font-medium text-white">{formatGBP(estimate.standingCost)}</strong>{' '}
                    ({standingPct.toFixed(0)}%)
                  </span>
                </div>
              </div>

              {fuel === 'both' && estimate.elecCalc && estimate.gasCalc && (
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#CBD5E1] border-t border-white/10">
                  <div>
                    <span className="block text-[#94A8BC]">Electricity subtotal</span>
                    <span className="font-mono font-medium text-white tabular-nums">
                      {formatGBP(estimate.elecCalc.annualTotal * vatMultiplier)}/yr
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[#94A8BC]">Gas subtotal</span>
                    <span className="font-mono font-medium text-white tabular-nums">
                      {formatGBP(estimate.gasCalc.annualTotal * vatMultiplier)}/yr
                    </span>
                  </div>
                </div>
              )}

              {/* Comparison callout */}
              {comparison && (
                <div className="pt-3 border-t border-white/12 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="text-[#B8C7D6]">Proposed annual cost: </span>
                    <span className="font-mono font-medium text-white tabular-nums">
                      {formatGBP(comparison.proposedAnnual)}
                    </span>
                  </div>
                  <span
                    className={`font-mono font-medium tabular-nums ${
                      comparison.diff < 0
                        ? 'text-[#5CE1C7]'
                        : comparison.diff > 0
                        ? 'text-[#FDBA74]'
                        : 'text-[#CBD5E1]'
                    }`}
                  >
                    {comparison.diff < 0
                      ? `Saves ${formatGBP(Math.abs(comparison.diff))}/yr (${Math.abs(comparison.pct).toFixed(1)}%)`
                      : comparison.diff > 0
                      ? `${formatGBP(comparison.diff)}/yr higher (+${comparison.pct.toFixed(1)}%)`
                      : 'No difference in annual cost'}
                  </span>
                </div>
              )}

              <p className="text-[11px] leading-relaxed text-[#A8B9CA]">
                {includeVat20
                  ? 'Estimate includes illustrative 20% VAT. Excludes Climate Change Levy (CCL) and other applicable contract charges.'
                  : 'Estimate is before VAT, Climate Change Levy (CCL) and other applicable charges.'}
              </p>
            </div>
          ) : (
            <div className="pt-4 border-t border-white/12 space-y-2">
              <p className="font-mono text-xs text-[#CBD5E1] tabular-nums">
                {formatGBP(parsePositive(monthlySpend))} × 12 ={' '}
                <span className="text-white font-medium">{formatGBP(estimate.annualTotal)} per year</span>
              </p>
              <p className="text-[11px] leading-relaxed text-[#A8B9CA]">
                Initial budget estimate based on your entered monthly spend. Switch to Consumption and rates for a usage and standing charge breakdown.
              </p>
            </div>
          )}

          {/* Primary CRO action inside result panel */}
          <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <button
              type="button"
              onClick={handleSendToReview}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1E2E] bg-white hover:bg-[#ECF3F1] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1E2E]"
            >
              Request Free Tariff Review
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="text-xs text-[#B8C7D6]">Free · No obligation · UK suppliers</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface FuelInputGroupProps {
  idPrefix: string;
  heading: string;
  values: TariffInputs;
  onChange: (next: TariffInputs) => void;
}

function FuelInputGroup({ idPrefix, heading, values, onChange }: FuelInputGroupProps) {
  const dailyPounds = parsePositive(values.standingChargePence) / 100;

  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold text-[#0F1E2E]">{heading}</p>
      <div className="grid grid-cols-1 gap-3">
        <div>
          <label
            htmlFor={`${idPrefix}-kwh`}
            className="block text-xs font-medium text-[#475569] mb-1.5"
          >
            Annual consumption
          </label>
          <div className="relative">
            <input
              id={`${idPrefix}-kwh`}
              type="number"
              min="0"
              step="100"
              inputMode="decimal"
              value={values.annualKwh}
              onChange={(e) => onChange({ ...values, annualKwh: e.target.value })}
              className="w-full h-11 pl-3.5 pr-14 font-mono text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 tabular-nums transition-colors"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#556476] pointer-events-none">
              kWh
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor={`${idPrefix}-unit-rate`}
              className="block text-xs font-medium text-[#475569] mb-1.5"
            >
              Unit rate
            </label>
            <div className="relative">
              <input
                id={`${idPrefix}-unit-rate`}
                type="number"
                min="0"
                step="0.1"
                inputMode="decimal"
                value={values.unitRatePence}
                onChange={(e) => onChange({ ...values, unitRatePence: e.target.value })}
                className="w-full h-11 pl-3.5 pr-16 font-mono text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 tabular-nums transition-colors"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#556476] pointer-events-none">
                p/kWh
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-standing`}
              className="block text-xs font-medium text-[#475569] mb-1.5"
            >
              Daily standing charge
            </label>
            <div className="relative">
              <input
                id={`${idPrefix}-standing`}
                type="number"
                min="0"
                step="1"
                inputMode="decimal"
                value={values.standingChargePence}
                onChange={(e) => onChange({ ...values, standingChargePence: e.target.value })}
                className="w-full h-11 pl-3.5 pr-14 font-mono text-sm text-[#0F1E2E] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:outline-none focus:bg-white focus:border-[#0D7A67] focus:ring-2 focus:ring-[#0D7A67]/15 tabular-nums transition-colors"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#556476] pointer-events-none">
                p/day
              </span>
            </div>
            <p className="mt-1 text-[11px] font-mono text-[#556476] tabular-nums">
              {formatGBPExact(dailyPounds)} per day
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
