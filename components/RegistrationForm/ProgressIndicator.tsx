/**
 * Progress Indicator Component
 * - Visual step tracker (1-4)
 * - Progress bar indicating completion status
 * - KYC badge indicator
 */

import React from 'react';
import { FormStep } from './types';

interface ProgressIndicatorProps {
  currentStep: FormStep;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ currentStep }) => {
  const steps = [
    { number: 1, label: 'Account' },
    { number: 2, label: 'Personal' },
    { number: 3, label: 'Banking' },
    { number: 4, label: 'Documents' },
  ];

  const progressPercentage = ((currentStep - 1) / 3) * 100;

  return (
    <div className="mb-8">
      {/* KYC Badge */}
      <div className="mb-4">
        <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
          ✅ KYC Enabled
        </span>
      </div>

      {/* Step Numbers */}
      <div className="flex justify-between items-center mb-4">
        {steps.map((step) => (
          <div key={step.number} className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                step.number <= currentStep
                  ? 'bg-primary-yellow text-slate-900'
                  : 'bg-gray-300 text-gray-600'
              }`}
            >
              {step.number < currentStep ? '✓' : step.number}
            </div>
            <label className="text-xs mt-2 text-gray-600 text-center font-medium">
              {step.label}
            </label>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary-yellow transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Step Label */}
      <div className="mt-3 text-center">
        <p className="text-xs sm:text-sm text-gray-600">
          Step {currentStep} of 4
        </p>
      </div>
    </div>
  );
};

export default ProgressIndicator;
