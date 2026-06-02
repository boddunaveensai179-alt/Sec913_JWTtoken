package mth.dto;

/**
 * API Response DTO for JWT Token Operations
 */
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

    // Getters and Setters
    public int getCode() {
        return code;
    }

    public void setCode(int code) {
        this.code = code;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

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

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    @Override
    public String toString() {
        return "ApiResponse [code=" + code + ", message=" + message + ", token=" + token + ", field1=" + field1
                + ", field2=" + field2 + ", field3=" + field3 + ", error=" + error + "]";
    }
}
