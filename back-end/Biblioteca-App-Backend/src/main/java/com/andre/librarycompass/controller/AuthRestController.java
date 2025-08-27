package com.andre.librarycompass.controller;

import com.andre.librarycompass.config.TokenService;
import com.andre.librarycompass.dto.request.AuthDTO;
import com.andre.librarycompass.dto.request.UserCreateDTO;
import com.andre.librarycompass.dto.response.LoginResponseDTO;
import com.andre.librarycompass.dto.response.UserResponseDTO;
import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.exception.EmailAlreadyRegisteredException;
import com.andre.librarycompass.service.UserService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.Date;

@AllArgsConstructor
@RestController
@RequestMapping("/api/auth")
public class AuthRestController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final TokenService tokenService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody @Valid AuthDTO credentials) {
        UsernamePasswordAuthenticationToken usernamePassword = new UsernamePasswordAuthenticationToken(credentials.getEmail(), credentials.getPassword());
        Authentication auth = this.authenticationManager.authenticate(usernamePassword);

        String token = tokenService.generateToken((User) auth.getPrincipal());
        Date expiration = tokenService.getExperirationDate(token);

        LoginResponseDTO loginResponse = new LoginResponseDTO(token, expiration);
        return ResponseEntity.ok(loginResponse);
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> registerUser(@Valid @RequestBody UserCreateDTO userCreateDTO){
        if(userService.findByEmail(userCreateDTO.getEmail()) != null) throw new EmailAlreadyRegisteredException();

        UserResponseDTO user = userService.create(userCreateDTO); // Chama o novo método 'create'
        URI location = URI.create("/api/users/" + user.getId());
        return ResponseEntity.created(location).body(user);
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponseDTO> getCurrentUser(@RequestHeader("Authorization") String token) {
        String email = tokenService.validateToken(token.replace("Bearer ", ""));
        User user = (User) userService.findByEmail(email);

        UserResponseDTO userResponse = new UserResponseDTO(user);
        return ResponseEntity.ok(userResponse);
    }
}