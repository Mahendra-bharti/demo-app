/**
 * Step 3: Bank Details
 * - Bank Name input
 * - Account Number input
 * - IFSC Code input
 * - Previous and Next Step buttons
 */

import React from 'react';
import { FormDataState } from './types';

interface Step3Props {
  formData: FormDataState;
  onFormDataChange: (data: Partial<FormDataState>) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
}

const Step3BankDetails: React.FC<Step3Props> = ({
  formData,
  onFormDataChange,
  onNextStep,
  onPrevStep,
}) => {
  const handleChange = (field: keyof FormDataState, value: string) => {
    onFormDataChange({ [field]: value });
  };

  const isFormValid = formData.bankName && formData.accountNumber && formData.ifscCode;

  return (
    <div className="space-y-6">
      {/* Bank Name Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Bank Name
        </label>
        <input
          type="text"
          placeholder="e.g., HDFC Bank"
          value={formData.bankName}
          onChange={(e) => handleChange('bankName', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* Account Number Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Account Number
        </label>
        <input
          type="text"
          placeholder="Enter your account number"
          value={formData.accountNumber}
          onChange={(e) => handleChange('accountNumber', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* IFSC Code Input */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          IFSC Code
        </label>
        <input
          type="text"
          placeholder="Enter IFSC code"
          value={formData.ifscCode}
          onChange={(e) => handleChange('ifscCode', e.target.value.toUpperCase())}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow focus:border-transparent transition-all"
        />
      </div>

      {/* Security Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-xs sm:text-sm text-blue-800">
          <span className="font-semibold">🔒 Security Notice:</span> Your bank details are encrypted and stored securely. We never share your financial information with third parties.
        </p>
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

export default Step3BankDetails;
