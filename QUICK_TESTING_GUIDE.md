# JWT Testing - Quick cURL Commands

## Quick Copy-Paste Tests

### 1️⃣ Generate Token (PowerShell)
```powershell
$body = @{
    field1 = "John"
    field2 = "Doe"
    field3 = "john@example.com"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:8003/authservice/generatetoken" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body

$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

**Expected Output:**
```json
{
  "code": 200,
  "message": "JWT Token generated successfully",
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJmaWVsZDEiOiJKb2huIiwiZmllbGQyIjoiRG9lIiwiZmllbGQzIjoiam9obkBleGFtcGxlLmNvbSIsImlhdCI6MTcxNzEyMzQ1MCwiZXhwIjoxNzE3MTI3MDUwfQ.xxxxx"
}
```

### 2️⃣ Verify Valid Token (PowerShell)
```powershell
# First, get token from above response
$token = "eyJhbGciOiJIUzI1NiJ9.eyJmaWVsZDEiOiJKb2huIiwiZmllbGQyIjoiRG9lIiwiZmllbGQzIjoiam9obkBleGFtcGxlLmNvbSIsImlhdCI6MTcxNzEyMzQ1MCwiZXhwIjoxNzE3MTI3MDUwfQ.xxxxx"

$body = @{
    token = $token
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:8003/authservice/verifytoken" `
    -Method POST `
    -ContentType "application/json" `
    -Headers @{"Token" = $token} `
    -Body $body

$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

**Expected Output:**
```json
{
  "code": 200,
  "message": "Token is valid",
  "field1": "John",
  "field2": "Doe",
  "field3": "john@example.com"
}
```

### 3️⃣ Test Invalid Token (PowerShell)
```powershell
# Use wrong token (append INVALID to make it fail)
$wrongToken = "eyJhbGciOiJIUzI1NiJ9.eyJmaWVsZDEiOiJKb2huIiwiZmllbGQyIjoiRG9lIiwiZmllbGQzIjoiam9obkBleGFtcGxlLmNvbSIsImlhdCI6MTcxNzEyMzQ1MCwiZXhwIjoxNzE3MTI3MDUwfQ.WRONG"

$body = @{
    token = $wrongToken
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:8003/authservice/verifytoken" `
    -Method POST `
    -ContentType "application/json" `
    -Headers @{"Token" = $wrongToken} `
    -Body $body `
    -ErrorAction SilentlyContinue

$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

**Expected Output:**
```json
{
  "code": 401,
  "message": "Token verification failed",
  "error": "Invalid token signature"
}
```

### 4️⃣ Test Missing Fields (PowerShell)
```powershell
$body = @{
    field1 = "John"
    field2 = "Doe"
    # field3 is missing
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:8003/authservice/generatetoken" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body `
    -ErrorAction SilentlyContinue

$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

**Expected Output:**
```json
{
  "code": 400,
  "message": "All three fields are required",
  "error": "Missing required fields"
}
```

### 5️⃣ Test Missing Token (PowerShell)
```powershell
$body = @{
    token = ""
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:8003/authservice/verifytoken" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body `
    -ErrorAction SilentlyContinue

$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
```

**Expected Output:**
```json
{
  "code": 400,
  "message": "Token is required",
  "error": "Token not provided"
}
```

---

## Using Postman

### Import Collection

**Create new Postman request:**

1. **Request 1: Generate Token**
   - Method: POST
   - URL: http://localhost:8003/authservice/generatetoken
   - Headers: Content-Type: application/json
   - Body (raw JSON):
   ```json
   {
     "field1": "Alice",
     "field2": "Smith",
     "field3": "alice@company.com"
   }
   ```
   - Click Send
   - ✅ Response code: 200
   - ✅ Copy the token value

2. **Request 2: Verify Token**
   - Method: POST
   - URL: http://localhost:8003/authservice/verifytoken
   - Headers:
     - Content-Type: application/json
     - Token: (paste token from above)
   - Body (raw JSON):
   ```json
   {
     "token": "paste_token_here"
   }
   ```
   - Click Send
   - ✅ Response code: 200
   - ✅ See all 3 values

3. **Request 3: Invalid Token**
   - Copy request 2
   - Modify token by adding "INVALID" at end
   - Click Send
   - ✅ Response code: 401
   - ✅ Error message shows

---

## Browser DevTools Method

### Open Console and Run:

```javascript
// Test 1: Generate Token
fetch('http://localhost:8003/authservice/generatetoken', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    field1: 'John',
    field2: 'Doe',
    field3: 'john@example.com'
  })
})
.then(res => res.json())
.then(data => {
  console.log('Generate Response:', data);
  // Save token for next test
  window.myToken = data.token;
})
.catch(err => console.error('Error:', err));
```

```javascript
// Test 2: Verify Token (run after Test 1)
fetch('http://localhost:8003/authservice/verifytoken', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Token': window.myToken
  },
  body: JSON.stringify({
    token: window.myToken
  })
})
.then(res => res.json())
.then(data => {
  console.log('Verify Response:', data);
})
.catch(err => console.error('Error:', err));
```

```javascript
// Test 3: Invalid Token (run after Test 1)
const wrongToken = window.myToken + 'INVALID';
fetch('http://localhost:8003/authservice/verifytoken', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Token': wrongToken
  },
  body: JSON.stringify({
    token: wrongToken
  })
})
.then(res => res.json())
.then(data => {
  console.log('Invalid Token Response:', data);
})
.catch(err => console.error('Error:', err));
```

---

## Expected Status Codes

| Test | Expected Code | Meaning |
|------|---------------|---------|
| Generate Token (Success) | 200 | OK |
| Verify Token (Valid) | 200 | OK |
| Verify Token (Invalid) | 401 | Unauthorized |
| Missing Fields | 400 | Bad Request |
| Missing Token | 400 | Bad Request |
| Server Error | 500 | Internal Server Error |

---

## JWT Token Structure (Explanation)

Generated token looks like:
```
eyJhbGciOiJIUzI1NiJ9.eyJmaWVsZDEiOiJKb2huIiwiZmllbGQyIjoiRG9lIiwiZmllbGQzIjoiam9obkBleGFtcGxlLmNvbSIsImlhdCI6MTcxNzEyMzQ1MCwiZXhwIjoxNzE3MTI3MDUwfQ.xxxxx
```

**Decode manually:**

1. Copy each part separately

2. **Header** (Part 1):
   ```
   eyJhbGciOiJIUzI1NiJ9
   
   Decodes to:
   {"alg":"HS256"}
   ```

3. **Payload** (Part 2):
   ```
   eyJmaWVsZDEiOiJKb2huIi...
   
   Decodes to:
   {
     "field1": "John",
     "field2": "Doe",
     "field3": "john@example.com",
     "iat": 1717123450,
     "exp": 1717127050
   }
   ```

4. **Signature** (Part 3):
   ```
   xxxxx...
   
   Cannot decode - this is the signature for verification
   ```

---

## Response Examples

### ✅ Success: 200 OK
```json
{
  "code": 200,
  "message": "JWT Token generated successfully",
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJmaWVsZDEiOiJKb2huIn0.xxxxx",
  "field1": null,
  "field2": null,
  "field3": null,
  "error": null
}
```

### ✅ Success: 200 OK (Verify)
```json
{
  "code": 200,
  "message": "Token is valid",
  "token": null,
  "field1": "John",
  "field2": "Doe",
  "field3": "john@example.com",
  "error": null
}
```

### ❌ Error: 400 Bad Request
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

### ❌ Error: 401 Unauthorized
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

---

## Quick Checklist ✅

- [ ] Backend started on port 8003
- [ ] Frontend started on port 5173
- [ ] Can login to app
- [ ] JWT Token page appears in menu
- [ ] Generate token works
- [ ] Token displays correctly
- [ ] Verify token works
- [ ] All 3 values returned
- [ ] Invalid token rejected
- [ ] Error message shown
- [ ] Status codes correct
- [ ] No console errors

---

**All tests passing = ✅ Implementation Complete!**
