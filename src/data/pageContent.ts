export const IMAGE_ASSETS = {
  office: '/src/assets/images/uk_business_office_1797910393446.jpg',
  cafe: '/src/assets/images/uk_cafe_interior_1797910392240.jpg',
  commercialDusk: '/src/assets/images/uk_commercial_dusk_1797910393093.jpg',
} as const;

export const BILL_INPUT_FIGURES = [
  {
    index: '01',
    label: 'Annual consumption (kWh)',
    description: 'How much electricity or gas your business uses over a year.',
  },
  {
    index: '02',
    label: 'Unit rate (p/kWh)',
    description: 'The price you pay for each kilowatt-hour of energy.',
  },
  {
    index: '03',
    label: 'Daily standing charge (p/day)',
    description: 'The fixed daily charge for your energy supply.',
  },
] as const;

export const FORMULA_LINES = [
  {
    label: 'Annual usage cost (£)',
    expression: 'Annual consumption (kWh) × Unit rate (p/kWh) ÷ 100',
  },
  {
    label: 'Annual standing charges (£)',
    expression: 'Daily standing charge (p/day) × 365 ÷ 100',
  },
  {
    label: 'Estimated annual energy cost (£)',
    expression: 'Annual usage cost + Annual standing charges',
  },
] as const;

export const WORKED_EXAMPLE_ROWS = [
  { calculation: 'Annual electricity consumption', amount: '10,000 kWh', highlight: false },
  { calculation: 'Unit rate', amount: '24p/kWh', highlight: false },
  { calculation: 'Annual electricity usage cost', amount: '£2,400', highlight: false },
  { calculation: 'Daily standing charge', amount: '£1.20', highlight: false },
  { calculation: 'Annual standing charges', amount: '£438', highlight: false },
  { calculation: 'Estimated annual cost', amount: '£2,838', highlight: true },
  { calculation: 'Average monthly cost', amount: '£236.50', highlight: true },
] as const;

export const BUSINESS_TYPE_FACTORS = [
  { type: 'Small shop', factors: 'Lighting, refrigeration and opening hours' },
  { type: 'Café', factors: 'Cooking equipment, refrigeration and hot water' },
  { type: 'Salon', factors: 'Hairdryers, heating and hot water' },
  { type: 'Office', factors: 'Computers, lighting and heating' },
  { type: 'Restaurant', factors: 'Kitchen equipment, refrigeration and ventilation' },
  { type: 'Warehouse', factors: 'Lighting, machinery and heating' },
] as const;

export const CALCULATOR_COMPARISON_ROWS = [
  {
    feature: 'Information required',
    rates: 'Annual kWh, unit rate and standing charge',
    monthly: 'Average monthly energy spend',
  },
  {
    feature: 'Usage cost breakdown',
    rates: 'Yes',
    monthly: 'No',
  },
  {
    feature: 'Standing charge breakdown',
    rates: 'Yes',
    monthly: 'No',
  },
  {
    feature: 'Estimated annual cost',
    rates: 'Yes',
    monthly: 'Yes',
  },
  {
    feature: 'Best for',
    rates: 'Businesses with tariff details',
    monthly: 'Businesses looking for a quick budget estimate',
  },
] as const;

export const BILL_DIFFERENCE_REASONS = [
  'VAT.',
  'Climate Change Levy (CCL), where applicable.',
  'Capacity charges, where applicable.',
  'Other charges under your energy contract.',
] as const;

export const FAQ_ITEMS = [
  {
    id: 'faq-electricity',
    question: 'How do I calculate my business electricity bill?',
    answer:
      'Multiply your electricity consumption in kWh by your unit rate in pounds, then add your standing charges and any applicable additional costs. Use annual consumption to calculate yearly expenditure.',
  },
  {
    id: 'faq-gas',
    question: 'Can I use the calculator for my business gas bill?',
    answer:
      'Yes. Enter your annual gas consumption in kWh, gas unit rate and daily standing charge. Use the same calculation method as electricity, but calculate each fuel separately.',
  },
  {
    id: 'faq-unit-vs-standing',
    question: 'What is the difference between a unit rate and a standing charge?',
    answer:
      'A unit rate is the amount you pay for each kWh of energy you use. A standing charge is a fixed daily charge that applies even when your business consumes no energy, where your tariff includes one.',
  },
  {
    id: 'faq-vat-ccl',
    question: 'Does the business energy calculator include VAT and CCL?',
    answer:
      "This depends on the calculation method and the charges included in your figures. Check the calculator's result notes to see whether VAT and CCL are included. If they are excluded, your supplier's final invoice may be higher.",
  },
  {
    id: 'faq-compare',
    question: 'Can I use the calculator to compare business energy tariffs?',
    answer:
      "Yes. Calculate your estimated annual costs using your current rates. Repeat the calculation using the proposed tariff's unit rate and standing charge, keeping your consumption figure the same. Compare both results on the same tax and additional-charge basis.",
  },
] as const;
