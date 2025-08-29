package com.andre.librarycompass.controller;

import com.andre.librarycompass.dto.response.BookResponseDTO;
import com.andre.librarycompass.dto.request.UserDTO;
import com.andre.librarycompass.dto.response.UserResponseDTO;
import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.entity.enums.UserRole;
import com.andre.librarycompass.exception.EmailAlreadyRegisteredException;
import com.andre.librarycompass.exception.UnauthorizedException;
import com.andre.librarycompass.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserRestController {

    private final UserService userService;

    @Autowired
    public UserRestController(UserService userService) {
        this.userService = userService;
    }

    // GET /api/usuarios: List all users.
    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {
        List<UserResponseDTO> users = userService.findAll();
        return ResponseEntity.ok(users);
    }

    // GET /api/usuarios/{id}: Search user by id.
    @GetMapping("/{userId}")
    public ResponseEntity<UserResponseDTO> getUser(@PathVariable Long userId) {
        UserResponseDTO user = userService.findById(userId);
        return ResponseEntity.ok(user);
    }

    // PUT /api/usuarios/{id}: Update existing user.
    @PutMapping("/{userId}")
    public ResponseEntity<UserResponseDTO> updateUser(@Valid @RequestBody UserDTO userDTO, @PathVariable Long userId) {
        if (userService.findByEmail(userDTO.getEmail()) != null
                && userService.getUserById(userId).getEmail().compareTo(userDTO.getEmail()) != 0) {
            throw new EmailAlreadyRegisteredException();
        }

        UserResponseDTO user = userService.save(userDTO, userId);
        return ResponseEntity.ok(user);
    }

    // DELETE /api/usuarios/{id}: Delete user by id.
    @DeleteMapping("/{userId}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long userId) {
        userService.deleteById(userId);
        return ResponseEntity.noContent().build();
    }

    // GET /api/usuarios/{usuarioId}/livros-emprestados: List all borrowed books by
    // the user.
    @GetMapping("/{userId}/borrowed-books")
    public ResponseEntity<?> getUserBorrowedBooks(@PathVariable Long userId, @AuthenticationPrincipal User user) {
        if (user.getRole() == UserRole.USER && userId != user.getId())
            throw new UnauthorizedException();

        List<BookResponseDTO> books = userService.getUserBorrowedBooks(userId);
        return ResponseEntity.ok(books);
    }

}
