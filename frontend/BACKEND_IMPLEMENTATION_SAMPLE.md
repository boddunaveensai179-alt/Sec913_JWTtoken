/**
 * Sample JWT Token Generation & Verification Implementation
 * For Spring Boot Backend
 */

// ==================== Dependencies ====================
// Add to pom.xml:
/*
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.11.5</version>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-impl</artifactId>
    <version>0.11.5</version>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-jackson</artifactId>
    <version>0.11.5</version>
    <scope>runtime</scope>
</dependency>
*/

// ==================== 1. Request/Response Models ====================

package com.example.jwt.models;

public class TokenRequest {
    private String field1;
    private String field2;
    private String field3;
    private String token;

    // Constructors
    public TokenRequest() {}

    public TokenRequest(String field1, String field2, String field3) {
        this.field1 = field1;
        this.field2 = field2;
        this.field3 = field3;
    }

    // Getters & Setters
    public String getField1() { return field1; }
    public void setField1(String field1) { this.field1 = field1; }

    public String getField2() { return field2; }
    public void setField2(String field2) { this.field2 = field2; }

    public String getField3() { return field3; }
    public void setField3(String field3) { this.field3 = field3; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
}

---

public class ApiResponse {
    private int code;
    private String message;
    private String token;
    private String field1;
    private String field2;
    private String field3;
    private String error;

    // Constructors
    public ApiResponse() {}

    public ApiResponse(int code, String message) {
        this.code = code;
        this.message = message;
    }

    // Getters & Setters
    public int getCode() { return code; }
    public void setCode(int code) { this.code = code; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getField1() { return field1; }
    public void setField1(String field1) { this.field1 = field1; }

    public String getField2() { return field2; }
    public void setField2(String field2) { this.field2 = field2; }

    public String getField3() { return field3; }
    public void setField3(String field3) { this.field3 = field3; }

    public String getError() { return error; }
    public void setError(String error) { this.error = error; }
}

// ==================== 2. JWT Utility Class ====================

package com.example.jwt.utils;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Component
public class JwtUtil {

    @Value("${jwt.secret:mySecretKeyForJWTTokenGenerationAndVerification2024SecureKey}")
    private String secret;

    @Value("${jwt.expiration:3600000}") // 1 hour in milliseconds
    private long expirationTime;

    private SecretKey getSigningKey() {
        byte[] keyBytes = secret.getBytes();
        return Keys.hmacShaKeyFor(keyBytes);
    }

    /**
     * Generate JWT Token with the three fields
     */
    public String generateToken(String field1, String field2, String field3) {
        try {
            Map<String, Object> claims = new HashMap<>();
            claims.put("field1", field1);
            claims.put("field2", field2);
            claims.put("field3", field3);

            return Jwts.builder()
                    .setClaims(claims)
                    .setIssuedAt(new Date())
                    .setExpiration(new Date(System.currentTimeMillis() + expirationTime))
                    .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                    .compact();
        } catch (Exception e) {
            throw new RuntimeException("Error generating token: " + e.getMessage());
        }
    }

    /**
     * Verify and extract claims from token
     */
    public Claims verifyToken(String token) throws JwtException {
        try {
            return Jwts.parserBuilder()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
        } catch (ExpiredJwtException e) {
            throw new JwtException("Token has expired");
        } catch (UnsupportedJwtException e) {
            throw new JwtException("Token format is unsupported");
        } catch (MalformedJwtException e) {
            throw new JwtException("Invalid token format");
        } catch (SignatureException e) {
            throw new JwtException("Invalid token signature");
        } catch (IllegalArgumentException e) {
            throw new JwtException("Token is empty or null");
        } catch (Exception e) {
            throw new JwtException("Token verification failed: " + e.getMessage());
        }
    }

    /**
     * Extract field value from claims
     */
    public String getFieldFromToken(Claims claims, String fieldName) {
        Object value = claims.get(fieldName);
        return value != null ? value.toString() : null;
    }
}

// ==================== 3. REST Controller ====================

package com.example.jwt.controller;

import com.example.jwt.models.ApiResponse;
import com.example.jwt.models.TokenRequest;
import com.example.jwt.utils.JwtUtil;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/authservice")
@CrossOrigin(origins = "http://localhost:5173") // Vite default port
public class AuthServiceController {

