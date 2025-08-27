package com.andre.librarycompass.controller;

import java.net.URI;
import java.time.LocalDateTime;
import java.util.Date;

import com.andre.librarycompass.exception.ErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.andre.librarycompass.security.TokenService;
import com.andre.librarycompass.dto.request.AuthDTO;
import com.andre.librarycompass.dto.request.UserDTO;
import com.andre.librarycompass.dto.response.LoginResponseDTO;
import com.andre.librarycompass.dto.response.UserResponseDTO;
import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.exception.EmailAlreadyRegisteredException;
import com.andre.librarycompass.service.UserService;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;

@AllArgsConstructor

@RestController
@RequestMapping("/api/auth")
public class AuthRestController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final TokenService tokenService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody @Valid AuthDTO credentials) {
        try{
            UsernamePasswordAuthenticationToken usernamePassword = new UsernamePasswordAuthenticationToken(credentials.getEmail(), credentials.getPassword());
            Authentication auth = this.authenticationManager.authenticate(usernamePassword);

            String token = tokenService.generateToken((User) auth.getPrincipal());
            Date expiration = (Date) tokenService.getClaims(token).get("expiration");

            LoginResponseDTO loginResponse = new LoginResponseDTO(token, expiration);
            return ResponseEntity.ok(loginResponse);
        }
        catch(AuthenticationException e){
            HttpStatus status = HttpStatus.UNAUTHORIZED;
            ErrorResponse response = new ErrorResponse(
                    LocalDateTime.now(),
                    status.value(),
                    "Não autenticado",
                    "Email ou senha incorretos",
                    "/api/auth/login"
            );

            return new ResponseEntity<>(response, status);
        }
    }

    // POST /auth/register: Register new user.
    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> registerUser(@Valid @RequestBody UserDTO userDTO){
        if(userService.findByEmail(userDTO.getEmail()) != null) throw new EmailAlreadyRegisteredException();

        UserResponseDTO user = userService.save(userDTO, null);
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
