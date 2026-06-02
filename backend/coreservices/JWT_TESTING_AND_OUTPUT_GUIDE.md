# JWT Token Implementation - Testing Guide

## ✅ Backend Implementation Complete

The backend has been fully implemented with:
- ✅ JwtUtil class for token generation and verification
- ✅ DTOs (TokenRequest, ApiResponse)
- ✅ Two new endpoints: `/generatetoken` and `/verifytoken`
- ✅ JWT configuration in application.properties
- ✅ Error handling and validation

---

## How to Test the JWT Token Functionality

### Option 1: Test Using Frontend (Recommended)

1. **Start Backend Server:**
   ```bash
   cd c:\DBS_DBE\Projects\springboot\Springboot_FSAD\SpringBoot_FSAD\backend\coreservices
   mvn spring-boot:run
   ```
   - Server runs on: `http://localhost:8003`
   - Check console for: `Started CoreservicesApplication`

2. **Start Frontend Server:**
   ```bash
   cd c:\DBS_DBE\Projects\springboot\Springboot_FSAD\SpringBoot_FSAD\frontend
   npm run dev
   ```
   - Frontend runs on: `http://localhost:5173`

3. **Access JWT Page:**
   - Go to: `http://localhost:5173`
   - Login with your credentials
   - Click "JWT Token" in the left menu

4. **Test Token Generation:**
   - Enter 3 values:
     - Field 1: `John`
     - Field 2: `Doe`
     - Field 3: `john@example.com`
   - Click "Generate Token"
   - ✅ Token should appear in the display area

5. **Test Token Verification:**
   - Click "Verify Token"
   - ✅ You should see: "✓ Token Valid" with the 3 values displayed

6. **Test Invalid Token:**
   - Click "Test Wrong Token"
   - ✅ You should see: "✗ Token Invalid" with error message

---

### Option 2: Test Using Postman or cURL

#### Test Case 1: Generate Token

**URL:** `POST http://localhost:8003/authservice/generatetoken`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "field1": "Alice",
  "field2": "Smith",
  "field3": "alice@company.com"
}
```

**Expected Response (200 OK):**
```json
{
  "code": 200,
  "message": "JWT Token generated successfully",
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJmaWVsZDEiOiJBbGljZSIsImZpZWxkMiI6IlNtaXRoIiwiZmllbGQzIjoiYWxpY2VAY29tcGFueS5jb20iLCJpYXQiOjE3MTcxMjM0NTAsImV4cCI6MTcxNzEyNzA1MH0.xxxxx...",
  "field1": null,
  "field2": null,
  "field3": null,
  "error": null
}
```

**Using cURL:**
```bash
curl -X POST http://localhost:8003/authservice/generatetoken \
  -H "Content-Type: application/json" \
  -d "{\"field1\":\"Alice\",\"field2\":\"Smith\",\"field3\":\"alice@company.com\"}"
```

---

#### Test Case 2: Verify Valid Token

**URL:** `POST http://localhost:8003/authservice/verifytoken`

**Headers:**
```
Content-Type: application/json
Token: <YOUR_JWT_TOKEN_FROM_ABOVE>
```

**Request Body:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJmaWVsZDEiOiJBbGljZSIsImZpZWxkMiI6IlNtaXRoIiwiZmllbGQzIjoiYWxpY2VAY29tcGFueS5jb20iLCJpYXQiOjE3MTcxMjM0NTAsImV4cCI6MTcxNzEyNzA1MH0.xxxxx..."
}
```

**Expected Response (200 OK):**
```json
{
  "code": 200,
  "message": "Token is valid",
  "token": null,
  "field1": "Alice",
  "field2": "Smith",
  "field3": "alice@company.com",
  "error": null
}
```

**Using cURL:**
```bash
TOKEN="eyJhbGciOiJIUzI1NiJ9...."
curl -X POST http://localhost:8003/authservice/verifytoken \
  -H "Content-Type: application/json" \
  -H "Token: $TOKEN" \
  -d "{\"token\":\"$TOKEN\"}"
```

---

#### Test Case 3: Verify Invalid/Wrong Token

**URL:** `POST http://localhost:8003/authservice/verifytoken`

**Headers:**
```
Content-Type: application/json
Token: <MODIFIED_JWT_TOKEN>
```

**Request Body:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJmaWVsZDEiOiJBbGljZSIsImZpZWxkMiI6IlNtaXRoIiwiZmllbGQzIjoiYWxpY2VAY29tcGFueS5jb20iLCJpYXQiOjE3MTcxMjM0NTAsImV4cCI6MTcxNzEyNzA1MH0.WRONG_SIGNATURE"
}
```

**Expected Response (401 Unauthorized):**
```json
{
  "code": 401,
  "message": "Token verification failed",
  "token": null,
  "field1": null,
  "field2": null,
  "field3": null,
  "error": "Invalid token signature"
}
```

**Using cURL:**
```bash
WRONG_TOKEN="eyJhbGciOiJIUzI1NiJ9....MODIFIED"
curl -X POST http://localhost:8003/authservice/verifytoken \
  -H "Content-Type: application/json" \
  -H "Token: $WRONG_TOKEN" \
  -d "{\"token\":\"$WRONG_TOKEN\"}"
