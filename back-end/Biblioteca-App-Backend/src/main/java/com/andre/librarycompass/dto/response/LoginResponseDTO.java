package com.andre.librarycompass.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.Date;

@Data
@AllArgsConstructor

public class LoginResponseDTO {
    private String token;
    private Date expiration;
}
