import { FinancialData, KPIMetrics, ReconciliationItem, ControlCheck } from '../types/financial';

export const sampleFinancialData: FinancialData[] = [
  {
    period: '2024 Q1',
    revenue: 125000000,
    costOfSales: 75000000,
    grossProfit: 50000000,
    operatingExpenses: 30000000,
    ebitda: 20000000,
    depreciation: 5000000,
    ebit: 15000000,
    interestExpense: 2000000,
    taxExpense: 3250000,
    netIncome: 9750000,
    
    currentAssets: 80000000,
    nonCurrentAssets: 120000000,
    totalAssets: 200000000,
    currentLiabilities: 40000000,
    nonCurrentLiabilities: 60000000,
    totalLiabilities: 100000000,
    equity: 100000000,
    
    operatingCashFlow: 18000000,
    investingCashFlow: -8000000,
    financingCashFlow: -5000000,
    netCashFlow: 5000000,
    cashBeginning: 15000000,
    cashEnding: 20000000
  },
  {
    period: '2024 Q2',
    revenue: 135000000,
    costOfSales: 81000000,
    grossProfit: 54000000,
    operatingExpenses: 32000000,
    ebitda: 22000000,
    depreciation: 5200000,
    ebit: 16800000,
    interestExpense: 2100000,
    taxExpense: 3675000,
    netIncome: 11025000,
    
    currentAssets: 85000000,
    nonCurrentAssets: 125000000,
    totalAssets: 210000000,
    currentLiabilities: 42000000,
    nonCurrentLiabilities: 63000000,
    totalLiabilities: 105000000,
    equity: 105000000,
    
    operatingCashFlow: 19500000,
    investingCashFlow: -12000000,
    financingCashFlow: -3000000,
    netCashFlow: 4500000,
    cashBeginning: 20000000,
    cashEnding: 24500000
  },
  {
    period: '2024 Q3',
    revenue: 142000000,
    costOfSales: 85200000,
    grossProfit: 56800000,
    operatingExpenses: 33500000,
    ebitda: 23300000,
    depreciation: 5400000,
    ebit: 17900000,
    interestExpense: 2200000,
    taxExpense: 3925000,
    netIncome: 11775000,
    
    currentAssets: 90000000,
    nonCurrentAssets: 130000000,
    totalAssets: 220000000,
    currentLiabilities: 45000000,
    nonCurrentLiabilities: 65000000,
    totalLiabilities: 110000000,
    equity: 110000000,
    
    operatingCashFlow: 21000000,
    investingCashFlow: -15000000,
    financingCashFlow: -2000000,
    netCashFlow: 4000000,
    cashBeginning: 24500000,
    cashEnding: 28500000
  }
];

export const calculateKPIs = (data: FinancialData): KPIMetrics => {
  return {
    period: data.period,
    
    // Profitability KPIs
    grossMargin: (data.grossProfit / data.revenue) * 100,
    ebitdaMargin: (data.ebitda / data.revenue) * 100,
    netMargin: (data.netIncome / data.revenue) * 100,
    roe: (data.netIncome / data.equity) * 100,
    roa: (data.netIncome / data.totalAssets) * 100,
    
    // Liquidity KPIs
    currentRatio: data.currentAssets / data.currentLiabilities,
    quickRatio: (data.currentAssets - (data.currentAssets * 0.3)) / data.currentLiabilities, // Assuming 30% inventory
    cashRatio: data.cashEnding / data.currentLiabilities,
    
    // Efficiency KPIs
    assetTurnover: data.revenue / data.totalAssets,
    inventoryTurnover: data.costOfSales / (data.currentAssets * 0.3), // Assuming 30% inventory
    receivablesTurnover: data.revenue / (data.currentAssets * 0.4), // Assuming 40% receivables
    
    // Leverage KPIs
    debtToEquity: data.totalLiabilities / data.equity,
    debtToAssets: data.totalLiabilities / data.totalAssets,
    interestCoverage: data.ebit / data.interestExpense,
    
    // Cash Flow KPIs
    operatingCashFlowMargin: (data.operatingCashFlow / data.revenue) * 100,
    freeCashFlow: data.operatingCashFlow + data.investingCashFlow,
    cashConversionCycle: 90 // Simplified calculation
  };
};

