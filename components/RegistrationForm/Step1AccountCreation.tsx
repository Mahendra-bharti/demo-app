/**
 * Step 1: Account Creation
 * - Email input
 * - Mobile Number input
 * - Password input
 * - Next Step button
 */

import React from 'react';
import { FormDataState } from './types';

interface Step1Props {
  formData: FormDataState;
  onFormDataChange: (data: Partial<FormDataState>) => void;
  onNextStep: () => void;
}

const Step1AccountCreation: React.FC<Step1Props> = ({
  formData,
  onFormDataChange,
  onNextStep,
}) => {
  const handleChange = (field: keyof FormDataState, value: string) => {
    onFormDataChange({ [field]: value });
  };

  const isFormValid = formData.email && formData.mobileNumber && formData.password;

  return (
    <div className="space-y-6">
      {/* Email Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Email Address
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* Mobile Number Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Mobile Number
        </label>
        <input
          type="tel"
          placeholder="10 digit mobile number"
          value={formData.mobileNumber}
          onChange={(e) => handleChange('mobileNumber', e.target.value)}
          maxLength={10}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* Password Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Password
        </label>
        <input
          type="password"
          placeholder="Minimum 6 characters"
          value={formData.password}
          onChange={(e) => handleChange('password', e.target.value)}
          minLength={6}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* Next Step Button */}
      <div className="flex justify-end pt-6">
        <button
          onClick={onNextStep}
          disabled={!isFormValid}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
            isFormValid
              ? 'bg-primary-yellow text-slate-900 hover:bg-yellow-300 cursor-pointer'
              : 'bg-gray-300 text-gray-600 cursor-not-allowed'
          }`}
        >
          Next Step <span>➔</span>
        </button>
      </div>
    </div>
  );
};

export default Step1AccountCreation;
