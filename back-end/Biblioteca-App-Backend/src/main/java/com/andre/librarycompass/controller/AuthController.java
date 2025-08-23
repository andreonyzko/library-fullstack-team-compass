package com.andre.librarycompass.controller;

import com.andre.librarycompass.AccessToken;
import com.andre.librarycompass.dto.request.AuthDTO;
import com.andre.librarycompass.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@AllArgsConstructor

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    @PostMapping("/login")
    public ResponseEntity<AccessToken> authenticate(@RequestBody AuthDTO credentials) {
        String email = credentials.getEmail();
        String password = credentials.getPassword();
        AccessToken token = userService.authenticate(email, password);
        return ResponseEntity.ok(token);
    }
}
