export const LONDON_IMAGES = {
  canaryWharf: '/src/assets/images/london_canary_wharf_1798367091244.jpg',
  leytonRestaurant: '/src/assets/images/leyton_restaurant_1798367091184.jpg',
  founderPortrait: '/src/assets/images/founder_portrait_1798367091196.jpg',
} as const;

export const LONDON_INDICATIVE_PRICES = [
  {
    energyType: 'Business electricity',
    unitRate: '22.60–28.20p/kWh',
    consumptionExample: '10,000 kWh',
    annualUnitCost: '£2,260–£2,820',
  },
  {
    energyType: 'Business gas',
    unitRate: '7.72–8.46p/kWh',
    consumptionExample: '10,000 kWh',
    annualUnitCost: '£772–£846',
  },
] as const;

export interface SupplierPriceRow {
  supplier: string;
  electricityUnitRate: string;
  electricityStandingCharge: string;
  gasUnitRate: string;
  gasStandingCharge: string;
  minElecUnit: number;
  minGasUnit: number;
}

export const WEEKLY_SUPPLIER_PRICES: SupplierPriceRow[] = [
  {
    supplier: 'ScottishPower',
    electricityUnitRate: '25.77-28.29',
    electricityStandingCharge: '104.28',
    gasUnitRate: '7.58-7.88',
    gasStandingCharge: '31.05',
    minElecUnit: 25.77,
    minGasUnit: 7.58,
  },
  {
    supplier: 'E.ON Next',
    electricityUnitRate: '25.50-27.40',
    electricityStandingCharge: '175-212',
    gasUnitRate: '7.3-8',
    gasStandingCharge: '30.00',
    minElecUnit: 25.5,
    minGasUnit: 7.3,
  },
  {
    supplier: 'EDF Energy',
    electricityUnitRate: '25.30-28.30',
    electricityStandingCharge: '120.00',
    gasUnitRate: '6.6-7.6',
    gasStandingCharge: '50-80',
    minElecUnit: 25.3,
    minGasUnit: 6.6,
  },
  {
    supplier: 'BG lite',
    electricityUnitRate: '25.98-29.48',
    electricityStandingCharge: '105.00',
    gasUnitRate: '6.08-7.57',
    gasStandingCharge: '81.93-239.60',
    minElecUnit: 25.98,
    minGasUnit: 6.08,
  },
  {
    supplier: 'British Gas',
    electricityUnitRate: '25.98-29.48',
    electricityStandingCharge: '125.00',
    gasUnitRate: '6.03-7.52',
    gasStandingCharge: '101.93-259.60',
    minElecUnit: 25.98,
    minGasUnit: 6.03,
  },
  {
    supplier: 'Yu Energy',
    electricityUnitRate: '24.12-29.49',
    electricityStandingCharge: '181-218',
    gasUnitRate: '7.22-8.78',
    gasStandingCharge: '40.29-150.11',
    minElecUnit: 24.12,
    minGasUnit: 7.22,
  },
];

export const LONDON_CONTRACT_EXAMPLE_ROWS = [
  { component: 'Annual electricity consumption', example: '20,000 kWh', highlight: false },
  { component: 'Unit rate', example: '25p/kWh', highlight: false },
  { component: 'Daily standing charge', example: '80p', highlight: false },
  { component: 'Annual electricity consumption cost', example: '£5,000', highlight: false },
  { component: 'Annual standing charges', example: '£292', highlight: false },
  { component: 'Estimated annual total', example: '£5,292', highlight: true },
] as const;

export const TOP_10_LONDON_SUPPLIERS = [
  'ScottishPower',
  'British Gas',
  'E.ON Next',
  'EDF Energy',
  'British Gas Lite',
  'Smartest Energy',
  'Yu Energy',
  'Drax',
  'TotalEnergies',
  'YGP',
] as const;

export const COMPARISON_CONSIDERATIONS = [
  'Electricity and gas unit rates.',
  'Daily standing charges.',
  'Fixed contract duration.',
  'Estimated annual energy expenditure.',
  'Supplier eligibility for your meter and consumption.',
  'Applicable additional charges and broker commission.',
] as const;

