package com.andre.librarycompass.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AuthDTO {
    @NotBlank(message = "Email não informado")
    private String email;

    @NotBlank(message = "Senha não informada")
    private String password;
}
    