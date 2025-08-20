package com.andre.librarycompass.dto.response;

import com.andre.librarycompass.entity.User;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.stream.Collectors;

@Getter
@Setter

public class UserResponseDTO {
    private Long id;
    private String name;
    private String email;
    private String role;
    private List<Long> borrowedBookIds;

    // Create UserResponseDTO from User entity
    public UserResponseDTO(User user){
        id = user.getId();
        name = user.getName();
        email = user.getEmail();
        role = user.getRole().toString();

        if (user.getLoans() != null) {
            this.borrowedBookIds = user.getLoans()
            .stream().map(loan -> loan.getBook()
            .getId()).collect(Collectors.toList());
        }
        else{
            this.borrowedBookIds = List.of();
        }
    }
}
