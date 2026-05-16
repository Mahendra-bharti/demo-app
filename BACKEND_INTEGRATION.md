# Backend Developer - Frontend Integration Guide

Welcome! This guide is specifically designed to help you integrate Bull Titans backend with the frontend. All information you need is documented here.

## 🎯 Your Integration Task

Connect the frontend registration form to your backend API endpoint.

## 📍 Integration Point Location

**File**: `components/RegistrationForm/RegistrationForm.tsx`
**Function**: `handleCompleteRegistration()` (approximately line 250)
**Current Status**: Marked with `// TODO BACKEND DEVELOPER:`

## 📦 Form Data Structure (What You'll Receive)

The frontend sends this data structure:

```typescript
interface RegistrationPayload {
  // Step 1: Account Creation
  email: string;                    // e.g., "user@example.com"
  mobileNumber: string;             // e.g., "9876543210" (10 digits)
  password: string;                 // e.g., "securePass123"

  // Step 2: Personal & KYC Details
  fullName: string;                 // e.g., "John Doe"
  gender: 'male' | 'female' | 'other'; // Radio selection
  dateOfBirth: string;              // e.g., "1990-01-15" (ISO format)
  fullAddress: string;              // e.g., "123 Main St, City, State, Country"
  aadharNumber: string;             // e.g., "1234567890123456"
  panNumber: string;                // e.g., "ABCDE1234F"

  // Step 3: Bank Details
  bankName: string;                 // e.g., "HDFC Bank"
  accountNumber: string;            // e.g., "1234567890123456"
  ifscCode: string;                 // e.g., "HDFC0001234" (uppercase)

  // Step 4: Document Uploads
  aadharCardFile: File | null;      // JPG, PNG, PDF (max 2MB)
  panCardFile: File | null;         // JPG, PNG, PDF (max 2MB)
  selfieFile: File | null;          // JPG, PNG (max 2MB)
}
```

## 🔌 How to Integrate

### Step 1: Find the Integration Point

```typescript
// Open: components/RegistrationForm/RegistrationForm.tsx
// Find the handleCompleteRegistration function around line 250
// Look for: "TODO BACKEND DEVELOPER: Attach your API endpoint here"
```

### Step 2: Replace the TODO with Your API Call

**Current Code (Find this):**
```typescript
// TODO BACKEND DEVELOPER: Attach your API endpoint here
// Example: POST to /api/register
// You can use FormData to handle file uploads if needed
```

**New Code (Replace with this):**

```typescript
// Create FormData object to handle file uploads
const formDataPayload = new FormData();

// Add all text fields
formDataPayload.append('email', formData.email);
formDataPayload.append('mobileNumber', formData.mobileNumber);
formDataPayload.append('password', formData.password);
formDataPayload.append('fullName', formData.fullName);
formDataPayload.append('gender', formData.gender);
formDataPayload.append('dateOfBirth', formData.dateOfBirth);
formDataPayload.append('fullAddress', formData.fullAddress);
formDataPayload.append('aadharNumber', formData.aadharNumber);
formDataPayload.append('panNumber', formData.panNumber);
formDataPayload.append('bankName', formData.bankName);
formDataPayload.append('accountNumber', formData.accountNumber);
formDataPayload.append('ifscCode', formData.ifscCode);

// Add file uploads
if (formData.aadharCardFile) {
  formDataPayload.append('aadharCardFile', formData.aadharCardFile);
}
if (formData.panCardFile) {
  formDataPayload.append('panCardFile', formData.panCardFile);
}
if (formData.selfieFile) {
  formDataPayload.append('selfieFile', formData.selfieFile);
}

// Make API call to your backend
const response = await fetch('/api/register', {
  method: 'POST',
  body: formDataPayload,
});

// Parse response
const result = await response.json();

// Handle error
if (!response.ok) {
  throw new Error(result.message || 'Registration failed');
}

// Success - result should contain user ID or success token
console.log('✅ Registration successful:', result);
```

