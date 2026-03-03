package com.polytechnic.cms.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class StatusController {

    @GetMapping("/status")
    public Map<String, String> getStatus() {
        return Map.of(
                "status", "Connected",
                "message", "Spring Boot Backend is communicating successfully",
                "framework", "Spring Boot 3.2.2",
                "java_version", System.getProperty("java.version"));
    }
}
