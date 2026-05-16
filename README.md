# Bull Titans - Digital Currency Trading Platform

A modern, production-ready Next.js frontend for the Bull Titans digital currency trading platform with comprehensive multi-step registration workflow and pixel-perfect responsive design.

## 🚀 Features

- **Dark Mode Hero Section**: Cybernetic background with digital currency network patterns
- **Multi-Step Registration**: 4-step KYC-enabled registration form with progress tracking
- **Responsive Design**: Mobile-first, pixel-perfect implementation across all devices
- **TypeScript**: Full type safety throughout the codebase
- **Tailwind CSS**: Utility-first styling for consistent, maintainable design
- **File Uploads**: Document upload with validation (Aadhar, PAN, Selfie)
- **State Management**: Centralized form state for seamless backend integration

## 📁 Project Structure

```
bull-titans/
├── app/
│   ├── layout.tsx              # Root layout with Navbar
│   ├── page.tsx                # Home page with Hero
│   ├── sign-up/
│   │   └── page.tsx            # Registration page
│   └── globals.css             # Global styles & animations
├── components/
│   ├── Navbar.tsx              # Global navigation with mobile menu
│   ├── Hero.tsx                # Hero section component
│   └── RegistrationForm/
│       ├── RegistrationForm.tsx       # Parent form component (state management)
│       ├── ProgressIndicator.tsx      # Step progress tracker
│       ├── Step1AccountCreation.tsx   # Account creation step
│       ├── Step2PersonalKYC.tsx       # Personal & KYC details step
│       ├── Step3BankDetails.tsx       # Bank information step
│       ├── Step4DocumentUpload.tsx    # Document upload step
│       └── types.ts                   # TypeScript interfaces
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
├── postcss.config.js           # PostCSS configuration
└── next.config.js              # Next.js configuration
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState)
- **Build Tool**: Next.js built-in bundler

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone/Navigate to project:**
   ```bash
   cd "c:\Users\Manish\OneDrive\Desktop\next js project"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 📋 Registration Form Data Structure

The form collects data in the following structure, logged to console for backend integration:

```json
{
  "email": "user@example.com",
  "mobileNumber": "9876543210",
  "password": "securePassword123",
  "fullName": "John Doe",
  "gender": "male|female|other",
  "dateOfBirth": "1990-01-15",
  "fullAddress": "123 Main St, City, State, Country",
  "aadharNumber": "1234567890123456",
  "panNumber": "ABCDE1234F",
  "bankName": "HDFC Bank",
  "accountNumber": "1234567890123456",
  "ifscCode": "HDFC0001234",
  "aadharCardFile": null,
  "panCardFile": null,
  "selfieFile": null
}
```

## 🔌 Backend Integration

### How to Connect Your API

1. **Open** `components/RegistrationForm/RegistrationForm.tsx`
2. **Find** the `handleCompleteRegistration` function
3. **Locate** the TODO comment (marked clearly)
4. **Replace** the commented section with your API endpoint

### Example API Integration

```typescript
// Inside handleCompleteRegistration function
const formDataPayload = new FormData();

// Add text fields
Object.entries(formData).forEach(([key, value]) => {
  if (value && typeof value === 'string') {
    formDataPayload.append(key, value);
  }
});

// Add files
if (formData.aadharCardFile) {
  formDataPayload.append('aadharCardFile', formData.aadharCardFile);
}
if (formData.panCardFile) {
  formDataPayload.append('panCardFile', formData.panCardFile);
}
if (formData.selfieFile) {
  formDataPayload.append('selfieFile', formData.selfieFile);
}

const response = await fetch('/api/register', {
  method: 'POST',
  body: formDataPayload,
});

const result = await response.json();
// Handle your response
```

## 📊 Console Logging

When users complete registration, all form data is automatically logged to the browser console in a formatted JSON structure. This helps with:
- Quick debugging during development
- Verifying payload structure before backend integration
- Testing form validation

**Log includes:**
- All form fields
- File names and sizes
- Ready-to-use JSON format

## 🎨 Design Tokens

### Colors
- **Primary Yellow**: `#FCD34D` - Primary CTA color
- **Dark Background**: `#0F172A` - Hero section background
- **Dark Card**: `#1E293B` - Secondary dark background
- **Green Accent**: Brand color for logo

### Typography
- **Heading**: Bold, high-contrast white on dark
- **Body**: Slate-700 on light backgrounds
- **Secondary**: Gray-600 for muted text

## 📱 Responsive Breakpoints

- **Mobile**: 0-640px
- **Tablet**: 640px-1024px
- **Desktop**: 1024px+

All components tested for perfect responsiveness across breakpoints.

## ✅ Validation Rules

### Step 1 (Account Creation)
- Email: Required, valid email format
- Mobile: Required, 10 digits
- Password: Required, minimum 6 characters

### Step 2 (Personal & KYC)
- Full Name: Required
- Gender: Required selection
- Date of Birth: Required
- Address: Required, textarea
- Aadhar: Required
- PAN: Required

### Step 3 (Bank Details)
- Bank Name: Required
- Account Number: Required
- IFSC Code: Required, auto-uppercase

### Step 4 (Documents)
- All three files required
- File types: JPG, PNG, PDF
- Max size: 2MB per file

## 🔐 Security Notes

- All sensitive data is handled client-side before backend transmission
- File uploads validated on client before server processing
- Passwords are transmitted securely to backend API
- Document uploads should use HTTPS in production

## 🚢 Production Build

```bash
npm run build
npm start
```

## 📝 License

This project is proprietary software for Bull Titans.

## 👨‍💻 Developer Notes

- All components use TypeScript for type safety
- State management is centralized in parent component for easy backend integration
- Form validation is inline with clear error messaging
- Modular structure allows easy addition of new features
- Comments included for backend developer hand-off points

## 🤝 Contributing

When adding new features:
1. Maintain the existing folder structure
2. Add TypeScript types for new fields
3. Update validation rules as needed
4. Test on mobile devices before committing
5. Keep components modular and reusable

---

**Built with ❤️ for Bull Titans**
