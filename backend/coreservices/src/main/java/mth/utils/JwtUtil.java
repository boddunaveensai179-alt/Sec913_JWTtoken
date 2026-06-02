package mth.utils;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

/**
 * JWT Utility Class for Token Generation and Verification
 */
@Component
public class JwtUtil {

    @Value("${jwt.secret:mySecretKeyForJWTTokenGenerationAndVerification2024SecureKeyChangeItInProduction123456789}")
    private String secret;

    @Value("${jwt.expiration:3600000}")
    private long expirationTime;

    /**
     * Get the signing key for JWT
     */
    private SecretKey getSigningKey() {
        byte[] keyBytes = secret.getBytes();
        return Keys.hmacShaKeyFor(keyBytes);
    }

    /**
     * Generate JWT Token with three fields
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
