package com.polytechnic.cms.controller;

import com.polytechnic.cms.dto.AuthRequest;
import com.polytechnic.cms.dto.AuthResponse;
import com.polytechnic.cms.model.User;
import com.polytechnic.cms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        Optional<User> userOpt = userRepository.findByUsername(request.getUsername());

        if (userOpt.isPresent() && passwordEncoder.matches(request.getPassword(), userOpt.get().getPassword())) {
            User user = userOpt.get();
            // In a real app, generate JWT here. For simplicity in demo, returning
            // role/status.
            return ResponseEntity.ok(new AuthResponse(
                    "dummy-jwt-token",
                    user.getUsername(),
                    user.getRole().name()));
        }

        return ResponseEntity.status(401).body("Invalid credentials");
    }
}
