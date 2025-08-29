package com.andre.librarycompass.service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import com.andre.librarycompass.exception.*;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.andre.librarycompass.dto.request.UserDTO;
import com.andre.librarycompass.dto.response.BookResponseDTO;
import com.andre.librarycompass.dto.response.UserResponseDTO;
import com.andre.librarycompass.entity.Book;
import com.andre.librarycompass.entity.Loan;
import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.entity.enums.UserRole;
import com.andre.librarycompass.repository.UserRepository;
import lombok.AllArgsConstructor;

@AllArgsConstructor
@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // Return the User or throw NotFoundException indicating User was not found
    protected User getUserById(Long userId) {
        return userRepository.findById(userId).orElseThrow(() -> new NotFoundException("Usuário não encontrado"));
    }

    // Get list of all users, transform to a stream, and for each book convert to a UserResponseDTO
    public List<UserResponseDTO> findAll() {
        return userRepository.findAll().stream().map(UserResponseDTO::new).collect(Collectors.toList());
    }

    // Find the User and return a new UserResponseDTO or throw NotFoundException indicating User was not found
    public UserResponseDTO findById(Long userId) {
        User user = getUserById(userId);
        return new UserResponseDTO(user);
    }

    // Find the User by email
    public UserDetails findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    // Save or update an user depending userId passed param
    public UserResponseDTO save(UserDTO userDTO, Long userId) {
        User user;

        if (userId == null) { // check if a new user
            if(userDTO.getPassword() == null || userDTO.getPassword().isBlank())
                throw new InvalidArgumentException("A senha do usuário não pode ser vazio");

            user = userDTO.toEntity();
            user.setId(null);
            user.setPassword(passwordEncoder.encode(user.getPassword()));
        }
        else { // else, is an existing book update
            user = getUserById(userId);

            // Check if user has some loan
            if(!user.getLoans().isEmpty()){
                throw new UpdateNotAllowedException("Não é possível editar um usuário que contêm empréstimos");
            }

            // Replace datas
            user.setName(userDTO.getName());
            user.setEmail(userDTO.getEmail());

            // If password key was informed, update it, else continues the same
            if(userDTO.getPassword() != null && !userDTO.getPassword().isEmpty()){
                user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
            }
        }

        // Try set role, if informed invalid role throw exception
        try {
            UserRole role = UserRole.valueOf(userDTO.getRole().toUpperCase());
            user.setRole(role);
        } catch (IllegalArgumentException e) {
            throw new InvalidArgumentException("Role inválida, deve ser ADMIN ou USER");
        }

        // Try save role, if email already registered, throw exception
        try{
            return new UserResponseDTO(userRepository.save(user));
        }
        catch(DataIntegrityViolationException ignored){
            throw new EmailAlreadyRegisteredException();
        }
    }

    // Delete an user by Id
    public void deleteById(Long userId) {
        User user = getUserById(userId);

        // Check if user has some loan
        if (!user.getLoans().isEmpty()) {
            StringBuilder booksToReturn = new StringBuilder();
            for (Loan loan : user.getLoans()) {
                Book book = loan.getBook();
                if (!booksToReturn.isEmpty()) booksToReturn.append(", ");
                booksToReturn.append(String.format("[%d] %s", book.getId(), book.getTitle()));
            }
            throw new DeletionNotAllowedException("Esse usuário possui empréstimo pendente de devolução. Livros pendentes para devolver: " + booksToReturn);
        }

        userRepository.delete(user);
    }

    // Get User Loans returning BookResponseDTO List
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