    @Autowired
    private JwtUtil jwtUtil;

    /**
     * Generate JWT Token
     * POST /authservice/generatetoken
     */
    @PostMapping("/generatetoken")
    public ResponseEntity<ApiResponse> generateToken(@RequestBody TokenRequest request) {
        try {
            // Validation
            if (request.getField1() == null || request.getField1().isEmpty() ||
                request.getField2() == null || request.getField2().isEmpty() ||
                request.getField3() == null || request.getField3().isEmpty()) {
                
                ApiResponse response = new ApiResponse(400, "All three fields are required");
                response.setError("Missing required fields");
                return ResponseEntity.badRequest().body(response);
            }

            // Generate token
            String token = jwtUtil.generateToken(
                    request.getField1(),
                    request.getField2(),
                    request.getField3()
            );

            // Return success response
            ApiResponse response = new ApiResponse(200, "JWT Token generated successfully");
            response.setToken(token);
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            ApiResponse response = new ApiResponse(500, "Failed to generate token");
            response.setError(e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    /**
     * Verify JWT Token
     * POST /authservice/verifytoken
     */
    @PostMapping("/verifytoken")
    public ResponseEntity<ApiResponse> verifyToken(
            @RequestBody TokenRequest request,
            @RequestHeader(value = "Token", required = false) String headerToken) {
        
        try {
            // Get token from request body or header
            String token = request.getToken() != null ? request.getToken() : headerToken;

            if (token == null || token.isEmpty()) {
                ApiResponse response = new ApiResponse(400, "Token is required");
                response.setError("Token not provided");
                return ResponseEntity.badRequest().body(response);
            }

            // Verify token
            Claims claims = jwtUtil.verifyToken(token);

            // Extract fields from token
            String field1 = jwtUtil.getFieldFromToken(claims, "field1");
            String field2 = jwtUtil.getFieldFromToken(claims, "field2");
            String field3 = jwtUtil.getFieldFromToken(claims, "field3");

            // Return success response with decoded data
            ApiResponse response = new ApiResponse(200, "Token is valid");
            response.setField1(field1);
            response.setField2(field2);
            response.setField3(field3);
            return ResponseEntity.ok(response);

        } catch (JwtException e) {
            ApiResponse response = new ApiResponse(401, "Token verification failed");
            response.setError(e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        } catch (Exception e) {
            ApiResponse response = new ApiResponse(500, "Error verifying token");
            response.setError(e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }
}

// ==================== 4. Application Properties ====================

# application.properties or application.yml

# JWT Configuration
jwt.secret=mySecretKeyForJWTTokenGenerationAndVerification2024SecureKeyChangeItInProduction!
jwt.expiration=3600000

# CORS Configuration
server.servlet.context-path=/
server.port=8003

// ==================== 5. Testing Commands ====================

# Generate Token (cURL)
curl -X POST http://localhost:8003/authservice/generatetoken \
  -H "Content-Type: application/json" \
  -d '{
    "field1": "John",
    "field2": "Doe",
    "field3": "john@example.com"
  }'

# Verify Token (cURL)
curl -X POST http://localhost:8003/authservice/verifytoken \
  -H "Content-Type: application/json" \
  -H "Token: <YOUR_JWT_TOKEN>" \
  -d '{
    "token": "<YOUR_JWT_TOKEN>"
  }'

// ==================== 6. Expected Output ====================

// Generate Token Response:
{
  "code": 200,
  "message": "JWT Token generated successfully",
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJmaWVsZDEiOiJKb2huIiwiZmllbGQyIjoiRG9lIiwiZmllbGQzIjoiam9obkBleGFtcGxlLmNvbSIsImlhdCI6MTcwMDAwMDAwMCwiZXhwIjoxNzAwMDAzNjAwfQ.xxxxx..."
}

// Verify Token Response (Valid):
{
  "code": 200,
  "message": "Token is valid",
  "field1": "John",
  "field2": "Doe",
  "field3": "john@example.com"
}

// Verify Token Response (Invalid):
{
  "code": 401,
  "message": "Token verification failed",
  "error": "Invalid token signature"
}
