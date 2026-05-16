/**
 * Type Definitions for Registration Form
 * Centralized TypeScript interfaces for form data structure
 */

export interface FormDataState {
  // Step 1: Account Creation
  email: string;
  mobileNumber: string;
  password: string;

  // Step 2: Personal & KYC Details
  fullName: string;
  gender: 'male' | 'female' | 'other' | '';
  dateOfBirth: string;
  fullAddress: string;
  aadharNumber: string;
  panNumber: string;

  // Step 3: Bank Details
  bankName: string;
  accountNumber: string;
  ifscCode: string;

  // Step 4: Document Uploads
  aadharCardFile: File | null;
  panCardFile: File | null;
  selfieFile: File | null;
}

export type FormStep = 1 | 2 | 3 | 4;