```

---

#### Test Case 4: Missing Required Fields

**URL:** `POST http://localhost:8003/authservice/generatetoken`

**Request Body (Missing field3):**
```json
{
  "field1": "Bob",
  "field2": "Johnson"
}
```

**Expected Response (400 Bad Request):**
```json
{
  "code": 400,
  "message": "All three fields are required",
  "token": null,
  "field1": null,
  "field2": null,
  "field3": null,
  "error": "Missing required fields"
}
```

---

#### Test Case 5: Missing Token for Verification

**URL:** `POST http://localhost:8003/authservice/verifytoken`

**Request Body:**
```json
{
  "token": ""
}
```

**Expected Response (400 Bad Request):**
```json
{
  "code": 400,
  "message": "Token is required",
  "token": null,
  "field1": null,
  "field2": null,
  "field3": null,
  "error": "Token not provided"
}
```

---

## Checking Output - Step by Step

### Step 1: Verify Backend Started
```
✅ Check console output:
   - "Started CoreservicesApplication in X.XXX seconds"
   - No error messages
   - Port 8003 is open
```

### Step 2: Generate Token - Check Response
```
✅ Response Code: 200
✅ "message": "JWT Token generated successfully"
✅ "token": Contains a long base64 string (JWT)
✅ token format: three parts separated by dots (.)
   - Header.Payload.Signature
```

### Step 3: Decode JWT to Verify Content

**Online Tool:** Go to https://jwt.io/

1. Paste the token into the "Encoded" section
2. You should see:
   ```json
   {
     "field1": "Alice",
     "field2": "Smith",
     "field3": "alice@company.com",
     "iat": 1717123450,
     "exp": 1717127050
   }
   ```

### Step 4: Verify Token - Check Response
```
✅ Response Code: 200
✅ "message": "Token is valid"
✅ "field1": "Alice"
✅ "field2": "Smith"
✅ "field3": "alice@company.com"
✅ All 3 fields should match what you generated
```

### Step 5: Invalid Token - Check Response
```
✅ Response Code: 401 (Unauthorized)
✅ "message": "Token verification failed"
✅ "error": Shows reason (e.g., "Invalid token signature")
✅ No field values returned
```

---

## Backend Files Created/Modified

### Created Files:
1. **`src/main/java/mth/utils/JwtUtil.java`** - JWT operations
2. **`src/main/java/mth/dto/TokenRequest.java`** - Request DTO
3. **`src/main/java/mth/dto/ApiResponse.java`** - Response DTO

### Modified Files:
1. **`src/main/java/mth/controller/UsersController.java`**
   - Added imports for JWT and DTOs
   - Added `@Autowired JwtUtil jwtUtil`
   - Added `/generatetoken` endpoint
   - Added `/verifytoken` endpoint

2. **`src/main/resources/application.properties`**
   - Added `jwt.secret` configuration
   - Added `jwt.expiration` configuration

---

## Common Issues and Solutions

| Issue | Solution |
|-------|----------|
| Token not generated | Check all 3 fields are filled. Check backend logs for errors. |
| Token verification fails with "Invalid signature" | Ensure same JWT secret is used. Check application.properties. |
| CORS Error | Backend has `@CrossOrigin(origins = "*")` so should be OK. |
| 404 endpoint not found | Verify UsersController has the new endpoints. Restart backend. |
| Token expired error | Configure `jwt.expiration` to larger value (default 1 hour). |
| Backend won't start | Check database connection. Check port 8003 is free. |

---

## Summary - Full Test Flow

```
1. START BACKEND
   ↓
2. START FRONTEND
   ↓
3. LOGIN
   ↓
4. NAVIGATE TO JWT TOKEN PAGE
   ↓
5. GENERATE TOKEN
   - Enter 3 values → Click Generate → See Token
   ↓
6. VERIFY TOKEN
   - Token auto-filled → Click Verify → See 3 values
   ↓
7. TEST WRONG TOKEN
   - Click "Test Wrong Token" → See Error
   ↓
8. ✅ ALL TESTS PASSED!
```

---

## Expected Output Summary

| Test | Expected Code | Expected Message |
|------|---------------|------------------|
| Generate Token | 200 | "JWT Token generated successfully" |
| Verify Valid Token | 200 | "Token is valid" |
| Verify Invalid Token | 401 | "Token verification failed" |
| Missing Fields | 400 | "All three fields are required" |
| Missing Token | 400 | "Token is required" |

---

## Notes

- JWT tokens are **NOT encrypted**, just **encoded**
  - Anyone can read the payload
  - But they can't be modified (signature verification fails)

- Token contains:
  - Your 3 field values
  - Issue time (iat)
  - Expiration time (exp)
  - Signature for verification

- Token is valid for **1 hour** (3600000 milliseconds)
  - Change `jwt.expiration` in application.properties to modify

- JWT Secret Key:
  - Currently: `mySecretKeyForJWT...` (change in production!)
  - Stored in: `application.properties`
  - Used for signing and verifying tokens

---

## ✅ Task Status: COMPLETE

Both Frontend and Backend are fully implemented and ready for testing!
