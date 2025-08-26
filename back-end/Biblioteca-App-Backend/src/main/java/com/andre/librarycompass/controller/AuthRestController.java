package com.andre.librarycompass.controller;

import com.andre.librarycompass.AccessToken;
import com.andre.librarycompass.dto.request.AuthDTO;
import com.andre.librarycompass.dto.request.UserDTO;
import com.andre.librarycompass.service.UserService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.andre.librarycompass.dto.response.UserResponseDTO;

@AllArgsConstructor

@RestController
@RequestMapping("/api/auth")
public class AuthRestController {

    private final UserService userService;

    @PostMapping("/login")
    public ResponseEntity<AccessToken> authenticate(@RequestBody AuthDTO credentials) {
        String email = credentials.getEmail();
        String password = credentials.getPassword();
        AccessToken token = userService.authenticate(email, password);
        return ResponseEntity.ok(token);
    }

    // POST /auth/register: Register new user.
    @PostMapping("/register")
    public UserResponseDTO registerUser(@Valid @RequestBody UserDTO userDTO){
        return userService.save(userDTO, null);
    }

    // 
    @GetMapping("/me")
    public ResponseEntity<UserResponseDTO> getCurrentUser() {
        String email = userService.getEmailByAuthenticatedUser();
        UserResponseDTO user = userService.findByEmail(email);
        return ResponseEntity.ok(user);
    }
}
