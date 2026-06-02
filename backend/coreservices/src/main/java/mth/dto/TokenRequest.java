package mth.dto;

/**
 * Token Request DTO for JWT Token Generation and Verification
 */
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

    // Getters and Setters
    public String getField1() {
        return field1;
    }

    public void setField1(String field1) {
        this.field1 = field1;
    }

    public String getField2() {
        return field2;
    }

    public void setField2(String field2) {
        this.field2 = field2;
    }

    public String getField3() {
        return field3;
    }

    public void setField3(String field3) {
        this.field3 = field3;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    @Override
    public String toString() {
        return "TokenRequest [field1=" + field1 + ", field2=" + field2 + ", field3=" + field3 + ", token=" + token + "]";
    }
}
