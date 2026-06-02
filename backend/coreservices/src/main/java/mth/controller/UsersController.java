package mth.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import mth.dto.ApiResponse;
import mth.dto.TokenRequest;
import mth.models.Users;
import mth.services.UsersService;
import mth.services.RolesService;
import mth.services.MenusService;
import mth.services.RolesMappingService;
import mth.utils.JwtUtil;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/authservice")
public class UsersController {

    @Autowired
    UsersService US;

    @Autowired
    RolesService rolesService;

    @Autowired
    MenusService menusService;

    @Autowired
    RolesMappingService rolesMappingService;

    @Autowired
    JwtUtil jwtUtil;

    // ================= SIGNUP =================

    @PostMapping("/signup")
    public Object signup(
            @RequestBody Users U) {

        return US.signup(U);
    }

    // ================= SIGNIN =================

    @PostMapping("/signin")
    public Object signin(
            @RequestBody Map<String, Object> data) {

        return US.signin(data);
    }

    // ================= USER INFO =================

    @GetMapping("/uinfo")
    public Object uinfo(
            @RequestHeader("Token") String token) {

        return US.uinfo(token);
    }

    // ================= TEST =================

    @GetMapping("/test")
    public String testMethod() {

        return "Welcome I'm fine";
    }

    // ================= ROLES =================

    @PostMapping("/roles")
    public Object addRole(
            @RequestBody Map<String, Object> roleData) {

        return rolesService.addRole(roleData);
    }

    @GetMapping("/roles")
    public Object getAllRoles() {

        return rolesService.getAllRoles();
    }

    // ================= MENUS =================

    @PostMapping("/menus")
    public Object addMenu(
            @RequestBody Map<String, Object> menuData) {

        return menusService.addMenu(menuData);
    }

    @GetMapping("/menus")
    public Object getAllMenus() {

        return menusService.getAllMenus();
    }

    // ================= ROLE MAPPING =================

    @PostMapping("/rolesmapping")
    public Object addRoleMenuMapping(
            @RequestBody Map<String, Object> mappingData) {

        return rolesMappingService
                .addRoleMenuMapping(mappingData);
    }

    // ================= LIST USERS =================

    @GetMapping("/listusers")
    public Object listUsers() {

        return US.listUsers();
    }

    // ================= JWT TOKEN GENERATION =================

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

    // ================= JWT TOKEN VERIFICATION =================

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