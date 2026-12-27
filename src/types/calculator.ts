export type CalculatorMode = 'rates' | 'monthly';

export type FuelSelection = 'electricity' | 'gas' | 'both';

export interface TariffInputs {
  annualKwh: string;
  unitRatePence: string;
  standingChargePence: string;
}

export interface FuelEstimate {
  usageCost: number;
  standingCost: number;
  annualTotal: number;
  monthlyAverage: number;
}

export interface CalculatorPrefill {
  mode: CalculatorMode;
  fuelType: FuelSelection;
  estimatedAnnualSpend: number;
  estimatedMonthlySpend: number;
  annualKwh?: number;
  includesVatNote: string;
}
