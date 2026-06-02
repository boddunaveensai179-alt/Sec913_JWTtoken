# JWT Token Page - Testing Guide

## Features Overview

The JWT Token Generator & Verifier page provides:
1. **Token Generation** - Input 3 values and generate a JWT token
2. **Token Verification** - Paste a token and verify it returns the original values
3. **Invalid Token Testing** - Test what happens when a wrong/modified token is sent

---

## How to Access

1. Log in to the application at `http://localhost:3000`
2. Navigate to the Home page after login
3. Click on **"JWT Token"** in the left sidebar menu
4. You'll see the JWT Token Generator & Verifier page

---

## Step-by-Step Testing

### Test 1: Generate a Valid Token

1. **Enter Three Values:**
   - Field 1: `John`
   - Field 2: `Doe`
   - Field 3: `john.doe@email.com`

2. **Click "Generate Token"**
   - Expected: Token is generated and displayed
   - Token format: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

3. **Copy the Token:**
   - Click "Copy Token" button
   - Token is copied to clipboard

---

### Test 2: Verify a Valid Token

1. **After generating a token (or paste any valid token):**
   - Token field is automatically populated
   - Or manually paste a JWT token

2. **Click "Verify Token"**
   - Expected Response:
     ```
     ✓ Token Valid
     Message: Token is valid!
     Decoded Data:
     - Field 1: John
     - Field 2: Doe
     - Field 3: john.doe@email.com
     ```

---

### Test 3: Test with an Invalid/Wrong Token

1. **Click "Test Wrong Token"** (appears after generating a token)
   - The page modifies the generated token by adding "WRONG_SUFFIX"
   - Sends the modified token to the server

2. **Expected Response:**
   ```
   ✗ Token Invalid
   Message: Token verification failed
   Error: Invalid signature | Token is malformed | Token expired
   Status Code: 401 or 403
   ```

3. **Analysis of Wrong Token Result:**
   - Server rejects the modified token
   - JWT signature validation fails
   - Error details are displayed showing why token was invalid

---

### Test 4: Manual Wrong Token Test

1. **In the Verify section:**
   - Paste any valid token
   - Modify a few characters in the middle
   - Click "Verify Token"

2. **Expected:**
   - Token rejected with error
   - No data returned
   - Status code: 401/403

---

### Test 5: Test with Empty Token

1. **Leave the Token field empty**
2. **Click "Verify Token"**
3. **Expected Error:**
   ```
   Token is required
   ```

---

## Understanding the Results

### Valid Token Response
- Shows all 3 values decoded from the JWT
- Confirms token signature is correct
- Proves token hasn't been tampered with

### Invalid Token Response
- Shows error message
- Does NOT return the 3 values
- Could indicate:
  - Signature mismatch (token was modified)
  - Token expired
  - Token malformed
  - Invalid key used

---

## Frontend Test Workflow

```
┌─────────────────────┐
│  JWT Token Page     │
└────────┬────────────┘
         │
         ├─→ [Generate Token] ──→ Enter 3 values ──→ Get JWT
         │
         ├─→ [Verify Token] ──→ Paste JWT ──→ Get 3 values back
         │
         └─→ [Test Wrong Token] ──→ Modified JWT ──→ Get Error
```

---

## Backend Requirements

For the frontend to work, ensure your Spring Boot backend has:

1. **POST /authservice/generatetoken**
   - Accepts 3 input fields
   - Returns a valid JWT token
   - Token should encode the 3 values

2. **POST /authservice/verifytoken**
   - Accepts a JWT token (in header or body)
   - Validates the token signature
   - Returns decoded values if valid
   - Returns error if invalid

---

## Expected Behavior Summary

| Action | Input | Expected Output |
|--------|-------|-----------------|
| Generate | 3 values | JWT token displayed |
| Copy | Generated token | Token copied to clipboard |
| Verify Valid | Valid JWT | All 3 values decoded & shown |
| Verify Invalid | Modified JWT | Error message + Status code |
| Verify Empty | (empty) | "Token is required" error |
| Test Wrong | (auto-modified) | Token rejected with error |

---

## Troubleshooting

### Problem: "Failed to generate token"
- **Solution**: Check if backend is running on `http://localhost:8003`
- Check if `/authservice/generatetoken` endpoint exists
- Verify input fields have values

### Problem: "Token verification failed"
- **Solution**: Ensure token is valid JWT format
- Check if `/authservice/verifytoken` endpoint exists
- Verify backend JWT secret key matches

### Problem: Token not appearing
- **Solution**: Check browser console for errors (F12 → Console)
- Check network tab for API calls
- Verify backend is responding with status 200

### Problem: Wrong Token test not failing
- **Solution**: Verify backend properly validates JWT signature
- Check if token validation is implemented

---

## Notes

- All 3 fields are required to generate a token
- Token contains no sensitive information (it's just encoded, not encrypted)
- Token verification proves it hasn't been modified
- Wrong/modified tokens should always be rejected
