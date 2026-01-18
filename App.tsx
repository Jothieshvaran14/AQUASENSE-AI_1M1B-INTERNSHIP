import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import WaterInputForm from './components/WaterInputForm';
import AnalysisResult from './components/AnalysisResult';
import { AnalysisReport, WaterUsageData } from './types';
import { analyzeWaterUsage } from './services/geminiService';
import { MOCK_LOADING_STEPS } from './constants';

const App: React.FC = () => {
  const [step, setStep] = useState<'input' | 'analyzing' | 'result'>('input');
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [loadingMsg, setLoadingMsg] = useState(MOCK_LOADING_STEPS[0]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (step === 'analyzing') {
      let i = 0;
      interval = setInterval(() => {
        i = (i + 1) % MOCK_LOADING_STEPS.length;
        setLoadingMsg(MOCK_LOADING_STEPS[i]);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [step]);

  const handleAnalyze = async (data: WaterUsageData) => {
    setStep('analyzing');
    try {
      const result = await analyzeWaterUsage(data);
      setReport(result);
      setStep('result');
    } catch (error) {
      console.error(error);
      alert("Something went wrong with the AI analysis. Please check your API key or try again later.");
      setStep('input');
    }
  };

  const handleReset = () => {
    setReport(null);
    setStep('input');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-100 selection:text-teal-900">
      <Header />

      <main className="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {step === 'input' && (
          <div className="animate-fade-in-up">
            <div className="mb-8 text-center max-w-2xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">
                Understand Your Water Footprint
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Get personalized insights and actionable steps to reduce your household water consumption and contribute to a sustainable future.
              </p>
            </div>
            <WaterInputForm onSubmit={handleAnalyze} isLoading={false} />
          </div>
        )}

        {step === 'analyzing' && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
             <div className="w-24 h-24 rounded-full bg-teal-50 flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 rounded-full border-4 border-teal-100 animate-ping opacity-75"></div>
                <svg className="w-12 h-12 text-teal-500 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
             </div>
             <h3 className="text-xl font-medium text-slate-800">{loadingMsg}</h3>
             <p className="text-slate-400 text-sm mt-2">Powered by Gemini AI</p>
          </div>
        )}

        {step === 'result' && report && (
          <AnalysisResult report={report} onReset={handleReset} />
        )}
        
      </main>
      
      {/* Footer-like element */}
      <div className="fixed bottom-4 right-4 hidden md:block opacity-50 hover:opacity-100 transition-opacity">
         <div className="bg-white px-3 py-1 rounded-full text-xs font-mono border shadow-sm text-slate-400">
           AquaSense AI v1.0
         </div>
      </div>
    </div>
  );
};

export default App;