export const sampleReconciliation: ReconciliationItem[] = [
  {
    description: 'Revenue Recognition',
    ifrsAmount: 142000000,
    adjustments: -2000000,
    managementAmount: 140000000,
    variance: -2000000,
    variancePercent: -1.41,
    explanation: 'Deferred revenue adjustment for multi-period contracts'
  },
  {
    description: 'Operating Cash Flow',
    ifrsAmount: 21000000,
    adjustments: 1500000,
    managementAmount: 22500000,
    variance: 1500000,
    variancePercent: 7.14,
    explanation: 'Working capital timing differences'
  },
  {
    description: 'EBITDA',
    ifrsAmount: 23300000,
    adjustments: -800000,
    managementAmount: 22500000,
    variance: -800000,
    variancePercent: -3.43,
    explanation: 'One-time restructuring costs excluded from management view'
  }
];

export const generateControlChecks = (data: FinancialData, kpis: KPIMetrics): ControlCheck[] => {
  return [
    {
      id: 'balance_sheet_check',
      description: 'Balance Sheet Balances (Assets = Liabilities + Equity)',
      status: Math.abs(data.totalAssets - (data.totalLiabilities + data.equity)) < 1000 ? 'pass' : 'fail',
      value: data.totalAssets - (data.totalLiabilities + data.equity),
      threshold: 1000,
      message: Math.abs(data.totalAssets - (data.totalLiabilities + data.equity)) < 1000 
        ? 'Balance sheet balances correctly' 
        : 'Balance sheet does not balance - investigate'
    },
    {
      id: 'cash_flow_check',
      description: 'Cash Flow Reconciliation',
      status: Math.abs((data.cashBeginning + data.netCashFlow) - data.cashEnding) < 1000 ? 'pass' : 'fail',
      value: (data.cashBeginning + data.netCashFlow) - data.cashEnding,
      threshold: 1000,
      message: Math.abs((data.cashBeginning + data.netCashFlow) - data.cashEnding) < 1000
        ? 'Cash flow reconciles correctly'
        : 'Cash flow reconciliation error - check calculations'
    },
    {
      id: 'current_ratio_check',
      description: 'Current Ratio Health Check',
      status: kpis.currentRatio >= 1.2 ? 'pass' : kpis.currentRatio >= 1.0 ? 'warning' : 'fail',
      value: kpis.currentRatio,
      threshold: 1.2,
      message: kpis.currentRatio >= 1.2 
        ? 'Healthy liquidity position' 
        : kpis.currentRatio >= 1.0 
        ? 'Adequate but monitor liquidity'
        : 'Liquidity concern - immediate attention required'
    },
    {
      id: 'debt_ratio_check',
      description: 'Debt to Equity Ratio Check',
      status: kpis.debtToEquity <= 1.0 ? 'pass' : kpis.debtToEquity <= 1.5 ? 'warning' : 'fail',
      value: kpis.debtToEquity,
      threshold: 1.0,
      message: kpis.debtToEquity <= 1.0
        ? 'Conservative debt levels'
        : kpis.debtToEquity <= 1.5
        ? 'Moderate debt levels - monitor'
        : 'High debt levels - review financing strategy'
    },
    {
      id: 'profitability_check',
      description: 'Net Margin Profitability Check',
      status: kpis.netMargin >= 10 ? 'pass' : kpis.netMargin >= 5 ? 'warning' : 'fail',
      value: kpis.netMargin,
      threshold: 10,
      message: kpis.netMargin >= 10
        ? 'Strong profitability'
        : kpis.netMargin >= 5
        ? 'Adequate profitability'
        : 'Low profitability - review cost structure'
    }
  ];
};
