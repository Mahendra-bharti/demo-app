# Quick Start Guide - Bull Titans Frontend

## ⚡ 30-Second Setup

```bash
# 1. Navigate to project
cd "c:\Users\Manish\OneDrive\Desktop\next js project"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# Navigate to http://localhost:3000
```

## ✅ Verify Installation

Once running, check:
- [ ] Home page loads with dark hero section
- [ ] "Get Started" button visible and clickable
- [ ] Click "Get Started" → Sign-up form loads
- [ ] Form has 4-step progress indicator
- [ ] Mobile menu works on small screens
- [ ] All inputs accept text

## 📁 Quick File Reference

| Need to... | File Location |
|---|---|
| Change navbar styling | `components/Navbar.tsx` |
| Edit hero section | `components/Hero.tsx` |
| Modify form fields | `components/RegistrationForm/types.ts` |
| Add form step | `components/RegistrationForm/StepXDescription.tsx` |
| Update global styles | `app/globals.css` |
| Configure Tailwind | `tailwind.config.js` |
| Connect to API | `components/RegistrationForm/RegistrationForm.tsx` line ~250 |

## 🔗 Backend Integration Checklist

1. **Find the integration point**:
   ```
   Open: components/RegistrationForm/RegistrationForm.tsx
   Find: handleCompleteRegistration function
   Look for: "TODO BACKEND DEVELOPER"
   ```

2. **Replace the commented section** with your API call:
   ```typescript
   const response = await fetch('/api/register', {
     method: 'POST',
     body: formDataPayload,
   });
   ```

3. **Test the form submission**:
   - Fill out all form steps
   - Click "Complete Registration"
   - Check browser console for logged data
   - Verify your API receives the request

## 🐛 Common Issues & Solutions

### Issue: "Module not found" error
**Solution**: 
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
```

### Issue: Port 3000 already in use
**Solution**:
```bash
# Use different port
npm run dev -- -p 3001
```

### Issue: Styles not loading
**Solution**:
```bash
# Clear Next.js cache
rm -r .next
npm run dev
```

### Issue: Form not responding to input
**Solution**:
- Check browser console for errors
- Verify TypeScript types match
- Ensure component is marked as 'use client'

### Issue: File uploads not working
**Solution**:
- Check file size (max 2MB)
- Verify file type (JPG, PNG, PDF)
- Check browser console for validation messages

## 📊 Testing the Form Workflow

### Complete Registration Test
1. Go to http://localhost:3000/sign-up
2. **Step 1**: 
   - Email: test@example.com
   - Mobile: 9876543210
   - Password: password123
   - Click "Next Step"
3. **Step 2**:
   - Full Name: John Doe
   - Gender: Select one
   - DOB: Pick any date
   - Address: 123 Main St
   - Aadhar: 1234567890123456
   - PAN: ABCDE1234F
   - Click "Next Step"
4. **Step 3**:
   - Bank Name: HDFC Bank
   - Account: 1234567890123456
   - IFSC: HDFC0001234
   - Click "Next Step"
5. **Step 4**:
   - Upload 3 files (any JPG/PNG)
   - Click "Complete Registration"
6. **Check console** (F12 → Console tab):
   - Should see logged form data
   - Verify structure matches expected API payload

## 🎨 Customization Quick Reference

### Change Yellow Button Color
```
File: tailwind.config.js
Find: primary-yellow: '#FCD34D'
Replace: with your color hex
```

### Change Hero Text
```
File: components/Hero.tsx
Find: "Digital Currency"
Replace: with your text
```

### Add New Navigation Link
```
File: components/Navbar.tsx
Find: navLinks array
Add: { label: 'Your Link', href: '/path' }
```

### Modify Form Fields
```
File: components/RegistrationForm/types.ts
Add: fieldName: dataType
```

## 🚀 Build for Production

```bash
# Create optimized build
npm run build

# Test production build locally
npm start

# Deploy to Vercel (easiest)
# Push to GitHub, connect Vercel repo
```

## 📱 Testing on Mobile

### Using Chrome DevTools
1. Press F12 to open DevTools
2. Click device icon (top-left of DevTools)
3. Select device from dropdown
4. Test form on simulated mobile

### Using Physical Device
```bash
# Find your computer IP (e.g., 192.168.x.x)
# On your device browser, visit:
http://YOUR_COMPUTER_IP:3000
```

## 📞 Developer Support

### Check these first:
1. **Error in console?** Read and understand the error message
2. **Styling issue?** Check Tailwind class spelling
3. **Component not showing?** Verify import statements
4. **State not updating?** Check prop passing and handlers

### Useful Console Commands
```javascript
// Check form data structure
// After filling form and opening console:
// Navigate to Network tab to see actual API calls
```

## 🔄 Workflow Tips

### Live Editing
- Changes to `.tsx` files auto-refresh
- CSS changes auto-inject without page reload
- Modify `types.ts` and restart if errors

### Debugging
```typescript
// Add console logs to track state
console.log('Form Data:', formData);
console.log('Current Step:', currentStep);
```

### Performance
- Project is lightweight by design
- First build takes ~30 seconds
- Subsequent rebuilds are instant

## ✨ Next Steps After Setup

1. **Connect Your API** (Required)
   - Update fetch URL in RegistrationForm.tsx
   - Test with sample registration

2. **Add Analytics** (Optional)
   - Integrate Google Analytics or Mixpanel
   - Track signup flow completion

3. **Implement Email** (Optional)
   - Add email verification step
   - Send confirmation emails

4. **Add 2FA** (Optional)
   - Implement two-factor authentication
   - Add OTP verification

5. **Styling Enhancements** (Optional)
   - Add success animations
   - Implement loading states
   - Add form error notifications

## 📖 Documentation Files

- **README.md**: Project overview and features
- **ARCHITECTURE.md**: Deep technical documentation
- **This file**: Quick start and troubleshooting

## 🎯 Success Indicators

You'll know setup is successful when:
- ✅ Dev server runs without errors
- ✅ Home page loads with hero section
- ✅ Sign-up page shows multi-step form
- ✅ Form inputs accept data
- ✅ Navigation works on mobile and desktop
- ✅ Console logs form data on submission
- ✅ All buttons are clickable and responsive

## 💡 Pro Tips

1. **Always check console (F12)** for errors
2. **Test on mobile early** - don't wait until end
3. **Use Chrome DevTools device mode** for quick testing
4. **Keep API endpoint URL in environment variables**
5. **Never commit sensitive credentials** - use .env.local

---

**Ready to start?** → Run `npm install && npm run dev` 🚀
