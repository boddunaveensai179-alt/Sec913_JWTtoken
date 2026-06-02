# JWT Token API Backend Implementation Guide

This document provides the specifications for the backend APIs needed to support the JWT Token Generator & Verifier frontend.

## Base URL
```
http://localhost:8003
```

## Required API Endpoints

### 1. Generate JWT Token
**Endpoint:** `POST /authservice/generatetoken`

**Request Body:**
```json
{
  "field1": "value1",
  "field2": "value2",
  "field3": "value3"
}
```

**Success Response (200 OK):**
```json
{
  "code": 200,
  "message": "Token generated successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Response (400/500):**
```json
{
  "code": 400,
  "message": "Failed to generate token",
  "error": "Error details"
}
```

### 2. Verify JWT Token
**Endpoint:** `POST /authservice/verifytoken`

**Headers:**
```
Content-Type: application/json
Token: <JWT_TOKEN>
```

**Request Body:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200 OK):**
```json
{
  "code": 200,
  "message": "Token is valid",
  "field1": "value1",
  "field2": "value2",
  "field3": "value3"
}
```

**Invalid Token Response (401/403):**
```json
{
  "code": 401,
  "message": "Token verification failed",
  "error": "Invalid signature|Token expired|Malformed token"
}
```

## Implementation Requirements

### Spring Boot Controller
Create `AuthServiceController` with the following methods:

```java
@PostMapping("/generatetoken")
public ResponseEntity<?> generateToken(@RequestBody TokenRequest request)

@PostMapping("/verifytoken")
public ResponseEntity<?> verifyToken(@RequestBody TokenRequest request, 
                                     @RequestHeader(value = "Token", required = false) String token)
```

### JWT Utility Class
Create a `JWTUtil` class with methods for:
- `generateToken(String field1, String field2, String field3)` - Returns JWT token
- `verifyToken(String token)` - Validates token and returns claims
- `getClaimsFromToken(String token)` - Extracts claims/data from token

### Response Model
```java
public class ApiResponse {
    private int code;
    private String message;
    private String token;
    private String field1;
    private String field2;
    private String field3;
    private String error;
}
```

### Token Request Model
```java
public class TokenRequest {
    private String field1;
    private String field2;
    private String field3;
    private String token;
}
```

## JWT Token Structure (Payload)
The JWT token should contain the following claims in its payload:
```json
{
  "field1": "value1",
  "field2": "value2",
  "field3": "value3",
  "iat": 1234567890,
  "exp": 1234571490
}
```

## Testing Scenarios

### 1. Valid Token Generation
- Input 3 values → Generate token → Verify token returns same values ✓

### 2. Token Verification
- Generate valid token → Send to verify endpoint → Get back original 3 values ✓

### 3. Invalid Token Test
- Modify/append to token → Send to verify endpoint → Receive 401/403 error ✓

## Security Considerations
- Use a strong secret key for JWT signing (store in application.properties or environment variables)
- Set appropriate token expiration time (e.g., 1 hour)
- Handle token validation exceptions properly
- Validate all input parameters
- Return meaningful error messages without exposing sensitive details

## Spring Boot Dependencies
Add to `pom.xml`:
```xml
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt</artifactId>
    <version>0.11.5</version>
</dependency>
```

Or use Spring Security with JWT support.
