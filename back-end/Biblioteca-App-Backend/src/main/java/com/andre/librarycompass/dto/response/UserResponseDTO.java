package com.andre.librarycompass.dto.response;

import com.andre.librarycompass.entity.User;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter

public class UserResponseDTO {
    private Long id;
    private String name;
    private String email;
    private String role;

    // Create UserResponseDTO from User entity
    public UserResponseDTO(User user){
        id = user.getId();
        name = user.getName();
        email = user.getEmail();
        role = user.getRole().toString();
    }
}