export const WHY_ENERGY_SOLUTIONS = [
  {
    index: '01',
    title: '30+ UK energy suppliers',
    description:
      'We approach suppliers across our network to identify suitable commercial electricity and gas quotations.',
  },
  {
    index: '02',
    title: 'Transparent commission',
    description:
      'We explain how our brokerage commission works and disclose the amount before you agree to a contract.',
  },
  {
    index: '03',
    title: 'No-pressure comparison',
    description:
      'We present available options and explain the differences. You decide whether switching is right for your business.',
  },
  {
    index: '04',
    title: 'Support beyond switching',
    description:
      'Our team can assist with supplier coordination, contract administration, renewal reviews and billing queries after your new contract starts.',
  },
] as const;

export const SPICE_HUT_COMPARISON_ROWS = [
  { label: 'Previous annual energy costs', amount: 'More than £25,000', highlight: false },
  { label: 'New annual energy costs', amount: 'Approximately £18,000', highlight: false },
  { label: 'Annual energy savings', amount: 'More than £7,000', highlight: true },
] as const;

export interface LondonFaqItem {
  id: string;
  question: string;
  paragraphs: string[];
}

export const LONDON_FAQ_ITEMS: LondonFaqItem[] = [
  {
    id: 'l-faq-kwh',
    question: 'How much does business electricity cost per kWh in London?',
    paragraphs: [
      'There is no single electricity rate for all London businesses. The price depends on the supplier, annual consumption, meter type, contract length and supply postcode.',
      'As a broad UK market reference, business electricity quotations published on 1 December 2026 ranged from 22.60p to 28.20p/kWh. These figures are not specific to London and exclude standing charges, VAT and CCL.',
      'For an accurate price, request a quotation using your business postcode and electricity consumption.',
    ],
  },
  {
    id: 'l-faq-postcodes',
    question: 'Why do business electricity prices differ between London postcodes?',
    paragraphs: [
      'Different areas of London can have different electricity network cost structures. These costs can influence the rates offered by suppliers.',
      'The actual supply postcode and MPAN help identify the relevant electricity distribution area and supply characteristics.',
      'However, postcode is only one pricing factor. Two London businesses in the same area can still receive different quotations because of differences in consumption, meter configuration and contract requirements.',
    ],
  },
  {
    id: 'l-faq-cheapest',
    question: 'Which business energy supplier currently offers the cheapest rates in London?',
    paragraphs: [
      "There is no permanently cheapest business energy supplier in London. The most competitive option changes depending on the business's consumption, meter, contract duration and quotation date.",
      'A supplier offering the lowest electricity unit rate may not provide the lowest overall annual cost if its standing charge is higher.',
      "Energy Solutions compares available supplier quotations using your business's actual requirements so you can identify the most competitive suitable offer.",
    ],
  },
  {
    id: 'l-faq-renewal',
    question: 'Can I get a cheaper business energy contract if my existing supplier is offering a renewal?',
    paragraphs: [
      "Yes, it's worth comparing your renewal offer against quotations from other available suppliers before accepting it.",
      'Your existing supplier may offer a competitive renewal, but you shouldn\'t assume it is automatically the best option.',
      'Energy Solutions can review your current unit rates, standing charges, contract duration and renewal terms, then compare them against available alternatives.',
    ],
  },
  {
    id: 'l-faq-new-property',
    question: 'Can Energy Solutions compare business energy prices for a new commercial property in London?',
    paragraphs: [
      'Yes. We can help businesses looking to take over or open a new commercial premises.',
      "If you're moving into a shop, restaurant, office or warehouse, we can review the existing supply arrangements and help identify suitable supplier options.",
      "Where possible, provide the property's postcode, MPAN or MPRN, meter details and available consumption information. If the property has no active meter or energy supply, additional connection and installation arrangements may be required.",
    ],
  },
];
