import React, { useState } from 'react';
import { ACTIVITY_OPTIONS } from '../constants';
import { LocationType, WaterSource, WaterUsageData } from '../types';
import Button from './Button';

interface Props {
  onSubmit: (data: WaterUsageData) => void;
  isLoading: boolean;
}

const WaterInputForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<WaterUsageData>({
    householdSize: 1,
    monthlyUsage: 0,
    activities: [],
    locationType: LocationType.URBAN,
    waterSource: WaterSource.MUNICIPAL,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'householdSize' || name === 'monthlyUsage' ? Number(value) : value,
    }));
  };

  const handleActivityToggle = (activity: string) => {
    setFormData(prev => {
      const newActivities = prev.activities.includes(activity)
        ? prev.activities.filter(a => a !== activity)
        : [...prev.activities, activity];
      return { ...prev, activities: newActivities };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.monthlyUsage <= 0) {
      alert("Please enter a valid monthly water usage.");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-slate-100">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Usage Assessment</h2>
        <p className="text-slate-500 mt-2">Enter your household details to calculate your water footprint.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Household Size */}
        <div className="space-y-2">
          <label htmlFor="householdSize" className="block text-sm font-medium text-slate-700">Household Size (People)</label>
          <input
            type="number"
            id="householdSize"
            name="householdSize"
            min="1"
            max="20"
            value={formData.householdSize}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none"
            required
          />
        </div>

        {/* Monthly Usage */}
        <div className="space-y-2">
          <label htmlFor="monthlyUsage" className="block text-sm font-medium text-slate-700">Monthly Usage (Liters)</label>
          <input
            type="number"
            id="monthlyUsage"
            name="monthlyUsage"
            min="0"
            value={formData.monthlyUsage || ''}
            onChange={handleInputChange}
            placeholder="e.g. 15000"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none"
            required
          />
          <p className="text-xs text-slate-400">Check your water bill for this number.</p>
        </div>

        {/* Location */}
        <div className="space-y-2">
          <label htmlFor="locationType" className="block text-sm font-medium text-slate-700">Location</label>
          <select
            id="locationType"
            name="locationType"
            value={formData.locationType}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none bg-white"
          >
            {Object.values(LocationType).map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Source */}
        <div className="space-y-2">
          <label htmlFor="waterSource" className="block text-sm font-medium text-slate-700">Water Source</label>
          <select
            id="waterSource"
            name="waterSource"
            value={formData.waterSource}
            onChange={handleInputChange}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all outline-none bg-white"
          >
            {Object.values(WaterSource).map(source => (
              <option key={source} value={source}>{source}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Activities */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <label className="block text-sm font-medium text-slate-700 mb-2">Major Water Activities</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ACTIVITY_OPTIONS.map((activity) => (
            <div 
              key={activity}
              onClick={() => handleActivityToggle(activity)}
              className={`cursor-pointer px-4 py-3 rounded-lg border transition-all flex items-center space-x-3
                ${formData.activities.includes(activity) 
                  ? 'border-teal-500 bg-teal-50 text-teal-800' 
                  : 'border-slate-200 hover:border-slate-300 text-slate-600'
                }`}
            >
              <div className={`w-5 h-5 rounded border flex items-center justify-center
                 ${formData.activities.includes(activity) ? 'bg-teal-500 border-teal-500' : 'bg-white border-slate-300'}`}>
                 {formData.activities.includes(activity) && (
                   <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                   </svg>
                 )}
              </div>
              <span className="text-sm">{activity}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-6">
        <Button 
          type="submit" 
          fullWidth 
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </span>
          ) : "Generate Report"}
        </Button>
      </div>
    </form>
  );
};

export default WaterInputForm;
