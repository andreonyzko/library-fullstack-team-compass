package com.andre.librarycompass.dto.request;

import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.entity.enums.UserRole;
import com.andre.librarycompass.exception.InvalidArgumentException;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter

public class UserCreateDTO {
    @NotBlank(message = "O nome do usuário não pode ser vazio")
    private String name;

    @NotBlank(message = "O email do usuário não pode ser vazio")
    private String email;

    @NotBlank(message = "A senha do usuário não pode ser vazio")
    private String password;

    @NotBlank(message = "O cargo do usuário não pode ser vazio")
    private String role;

    // Pass UserDTO to User entity
    public User toEntity(){
        User user = new User();

        user.setName(name);
        user.setEmail(email);
        user.setPassword(password);

        try{
            UserRole role = UserRole.valueOf(this.role.toUpperCase());
            user.setRole(role);
        }
        catch(IllegalArgumentException exception){
            throw new InvalidArgumentException("Role inválida, deve ser ADMIN ou USER");
        }

        return user;
    }
}
