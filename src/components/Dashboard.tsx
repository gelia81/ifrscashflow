import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Activity, AlertTriangle, CheckCircle, XCircle, Download, FileSpreadsheet } from 'lucide-react';
import { sampleFinancialData, calculateKPIs, sampleReconciliation, generateControlChecks } from '../data/sampleData';
import { FinancialData, KPIMetrics, ReconciliationItem, ControlCheck } from '../types/financial';
import * as XLSX from 'xlsx';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'cashflow' | 'kpis' | 'reconciliation' | 'controls'>('overview');
  
  const financialData = sampleFinancialData;
  const kpiData = financialData.map(calculateKPIs);
  const latestData = financialData[financialData.length - 1];
  const latestKPIs = kpiData[kpiData.length - 1];
  const controlChecks = generateControlChecks(latestData, latestKPIs);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(2)}%`;
  };

  const exportToExcel = () => {
    const wb = XLSX.utils.book_new();
    
    // Financial Data Sheet
    const financialWS = XLSX.utils.json_to_sheet(financialData);
    XLSX.utils.book_append_sheet(wb, financialWS, 'Financial Data');
    
    // KPI Data Sheet
    const kpiWS = XLSX.utils.json_to_sheet(kpiData);
    XLSX.utils.book_append_sheet(wb, kpiWS, 'KPI Metrics');
    
    // Reconciliation Sheet
    const reconciliationWS = XLSX.utils.json_to_sheet(sampleReconciliation);
    XLSX.utils.book_append_sheet(wb, reconciliationWS, 'IFRS Reconciliation');
    
    // Control Checks Sheet
    const controlsWS = XLSX.utils.json_to_sheet(controlChecks);
    XLSX.utils.book_append_sheet(wb, controlsWS, 'Control Checks');
    
    XLSX.writeFile(wb, 'Financial_Dashboard_Export.xlsx');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'fail':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Financial Dashboard</h1>
              <p className="text-gray-600">Cashflow & KPI Analysis with IFRS Reconciliation</p>
            </div>
            <button
              onClick={exportToExcel}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export to Excel
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'cashflow', label: 'Cash Flow', icon: TrendingUp },
              { id: 'kpis', label: 'KPIs', icon: DollarSign },
              { id: 'reconciliation', label: 'IFRS Reconciliation', icon: FileSpreadsheet },
              { id: 'controls', label: 'Control Checks', icon: CheckCircle }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(latestData.revenue)}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-500" />
                </div>
                <p className="text-sm text-green-600 mt-2">+12.5% from last quarter</p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">EBITDA</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(latestData.ebitda)}</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-blue-500" />
                </div>
                <p className="text-sm text-blue-600 mt-2">{formatPercentage(latestKPIs.ebitdaMargin)} margin</p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Operating Cash Flow</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(latestData.operatingCashFlow)}</p>
                  </div>
                  <Activity className="w-8 h-8 text-purple-500" />
                </div>
                <p className="text-sm text-purple-600 mt-2">{formatPercentage(latestKPIs.operatingCashFlowMargin)} of revenue</p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Net Income</p>
                    <p className="text-2xl font-bold text-gray-900">{formatCurrency(latestData.netIncome)}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-500" />
                </div>
                <p className="text-sm text-green-600 mt-2">{formatPercentage(latestKPIs.netMargin)} margin</p>
              </div>
            </div>

            {/* Revenue and Profitability Trend */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue and Profitability Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={financialData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#8884d8" strokeWidth={2} name="Revenue" />
                  <Line type="monotone" dataKey="ebitda" stroke="#82ca9d" strokeWidth={2} name="EBITDA" />
                  <Line type="monotone" dataKey="netIncome" stroke="#ffc658" strokeWidth={2} name="Net Income" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'cashflow' && (
          <div className="space-y-8">
            {/* Cash Flow Statement */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Cash Flow Analysis</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={financialData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="period" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                  <Legend />
                  <Bar dataKey="operatingCashFlow" fill="#8884d8" name="Operating Cash Flow" />
                  <Bar dataKey="investingCashFlow" fill="#82ca9d" name="Investing Cash Flow" />
                  <Bar dataKey="financingCashFlow" fill="#ffc658" name="Financing Cash Flow" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Cash Position */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Cash Position Trend</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={financialData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Line type="monotone" dataKey="cashEnding" stroke="#8884d8" strokeWidth={3} name="Cash Balance" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Latest Quarter Cash Flow</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Operating Cash Flow</span>
                    <span className="font-semibold text-green-600">{formatCurrency(latestData.operatingCashFlow)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Investing Cash Flow</span>
                    <span className="font-semibold text-red-600">{formatCurrency(latestData.investingCashFlow)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Financing Cash Flow</span>
                    <span className="font-semibold text-red-600">{formatCurrency(latestData.financingCashFlow)}</span>
                  </div>
                  <hr />
                  <div className="flex justify-between items-center">
                    <span className="text-gray-900 font-semibold">Net Cash Flow</span>
                    <span className="font-bold text-blue-600">{formatCurrency(latestData.netCashFlow)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'kpis' && (
          <div className="space-y-8">
            {/* KPI Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Gross Margin</h4>
                <p className="text-2xl font-bold text-gray-900">{formatPercentage(latestKPIs.grossMargin)}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Current Ratio</h4>
                <p className="text-2xl font-bold text-gray-900">{latestKPIs.currentRatio.toFixed(2)}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h4 className="text-sm font-medium text-gray-600 mb-2">ROE</h4>
                <p className="text-2xl font-bold text-gray-900">{formatPercentage(latestKPIs.roe)}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Debt to Equity</h4>
                <p className="text-2xl font-bold text-gray-900">{latestKPIs.debtToEquity.toFixed(2)}</p>
              </div>
            </div>

            {/* KPI Trends */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Profitability Trends</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={kpiData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis />
                    <Tooltip formatter={(value) => `${Number(value).toFixed(2)}%`} />
                    <Legend />
                    <Line type="monotone" dataKey="grossMargin" stroke="#8884d8" name="Gross Margin %" />
                    <Line type="monotone" dataKey="ebitdaMargin" stroke="#82ca9d" name="EBITDA Margin %" />
                    <Line type="monotone" dataKey="netMargin" stroke="#ffc658" name="Net Margin %" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Liquidity Ratios</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={kpiData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis />
                    <Tooltip formatter={(value) => Number(value).toFixed(2)} />
                    <Legend />
                    <Line type="monotone" dataKey="currentRatio" stroke="#8884d8" name="Current Ratio" />
                    <Line type="monotone" dataKey="quickRatio" stroke="#82ca9d" name="Quick Ratio" />
                    <Line type="monotone" dataKey="cashRatio" stroke="#ffc658" name="Cash Ratio" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reconciliation' && (
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">IFRS to Management Reporting Reconciliation</h3>
                <p className="text-sm text-gray-600 mt-1">Reconciliation of key financial metrics between IFRS and management reporting</p>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">IFRS Amount</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Adjustments</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Management Amount</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Variance</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Variance %</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Explanation</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {sampleReconciliation.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.description}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{formatCurrency(item.ifrsAmount)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                          <span className={item.adjustments >= 0 ? 'text-green-600' : 'text-red-600'}>
                            {formatCurrency(item.adjustments)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">{formatCurrency(item.managementAmount)}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                          <span className={item.variance >= 0 ? 'text-green-600' : 'text-red-600'}>
                            {formatCurrency(item.variance)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                          <span className={item.variancePercent >= 0 ? 'text-green-600' : 'text-red-600'}>
                            {formatPercentage(item.variancePercent)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">{item.explanation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Reconciliation Summary */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Reconciliation Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">3</p>
                  <p className="text-sm text-gray-600">Total Reconciling Items</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-600">{formatCurrency(-1300000)}</p>
                  <p className="text-sm text-gray-600">Net Adjustment Amount</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-600">-0.92%</p>
                  <p className="text-sm text-gray-600">Average Variance %</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'controls' && (
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Financial Control Checks</h3>
                <p className="text-sm text-gray-600 mt-1">Automated validation of financial data integrity and key ratios</p>
              </div>
              <div className="divide-y divide-gray-200">
                {controlChecks.map((check) => (
                  <div key={check.id} className="px-6 py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(check.status)}
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">{check.description}</h4>
                          <p className="text-sm text-gray-600">{check.message}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          Value: {typeof check.value === 'number' && check.value > 1000 ? formatCurrency(check.value) : check.value.toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          Threshold: {typeof check.threshold === 'number' && check.threshold > 1000 ? formatCurrency(check.threshold) : check.threshold}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Control Status Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{controlChecks.filter(c => c.status === 'pass').length}</p>
                <p className="text-sm text-gray-600">Passed Checks</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">{controlChecks.filter(c => c.status === 'warning').length}</p>
                <p className="text-sm text-gray-600">Warning Checks</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 text-center">
                <XCircle className="w-12 h-12 text-red-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-red-600">{controlChecks.filter(c => c.status === 'fail').length}</p>
                <p className="text-sm text-gray-600">Failed Checks</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
