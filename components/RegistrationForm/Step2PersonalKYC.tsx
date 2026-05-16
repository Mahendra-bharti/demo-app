/**
 * Step 2: Personal & KYC Details
 * - Full Name input
 * - Gender radio buttons (Male, Female, Other)
 * - Date of Birth selector
 * - Full Address textarea
 * - Aadhar/UID Number input
 * - PAN Number input
 * - Previous and Next Step buttons
 */

import React from 'react';
import { FormDataState } from './types';

interface Step2Props {
  formData: FormDataState;
  onFormDataChange: (data: Partial<FormDataState>) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
}

const Step2PersonalKYC: React.FC<Step2Props> = ({
  formData,
  onFormDataChange,
  onNextStep,
  onPrevStep,
}) => {
  const handleChange = (field: keyof FormDataState, value: string) => {
    onFormDataChange({ [field]: value });
  };

  const isFormValid =
    formData.fullName &&
    formData.gender &&
    formData.dateOfBirth &&
    formData.fullAddress &&
    formData.aadharNumber &&
    formData.panNumber;

  return (
    <div className="space-y-6">
      {/* Full Name Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Full Name
        </label>
        <input
          type="text"
          placeholder="As per your official documents"
          value={formData.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* Gender Selection */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3">
          Gender
        </label>
        <div className="flex gap-6">
          {['male', 'female', 'other'].map((option) => (
            <label key={option} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                value={option}
                checked={formData.gender === option}
                onChange={(e) => handleChange('gender', e.target.value as any)}
                className="w-5 h-5 accent-primary-yellow"
              />
              <span className="text-sm text-slate-700 capitalize">{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Date of Birth */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Date of Birth
        </label>
        <input
          type="date"
          value={formData.dateOfBirth}
          onChange={(e) => handleChange('dateOfBirth', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* Full Address */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Full Address
        </label>
        <textarea
          placeholder="Enter your full mailing address"
          value={formData.fullAddress}
          onChange={(e) => handleChange('fullAddress', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all resize-none"
          rows={4}
        />
      </div>

      {/* Aadhar/UID Number */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Aadhar/UID Number
        </label>
        <input
          type="text"
          placeholder="Enter Aadhar/UID number"
          value={formData.aadharNumber}
          onChange={(e) => handleChange('aadharNumber', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* PAN Number */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          PAN Number
        </label>
        <input
          type="text"
          placeholder="Enter PAN number"
          value={formData.panNumber}
          onChange={(e) => handleChange('panNumber', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* Button Controls */}
      <div className="flex justify-between items-center pt-6">
        <button
          onClick={onPrevStep}
          className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-slate-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
        >
          <span>←</span> Previous
        </button>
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

export default Step2PersonalKYC;