### Step 3: Update Error Handling

After the API call, replace the generic error handler:

```typescript
} catch (error) {
  console.error('❌ Registration submission error:', error);
  alert('An error occurred. Please try again.');
}
```

With your custom error handling:

```typescript
} catch (error) {
  console.error('❌ Registration submission error:', error);
  
  // Show user-friendly error message
  const errorMessage = error instanceof Error 
    ? error.message 
    : 'Registration failed. Please try again.';
  
  alert(errorMessage);
  
  // Optional: Send to error tracking service
  // trackError(error, { context: 'registration' });
}
```

## 🔄 Complete Integration Example

Here's a complete example of what the function might look like:

```typescript
const handleCompleteRegistration = async () => {
  setIsSubmitting(true);

  try {
    // Log for debugging
    console.log('📝 REGISTRATION FORM DATA - READY FOR BACKEND INTEGRATION:');
    console.log(JSON.stringify(formData, null, 2));

    // Create FormData for multipart/form-data submission
    const formDataPayload = new FormData();

    // Add all fields
    Object.entries(formData).forEach(([key, value]) => {
      if (value && typeof value !== 'object') {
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

    // Call backend API
    const response = await fetch(
      process.env.NEXT_PUBLIC_API_BASE_URL + '/register',
      {
        method: 'POST',
        body: formDataPayload,
        headers: {
          // Don't set Content-Type header - browser will set it automatically
          // for FormData with boundary
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    const result = await response.json();
    
    // Success state after 1.5 second delay for UX
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitSuccess(true);

  } catch (error) {
    console.error('❌ Registration error:', error);
    alert(
      error instanceof Error 
        ? error.message 
        : 'Registration failed. Please try again.'
    );
  } finally {
    setIsSubmitting(false);
  }
};
```

## 🔐 Important Security Notes

### For Your Backend

1. **Validate ALL inputs** - Never trust client-side validation
2. **File Upload Security**:
   - Verify file types server-side (not just extension)
   - Scan files for malware/viruses
   - Store in secure location (not web-accessible)
   - Implement virus scanning

3. **Data Validation**:
   - Email format validation
   - Phone number format (should be 10 digits)
   - Password strength requirements
   - PAN/Aadhar format validation

4. **Encryption**:
   - Store sensitive data encrypted
   - Use HTTPS/TLS in production
   - Implement password hashing (bcrypt/Argon2)

5. **Rate Limiting**:
   - Limit registrations per IP
   - Implement captcha if needed

### Client-Side (Already Implemented)

- ✅ File size validation (max 2MB)
- ✅ File type validation
- ✅ Required field validation
- ✅ Email format basic check
- ✅ Password minimum length check

## 📊 Expected API Response Format

Your API should return JSON with this structure:

### Success Response (200 OK)
```json
{
  "success": true,
  "message": "Registration submitted successfully",
  "userId": "user_123456",
  "status": "pending_verification",
  "verificationCode": "optional_code_for_email_verification"
}
```

### Error Response (4xx/5xx)
```json
{
  "success": false,
  "message": "Email already registered",
  "code": "EMAIL_EXISTS",
  "field": "email"
}
```

## 🧪 Testing Your Integration

### Manual Testing Checklist

1. **Fill out the form**:
   - All required fields
   - Valid email format
   - 10-digit mobile
   - Upload 3 valid files

2. **Monitor Network Tab**:
   - Press F12 → Network tab
   - Click "Complete Registration"
   - Check POST request to your API
   - Verify FormData payload

3. **Check Backend Logs**:
   - Confirm your API receives the request
   - Verify data structure matches
   - Check file uploads

4. **Check Response**:
   - Frontend should show success message
   - Check browser console for response data

### Curl Testing Your Endpoint

