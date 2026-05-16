/**
 * Step 4: Document Uploads
 * - Aadhar Card Upload (JPG, PNG, PDF, max 2MB)
 * - PAN Card Upload (JPG, PNG, PDF, max 2MB)
 * - Live Selfie Photo Upload (JPG, PNG, max 2MB)
 * - Previous button and Complete Registration button
 */

import React, { useState } from 'react';
import { FormDataState } from './types';

interface Step4Props {
  formData: FormDataState;
  onFormDataChange: (data: Partial<FormDataState>) => void;
  onPrevStep: () => void;
  onCompleteRegistration: () => void;
  isSubmitting?: boolean;
}

const Step4DocumentUpload: React.FC<Step4Props> = ({
  formData,
  onFormDataChange,
  onPrevStep,
  onCompleteRegistration,
  isSubmitting = false,
}) => {
  const [uploadErrors, setUploadErrors] = useState<Record<string, string>>({});

  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes
  const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'pdf'];

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return { valid: false, error: 'File size must be less than 2MB' };
    }

    // Check file extension
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
      return {
        valid: false,
        error: 'File must be JPG, PNG, or PDF format',
      };
    }

    return { valid: true };
  };

  const handleFileChange = (
    field: 'aadharCardFile' | 'panCardFile' | 'selfieFile',
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      const validation = validateFile(file);

      if (validation.valid) {
        onFormDataChange({ [field]: file });
        setUploadErrors({ ...uploadErrors, [field]: '' });
      } else {
        setUploadErrors({ ...uploadErrors, [field]: validation.error || 'Invalid file' });
      }
    }
  };

  const getFileName = (file: File | null): string => {
    return file?.name || 'No file selected';
  };

  const isFormValid = formData.aadharCardFile && formData.panCardFile && formData.selfieFile;

  const DocumentUploadBox = ({
    label,
    field,
    accept,
  }: {
    label: string;
    field: 'aadharCardFile' | 'panCardFile' | 'selfieFile';
    accept: string;
  }) => {
    const file = formData[field];
    const error = uploadErrors[field];

    return (
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 sm:p-8 hover:border-primary-yellow transition-colors">
        <input
          type="file"
          id={field}
          accept={accept}
          onChange={(e) => handleFileChange(field, e)}
          className="hidden"
        />

        <label
          htmlFor={field}
          className="flex flex-col items-center justify-center cursor-pointer"
        >
          <div className="text-4xl mb-3">📄</div>
          <p className="text-sm font-semibold text-slate-700 mb-1">{label}</p>
          <p className="text-xs text-gray-500 mb-3">JPG, PNG, or PDF • Max 2MB</p>

          {file ? (
            <div className="w-full">
              <div className="bg-green-50 border border-green-200 rounded p-3 mb-3">
                <p className="text-xs sm:text-sm text-green-800 font-medium break-all">
                  ✅ {getFileName(file)}
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onFormDataChange({ [field]: null });
                }}
                className="text-xs text-red-600 hover:text-red-700 font-medium"
              >
                Replace file
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="px-4 py-2 bg-primary-yellow text-slate-900 font-semibold rounded-lg hover:bg-yellow-300 transition-all text-sm"
            >
              Click to upload
            </button>
          )}
        </label>

        {error && <p className="text-xs text-red-600 mt-3 font-medium">{error}</p>}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Document Upload Instructions */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <p className="text-xs sm:text-sm text-amber-900">
          <span className="font-semibold">📋 Upload Requirements:</span> Please upload clear, high-quality images of your documents. Make sure all details are legible.
        </p>
      </div>

      {/* Aadhar Card Upload */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3">
          Aadhar Card Upload (UID)
        </label>
        <DocumentUploadBox
          label="Upload Aadhar/UID Card"
          field="aadharCardFile"
          accept=".jpg,.jpeg,.png,.pdf"
        />
      </div>

      {/* PAN Card Upload */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3">
          PAN Card Upload
        </label>
        <DocumentUploadBox
          label="Upload PAN Card"
          field="panCardFile"
          accept=".jpg,.jpeg,.png,.pdf"
        />
      </div>

      {/* Live Selfie Upload */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3">
          Live Selfie Photo
        </label>
        <DocumentUploadBox
          label="Upload Live Selfie"
          field="selfieFile"
          accept=".jpg,.jpeg,.png"
        />
      </div>

      {/* Privacy Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-xs sm:text-sm text-blue-800">
          <span className="font-semibold">🔐 Privacy Notice:</span> Your documents are encrypted and stored securely. We comply with all data protection regulations.
        </p>
      </div>

      {/* Button Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6">
        <button
          onClick={onPrevStep}
          disabled={isSubmitting}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-slate-700 rounded-lg font-semibold hover:bg-gray-50 transition-all disabled:opacity-50"
        >
          <span>←</span> Previous
        </button>
        <button
          onClick={onCompleteRegistration}
          disabled={!isFormValid || isSubmitting}
          className={`w-full sm:w-auto px-8 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
            isFormValid && !isSubmitting
              ? 'bg-primary-yellow text-slate-900 hover:bg-yellow-300 cursor-pointer'
              : 'bg-gray-300 text-gray-600 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? (
            <>
              <span className="inline-block animate-spin">⏳</span> Submitting...
            </>
          ) : (
            <>Complete Registration ✓</>
          )}
        </button>
      </div>
    </div>
  );
};

export default Step4DocumentUpload;
