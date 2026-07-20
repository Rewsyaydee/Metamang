# QR Code Integration - Testing Guide

## 🧪 Test Plan

### Prerequisites
- ✅ Local Hardhat node running
- ✅ Smart contracts deployed
- ✅ Frontend dependencies installed (`npm install` in frontend/)
- ✅ MetaMask connected to local network

## Test Scenarios

### Test 1: QR Code Generation in Retailer Dashboard ✅

**Steps:**
1. Start the frontend: `cd frontend && npm start`
2. Connect wallet and select "Retailer" role
3. Create a test batch or use existing batch
4. Update batch status to "At Retailer" (status code 3)
5. Go to Retailer Dashboard
6. Search for the batch in "Verify Inventory" section
7. **Expected Result**: QR code section appears below batch information

**Verification Points:**
- [ ] QR code displays correctly (200x200 pixels)
- [ ] QR code has white background and margin
- [ ] Verification URL is shown below QR code
- [ ] URL format: `http://localhost:3000/verify?id=[BATCH-ID]`
- [ ] Tip message displays: "Print this QR code and attach it to the product packaging"
- [ ] QR code only shows when status is "At Retailer"

---

### Test 2: QR Code Scanning - Manual URL Entry ✅

**Steps:**
1. From Test 1, copy the verification URL from Retailer Dashboard
2. Open new browser tab/window
3. Paste the URL: `http://localhost:3000/verify?id=BATCH-WAGYU-2026-001`
4. **Expected Result**: ConsumerView loads automatically with batch information

**Verification Points:**
- [ ] Page loads Consumer View automatically
- [ ] Batch ID is pre-filled in the input field
- [ ] Batch information loads without clicking search button
- [ ] Success toast notification appears
- [ ] Full product journey timeline displays
- [ ] Halal certification status shows correctly
- [ ] No errors in browser console

---

### Test 3: QR Code Scanning - Mobile Device 📱

**Steps:**
1. From Test 1, use phone's QR scanner to scan the QR code from screen
2. Alternative: Print the QR code and scan from paper
3. **Expected Result**: Phone opens browser with verification URL
4. ConsumerView loads with product information

**Verification Points:**
- [ ] QR code scans successfully on first attempt
- [ ] Browser opens automatically
- [ ] Page is mobile-responsive
- [ ] All information is readable on mobile screen
- [ ] Touch interactions work properly
- [ ] Can share the URL from mobile

---

### Test 4: Invalid Batch ID Handling ❌

**Steps:**
1. Manually enter invalid URL: `http://localhost:3000/verify?id=INVALID-BATCH`
2. **Expected Result**: Error message displays

**Verification Points:**
- [ ] Error toast notification appears
- [ ] Message: "Product not found or error occurred"
- [ ] No crash or console errors
- [ ] Empty state shows below search form
- [ ] Can try searching again with valid ID

---

### Test 5: QR Code Sharing from Consumer View ✅

**Steps:**
1. Load a valid batch in Consumer View
2. Scroll to "Share Product Verification" section
3. Verify QR code displays
4. **Expected Result**: Shareable QR code with verification URL

**Verification Points:**
- [ ] QR code displays in Consumer View
- [ ] Same URL format as Retailer Dashboard
- [ ] Styled with border and background
- [ ] URL is copyable
- [ ] Message: "Scan or share to verify blockchain authenticity"

---

### Test 6: Different Batch Statuses 🔄

**Steps:**
1. Create batches with different statuses:
   - Status 0: Produced
   - Status 1: Certified Halal
   - Status 2: In Transit
   - Status 3: At Retailer
   - Status 4: Sold
2. Search each batch in Retailer Dashboard

**Verification Points:**
- [ ] QR code appears ONLY for "At Retailer" status
- [ ] QR code does NOT appear for other statuses
- [ ] Batch information still displays correctly
- [ ] Timeline reflects correct status

---

### Test 7: URL Parameter Edge Cases 🔍

**Test Cases:**

