import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpDown, Building2, MapPin, Phone } from 'lucide-react';
import {
  COMPARISON_CONSIDERATIONS,
  LONDON_CONTRACT_EXAMPLE_ROWS,
  LONDON_IMAGES,
  LONDON_INDICATIVE_PRICES,
  TOP_10_LONDON_SUPPLIERS,
  WEEKLY_SUPPLIER_PRICES,
  WHY_ENERGY_SOLUTIONS,
} from '../../data/londonPageContent';

interface LondonPricingSectionsProps {
  onCompareClick: (supplier?: string) => void;
  onOpenCalculator: () => void;
}

type TableFocus = 'all' | 'electricity' | 'gas';
type SortMode = 'default' | 'elec-low' | 'gas-low';

export function LondonPricingSections({
  onCompareClick,
  onOpenCalculator,
}: LondonPricingSectionsProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [tableFocus, setTableFocus] = useState<TableFocus>('all');
  const [sortMode, setSortMode] = useState<SortMode>('default');

  const sortedSuppliers = useMemo(() => {
    const rows = [...WEEKLY_SUPPLIER_PRICES];
    if (sortMode === 'elec-low') {
      rows.sort((a, b) => a.minElecUnit - b.minElecUnit);
    } else if (sortMode === 'gas-low') {
      rows.sort((a, b) => a.minGasUnit - b.minGasUnit);
    }
    return rows;
  }, [sortMode]);

  const consumptionPct = (5000 / 5292) * 100;
  const standingPct = 100 - consumptionPct;

  return (
    <>
      {/* 1. Hero Section */}
      <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Proposition */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#556476]">
                <span>Energy Solutions</span>
                <span aria-hidden="true">·</span>
                <span>London E1</span>
                <span aria-hidden="true">·</span>
                <span>30+ UK Suppliers</span>
              </div>

              <h1 className="text-[clamp(2.25rem,4vw,3.35rem)] font-bold tracking-[-0.025em] text-[#0F1E2E] leading-[1.08]">
                Commercial Energy Comparison in London
              </h1>

              <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#334155]">
                <p>
                  Looking for a competitive business electricity or gas tariff in London? Energy
                  Solutions helps London businesses compare commercial energy prices and explore
                  contracts from more than 30 UK energy suppliers.
                </p>
                <p>
                  Whether you operate a retail shop in Stratford, a restaurant in Leyton, an office
                  in Canary Wharf or a warehouse in West London, we can review your energy
                  requirements and source suitable supplier quotations.
                </p>
                <p>
                  Compare business electricity and gas prices in London, understand the total cost
                  of each offer and choose a contract that works for your business.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onCompareClick()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0D7A67] hover:bg-[#095F50] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] focus-visible:ring-offset-2"
                >
                  Compare Business Energy Prices
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="tel:03301358266"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F1E2E] bg-white border border-[#CBD5E1] hover:border-[#0D7A67] hover:text-[#095F50] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67]"
                >
                  <Phone className="w-4 h-4 text-[#0D7A67]" aria-hidden="true" />
                  Call 0330 135 8266
                </a>
              </div>
            </div>

            {/* Right Architectural Visual */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[300px] sm:min-h-[360px] rounded-2xl overflow-hidden bg-[#DCE5EB]">
                {!heroImgError ? (
                  <img
                    src={LONDON_IMAGES.canaryWharf}
                    alt="Canary Wharf commercial business district in London across the River Thames"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#DCE5EB] to-[#C2D0DC] text-[#0F1E2E]">
                    <Building2 className="w-10 h-10 mb-3 text-[#0D7A67]" aria-hidden="true" />
                    <p className="text-sm font-semibold">Commercial Energy · London</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1E2E]/90 via-[#0F1E2E]/45 to-transparent p-6 pt-20 text-white">
                  <p className="font-mono text-xs text-[#C7D7E6]">
                    Stratford · Leyton · Canary Wharf · West London
                  </p>
                  <p className="mt-1 text-base sm:text-lg font-semibold leading-snug">
                    Comparing total annual contract cost — not just headline unit rates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 3-column Proof Strip below Hero Split */}
          <div className="border-t border-b border-[#DCE3EA] py-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="space-y-1">
              <p className="font-mono text-2xl font-medium text-[#0F1E2E] tabular-nums">30+</p>
              <p className="text-sm font-semibold text-[#0F1E2E]">UK energy suppliers</p>
              <p className="text-xs text-[#556476]">
                Commercial electricity and gas quotations sourced across our supplier network.
              </p>
            </div>
            <div className="space-y-1 md:border-l md:border-[#DCE3EA] md:pl-8">
              <p className="font-mono text-2xl font-medium text-[#0F1E2E] tabular-nums">Since 2016</p>
              <p className="text-sm font-semibold text-[#0F1E2E]">Dedicated UK brokerage</p>
              <p className="text-xs text-[#556476]">
                Transparent commission disclosed before you agree to any contract.
              </p>
            </div>
            <div className="space-y-1 md:border-l md:border-[#DCE3EA] md:pl-8">
              <p className="font-mono text-2xl font-medium text-[#0D7A67] tabular-nums">£7,000+</p>
              <p className="text-sm font-semibold text-[#0F1E2E]">Spice Hut Leyton saving</p>
              <p className="text-xs text-[#556476]">
                Annual energy costs reduced from over £25,000 to around £18,000.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Business Electricity and Gas Prices in London */}
      <section
        id="market-prices"
        className="bg-white border-t border-b border-[#E2E8EE] py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
              Business Electricity and Gas Prices in London
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
              Business energy prices in London depend on your annual consumption, meter type,
              postcode, contract length and the supplier you choose. There isn&apos;t one fixed
              commercial electricity or gas rate for every London business.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
              To give you an idea of current market pricing, the following figures provide an
              indicative UK-wide benchmark based on real business energy quotations published on 1
              December 2026.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-semibold text-[#0F1E2E]">
              Indicative business energy prices
            </h3>
            <div className="bg-white border border-[#DCE3EA] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-[#F6F8F9] border-b border-[#DCE3EA]">
                      <th scope="col" className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569]">
                        Energy type
                      </th>
                      <th scope="col" className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569]">
                        Indicative unit rate
                      </th>
                      <th scope="col" className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569]">
                        Annual consumption example
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569] text-right"
                      >
                        Annual unit cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2F6]">
                    {LONDON_INDICATIVE_PRICES.map((row) => (
                      <tr key={row.energyType} className="hover:bg-[#F9FBFC] transition-colors">
                        <td className="py-4 px-5 sm:px-6 text-sm font-semibold text-[#0F1E2E]">
                          {row.energyType}
                        </td>
                        <td className="py-4 px-5 sm:px-6 font-mono text-sm text-[#0D7A67] font-medium tabular-nums">
                          {row.unitRate}
                        </td>
                        <td className="py-4 px-5 sm:px-6 font-mono text-sm text-[#334155] tabular-nums">
                          {row.consumptionExample}
                        </td>
                        <td className="py-4 px-5 sm:px-6 font-mono text-sm font-semibold text-[#0F1E2E] text-right tabular-nums">
                          {row.annualUnitCost}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#556476] max-w-4xl">
              <strong className="font-semibold text-[#334155]">Source:</strong> Published UK
              business energy quotation data, 1 December 2026. These are market quotation ranges,
              not London-specific averages or guaranteed Energy Solutions offers. Annual unit costs
              exclude standing charges, VAT and CCL. Your actual quotation may differ.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Compare Supplier Prices This Week */}
      <section id="suppliers" className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
                Compare business energy supplier prices in London this week
              </h2>
              <p className="text-[15px] leading-relaxed text-[#334155]">
                The following suppliers are featured in Energy Solutions&apos; published supplier
                network. Their actual rates depend on the business premises and quotation
                requirements.
              </p>
              <p className="text-sm text-[#556476]">
                We compare available offers rather than assuming one supplier is always the
                cheapest.
              </p>
            </div>

            {/* Interactive table view & sort controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter fuel columns"
                className="inline-flex p-1 bg-[#E9EFF4] rounded-lg"
              >
                {(
                  [
                    { key: 'all', label: 'All rates' },
                    { key: 'electricity', label: 'Electricity' },
                    { key: 'gas', label: 'Gas' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTableFocus(item.key)}
                    aria-pressed={tableFocus === item.key}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      tableFocus === item.key
                        ? 'bg-white text-[#0F1E2E] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F1E2E]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setSortMode((prev) =>
                    prev === 'default' ? 'elec-low' : prev === 'elec-low' ? 'gas-low' : 'default'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#334155] bg-white border border-[#CBD5E1] hover:border-[#0D7A67] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-[#0D7A67]" aria-hidden="true" />
                {sortMode === 'default'
                  ? 'Sort rates'
                  : sortMode === 'elec-low'
                  ? 'Sorted: Lowest electricity'
                  : 'Sorted: Lowest gas'}
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#DCE3EA] rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(15,30,46,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-[#0F1E2E] text-white">
                    <th scope="col" className="py-4 px-5 sm:px-6 text-xs font-semibold">
                      Energy supplier
                    </th>
                    {(tableFocus === 'all' || tableFocus === 'electricity') && (
                      <>
                        <th scope="col" className="py-4 px-4 sm:px-5 text-xs font-semibold">
                          Electricity unit rate
                          <span className="block font-normal text-[#A8B9CA]">p/kWh</span>
                        </th>
                        <th scope="col" className="py-4 px-4 sm:px-5 text-xs font-semibold">
                          Electricity standing charge
                          <span className="block font-normal text-[#A8B9CA]">p/day</span>
                        </th>
                      </>
                    )}
                    {(tableFocus === 'all' || tableFocus === 'gas') && (
                      <>
                        <th scope="col" className="py-4 px-4 sm:px-5 text-xs font-semibold">
                          Gas unit rate
                          <span className="block font-normal text-[#A8B9CA]">p/kWh</span>
                        </th>
                        <th scope="col" className="py-4 px-4 sm:px-5 text-xs font-semibold">
                          Gas standing charge
                          <span className="block font-normal text-[#A8B9CA]">p/day</span>
                        </th>
                      </>
                    )}
                    <th scope="col" className="py-4 px-5 text-xs font-semibold text-right">
                      <span className="sr-only">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF2F6]">
                  {sortedSuppliers.map((row) => (
                    <tr key={row.supplier} className="hover:bg-[#F7FAF9] transition-colors">
                      <td className="py-4 px-5 sm:px-6 text-sm font-semibold text-[#0F1E2E] whitespace-nowrap">
                        {row.supplier}
                      </td>
                      {(tableFocus === 'all' || tableFocus === 'electricity') && (
                        <>
                          <td className="py-4 px-4 sm:px-5 font-mono text-sm text-[#0F1E2E] tabular-nums whitespace-nowrap">
                            {row.electricityUnitRate}
                          </td>
                          <td className="py-4 px-4 sm:px-5 font-mono text-sm text-[#334155] tabular-nums whitespace-nowrap">
                            {row.electricityStandingCharge}
                          </td>
                        </>
                      )}
                      {(tableFocus === 'all' || tableFocus === 'gas') && (
                        <>
                          <td className="py-4 px-4 sm:px-5 font-mono text-sm text-[#0F1E2E] tabular-nums whitespace-nowrap">
                            {row.gasUnitRate}
                          </td>
                          <td className="py-4 px-4 sm:px-5 font-mono text-sm text-[#334155] tabular-nums whitespace-nowrap">
                            {row.gasStandingCharge}
                          </td>
                        </>
                      )}
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onCompareClick(row.supplier)}
                          className="text-xs font-semibold text-[#0D7A67] hover:text-[#095F50] underline underline-offset-4 decoration-[#0D7A67]/40 hover:decoration-[#0D7A67] cursor-pointer"
                        >
                          Request quote
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs sm:text-[13px] leading-relaxed text-[#556476]">
            These quotes are based on average rates across the Energy Solutions supplier panel. But
            rates may vary depending on business size, energy consumption and contract type.
          </p>
        </div>
      </section>

      {/* 4. What Will Your Business Energy Contract Actually Cost? */}
      <section
        id="total-cost"
        className="bg-white border-t border-b border-[#E2E8EE] py-16 sm:py-22"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left table & prose */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
                  What will your business energy contract actually cost?
                </h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
                  When comparing supplier quotations, we look beyond the headline unit rate.
                </p>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
                  For example, consider a London business using{' '}
                  <strong className="font-semibold text-[#0F1E2E]">20,000 kWh</strong> of
                  electricity annually.
                </p>
              </div>

              <div className="bg-white border border-[#DCE3EA] rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F6F8F9] border-b border-[#DCE3EA]">
                      <th scope="col" className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569]">
                        Cost component
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569] text-right"
                      >
                        Example
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2F6]">
                    {LONDON_CONTRACT_EXAMPLE_ROWS.map((row) => (
                      <tr
                        key={row.component}
                        className={row.highlight ? 'bg-[#EBF5F3]/60' : 'bg-white'}
                      >
                        <td
                          className={`py-3.5 px-5 sm:px-6 text-sm ${
                            row.highlight ? 'font-semibold text-[#0F1E2E]' : 'text-[#334155]'
                          }`}
                        >
                          {row.component}
                        </td>
                        <td
                          className={`py-3.5 px-5 sm:px-6 font-mono text-sm text-right tabular-nums whitespace-nowrap ${
                            row.highlight ? 'font-semibold text-[#095F50]' : 'text-[#0F1E2E]'
                          }`}
                        >
                          {row.example}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs sm:text-sm text-[#556476] leading-relaxed">
                This is an illustrative calculation, not a live London supplier quotation.
                Additional applicable charges, CCL and VAT may increase the final bill.
              </p>
            </div>

            {/* Right Deep Navy Insight & Inline CRO Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#0F1E2E] text-white rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#B8C7D6]">Estimated annual total</p>
                  <p className="font-mono text-4xl font-medium text-white tabular-nums">£5,292</p>
                </div>

                {/* Proportional cost bar */}
                <div className="space-y-2">
                  <div className="h-2.5 w-full rounded-full bg-white/15 overflow-hidden flex">
                    <div
                      className="h-full bg-[#1CA48B]"
                      style={{ width: `${consumptionPct}%` }}
                      aria-hidden="true"
                    />
                    <div
                      className="h-full bg-[#8FA8BF]"
                      style={{ width: `${standingPct}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1] tabular-nums">
                    <span>Consumption: £5,000 ({consumptionPct.toFixed(1)}%)</span>
                    <span>Standing: £292 ({standingPct.toFixed(1)}%)</span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#D8E2EC]">
                  A supplier offering a lower unit rate may still be more expensive overall if its
                  standing charge is higher. That&apos;s why we compare the estimated annual cost of
                  each available contract before presenting your options.
                </p>

                <div className="pt-5 border-t border-white/12 space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-white">
                      Want to see what suppliers could offer your business?
                    </h3>
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      Submit your latest energy bill to Energy Solutions and request a commercial
                      energy comparison for your London premises.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => onCompareClick()}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1E2E] bg-white hover:bg-[#ECF3F1] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1E2E]"
                    >
                      Compare My Business Energy Prices
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenCalculator}
                      className="w-full py-2 text-xs font-medium text-[#B8C7D6] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      Run your own figures in our Business Energy Bill Calculator
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Best 10 Energy Suppliers in London This Month */}
      <section id="top-suppliers" className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left 10-supplier editorial grid */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
                  Best 10 energy suppliers in London this Month
                </h2>
                <p className="text-[15px] leading-relaxed text-[#334155]">
                  Not every supplier offers every type of commercial contract or accepts every meter
                  configuration. We check which suppliers can quote for your particular requirements
                  rather than sending every business the same list of tariffs.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#DCE3EA] bg-white rounded-xl overflow-hidden">
                {TOP_10_LONDON_SUPPLIERS.map((name, idx) => (
                  <div
                    key={name}
                    className="px-5 py-4 border-r border-b border-[#DCE3EA] flex items-center justify-between gap-3"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-xs text-[#0D7A67] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-sm sm:text-[15px] font-semibold text-[#0F1E2E] truncate">
                        {name}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Comparison Criteria */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 sm:p-8 space-y-5">
                <h3 className="text-lg font-bold text-[#0F1E2E]">
                  When comparing available offers, we consider:
                </h3>
                <ul className="divide-y divide-[#EDF2F6] border-t border-b border-[#EDF2F6]">
                  {COMPARISON_CONSIDERATIONS.map((item) => (
                    <li key={item} className="py-3 text-sm text-[#334155]">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-[#475569]">
                  This allows you to compare suitable offers on a consistent basis and understand
                  what you will pay before agreeing to a contract.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Compare Business Energy Through Energy Solutions in London? */}
      <section
        id="why-us"
        className="bg-white border-t border-b border-[#E2E8EE] py-16 sm:py-22"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
              Why Compare Business Energy Through Energy Solutions in London?
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
              Choosing an energy supplier is an important financial decision. You want a competitive
              rate, but you also need to understand the contract and know who will help if something
              goes wrong.
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
              Energy Solutions has been helping UK businesses manage their energy contracts since
              2016. We also have a London office, making it easier for local businesses to contact
              our team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 border-t border-[#E2E8EE] pt-8">
            {WHY_ENERGY_SOLUTIONS.map((item) => (
              <div key={item.index} className="space-y-2 pb-6 border-b border-[#EDF2F6]">
                <p className="font-mono text-xs font-medium text-[#0D7A67] tabular-nums">
                  {item.index}
                </p>
                <h3 className="text-lg font-bold text-[#0F1E2E]">{item.title}</h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Our London office band */}
          <div className="bg-[#F6F8F9] border border-[#DCE3EA] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#EBF5F3] text-[#0D7A67] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#0F1E2E]">Our London office</h3>
                <p className="text-sm text-[#334155] leading-relaxed">
                  Suite 215, Nile Business Centre
                  <br />
                  56-60 Nelson Street
                  <br />
                  London E1 2DE
                </p>
              </div>
            </div>

            <div className="space-y-2 md:text-right">
              <p className="text-sm text-[#475569]">
                Call our team on{' '}
                <a
                  href="tel:03301358266"
                  className="font-mono font-semibold text-[#0F1E2E] hover:text-[#0D7A67] transition-colors"
                >
                  0330 135 8266
                </a>{' '}
                to discuss your business energy requirements.
              </p>
              <a
                href="tel:03301358266"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D7A67] hover:text-[#095F50] underline underline-offset-4"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Speak to the London team
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
