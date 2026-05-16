/**
 * Registration Form Component
 * Parent component managing multi-step form state and navigation
 * 
 * ARCHITECTURE:
 * - Centralized state management at parent level
 * - All form data stored in unified FormDataState object
 * - Backend hand-off prepared with console logging of final payload
 * - Clean separation of concerns with modular step components
 */

'use client';

import React, { useState } from 'react';
import { FormDataState, FormStep } from './types';
import ProgressIndicator from './ProgressIndicator';
import Step1AccountCreation from './Step1AccountCreation';
import Step2PersonalKYC from './Step2PersonalKYC';
import Step3BankDetails from './Step3BankDetails';
import Step4DocumentUpload from './Step4DocumentUpload';

/**
 * Initial form state - all fields centralized and typed
 */
const INITIAL_FORM_STATE: FormDataState = {
  // Step 1
  email: '',
  mobileNumber: '',
  password: '',

  // Step 2
  fullName: '',
  gender: '',
  dateOfBirth: '',
  fullAddress: '',
  aadharNumber: '',
  panNumber: '',

  // Step 3
  bankName: '',
  accountNumber: '',
  ifscCode: '',

  // Step 4
  aadharCardFile: null,
  panCardFile: null,
  selfieFile: null,
};

const RegistrationForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [formData, setFormData] = useState<FormDataState>(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  /**
   * Update form data - centralized state updater
   * @param data Partial form data to merge with current state
   */
  const handleFormDataChange = (data: Partial<FormDataState>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  /**
   * Navigate to next step with validation
   */
  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => (prev + 1) as FormStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  /**
   * Navigate to previous step
   */
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as FormStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  /**
   * Handle complete registration - final submission
   * 
   * TODO BACKEND DEVELOPER:
   * Replace the console.log with your API endpoint integration below.
   * Example API call structure:
   * 
   * try {
   *   const formDataPayload = new FormData();
   *   formDataPayload.append('email', formData.email);
   *   formDataPayload.append('mobileNumber', formData.mobileNumber);
   *   ... (add all other fields)
   *   formDataPayload.append('aadharCardFile', formData.aadharCardFile);
   *   formDataPayload.append('panCardFile', formData.panCardFile);
   *   formDataPayload.append('selfieFile', formData.selfieFile);
   * 
   *   const response = await fetch('/api/register', {
   *     method: 'POST',
   *     body: formDataPayload,
   *   });
   * 
   *   const result = await response.json();
   *   // Handle response
   * } catch (error) {
   *   console.error('Registration failed:', error);
   * }
   */
  const handleCompleteRegistration = async () => {
    setIsSubmitting(true);

    try {
      // Log the complete form data payload for backend developer reference
      console.log('📝 REGISTRATION FORM DATA - READY FOR BACKEND INTEGRATION:');
      console.log(JSON.stringify(formData, null, 2));

      // Log file information separately
      console.log('📦 FILE INFORMATION:');
      if (formData.aadharCardFile) {
        console.log(`Aadhar Card: ${formData.aadharCardFile.name} (${formData.aadharCardFile.size} bytes)`);
      }
      if (formData.panCardFile) {
        console.log(`PAN Card: ${formData.panCardFile.name} (${formData.panCardFile.size} bytes)`);
      }
      if (formData.selfieFile) {
        console.log(`Selfie: ${formData.selfieFile.name} (${formData.selfieFile.size} bytes)`);
      }

      // TODO BACKEND DEVELOPER: Attach your API endpoint here
      // Example: POST to /api/register
      // You can use FormData to handle file uploads if needed
      // const formDataPayload = new FormData();
      // for (const [key, value] of Object.entries(formData)) {
      //   if (value !== null) {
      //     formDataPayload.append(key, value);
      //   }
      // }
      // const response = await fetch('/api/register', {
      //   method: 'POST',
      //   body: formDataPayload,
      // });

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Success state
      setSubmitSuccess(true);

      // Optional: Redirect after delay
      setTimeout(() => {
        // Replace with your success redirect URL
        // window.location.href = '/registration-success';
      }, 2000);
    } catch (error) {
      console.error('❌ Registration submission error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success Screen
  if (submitSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-6xl mb-4 animate-bounce">✅</div>
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Registration Complete!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for registering with Bull Titans. Your application has been submitted and is under review.
          </p>
          <p className="text-sm text-gray-500 mb-6">
            You will receive a confirmation email shortly. Please check your inbox and spam folder.
          </p>
          <button
            onClick={() => (window.location.href = '/')}
            className="w-full px-6 py-3 bg-primary-yellow text-slate-900 font-semibold rounded-lg hover:bg-yellow-300 transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Create Your Bull Titans Account
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Join thousands of traders on the next-generation digital currency platform
          </p>
        </div>

        {/* Progress Indicator */}
        <ProgressIndicator currentStep={currentStep} />

        {/* Step Content */}
        <div className="my-8">
          {currentStep === 1 && (
            <Step1AccountCreation
              formData={formData}
              onFormDataChange={handleFormDataChange}
              onNextStep={handleNextStep}
            />
          )}

          {currentStep === 2 && (
            <Step2PersonalKYC
              formData={formData}
              onFormDataChange={handleFormDataChange}
              onNextStep={handleNextStep}
              onPrevStep={handlePrevStep}
            />
          )}

          {currentStep === 3 && (
            <Step3BankDetails
              formData={formData}
              onFormDataChange={handleFormDataChange}
              onNextStep={handleNextStep}
              onPrevStep={handlePrevStep}
            />
          )}

          {currentStep === 4 && (
            <Step4DocumentUpload
              formData={formData}
              onFormDataChange={handleFormDataChange}
              onPrevStep={handlePrevStep}
              onCompleteRegistration={handleCompleteRegistration}
              isSubmitting={isSubmitting}
            />
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 pt-6 mt-8">
          <p className="text-xs text-center text-gray-500">
            By registering, you agree to our{' '}
            <a href="#" className="text-primary-yellow hover:underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-primary-yellow hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;
