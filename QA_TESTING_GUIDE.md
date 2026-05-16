# QA Testing Guide - Bull Titans Frontend

## 🎯 Testing Scope

This document covers all testing scenarios for the Bull Titans registration platform, including:
- UI/UX functionality
- Form validation
- Mobile responsiveness
- Accessibility
- Performance
- Security

## 📱 Device Testing Matrix

| Device | Resolution | Browser | Status |
|--------|-----------|---------|--------|
| iPhone SE | 375x667 | Safari | Test |
| iPhone 13 | 390x844 | Safari | Test |
| iPhone 14 Pro | 430x932 | Safari | Test |
| iPad | 768x1024 | Safari | Test |
| iPad Pro | 1024x1366 | Safari | Test |
| Desktop | 1920x1080 | Chrome | Test |
| Desktop | 1440x900 | Chrome | Test |
| Desktop | 1280x720 | Chrome | Test |

## 🏠 Home Page Tests

### Navigation Bar
- [ ] Logo "Bull Titans" visible and clickable
- [ ] "Bull" appears in green square icon
- [ ] Desktop nav links visible: Home, About, Legal, Download, Login, Sign Up
- [ ] Desktop login/signup buttons present
- [ ] Mobile hamburger menu appears on screens < 768px
- [ ] Mobile menu hamburger icon clickable
- [ ] Mobile menu slides down smoothly
- [ ] Mobile menu contains all nav items
- [ ] Mobile menu items clickable and close menu after click
- [ ] Navbar sticky at top on scroll
- [ ] Navbar shadow/border visible

### Hero Section
- [ ] Dark background visible (cybernetic theme)
- [ ] "Digital Currency" headline visible
- [ ] "The Future of Trading" subheading visible
- [ ] Typography is centered and bold
- [ ] "Get Started" button visible (yellow background)
- [ ] "Learn More" button visible (white border)
- [ ] Both buttons clickable
- [ ] "Get Started" navigates to /sign-up
- [ ] Scroll indicator visible on desktop
- [ ] Scroll indicator animates (bounce)
- [ ] Text sizes scale properly on mobile
- [ ] Mobile: Single column layout
- [ ] Tablet: Centered content
- [ ] Desktop: Centered with breathing room

## 📝 Sign-Up Form Tests

### General Form Tests
- [ ] Form loads on /sign-up route
- [ ] Form title visible: "Create Your Bull Titans Account"
- [ ] KYC badge visible: "✅ KYC Enabled"
- [ ] Progress bar visible
- [ ] Step indicators show 1-4
- [ ] Progress percentage updates with steps
- [ ] Form card has shadow/elevation
- [ ] Form container responsive on all screens
- [ ] Terms & Privacy links at bottom

### Step 1: Account Creation