```bash
curl -X POST http://localhost:3001/api/register \
  -F "email=test@example.com" \
  -F "mobileNumber=9876543210" \
  -F "password=password123" \
  -F "fullName=John Doe" \
  -F "gender=male" \
  -F "dateOfBirth=1990-01-15" \
  -F "fullAddress=123 Main St" \
  -F "aadharNumber=1234567890123456" \
  -F "panNumber=ABCDE1234F" \
  -F "bankName=HDFC Bank" \
  -F "accountNumber=1234567890123456" \
  -F "ifscCode=HDFC0001234" \
  -F "aadharCardFile=@/path/to/aadhar.jpg" \
  -F "panCardFile=@/path/to/pan.jpg" \
  -F "selfieFile=@/path/to/selfie.jpg"
```

## 🔗 Environment Configuration

The frontend expects your API URL in environment variables:

**File**: `.env.local` (create this file in project root)

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
```

Or for production:

```
NEXT_PUBLIC_API_BASE_URL=https://api.bulltitans.com
```

Then in the code:
```typescript
fetch(process.env.NEXT_PUBLIC_API_BASE_URL + '/register', ...)
```

## 📝 Console Output for Debugging

When a user submits the form, the frontend logs:

```
📝 REGISTRATION FORM DATA - READY FOR BACKEND INTEGRATION:
{
  "email": "user@example.com",
  "mobileNumber": "9876543210",
  ...
}

📦 FILE INFORMATION:
Aadhar Card: aadhar.jpg (156789 bytes)
PAN Card: pan.jpg (123456 bytes)
Selfie: selfie.jpg (234567 bytes)
```

Copy this to understand the exact payload structure.

## 🚨 Common Integration Issues & Solutions

### Issue: 405 Method Not Allowed
**Cause**: Endpoint doesn't accept POST method
**Solution**: Ensure your endpoint is `POST /api/register`

### Issue: 400 Bad Request
**Cause**: Missing required fields or wrong format
**Check**:
- All form fields are included
- File fields are sent as multipart/form-data
- Field names match exactly

### Issue: CORS Error
**Cause**: Frontend and backend on different origins
**Solution**: Add CORS headers to your API:
```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: POST
Access-Control-Allow-Headers: Content-Type
```

### Issue: File Upload Failing
**Cause**: File handling in multipart/form-data
**Solution**:
- Ensure FormData is used (not JSON)
- Don't set Content-Type header (let browser set it)
- Verify file size < 2MB
- Check MIME type validation

### Issue: "Cannot find module" Error
**Cause**: TypeScript type issues
**Solution**: 
- Don't modify types.ts without understanding structure
- Use TypeScript for better error detection
- Check import statements

## 📞 Debugging Tips

1. **Use browser DevTools**:
   - Network tab shows exact request/response
   - Console shows logged data
   - Application tab shows cookies/storage

2. **Enable logging**:
   - Add console.log statements
   - Monitor error responses
   - Check request headers

3. **Test incrementally**:
   - Test with curl first
   - Test with simple data
   - Add validation gradually

## ✅ Integration Checklist

- [ ] Located the TODO comment in RegistrationForm.tsx
- [ ] Created `/api/register` endpoint
- [ ] Updated endpoint to accept FormData
- [ ] Tested with curl
- [ ] Added to environment variables
- [ ] Error handling implemented
- [ ] Response format matches expected structure
- [ ] Tested full flow in browser
- [ ] Verified files upload correctly
- [ ] Added backend validation
- [ ] Implemented rate limiting
- [ ] Added logging/monitoring
- [ ] Security review completed
- [ ] Documentation updated

## 🎉 Success Indicators

Your integration is working when:
✅ Form submits without errors
✅ Backend receives all form data
✅ Files are uploaded correctly
✅ Success message displays
✅ Console shows logged data
✅ Database stores user info
✅ Email verification works (if implemented)

---

**Need Help?** Check the ARCHITECTURE.md and README.md files for more context.

**Good luck with your integration!** 🚀
