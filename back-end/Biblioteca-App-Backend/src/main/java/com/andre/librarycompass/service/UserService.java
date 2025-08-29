package com.andre.librarycompass.service;

import java.sql.SQLIntegrityConstraintViolationException;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import com.andre.librarycompass.exception.*;
import jakarta.validation.ConstraintDeclarationException;
import jakarta.validation.ConstraintViolationException;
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

    public UserResponseDTO save(UserDTO userDTO, Long userId) {
        User user;

        if (userId == null) { // if a register, so get Entity from DTO and set id as null
            if(userDTO.getPassword() == null || userDTO.getPassword().isBlank())
                throw new InvalidArgumentException("A senha do usuário não pode ser vazio");

            user = userDTO.toEntity();
            user.setId(null);
            user.setPassword(passwordEncoder.encode(user.getPassword()));
        } else { // else, get the user from database and update fields
            user = getUserById(userId);

            if(!user.getLoans().isEmpty()){
                throw new UpdateNotAllowedException("Não é possível editar um usuário que contêm empréstimos");
            }

            user.setName(userDTO.getName());
            user.setEmail(userDTO.getEmail());

            if(userDTO.getPassword() != null && !userDTO.getPassword().isEmpty()){
                user.setPassword(passwordEncoder.encode(userDTO.getPassword()));
            }

            try {
                UserRole role = UserRole.valueOf(userDTO.getRole().toUpperCase());
                user.setRole(role);
            } catch (IllegalArgumentException exception) {
                throw new InvalidArgumentException("Role inválida, deve ser ADMIN ou USER");
            }
        }

        try {
            UserRole role = UserRole.valueOf(userDTO.getRole().toUpperCase());
            user.setRole(role);
        } catch (IllegalArgumentException e) {
            throw new InvalidArgumentException("Role inválida");
        }

        try{
            return new UserResponseDTO(userRepository.save(user));
        }
        catch(DataIntegrityViolationException ignored){
            throw new EmailAlreadyRegisteredException();
        }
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