package com.civicai.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class JwtTestController {

    @GetMapping("/jwt")
    public ResponseEntity<?> testJwt(Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated() ||
                authentication.getPrincipal().equals("anonymousUser")) {

            return ResponseEntity.status(401).body(
                    Map.of("message", "JWT authentication failed!")
            );
        }

        return ResponseEntity.ok(
                Map.of(
                        "message", "JWT authentication successful!",
                        "email", authentication.getName(),
                        "role", authentication.getAuthorities()
                )
        );
    }
}