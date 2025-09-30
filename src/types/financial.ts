export interface FinancialData {
  period: string;
  revenue: number;
  costOfSales: number;
  grossProfit: number;
  operatingExpenses: number;
  ebitda: number;
  depreciation: number;
  ebit: number;
  interestExpense: number;
  taxExpense: number;
  netIncome: number;
  
  // Balance Sheet
  currentAssets: number;
  nonCurrentAssets: number;
  totalAssets: number;
  currentLiabilities: number;
  nonCurrentLiabilities: number;
  totalLiabilities: number;
  equity: number;
  
  // Cash Flow Statement
  operatingCashFlow: number;
  investingCashFlow: number;
  financingCashFlow: number;
  netCashFlow: number;
  cashBeginning: number;
  cashEnding: number;
}

export interface KPIMetrics {
  period: string;
  
  // Profitability KPIs
  grossMargin: number;
  ebitdaMargin: number;
  netMargin: number;
  roe: number;
  roa: number;
  
  // Liquidity KPIs
  currentRatio: number;
  quickRatio: number;
  cashRatio: number;
  
  // Efficiency KPIs
  assetTurnover: number;
  inventoryTurnover: number;
  receivablesTurnover: number;
  
  // Leverage KPIs
  debtToEquity: number;
  debtToAssets: number;
  interestCoverage: number;
  
  // Cash Flow KPIs
  operatingCashFlowMargin: number;
  freeCashFlow: number;
  cashConversionCycle: number;
}

export interface ReconciliationItem {
  description: string;
  ifrsAmount: number;
  adjustments: number;
  managementAmount: number;
  variance: number;
  variancePercent: number;
  explanation: string;
}

export interface ControlCheck {
  id: string;
  description: string;
  status: 'pass' | 'fail' | 'warning';
  value: number;
  threshold: number;
  message: string;
}