#### Inputs
- [ ] Email field accepts valid email
- [ ] Email field shows placeholder "Enter your email"
- [ ] Mobile Number field accepts 10 digits
- [ ] Mobile field shows placeholder
- [ ] Mobile field maxLength=10 (can't type more)
- [ ] Password field masks input (shows dots)
- [ ] Password field shows placeholder
- [ ] All fields have focus ring (yellow on focus)
- [ ] All fields have proper borders

#### Validation
- [ ] "Next Step" button disabled when fields empty
- [ ] "Next Step" button disabled if email invalid
- [ ] "Next Step" button disabled if mobile empty
- [ ] "Next Step" button disabled if password < 6 chars
- [ ] "Next Step" button ENABLED when all valid
- [ ] Button color changes (gray→yellow) on validation

#### Navigation
- [ ] Click "Next Step" → Goes to Step 2
- [ ] Page scrolls to top smoothly
- [ ] Form data persists (not cleared)
- [ ] Progress bar updates to 50%
- [ ] Step indicator shows "2" highlighted

### Step 2: Personal & KYC Details

#### Inputs
- [ ] Full Name field text input
- [ ] Full Name placeholder: "As per your official documents"
- [ ] Gender radio buttons present: Male, Female, Other
- [ ] Gender buttons are properly styled
- [ ] Only one gender selectable at a time
- [ ] Date of Birth shows date picker
- [ ] Full Address is textarea (not single line)
- [ ] Full Address has 4 rows minimum height
- [ ] Aadhar field accepts numbers
- [ ] Aadhar placeholder: "Enter Aadhar/UID number"
- [ ] PAN field accepts alphanumeric
- [ ] PAN placeholder: "Enter PAN number"

#### Validation
- [ ] All fields required for "Next Step" to enable
- [ ] Previous button always enabled (gray, clickable)
- [ ] Next Step button disabled when any field empty
- [ ] Next Step button enabled when all fields filled

#### Navigation
- [ ] Previous button → Returns to Step 1
- [ ] Form data in Step 1 still there
- [ ] Next Step button → Goes to Step 3
- [ ] Progress bar at 75%

### Step 3: Bank Details

#### Inputs
- [ ] Bank Name field text input
- [ ] Bank Name placeholder: "e.g., HDFC Bank"
- [ ] Account Number field accepts numbers
- [ ] Account Number placeholder: "Enter your account number"
- [ ] IFSC Code field accepts text
- [ ] IFSC Code placeholder: "Enter IFSC code"
- [ ] IFSC Code input converts to UPPERCASE automatically
- [ ] Security notice displayed (blue background)
- [ ] Security notice icon visible (🔒)

#### Validation
- [ ] All fields required
- [ ] Previous and Next buttons present
- [ ] Previous works (returns to Step 2)
- [ ] Next Step button disabled when incomplete
- [ ] Next Step button enabled when complete

#### Navigation
- [ ] Next Step → Goes to Step 4 (Document Upload)
- [ ] Progress bar at 100%

### Step 4: Document Upload

#### Upload Zones
- [ ] Aadhar Card upload zone visible
- [ ] PAN Card upload zone visible
- [ ] Selfie Photo upload zone visible
- [ ] All zones have dashed borders
- [ ] All zones have upload icon (📄)
- [ ] All zones show "Click to upload" button
- [ ] All zones show file format info (JPG, PNG, PDF)
- [ ] All zones show file size info (Max 2MB)

#### File Upload Validation
- [ ] Can upload JPG files
- [ ] Can upload PNG files
- [ ] Can upload PDF files (Aadhar & PAN only)
- [ ] Cannot upload files > 2MB
- [ ] Error message shows for oversized files
- [ ] Error message shows for invalid formats
- [ ] File name displays after upload
- [ ] Checkmark (✅) shows next to uploaded file
- [ ] "Replace file" link appears after upload
- [ ] Can replace uploaded file

#### Upload Restrictions
- [ ] Selfie ONLY accepts JPG/PNG (no PDF)
- [ ] All files max 2MB
- [ ] Invalid file type shows error

#### Buttons
- [ ] Previous button works
- [ ] "Complete Registration" button appears (yellow)
- [ ] Button disabled until all 3 files uploaded
- [ ] Button becomes enabled when all files present
- [ ] Loading spinner appears when submitting
- [ ] Button text changes to "Submitting..."
- [ ] Button disabled during submission

#### Notices
- [ ] Upload requirements notice visible (amber)
- [ ] Privacy notice visible (blue)
- [ ] Both notices have proper icons and styling

#### Success Screen
- [ ] After submission → Success message shows
- [ ] Success screen has checkmark icon (✅)
- [ ] Success title: "Registration Complete!"
- [ ] Success message explains what happens next
- [ ] "Back to Home" button visible and clickable

## 📋 Form Data Persistence Tests

- [ ] Fill Step 1 → Go to Step 2 → Go back to Step 1 → Data still there
- [ ] Fill all steps → Go back and forth → No data lost
- [ ] Page refresh → Form data preserved (optional feature)

## 🧬 Validation Rule Tests

### Email Validation
- [ ] `user@example.com` ✅ Valid
- [ ] `invalid.email` ❌ Invalid
- [ ] ` ` (empty) ❌ Invalid
- [ ] `user@domain.co.uk` ✅ Valid

### Mobile Number Validation
- [ ] `9876543210` ✅ Valid (10 digits)
- [ ] `987654321` ❌ Invalid (9 digits)
- [ ] `98765432101` ❌ Invalid (11 digits)
- [ ] `9876543a10` ❌ Invalid (contains letter)

### Password Validation
- [ ] `pass12` ✅ Valid (6 chars)
- [ ] `pass1` ❌ Invalid (5 chars)
- [ ] `password123` ✅ Valid
- [ ] ` ` ❌ Invalid

### Gender Validation
- [ ] Must select one option
- [ ] Cannot proceed without selection

### DOB Validation
- [ ] Valid date format accepted
- [ ] Future dates rejected (optional)
- [ ] Must select a date

### File Upload Validation
- [ ] JPG: ✅ Accepted
- [ ] PNG: ✅ Accepted
- [ ] PDF: ✅ Accepted (Aadhar & PAN)
- [ ] GIF: ❌ Rejected
- [ ] TXT: ❌ Rejected
- [ ] 2MB: ✅ Accepted
- [ ] 2.1MB: ❌ Rejected

## 📱 Responsive Design Tests

### Mobile (375px - iPhone SE)
- [ ] Header: Logo visible, hamburger menu only
- [ ] Hero: Full-width, text centered, stacked buttons
- [ ] Form: Full-width, no horizontal scroll
- [ ] Inputs: Full width, comfortable height (44px+)
- [ ] Buttons: Full-width or stacked
- [ ] Touch targets: Minimum 44x44px
- [ ] No horizontal overflow

### Tablet (768px - iPad)
- [ ] Desktop nav visible
- [ ] Form content centered, max-width applied
- [ ] Buttons side-by-side or stacked (test both)
- [ ] Progress indicators properly spaced
- [ ] File upload zones appropriately sized

### Desktop (1920px)
- [ ] Full desktop experience
- [ ] Proper spacing and breathing room
- [ ] Form not too wide (max-width applied)
- [ ] Hover states work on buttons and links

## ♿ Accessibility Tests

- [ ] All buttons have proper labels (no icon-only)
- [ ] Form labels clearly associated with inputs
- [ ] Radio buttons properly grouped
- [ ] Error messages associated with fields
- [ ] Tab order logical (top to bottom, left to right)
- [ ] Focus visible (yellow ring on inputs)
- [ ] Links distinguishable from regular text
- [ ] Color not only means of communication
- [ ] Font sizes readable (minimum 16px on mobile)

## 🎨 Visual Tests

### Colors
- [ ] Yellow button: `#FCD34D` (or specified color)
- [ ] Dark background: `#0F172A` or similar
- [ ] Text contrast: WCAG AA compliant (4.5:1 ratio)
- [ ] Focus ring: Yellow and visible
- [ ] Error text: Red and readable
- [ ] Success text: Green and readable

### Typography
- [ ] Headings bold and prominent
- [ ] Body text readable
- [ ] Line height comfortable (1.5+ minimum)
- [ ] Letter spacing adequate

### Spacing
- [ ] Consistent padding around form
- [ ] Proper gap between form fields
- [ ] Button spacing consistent
- [ ] Progress indicator well-spaced

## 🖱️ Interaction Tests

### Button Interactions
- [ ] Buttons have hover state (color change/shadow)
- [ ] Buttons have active state (slight scale)
- [ ] Buttons have disabled state (opacity/gray)
- [ ] All buttons show cursor pointer

### Input Interactions
- [ ] Focus shows ring
- [ ] Typing updates value
- [ ] Clearing field works
- [ ] Paste into field works

### Menu Interactions
- [ ] Menu toggle smooth
- [ ] Menu doesn't flicker
- [ ] Menu closes when item clicked
- [ ] Menu closes when clicking outside (optional)

## 🧠 Browser Compatibility

### Chrome/Edge (Chromium)
- [ ] All features work
- [ ] Styling renders correctly
- [ ] Console has no errors

### Safari
- [ ] All features work
- [ ] Date picker works (iOS native)
- [ ] File upload works
- [ ] No webkit-specific issues

### Firefox
- [ ] All features work
- [ ] Radio buttons styled correctly
- [ ] File upload works

## 🔐 Security Tests

- [ ] Password field masks input (shows dots)
- [ ] No passwords logged to console
- [ ] No sensitive data in URL
- [ ] Form submission uses HTTPS (production)
- [ ] File upload validates type server-side (after integration)
- [ ] File size validated on client and server

## ⚡ Performance Tests

### Load Time
- [ ] Page loads within 3 seconds
- [ ] Form interactive within 2 seconds
- [ ] No layout shift while loading

### Runtime Performance
- [ ] Form remains responsive while filling
- [ ] Step navigation instant
- [ ] File upload progress visible
- [ ] No lag when typing in fields

### Bundle Size
- [ ] No unnecessary dependencies
- [ ] CSS properly minified
- [ ] JavaScript properly minified

## 🐛 Error Handling Tests

- [ ] Network error shows user-friendly message
- [ ] File upload error shows specific reason
- [ ] Form validation error shows specific field
- [ ] Submission error doesn't clear form data
- [ ] User can retry after error

## 📊 Console Tests

- [ ] No JavaScript errors on load
- [ ] No JavaScript errors on interaction
- [ ] Form data logs correctly to console
- [ ] No sensitive data in console errors

## 🎯 Complete User Flow Test

### Happy Path
1. [ ] User lands on home page
2. [ ] User clicks "Get Started"
3. [ ] Sign-up form loads
4. [ ] User fills Step 1 (account)
5. [ ] User proceeds to Step 2
6. [ ] User fills Step 2 (personal)
7. [ ] User proceeds to Step 3
8. [ ] User fills Step 3 (banking)
9. [ ] User proceeds to Step 4
10. [ ] User uploads all 3 documents
11. [ ] User clicks "Complete Registration"
12. [ ] Success message appears
13. [ ] User sees "Back to Home" button
14. [ ] User clicks and returns home

### Unhappy Paths
- [ ] User tries to proceed without filling required fields
- [ ] User uploads wrong file type
- [ ] User uploads oversized file
- [ ] User goes back and forth between steps
- [ ] User refreshes page mid-form
- [ ] User leaves form and returns
- [ ] User tries to submit form twice

## 📋 Test Case Template

For each test:
```
Test ID: T001
Description: Verify email validation
Steps:
  1. Navigate to /sign-up
  2. Enter invalid email
  3. Click Next Step
Expected: Button remains disabled, error shows (if applicable)
Actual: [To be filled by tester]
Status: ✅ PASS / ❌ FAIL
Notes: [Any additional notes]
```

## 📝 Bug Report Template

```
Bug ID: B001
Severity: Critical/High/Medium/Low
Title: [Brief description]
Description: [Detailed description]
Steps to Reproduce:
  1. [Step 1]
  2. [Step 2]
Expected: [What should happen]
Actual: [What actually happened]
Screenshots: [Attach if possible]
Environment: [Browser/OS/Device]
```

## ✅ Sign-Off Checklist

- [ ] All test cases executed
- [ ] All critical issues resolved
- [ ] All major issues resolved
- [ ] Mobile testing completed
- [ ] Desktop testing completed
- [ ] Accessibility verified
- [ ] Performance acceptable
- [ ] Ready for production

---

**Testing Status**: [TO BE UPDATED]
**Date**: [TO BE UPDATED]
**Tester Name**: [TO BE UPDATED]
**Sign-Off**: [TO BE UPDATED]
