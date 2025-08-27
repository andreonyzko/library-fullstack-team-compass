package com.andre.librarycompass.service;

import com.andre.librarycompass.config.TokenService;
import com.andre.librarycompass.dto.request.UserCreateDTO;
import com.andre.librarycompass.dto.request.UserUpdateDTO;
import com.andre.librarycompass.dto.response.BookResponseDTO;
import com.andre.librarycompass.dto.response.UserResponseDTO;
import com.andre.librarycompass.entity.Book;
import com.andre.librarycompass.entity.Loan;
import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.entity.enums.UserRole;
import com.andre.librarycompass.exception.DeletionNotAllowedException;
import com.andre.librarycompass.exception.InvalidArgumentException;
import com.andre.librarycompass.exception.NotFoundException;
import com.andre.librarycompass.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@AllArgsConstructor
@Service
@Slf4j
public class UserService {

    private final UserRepository userRepository;
    private final TokenService tokenService;

    protected User getUserById(Long userId) {
        return userRepository.findById(userId).orElseThrow(() -> new NotFoundException("Usuário não encontrado"));
    }

    public List<UserResponseDTO> findAll() {
        return userRepository.findAll().stream().map(UserResponseDTO::new).collect(Collectors.toList());
    }

    public UserResponseDTO findById(Long userId) {
        User user = getUserById(userId);
        return new UserResponseDTO(user);
    }

    public UserDetails findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public UserResponseDTO create(UserCreateDTO userCreateDTO) {
        String encryptedPassword = new BCryptPasswordEncoder().encode(userCreateDTO.getPassword());
        User user = userCreateDTO.toEntity();
        user.setPassword(encryptedPassword);
        user.setId(null);
        return new UserResponseDTO(userRepository.save(user));
    }

    public UserResponseDTO update(UserUpdateDTO userUpdateDTO, Long userId) {
        User user = getUserById(userId);

        // --- A VALIDAÇÃO QUE FALTAVA ---
        if (!user.getLoans().isEmpty()) {
            throw new DeletionNotAllowedException("Este usuário não pode ser editado pois possui empréstimos pendentes.");
        }
        // --- FIM DA VALIDAÇÃO ---

        user.setName(userUpdateDTO.getName());
        user.setEmail(userUpdateDTO.getEmail());

        if (userUpdateDTO.getPassword() != null && !userUpdateDTO.getPassword().isBlank()) {
            String encryptedPassword = new BCryptPasswordEncoder().encode(userUpdateDTO.getPassword());
            user.setPassword(encryptedPassword);
        }

        try {
            UserRole role = UserRole.valueOf(userUpdateDTO.getRole().toUpperCase());
            user.setRole(role);
        } catch (IllegalArgumentException e) {
            throw new InvalidArgumentException("Role inválida");
        }
        return new UserResponseDTO(userRepository.save(user));
    }

    public void deleteById(Long userId) {
        User user = getUserById(userId);
        if (!user.getLoans().isEmpty()) {
            StringBuilder booksToGiveback = new StringBuilder();
            for (Loan loan : user.getLoans()) {
                Book book = loan.getBook();
                if (!booksToGiveback.isEmpty()) booksToGiveback.append(", ");
                booksToGiveback.append(String.format("[%d] %s", book.getId(), book.getTitle()));
            }
            throw new DeletionNotAllowedException("Esse usuário possui empréstimo pendente de devolução. Livros pendentes para devolver: " + booksToGiveback);
        }
        userRepository.delete(user);
    }

    public List<BookResponseDTO> getUserBorrowedBooks(Long userId) {
        User user = getUserById(userId);
        List<BookResponseDTO> borrowedBooks = new ArrayList<>();
        List<Loan> loans = user.getLoans();
        for (Loan loan : loans) {
            borrowedBooks.add(new BookResponseDTO(loan.getBook()));
        }
        return borrowedBooks;
    }
}