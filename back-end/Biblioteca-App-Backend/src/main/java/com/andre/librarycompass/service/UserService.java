package com.andre.librarycompass.service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.andre.librarycompass.AccessToken;
import com.andre.librarycompass.dto.request.UserDTO;
import com.andre.librarycompass.dto.response.BookResponseDTO;
import com.andre.librarycompass.dto.response.UserResponseDTO;
import com.andre.librarycompass.entity.Book;
import com.andre.librarycompass.entity.Loan;
import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.entity.enums.Role;
import com.andre.librarycompass.exception.DeletionNotAllowedException;
import com.andre.librarycompass.exception.EmailAlreadyRegisteredException;
import com.andre.librarycompass.exception.InvalidArgumentException;
import com.andre.librarycompass.exception.NotFoundException;
import com.andre.librarycompass.jwt.JwtService;
import com.andre.librarycompass.repository.UserRepository;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@AllArgsConstructor
@Service
@Slf4j
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    protected User getUserById(Long userId) {
        // Return the User or throw NotFoundException indicating User was not found
        return userRepository.findById(userId).orElseThrow(() -> new NotFoundException("Usuário não encontrado"));
    }

    public List<UserResponseDTO> findAll() {
        // Get list of all user, transform to a stream, and for each user convert to an
        // UserResponseDTO
        return userRepository.findAll().stream().map(UserResponseDTO::new).collect(Collectors.toList());
    }

    public UserResponseDTO findById(Long userId) {
        // Find the Book and return a new BookResponseDTO
        User user = userRepository.findById(userId).orElseThrow(() -> new NotFoundException("Usuário não encontrado"));
        return new UserResponseDTO(user);
    }

    public UserResponseDTO save(UserDTO userDTO, Long userId) {
        User user;
        if (userId == null) { // if a register, so get Entity from DTO and set id as null
            // Encode the password before creating the entity
            encoderPassword(userDTO);
            user = userDTO.toEntity();
            user.setId(null);
            log.info("User created: {}", user);

        } else { // else, get the user from database and update fields
            user = getUserById(userId);

            user.setName(userDTO.getName());
            user.setEmail(userDTO.getEmail());

            // Encode the password for updates too
            encoderPassword(userDTO);
            user.setPassword(userDTO.getPassword());

            try {
                Role role = Role.valueOf(userDTO.getRole().toUpperCase());
                user.setRole(role);
            } catch (IllegalArgumentException exception) {
                throw new InvalidArgumentException("Role inválida, deve ser ADMIN ou USER");
            }
        }

        try {
            return new UserResponseDTO(userRepository.save(user));
        } catch (DataIntegrityViolationException exception) {
            throw new EmailAlreadyRegisteredException();
        }
    }

    public void deleteById(Long userId) {
        User user = getUserById(userId);

        // check if user has pending loans
        if (!user.getLoans().isEmpty()) {

            // Construct a String with the all books that is pending of return by user
            StringBuilder booksToGiveback = new StringBuilder();
            for (Loan loan : user.getLoans()) {
                Book book = loan.getBook();
                if (!booksToGiveback.isEmpty())
                    booksToGiveback.append(", ");
                booksToGiveback.append(String.format("[%d] %s", book.getId(), book.getTitle()));
            }

            throw new DeletionNotAllowedException(
                    "Esse usuário possui empréstimo pendente de devolução. Livros pendentes para devolver: "
                            + booksToGiveback);
        }

        userRepository.delete(user);
    }

    public List<BookResponseDTO> getUserBorrowedBooks(Long userId) {
        User user = getUserById(userId);
        List<BookResponseDTO> borrowedBooks = new ArrayList<>();
        List<Loan> loans = user.getLoans(); // get all loans associated with the user

        // for each loan get book convert to BookResponseDTO, and add it to borrowed
        // books by the user list
        for (Loan loan : loans)
            borrowedBooks.add(new BookResponseDTO(loan.getBook()));

        return borrowedBooks;
    }

    public User getUserByEmail(String email) {
        // Return the User or throw NotFoundException indicating User was not found
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new NotFoundException("Usuário não encontrado com esse email"));
    }

    // Find user by email
    public UserResponseDTO findByEmail(String email) {
        User user = getUserByEmail(email);
        return new UserResponseDTO(user);
    }

    // Encode the password using the password encoder
    public void encoderPassword(UserDTO userDTO) {
        String rawPassword = userDTO.getPassword();
        String encodedPassword = passwordEncoder.encode(rawPassword);
        userDTO.setPassword(encodedPassword);
    }

    // Authenticate user
    public AccessToken authenticate(String email, String password) {
        User user = getUserByEmail(email);
        // Check if the password is valid
        boolean isPasswordValid = passwordEncoder.matches(password, user.getPassword());
        log.info("Password validation for user {}: {}", email, isPasswordValid);
        log.info("User details: {}", user);
        log.info("User password: {}", user.getPassword());
        if (isPasswordValid) {
            return jwtService.generateToken(new UserResponseDTO(user));
        }

        throw new InvalidArgumentException("Email ou senha inválidos");
    }

    public String getEmailByAuthenticatedUser() {
        var authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof UserDetails userDetails) {
            return userDetails.getUsername();
        }
        return null;
    }
}