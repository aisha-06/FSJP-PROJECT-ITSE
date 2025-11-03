package com.example.electricity.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminController {

    // Hardcoded admin credentials
    private static final String ADMIN_USERNAME = "admin";
    private static final String ADMIN_PASSWORD = "admin123";

    // Simple login state (for single admin)
    private boolean isLoggedIn = false;

    /**
     * Admin login endpoint
     * POST /api/admin/login
     * Body: { "username": "admin", "password": "admin123" }
     */
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        if (ADMIN_USERNAME.equals(username) && ADMIN_PASSWORD.equals(password)) {
            isLoggedIn = true;
            return Map.of("success", true, "message", "Login successful");
        } else {
            return Map.of("success", false, "message", "Invalid credentials");
        }
    }

    /**
     * Check if admin is logged in
     * GET /api/admin/check
     */
    @GetMapping("/check")
    public Map<String, Object> checkLogin() {
        return Map.of("loggedIn", isLoggedIn);
    }

    /**
     * Logout endpoint
     * POST /api/admin/logout
     */
    @PostMapping("/logout")
    public Map<String, Object> logout() {
        isLoggedIn = false;
        return Map.of("success", true, "message", "Logged out successfully");
    }
}
