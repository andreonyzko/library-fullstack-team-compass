package com.andre.librarycompass.controller;

import com.andre.librarycompass.dto.response.BookResponseDTO;
import com.andre.librarycompass.dto.request.UserDTO;
import com.andre.librarycompass.AccessToken;
import com.andre.librarycompass.dto.request.AuthDTO;
import com.andre.librarycompass.dto.response.UserResponseDTO;
import com.andre.librarycompass.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/usuarios")
public class UserRestController {

    private final UserService userService;

    @Autowired
    public UserRestController(UserService userService){
        this.userService = userService;
    }

    // GET /api/usuarios: List all users.
    @GetMapping
    public List<UserResponseDTO> getAllUsers(){
        return userService.findAll();
    }

    // GET /api/usuarios/{id}: Search user by id.
    @GetMapping("/{userId}")
    public UserResponseDTO getUser(@PathVariable Long userId){
        return userService.findById(userId);
    }

    // POST /api/usuarios: Register new user.
    @PostMapping
    public UserResponseDTO registerUser(@Valid @RequestBody UserDTO userDTO){
        return userService.save(userDTO, null);
    }

    // PUT /api/usuarios/{id}: Update existing user.
    @PutMapping("/{userId}")
    public UserResponseDTO updateUser(@Valid @RequestBody UserDTO userDTO, @PathVariable Long userId){
        return userService.save(userDTO, userId);
    }

    // DELETE /api/usuarios/{id}: Delete user by id.
    @DeleteMapping("/{userId}")
    public Map<String, String> deleteUser(@PathVariable Long userId){
        userService.deleteById(userId);
        return Map.of("message", "Usuário " + userId + " deletado.");
    }

    // GET /api/usuarios/{usuarioId}/livros-emprestados: List all borrowed books by the user.
    @GetMapping("/{userId}/borrowed-books")
    public List<BookResponseDTO> getUserBorrowedBooks(@PathVariable Long userId){
        return userService.getUserBorrowedBooks(userId);
    }
    
    @PostMapping("/auth")
    public ResponseEntity authenticate(@RequestBody AuthDTO credentials) {
        String email = credentials.getEmail();
        String password = credentials.getPassword();
        AccessToken token = userService.authenticate(email, password);
        return ResponseEntity.ok(token);
    }

}
