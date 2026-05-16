# Developer Reference - Component Patterns & Examples

This document showcases the key patterns and examples used throughout the Bull Titans frontend codebase.

---

## 📦 State Management Pattern

### Centralized State in Parent Component

```typescript
// components/RegistrationForm/RegistrationForm.tsx

// 1. Define state interface
interface FormDataState {
  email: string;
  mobileNumber: string;
  password: string;
  // ... more fields
}

// 2. Create initial state
const INITIAL_FORM_STATE: FormDataState = {
  email: '',
  mobileNumber: '',
  password: '',
};

// 3. Use in parent component
const [formData, setFormData] = useState<FormDataState>(INITIAL_FORM_STATE);

// 4. Create updater function
const handleFormDataChange = (data: Partial<FormDataState>) => {
  setFormData((prev) => ({ ...prev, ...data }));
};

// 5. Pass to children
<Step1 
  formData={formData}
  onFormDataChange={handleFormDataChange}
/>
```

### Key Benefits
- Single source of truth
- Easy debugging (console.log formData)
- Backend integration straightforward
- Data persistence possible
- Form state survives step navigation

---

## 🎛️ Form Input Pattern

### Basic Input Component

```typescript
// Inside Step1AccountCreation.tsx

const handleChange = (field: keyof FormDataState, value: string) => {
  onFormDataChange({ [field]: value });
};

// Email input
<div>
  <label className="block text-sm font-semibold text-slate-700 mb-2">
    Email Address
  </label>
  <input
    type="email"
    placeholder="Enter your email"
    value={formData.email}
    onChange={(e) => handleChange('email', e.target.value)}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
               focus:outline-none focus:ring-2 focus:ring-primary-yellow"
  />
</div>
```

### Input Styling Classes (Tailwind)
- `w-full` - Full width
- `px-4 py-3` - Padding
- `border border-gray-300` - Base border
- `rounded-lg` - Border radius
- `focus:outline-none` - Remove default outline
- `focus:ring-2 focus:ring-primary-yellow` - Yellow ring on focus
- `focus:border-transparent` - Hide border on focus

---

## 🔘 Radio Button Pattern

```typescript
// Inside Step2PersonalKYC.tsx

// Gender selection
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
          onChange={(e) => handleChange('gender', e.target.value)}
          className="w-5 h-5 accent-primary-yellow"
        />
        <span className="text-sm text-slate-700 capitalize">{option}</span>
      </label>
    ))}
  </div>
</div>

// Key points:
// - Group related options with name="gender"
// - Use map() for DRY principle
// - accent-primary-yellow changes default color
// - cursor-pointer on label for better UX
```

---

## 📁 File Upload Pattern

```typescript
// Inside Step4DocumentUpload.tsx

const handleFileChange = (
  field: 'aadharCardFile' | 'panCardFile' | 'selfieFile',
  event: React.ChangeEvent<HTMLInputElement>
) => {
  const file = event.target.files?.[0];
  
  if (file) {
    // 1. Validate file
    const validation = validateFile(file);
    
    if (validation.valid) {
      // 2. Update state
      onFormDataChange({ [field]: file });
      // 3. Clear error
      setUploadErrors({ ...uploadErrors, [field]: '' });
    } else {
      // 4. Show error
      setUploadErrors({ ...uploadErrors, [field]: validation.error });
    }
  }
};

const validateFile = (file: File): { valid: boolean; error?: string } => {
  // Check size
  if (file.size > 2 * 1024 * 1024) {
    return { valid: false, error: 'File must be < 2MB' };
  }
  
  // Check type
  const ext = file.name.split('.').pop()?.toLowerCase();
  const allowed = ['jpg', 'jpeg', 'png', 'pdf'];
  
  if (!ext || !allowed.includes(ext)) {
    return { valid: false, error: 'Invalid file type' };
  }
  
  return { valid: true };
};
```

---

## 🎨 Conditional Styling Pattern

### Button Disabled States

```typescript
// Based on form validity

<button
  onClick={onNextStep}
  disabled={!isFormValid}
  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold 
    transition-all ${
    isFormValid
      ? 'bg-primary-yellow text-slate-900 hover:bg-yellow-300 cursor-pointer'
      : 'bg-gray-300 text-gray-600 cursor-not-allowed'
  }`}
>
  Next Step <span>➔</span>
</button>

// Key pattern:
// - disabled={condition} - HTML disabled attribute
// - ${ternary} - Conditional Tailwind classes
// - Different colors for different states
// - cursor-not-allowed for disabled state
```

### Mobile/Desktop Responsive

```typescript
// Show/hide based on screen size

