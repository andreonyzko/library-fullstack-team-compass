package com.andre.librarycompass.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserUpdateDTO {
    @NotBlank(message = "O nome do usuário não pode ser vazio")
    private String name;

    @NotBlank(message = "O email do usuário não pode ser vazio")
    private String email;

    private String password;

    @NotBlank(message = "O cargo do usuário não pode ser vazio")
    private String role;
}