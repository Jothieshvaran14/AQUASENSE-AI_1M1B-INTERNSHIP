import React from 'react';
import { AnalysisReport, RiskLevel } from '../types';
import Button from './Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  report: AnalysisReport;
  onReset: () => void;
}

const AnalysisResult: React.FC<Props> = ({ report, onReset }) => {
  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.LOW: return 'bg-green-100 text-green-800 border-green-200';
      case RiskLevel.MEDIUM: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case RiskLevel.HIGH: return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const chartData = [
    { name: 'Efficient', value: report.benchmarkComparison.efficientUsage, color: '#34d399' }, // Green
    { name: 'Average', value: report.benchmarkComparison.averageUsage, color: '#fbbf24' },   // Yellow
    { name: 'You', value: report.benchmarkComparison.userUsage, color: report.benchmarkComparison.userUsage > report.benchmarkComparison.averageUsage ? '#f87171' : '#60a5fa' }, // Red if high, Blue if low
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Section */}
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-400 to-cyan-600"></div>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Assessment Report</h2>
            <p className="text-slate-500 text-sm mt-1">{report.usageSummary}</p>
          </div>
          <div className={`px-4 py-2 rounded-full border text-sm font-bold uppercase tracking-wider text-center whitespace-nowrap ${getRiskColor(report.riskLevel)}`}>
            Risk Level: {report.riskLevel}
          </div>
        </div>
        
        {/* Risk Justification & Benchmark Logic */}
        <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-slate-700 text-sm italic mb-2">"{report.riskJustification}"</p>
          <div className="pt-2 border-t border-slate-200">
             <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Benchmark Logic:</span>
             <p className="text-xs text-slate-600 mt-1">{report.benchmarkLogic}</p>
          </div>
        </div>
      </div>

      {/* Benchmarking Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
         <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center">
            <svg className="w-5 h-5 text-teal-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Benchmark Comparison (Liters/Month)
         </h3>
         <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
         </div>
         <p className="text-xs text-center text-slate-400 mt-2">Comparison based on household size of similar demographics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Observations */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
            <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Key Observations
          </h3>
          <ul className="space-y-3">
            {report.keyObservations.map((obs, idx) => (
              <li key={idx} className="flex items-start text-slate-600 text-sm">
                <span className="inline-block w-2 h-2 rounded-full bg-blue-400 mt-2 mr-3 flex-shrink-0"></span>
                {obs}
              </li>
            ))}
          </ul>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100">
           <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
             <svg className="w-5 h-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
             </svg>
             Action Plan
           </h3>
           <div className="space-y-4">
             {report.recommendations.map((rec, idx) => (
               <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                 <h4 className="font-semibold text-slate-800 text-sm mb-1">{rec.title}</h4>
                 <p className="text-slate-600 text-xs">{rec.description}</p>
               </div>
             ))}
           </div>
        </div>
      </div>

      {/* Impact & Insight Footer */}
      <div className="bg-gradient-to-br from-teal-600 to-cyan-700 rounded-2xl p-6 md:p-8 text-white shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div>
             <h4 className="text-teal-100 uppercase text-xs font-bold tracking-wider mb-2">Estimated Impact</h4>
             <p className="text-2xl font-bold">{report.estimatedImpact}</p>
           </div>
           <div>
             <h4 className="text-teal-100 uppercase text-xs font-bold tracking-wider mb-2">Sustainability Insight</h4>
             <p className="text-sm text-teal-50 leading-relaxed opacity-90">{report.sustainabilityInsight}</p>
           </div>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <Button variant="outline" onClick={onReset}>Analyze Another Household</Button>
      </div>
    </div>
  );
};

export default AnalysisResult;