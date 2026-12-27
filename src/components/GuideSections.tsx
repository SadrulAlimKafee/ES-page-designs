import { useState } from 'react';
import { ArrowUpRight, Building2, Coffee, Check, Minus } from 'lucide-react';
import {
  BILL_DIFFERENCE_REASONS,
  BILL_INPUT_FIGURES,
  BUSINESS_TYPE_FACTORS,
  CALCULATOR_COMPARISON_ROWS,
  FORMULA_LINES,
  IMAGE_ASSETS,
  WORKED_EXAMPLE_ROWS,
} from '../data/pageContent';

interface GuideSectionsProps {
  onLoadWorkedExample: () => void;
  onRequestReview: () => void;
}

export function GuideSections({
  onLoadWorkedExample,
  onRequestReview,
}: GuideSectionsProps) {
  const [officeImgError, setOfficeImgError] = useState(false);
  const [cafeImgError, setCafeImgError] = useState(false);

  return (
    <>
      {/* Section 1: How to Calculate + Formula Sheet */}
      <section
        id="how-to-calculate"
        className="bg-white border-t border-b border-[#E2E8EE] py-16 sm:py-22"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left prose + 3 required figures */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
                  How to Calculate Your Business Electricity or Gas Bill
                </h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
                  To calculate your annual business energy bill, multiply your yearly consumption in
                  kWh by your unit rate in pounds, then add your annual standing charges and any
                  applicable taxes or additional costs.
                </p>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
                  You need three figures from your business energy bill or tariff details:
                </p>
              </div>

              <div className="divide-y divide-[#E2E8EE] border-t border-b border-[#E2E8EE]">
                {BILL_INPUT_FIGURES.map((item) => (
                  <div key={item.index} className="py-4 flex items-start gap-4">
                    <span className="font-mono text-xs font-medium text-[#0D7A67] pt-1 tabular-nums shrink-0">
                      {item.index}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-[15px] font-semibold text-[#0F1E2E]">
                        {item.label}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                Calculate electricity and gas separately, then combine the results to estimate your
                total business energy costs.
              </p>
            </div>

            {/* Right Formula Sheet */}
            <div className="lg:col-span-6">
              <div className="bg-[#F6F8F9] border border-[#DCE3EA] rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#0F1E2E]">
                    Business energy bill calculation formula
                  </h3>
                  <p className="text-sm text-[#556476]">
                    Use these equations with the rates shown on your latest contract or invoice.
                  </p>
                </div>

                <div className="divide-y divide-[#DCE3EA] border-t border-b border-[#DCE3EA]">
                  {FORMULA_LINES.map((row) => (
                    <div key={row.label} className="py-4 space-y-1.5">
                      <p className="text-xs font-semibold text-[#0F1E2E]">{row.label}</p>
                      <p className="font-mono text-xs sm:text-sm text-[#0D7A67] font-medium leading-relaxed tabular-nums">
                        {row.expression}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-[#334155]">
                  Divide the annual total by 12 to estimate your average monthly energy cost.
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onLoadWorkedExample}
                    className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#0F1E2E] bg-white border border-[#CBD5E1] hover:border-[#0D7A67] hover:text-[#095F50] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67]"
                  >
                    Try worked example in calculator
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Worked Example + Editorial Office Photograph */}
      <section id="worked-example" className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
              Worked example: Calculating a business electricity bill
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
              Suppose your business uses <strong className="font-semibold text-[#0F1E2E]">10,000 kWh</strong>{' '}
              of electricity per year, with a unit rate of{' '}
              <strong className="font-semibold text-[#0F1E2E]">24p/kWh</strong> and a daily standing
              charge of <strong className="font-semibold text-[#0F1E2E]">£1.20</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Exact Worked Example Table */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              <div className="bg-white border border-[#DCE3EA] rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F6F8F9] border-b border-[#DCE3EA]">
                      <th
                        scope="col"
                        className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569]"
                      >
                        Calculation
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569] text-right"
                      >
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2F6]">
                    {WORKED_EXAMPLE_ROWS.map((row) => (
                      <tr
                        key={row.calculation}
                        className={row.highlight ? 'bg-[#EBF5F3]/55' : 'bg-white'}
                      >
                        <td
                          className={`py-3.5 px-5 sm:px-6 text-sm ${
                            row.highlight
                              ? 'font-semibold text-[#0F1E2E]'
                              : 'text-[#334155]'
                          }`}
                        >
                          {row.calculation}
                        </td>
                        <td
                          className={`py-3.5 px-5 sm:px-6 font-mono text-sm text-right tabular-nums whitespace-nowrap ${
                            row.highlight
                              ? 'font-semibold text-[#095F50]'
                              : 'text-[#0F1E2E]'
                          }`}
                        >
                          {row.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-2 text-sm leading-relaxed text-[#334155]">
                <p>
                  In this example, your estimated annual electricity cost is{' '}
                  <strong className="font-semibold text-[#0F1E2E] font-mono tabular-nums">
                    £2,838
                  </strong>{' '}
                  before VAT, CCL and other applicable charges.
                </p>
                <p className="text-[#556476]">
                  The rates used are illustrative, not current tariff quotes. Your actual costs
                  depend on your consumption and contract.
                </p>
              </div>
            </div>

            {/* Editorial Visual Panel */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[280px] rounded-2xl overflow-hidden bg-[#DCE5EB]">
                {!officeImgError ? (
                  <img
                    src={IMAGE_ASSETS.office}
                    alt="Modern UK business office workspace illuminated by natural daylight"
                    referrerPolicy="no-referrer"
                    onError={() => setOfficeImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E2EBF0] to-[#CBD8E0] text-[#334155]">
                    <Building2 className="w-10 h-10 mb-3 text-[#0D7A67]" aria-hidden="true" />
                    <p className="text-sm font-medium text-[#0F1E2E]">UK Commercial Premises</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1E2E]/88 via-[#0F1E2E]/50 to-transparent p-6 pt-16 text-white">
                  <p className="font-mono text-xs text-[#C7D7E6] tabular-nums">
                    Example breakdown · £2,400 usage + £438 standing
                  </p>
                  <p className="mt-1 text-base font-semibold leading-snug">
                    Compare your real rates side by side before your next renewal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Monthly Spend Estimate + Finding Your Energy Consumption */}
      <section
        id="find-consumption"
        className="bg-white border-t border-b border-[#E2E8EE] py-16 sm:py-22"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Two-column editorial explanation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Monthly Spend */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
                How to Estimate Your Annual Business Energy Bill From Monthly Spend
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
                If you don&apos;t know your annual kWh consumption or unit rate, multiply your
                average monthly energy spend by 12.
              </p>

              <div className="bg-[#F6F8F9] border border-[#DCE3EA] rounded-xl p-5 sm:p-6 space-y-2">
                <p className="text-xs font-medium text-[#556476]">
                  For example, if your business spends an average of £400 per month on energy:
                </p>
                <p className="font-mono text-xl sm:text-2xl font-medium text-[#0F1E2E] tabular-nums tracking-tight">
                  £400 × 12 = <span className="text-[#0D7A67]">£4,800</span> per year
                </p>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                <p>This gives you an initial estimate without needing your tariff details.</p>
                <p>
                  Where possible, use your average spend across the previous 12 months rather than a
                  single bill. Your energy costs may vary throughout the year, particularly if you
                  use more heating during winter.
                </p>
                <p>
                  Remember that your Direct Debit payment may not reflect your actual monthly energy
                  costs. Use the charges shown on your bills where possible.
                </p>
              </div>
            </div>

            {/* Don't Know Consumption */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
                What If I Don&apos;t Know How Much Energy My Business Uses?
              </h2>
              <div className="space-y-3 text-[15px] sm:text-base leading-relaxed text-[#334155]">
                <p>
                  Check your latest business electricity or gas bill for your annual consumption,
                  measured in kilowatt-hours (kWh).
                </p>
                <p>
                  Make sure the figure covers a full year rather than just the billing period. If
                  annual consumption is unavailable, check your previous 12 months of bills or ask
                  your supplier for the relevant figure.
                </p>
                <p>
                  Your energy consumption will depend on your equipment, opening hours and how you
                  operate your premises.
                </p>
              </div>

              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#DCE5EB]">
                {!cafeImgError ? (
                  <img
                    src={IMAGE_ASSETS.cafe}
                    alt="Independent British high-street cafe showing espresso equipment and lighting"
                    referrerPolicy="no-referrer"
                    onError={() => setCafeImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E2EBF0] to-[#CBD8E0] text-[#334155]">
                    <Coffee className="w-10 h-10 mb-3 text-[#0D7A67]" aria-hidden="true" />
                    <p className="text-sm font-medium text-[#0F1E2E]">British High-Street Café</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Business type factors table */}
          <div className="space-y-4">
            <div className="bg-white border border-[#DCE3EA] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[520px]">
                  <thead>
                    <tr className="bg-[#F6F8F9] border-b border-[#DCE3EA]">
                      <th
                        scope="col"
                        className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569] w-1/3"
                      >
                        Business type
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 px-5 sm:px-6 text-xs font-semibold text-[#475569]"
                      >
                        Common factors affecting energy consumption
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2F6]">
                    {BUSINESS_TYPE_FACTORS.map((item) => (
                      <tr key={item.type} className="hover:bg-[#F9FBFC] transition-colors">
                        <td className="py-3.5 px-5 sm:px-6 text-sm font-semibold text-[#0F1E2E]">
                          {item.type}
                        </td>
                        <td className="py-3.5 px-5 sm:px-6 text-sm text-[#334155]">
                          {item.factors}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-sm text-[#556476] leading-relaxed">
              These are examples of what affects energy use, not typical consumption figures. Use
              your actual consumption wherever possible for a more reliable estimate.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: What Does the Calculator Include + Why Estimates Differ */}
      <section id="whats-included" className="py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Comparison Table */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1E2E] leading-tight">
                  What Does the Business Energy Cost Calculator Include?
                </h2>
                <p className="text-[15px] sm:text-base leading-relaxed text-[#334155]">
                  Our calculator provides two ways to estimate your business energy costs. Choose
                  the option that matches the information you have available.
                </p>
              </div>

              <div className="bg-white border border-[#DCE3EA] rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[500px]">
                    <thead>
                      <tr className="bg-[#F6F8F9] border-b border-[#DCE3EA]">
                        <th
                          scope="col"
                          className="py-3.5 px-4 sm:px-5 text-xs font-semibold text-[#475569]"
                        >
                          <span className="sr-only">Feature</span>
                        </th>
                        <th
                          scope="col"
                          className="py-3.5 px-4 sm:px-5 text-xs font-semibold text-[#0F1E2E]"
                        >
                          Consumption and rates
                        </th>
                        <th
                          scope="col"
                          className="py-3.5 px-4 sm:px-5 text-xs font-semibold text-[#475569]"
                        >
                          Monthly spend
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EDF2F6]">
                      {CALCULATOR_COMPARISON_ROWS.map((row) => (
                        <tr key={row.feature} className="align-top">
                          <th
                            scope="row"
                            className="py-3.5 px-4 sm:px-5 text-sm font-medium text-[#0F1E2E] whitespace-nowrap"
                          >
                            {row.feature}
                          </th>
                          <td className="py-3.5 px-4 sm:px-5 text-sm text-[#334155]">
                            <ComparisonCell value={row.rates} />
                          </td>
                          <td className="py-3.5 px-4 sm:px-5 text-sm text-[#475569]">
                            <ComparisonCell value={row.monthly} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Why estimate might differ */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 sm:p-8 space-y-5">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1E2E] leading-snug">
                  Why might your estimate differ from your actual energy bill?
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  Your supplier&apos;s invoice may include costs beyond energy usage and standing
                  charges, such as:
                </p>

                <ul className="divide-y divide-[#EDF2F6] border-t border-b border-[#EDF2F6]">
                  {BILL_DIFFERENCE_REASONS.map((reason) => (
                    <li key={reason} className="py-3 text-sm text-[#0F1E2E] font-medium">
                      {reason}
                    </li>
                  ))}
                </ul>

                <div className="space-y-3 text-sm leading-relaxed text-[#334155]">
                  <p>Changes in consumption or tariff rates may also affect your actual costs.</p>
                  <p>
                    Check which charges are included in your calculator result. You can find further
                    information about applicable CCL rates and exemptions on{' '}
                    <a
                      href="https://www.gov.uk/guidance/climate-change-levy-rates"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-semibold text-[#0D7A67] hover:text-[#095F50] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67] rounded-xs"
                    >
                      GOV.UK
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    .
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onRequestReview}
                    className="w-full py-2.5 px-4 text-sm font-semibold text-[#0D7A67] bg-[#EBF5F3] hover:bg-[#DCEEE9] rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A67]"
                  >
                    Have our team check your full bill
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ComparisonCell({ value }: { value: string }) {
  if (value === 'Yes') {
    return (
      <span className="inline-flex items-center gap-1.5 font-semibold text-[#095F50]">
        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
        Yes
      </span>
    );
  }
  if (value === 'No') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[#64748B]">
        <Minus className="w-4 h-4 shrink-0" aria-hidden="true" />
        No
      </span>
    );
  }
  return <span>{value}</span>;
}