// Desktop only
<div className="hidden md:flex items-center gap-8">
  {/* Nav items */}
</div>

// Mobile only
<button className="md:hidden">
  Hamburger menu
</button>

// Responsive text size
<h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl">
  Digital Currency
</h1>

// Responsive layout
<div className="flex flex-col sm:flex-row gap-4">
  {/* Stack on mobile, side-by-side on desktop */}
</div>
```

---

## 🔄 Navigation Pattern

### Step Navigation

```typescript
// In parent component (RegistrationForm.tsx)

const [currentStep, setCurrentStep] = useState<FormStep>(1);

const handleNextStep = () => {
  if (currentStep < 4) {
    setCurrentStep((prev) => (prev + 1) as FormStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const handlePrevStep = () => {
  if (currentStep > 1) {
    setCurrentStep((prev) => (prev - 1) as FormStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

// Conditional rendering of steps
{currentStep === 1 && <Step1 {...props} />}
{currentStep === 2 && <Step2 {...props} />}
{currentStep === 3 && <Step3 {...props} />}
{currentStep === 4 && <Step4 {...props} />}
```

---

## 🎯 Validation Pattern

### Progressive Validation

```typescript
// Start: All fields invalid (button disabled)
// User fills fields → Button becomes enabled
// Submit → Server validates again

// Step 1 example
const isFormValid = formData.email && 
                   formData.mobileNumber && 
                   formData.password;

// Step 3 example  
const isFormValid = formData.bankName && 
                   formData.accountNumber && 
                   formData.ifscCode;

// Step 4 example
const isFormValid = formData.aadharCardFile && 
                   formData.panCardFile && 
                   formData.selfieFile;

// Apply to button
<button disabled={!isFormValid} />
```

### Field-Level Validation

```typescript
// Example: Email validation
<input
  type="email"  // Browser validates format
  required      // Cannot submit empty
  onChange={(e) => handleChange('email', e.target.value)}
/>

// Example: Number validation
<input
  type="tel"
  maxLength={10}  // Cannot type more than 10
  onChange={(e) => handleChange('mobileNumber', e.target.value)}
/>

// Example: Password validation
<input
  type="password"
  minLength={6}   // Browser tooltip shows minimum
  onChange={(e) => handleChange('password', e.target.value)}
/>
```

---

## 🔐 Password Field Pattern

```typescript
<input
  type="password"                    // Masks input with dots
  placeholder="Minimum 6 characters"
  value={formData.password}
  onChange={(e) => handleChange('password', e.target.value)}
  minLength={6}                      // Browser validation
  className="w-full px-4 py-3 border border-gray-300 rounded-lg 
    focus:outline-none focus:ring-2 focus:ring-primary-yellow"
/>

// Key points:
// - type="password" automatically masks
// - minLength={6} prevents submission if too short
// - Browser shows tooltip with requirements
// - Never log password value to console
```

---

## 🧠 Component Props Pattern

### Type-Safe Props

```typescript
// Define props interface
interface Step1Props {
  formData: FormDataState;
  onFormDataChange: (data: Partial<FormDataState>) => void;
  onNextStep: () => void;
}

// Component definition
const Step1AccountCreation: React.FC<Step1Props> = ({
  formData,
  onFormDataChange,
  onNextStep,
}) => {
  // Component code
};

// Benefits:
// - IDE autocomplete
// - TypeScript error checking
// - Self-documenting code
// - Compile-time safety
```

---

## 🎬 Animation Patterns

### Smooth Scroll

```typescript
// When navigating between steps
window.scrollTo({ top: 0, behavior: 'smooth' });

// In CSS (app/globals.css)
html {
  scroll-behavior: smooth;
}
```

### CSS Animations

```typescript
// Pulse animation (in globals.css)
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-pulse-slow {
  animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

// Tailwind built-ins
.animate-bounce  // Bouncing motion
.animate-spin    // Spinning loader
.animate-pulse   // Pulsing effect
```

---

## 📊 Console Logging Pattern

### Debug Logging

```typescript
// In handleCompleteRegistration()

// 1. Log main data
console.log('📝 FORM DATA:');
console.log(JSON.stringify(formData, null, 2));

// 2. Log file info separately
console.log('📦 FILES:');
console.log(`Aadhar: ${formData.aadharCardFile?.name}`);
console.log(`PAN: ${formData.panCardFile?.name}`);
console.log(`Selfie: ${formData.selfieFile?.name}`);

// 3. Log API request
console.log('🔌 API REQUEST:');
console.log('Endpoint: /api/register');
console.log('Method: POST');

// 4. Log response
console.log('✅ SUCCESS:', result);
// or
console.error('❌ ERROR:', error);
```

### Best Practices
- Use emoji prefixes for clarity
- Stringify objects for readability
- Don't log sensitive data (passwords, tokens)
- Include context in messages
- Use different log levels (log, warn, error)

---

## 🧪 Testing Pattern

### Form Submission Test

```typescript
// Manual testing steps:

// 1. Fill Step 1
// - Email: test@example.com ✓
// - Mobile: 9876543210 ✓
// - Password: password123 ✓

// 2. Check Next button
// - Disabled when empty ✓
// - Enabled when filled ✓
// - Click and proceed ✓

// 3. Fill Step 2-4 similarly

// 4. Check console
// - F12 → Console tab
// - Should show logged form data
// - Verify structure

// 5. Verify API call
// - F12 → Network tab
// - Click "Complete Registration"
// - Check POST request
// - Verify payload
```

---

## 🚀 Performance Patterns

### Optimize Re-renders

```typescript
// Use useCallback for stable functions
const handleFormDataChange = useCallback(
  (data: Partial<FormDataState>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  },
  []
);

// Pass stable references
<Step1
  formData={formData}
  onFormDataChange={handleFormDataChange}  // Stable reference
  onNextStep={handleNextStep}
/>
```

### Code Splitting

```typescript
// Next.js App Router automatically code-splits by route
// app/page.tsx → /
// app/sign-up/page.tsx → /sign-up
// Each route loads only necessary code
```

---

## 🔗 API Integration Pattern

### Complete API Call Example

```typescript
const handleCompleteRegistration = async () => {
  setIsSubmitting(true);
  
  try {
    // 1. Prepare data
    const formDataPayload = new FormData();
    
    // 2. Add fields
    Object.entries(formData).forEach(([key, value]) => {
      if (value && typeof value !== 'object') {
        formDataPayload.append(key, value);
      }
    });
    
    // 3. Add files
    if (formData.aadharCardFile) {
      formDataPayload.append('aadharCardFile', formData.aadharCardFile);
    }
    // ... more files
    
    // 4. Make request
    const response = await fetch('/api/register', {
      method: 'POST',
      body: formDataPayload,
    });
    
    // 5. Handle response
    if (!response.ok) throw new Error('Failed');
    const result = await response.json();
    
    // 6. Update UI
    setSubmitSuccess(true);
    
  } catch (error) {
    // 7. Handle error
    console.error('Error:', error);
    alert('Failed. Try again.');
  } finally {
    setIsSubmitting(false);
  }
};
```

---

## 📱 Mobile Pattern

### Touch-Friendly Inputs

```typescript
// Minimum touch target: 44x44px
<button className="px-6 py-3 ...">  // 44px+ height
  Click me
</button>

// Large enough for thumbs
<input className="px-4 py-3 ...">   // 44px+ height

// Proper spacing between clickables
<div className="flex gap-4">
  {/* 16px gap minimum */}
</div>
```

### Mobile Menu Pattern

```typescript
const [isMenuOpen, setIsMenuOpen] = useState(false);

const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

// Mobile button only
<button className="md:hidden" onClick={toggleMenu}>
  Menu
</button>

// Mobile menu only
{isMenuOpen && (
  <div className="md:hidden">
    {/* Mobile menu content */}
  </div>
)}
```

---

## 🎯 Best Practices Summary

### ✅ DO
- ✅ Use TypeScript interfaces
- ✅ Keep components small and focused
- ✅ Centralize state in parents
- ✅ Use meaningful variable names
- ✅ Add comments for complex logic
- ✅ Test on multiple devices
- ✅ Use Tailwind utility classes
- ✅ Log data for debugging

### ❌ DON'T
- ❌ Don't use any types (be specific)
- ❌ Don't create mega-components
- ❌ Don't lift state too high
- ❌ Don't skip mobile testing
- ❌ Don't hardcode values
- ❌ Don't log sensitive data
- ❌ Don't use inline styles
- ❌ Don't forget validation

---

## 📚 Further Reading

- [React Best Practices](https://react.dev/learn)
- [Next.js Patterns](https://nextjs.org/docs)
- [TypeScript for React](https://www.typescriptlang.org/docs/handbook/react.html)
- [Tailwind CSS](https://tailwindcss.com)

---

**Happy coding!** 🚀