#### No ID Parameter:
```
http://localhost:3000/verify
```
**Expected**: Shows empty search form, no errors

#### Multiple Parameters:
```
http://localhost:3000/verify?id=BATCH-001&extra=test
```
**Expected**: Ignores extra params, fetches BATCH-001

#### Empty ID Parameter:
```
http://localhost:3000/verify?id=
```
**Expected**: Shows search form, no auto-fetch

**Verification Points:**
- [ ] All edge cases handled gracefully
- [ ] No JavaScript errors
- [ ] User can still manually search

---

### Test 8: Network Conditions 🌐

**Steps:**
1. Test with slow network (throttle in DevTools)
2. Test with blockchain not running
3. Test with MetaMask disconnected

**Verification Points:**
- [ ] Loading states display correctly
- [ ] Error messages are user-friendly
- [ ] "Searching..." button text shows during load
- [ ] Toast notifications provide clear feedback
- [ ] No hanging or frozen UI

---

### Test 9: QR Code Quality 🎨

**Steps:**
1. Generate QR code in Retailer Dashboard
2. Test scanning from different distances
3. Test with partial occlusion (cover 10-20% of QR code)

**Verification Points:**
- [ ] Scans reliably from 6-12 inches away
- [ ] Error correction works (Level H = 30% damage tolerance)
- [ ] Clear contrast between black/white modules
- [ ] Margin helps with scanning

---

### Test 10: Browser Compatibility 🌐

**Browsers to Test:**
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if available)
- [ ] Mobile Chrome (Android)
- [ ] Mobile Safari (iOS)

**Verification Points:**
- [ ] QR codes render correctly in all browsers
- [ ] URL parameters work consistently
- [ ] Styling is consistent
- [ ] No browser-specific errors

---

## 🐛 Common Issues & Solutions

### Issue: QR Code Not Appearing
**Solution**: 
- Verify batch status is exactly "At Retailer" (status code 3)
- Check browser console for errors
- Ensure qrcode.react is installed

### Issue: URL Doesn't Auto-Load
**Solution**:
- Check URL format is correct
- Verify useEffect is running (check console.log)
- Ensure web3Service.getBatch() is working

### Issue: QR Code Won't Scan
**Solution**:
- Increase screen brightness
- Clean camera lens
- Try printing the QR code
- Ensure sufficient contrast

### Issue: Wrong Domain in QR Code
**Solution**:
- QR uses `window.location.origin`
- For production, deploy to actual domain
- Test with production URL after deployment

---

## ✅ Test Completion Checklist

- [ ] All 10 test scenarios passed
- [ ] No console errors
- [ ] Mobile testing completed
- [ ] QR codes scan reliably
- [ ] URL parameters work correctly
- [ ] Error handling verified
- [ ] User experience is smooth
- [ ] Documentation reviewed

---

## 📊 Test Results Template

```
Test Date: _______________
Tester: _______________

Test 1: QR Generation        [ PASS / FAIL ]
Test 2: Manual URL Entry      [ PASS / FAIL ]
Test 3: Mobile Scanning       [ PASS / FAIL ]
Test 4: Invalid ID            [ PASS / FAIL ]
Test 5: Consumer QR Share     [ PASS / FAIL ]
Test 6: Status Conditions     [ PASS / FAIL ]
Test 7: Edge Cases            [ PASS / FAIL ]
Test 8: Network Conditions    [ PASS / FAIL ]
Test 9: QR Quality            [ PASS / FAIL ]
Test 10: Browser Compat       [ PASS / FAIL ]

Overall Status: [ PASS / FAIL ]

Notes:
_____________________________________
_____________________________________
_____________________________________
```

---

## 🚀 Ready for Production

When all tests pass:
1. ✅ Update documentation
2. ✅ Deploy to staging environment
3. ✅ Test with actual domain
4. ✅ Print physical QR codes
5. ✅ Train retail staff
6. ✅ Launch! 🎉

---

*Happy Testing! 🧪*
